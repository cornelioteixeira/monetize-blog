export const site = {
  name: 'Monetize',
  tagline: 'Vendas, Anúncios & Afiliados',
  author: {
    name: 'Cornélio Tixeira',
    role: 'Programador · Blogger · Marketing de afiliados',
    bio: 'Programador, blogger e especialista em marketing de afiliados. Criador do Monetize, onde compartilha estratégias reais para monetizar conteúdo.',
    email: 'contato@monetize.com.br',
    location: 'São Paulo · Brasil',
    hours: 'Segunda a sexta · 9h às 18h',
  },
  stats: {
    readers: '52k',
    articles: '180+',
    partnerships: '40+',
    students: '5k',
  },
  tags: ['#Afiliados', '#Blog', '#RendaExtra', '#Marketing', '#Anúncios', '#ProdutosDigitais', '#SEO'],
};

export const formatDate = (date: Date) =>
  date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });

export const formatShortDate = (date: Date) =>
  date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });

export const formatPrice = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export const starLabel = (rating: number) => {
  const full = Math.round(rating);
  return '★'.repeat(full) + '☆'.repeat(5 - full);
};
