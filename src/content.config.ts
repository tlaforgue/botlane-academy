import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const botlaneGuides = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/botlane-guides',
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string().optional(),
    order: z.number().default(0),
    updatedDate: z.coerce.date().optional(),
  }),
});

const champions = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/champions',
  }),
  schema: z.object({
    name: z.string(),
    title: z.string().optional(),
    description: z.string().optional(),
    difficulty: z.enum(['facile', 'moyen', 'difficile']).optional(),
    damageType: z.enum(['physique', 'magique', 'mixte']).optional(),
    archetypes: z.array(z.string()).default([]),
    image: z.string().optional(),
    splash: z.string().optional(),
    order: z.number().default(0),
    tags: z.array(z.string()).default([]),
    updatedDate: z.coerce.date().optional(),
  }),
});

export const collections = {
  'botlane-guides': botlaneGuides,
  champions,
};
