# Agentes editoriais do Monetize

Três agentes em sequência transformam uma pauta em artigo publicado. Cada um tem uma responsabilidade e um contrato de entrega. O fluxo evita que o mesmo agente escreva, aprove e publique o próprio trabalho.

```text
pauta
  └─> post-writer      (redige o MDX)
        └─> seo-reviewer (audita, corrige e pontua)
              └─> post-approver (valida schema, build e política)
                    └─> publicação
```

## Arquivos

| Agente | Arquivo | Responsabilidade |
| --- | --- | --- |
| Redator | `agents/post-writer.md` | Escreve o artigo completo em `src/content/articles/<slug>.mdx` |
| Revisor de SEO | `agents/seo-reviewer.md` | Audita intenção, título, estrutura, links e dados; aplica correções seguras |
| Aprovador | `agents/post-approver.md` | Valida schema, build, links e política editorial; emite veredito |

## Como invocar

Os arquivos são definições de subagente com frontmatter YAML (`name`, `description`, `tools`, `model`). O runner deve carregar o arquivo como prompt de sistema do subagente e passar o contexto abaixo.

Exemplo de chamada sequencial (Claude Code, Cursor, Codebuff ou runner equivalente):

```text
Use o agente agents/post-writer.md para escrever:
- palavra-chave: "monetizar newsletter"
- intenção: informativa/comercial
- categoria: Renda extra
- slug: monetizar-newsletter
- mercado: Brasil, Portugal e Angola

Depois, use agents/seo-reviewer.md no arquivo gerado.
Por fim, use agents/post-approver.md com o relatório do revisor.
```

Não execute os três em paralelo: o revisor depende do arquivo do redator e o aprovador depende do relatório do revisor.

## Contrato de handoff

**Redator → revisor**

- Caminho do arquivo.
- Palavra-chave principal e secundárias.
- Intenção de busca.
- Links internos usados.
- Dúvidas e pontos que precisam de verificação.

**Revisor → aprovador**

- Relatório com pontuação `XX/100`.
- Correções aplicadas.
- Pendências e bloqueios.
- Veredito: `aprovado para revisão final` ou `requer reescrita`.

**Aprovador → publicação**

- Veredito único.
- Ressalvas acionáveis.
- Confirmação de build.

## Padrão editorial compartilhado

- **Idioma:** português do Brasil, com menção a diferenças regionais quando relevante.
- **Sem invenções:** nenhuma estatística, volume de busca, estudo ou depoimento sem fonte. Exemplos numéricos devem ser rotulados como hipotéticos.
- **Sem promessas:** nada de renda garantida, resultado assegurado ou "sem esforço".
- **Transparência:** recomendações comerciais identificadas como possíveis links de afiliado.
- **Profundidade:** 1.000 a 1.600 palavras, com limitações e desvantagens.
- **Interligação:** 3 a 5 links internos para slugs existentes; cada artigo com intenção própria.
- **Fonte de verdade:** `src/content.config.ts` define o schema; `src/content/articles/` define o que já existe.

## Critérios de bloqueio

O artigo não é aprovado se:

- O build falhar ou o frontmatter violar o schema.
- Houver link interno quebrado.
- Houver afirmação factual apresentada como certa sem base.
- Houver promessa de ganho.
- O conteúdo for genérico, copiado ou não atender à intenção de busca.
- Houver canibalização direta com artigo publicado.
- O texto estiver incompleto ou com placeholders.

## Rotina sugerida

1. Validar a pauta contra os artigos existentes (evitar canibalização).
2. Rodar o redator.
3. Rodar o revisor e aplicar as correções.
4. Rodar o aprovador, que executa `npm run build`.
5. Publicar apenas com veredito `APROVADO` ou `APROVADO COM RESSALVAS`.

O calendário editorial e a lista de palavras-chave estão no plano de crescimento orgânico. Este diretório cobre apenas o fluxo de produção.
