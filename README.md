# Monetize Blog

Blog sobre produção de conteúdo, SEO, tráfego, afiliados e monetização, construído com Astro e MDX.

## Stack

- [Astro](https://astro.build/)
- MDX + Content Collections
- CSS puro
- Newsletter integrada ao Brevo

## Rodando localmente

```bash
npm install
npm run dev
```

O site fica disponível em `http://localhost:4321`.

## Scripts

| Comando | Ação |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o site em `dist/` |
| `npm run preview` | Pré-visualiza o build de produção |

## Conteúdo

Os artigos ficam em `src/content/articles/*.mdx`. O nome do arquivo define a URL:

`src/content/articles/meu-artigo.mdx` → `/artigos/meu-artigo/`

Exemplo de frontmatter:

```mdx
---
title: Meu artigo
excerpt: Resumo exibido nos cards.
category: Afiliados
pubDate: 2026-12-01
readTime: 6
heroImage: https://images.unsplash.com/photo-...?w=1600&h=700&fit=crop
featured: false
popular: 1
tags: [Afiliados, Marketing]
---
```

- `featured: true` destaca o artigo no topo da home.
- `popular` define a ordem na lista de mais lidos.
- Cada `## Título` gera automaticamente um item no índice do artigo.

## Estrutura

```text
src/
├── components/       # Header, footer, cards, newsletter e sidebar
├── content/
│   ├── articles/     # Artigos em MDX
│   ├── products/     # Produtos (ocultos no momento)
│   └── programs/     # Programas de afiliados
├── data/             # Configurações e formatadores
├── layouts/          # Layout base
├── pages/            # Rotas do site
└── styles/           # CSS global
```
