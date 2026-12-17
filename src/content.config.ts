import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['Movies', 'Games', 'Books', 'Art']),
    date: z.coerce.date(),
    image: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };