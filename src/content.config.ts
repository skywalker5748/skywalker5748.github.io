import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    discipline: z.string(),
    role: z.string().optional(),
    organization: z.string().optional(),
    order: z.number(),
    featured: z.number().optional(),
    cover: z.string(),
    alt: z.string(),
    caption: z.string(),
    kind: z.enum(['photo', 'figure']),
    github: z.string().url().optional(),
    roverDemo: z.boolean().optional(),
    video: z.object({
      file: z.string(),
      poster: z.string(),
      caption: z.string(),
      width: z.number().int().positive(),
      height: z.number().int().positive(),
    }).optional(),
    figures: z.array(z.object({ file: z.string(), alt: z.string(), caption: z.string() })).optional(),
  }),
});

export const collections = { projects };
