import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const cartridges = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/cartridges' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      shelf: z.enum(['games', 'php', 'toys']),
      order: z.number(),
      tagline: z.string(),
      plastic: z.string(), // cartridge colour
      paper: z.string().default('#ffffff'), // label background
      art: image().optional(),
      alt: z.string().default(''),
      fit: z.enum(['cover', 'contain']).default('cover'),
      doodle: z.string().optional(), // text label, for things with no picture
      wide: image().optional(), // bigger picture for the project page
      video: z.string().optional(),
      pecl: z.string().optional(),
      hero: z.number().optional(), // position in the home page line-up
    }),
});

export const collections = { cartridges };
