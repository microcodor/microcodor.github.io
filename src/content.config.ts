import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    board: z.string(),
    device: z.enum(['generic', 'climate', 'lamp', 'probe', 'rover', 'air-sensor']).default('generic'),
    status: z.string(),
    currentStep: z.number().int().positive().optional(),
    featured: z.boolean().default(false),
    cover: z.object({ image: image(), alt: z.string(), note: z.string() }).optional(),
  }),
});

const experiments = defineCollection({
  loader: glob({ base: './src/content/experiments', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    project: reference('projects'),
    step: z.number().int().positive(),
    date: z.iso.date(),
  }),
});

const docs = defineCollection({ loader: docsLoader(), schema: docsSchema() });

export const collections = { docs, projects, experiments };
