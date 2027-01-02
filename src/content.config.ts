import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({
    pattern: '**/[^_]*.md',
    base: './src/content/blog',
    // La cartella pre-ai serve solo a tenere in ordine i file: non entra nell'indirizzo.
    generateId: ({ entry, data }) =>
      typeof data.slug === 'string' ? data.slug : entry.replace(/^pre-ai\//, '').replace(/(\/index)?\.md$/, ''),
  }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    banner: image().optional(),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    // In evidenza: nella home sta prima degli altri articoli, qualunque sia la data.
    pinned: z.boolean().default(false),
    draft: z.boolean().default(false),
    // Contributo dell'AI in percentuale, a stima dell'autore. Se manca non si mostra.
    ai: z.number().int().min(0).max(100).optional(),
  }),
});

export const collections = { blog };
