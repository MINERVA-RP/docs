import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        // Set on decision records. The page title shows it as one line.
        decision: z
          .object({
            number: z.string().regex(/^\d{4}$/),
            status: z.enum(['accepted', 'partly superseded', 'superseded']),
            date: z.coerce.date(),
          })
          .optional(),
      }),
    }),
  }),
};
