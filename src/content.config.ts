import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      group: z.enum(['games', 'php', 'experiments']),
      order: z.number(),
      tagline: z.string(),
      paper: z.string().default('#ffffff'), // background behind the picture
      art: image().optional(),
      alt: z.string().default(''),
      fit: z.enum(['cover', 'contain']).default('cover'),
      doodle: z.string().optional(), // text in place of a picture
      wide: image().optional(), // bigger picture for the project page
      video: z.string().optional(),
      pecl: z.string().optional(),
      pick: z.number().optional(), // position among the few shown on the home page
    }),
});

export const collections = { projects };
