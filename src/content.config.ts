import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articulos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/articulos' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      tituloGoogle: z.string(),
      descripcion: z.string(),
      fecha: z.date(),
      imagen: image(),
      imagenAlt: z.string(),
      imagenPie: z.string().optional(),
      // Autor y licencia, obligatorios en las fotos que no son nuestras
      imagenCredito: z
        .object({
          autor: z.string(),
          url: z.string().url(),
          licencia: z.string(),
          licenciaUrl: z.string().url(),
          cambios: z.string().optional(),
        })
        .optional(),
      borrador: z.boolean().default(false),
    }),
});

export const collections = { articulos };
