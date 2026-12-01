import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    category: z.string(),
    pubDate: z.coerce.date(),
    readTime: z.number(),
    comments: z.number().default(0),
    views: z.string().optional(),
    heroImage: z.string(),
    featured: z.boolean().default(false),
    popular: z.number().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

const products = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/products' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    price: z.number(),
    oldPrice: z.number().optional(),
    category: z.enum(['E-books', 'Cursos', 'Templates', 'Ferramentas', 'Bundles']),
    categoryLabel: z.string(),
    image: z.string(),
    tag: z.string().optional(),
    tagStyle: z.enum(['default', 'bestseller', 'new']).default('default'),
    rating: z.number(),
    reviews: z.number(),
    featured: z.boolean().default(false),
  }),
});

const programs = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/programs' }),
  schema: z.object({
    name: z.string(),
    category: z.string(),
    description: z.string(),
    commission: z.string(),
    payment: z.string(),
    logo: z.enum(['hotmart', 'hostinger', 'canva', 'amazon', 'activecampaign', 'kiwify']),
    icon: z.string(),
    badge: z.string().optional(),
    order: z.number(),
    url: z.string().url(),
    articleSlug: z.string().optional(),
  }),
});

export const collections = { articles, products, programs };
