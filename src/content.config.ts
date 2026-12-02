import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    updatedDate: z.coerce.date().optional(),
    pubDate: z.coerce.date(),
    category: z.string(),
    register: z.enum(['recit', 'information', 'juridique']).optional(),
    slug: z.string().optional(),
    draft: z.boolean().default(false),
    faq: z
      .array(z.object({ q: z.string(), a: z.string() }))
      .optional(),
  }),
});

export const collections = { blog };
