import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    cluster: z.enum(['vpn', 'airport', 'research', 'guide', 'pricing']),
    publishedAt: z.string(),
    featured: z.boolean().optional().default(false),
  }),
});

export const collections = { articles };
