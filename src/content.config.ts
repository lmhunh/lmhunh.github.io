import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const postSchema = z.object({
  title: z.string(),
  date: z.coerce.date(),
  description: z.string(),
  tags: z.array(z.string()).default([]),
  lang: z.enum(['en', 'vi']).default('en'),
  draft: z.boolean().default(false),
});

const createPostCollection = (dir: string) =>
  defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: dir }),
    schema: postSchema,
  });

export const collections = {
  blog: createPostCollection('./src/content/blog'),
  research: createPostCollection('./src/content/research'),
  studies: createPostCollection('./src/content/studies'),
};
