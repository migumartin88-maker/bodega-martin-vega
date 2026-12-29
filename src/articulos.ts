import { getCollection } from 'astro:content';

/** Artículos publicados, del más nuevo al más antiguo. */
export const articulosPublicados = async () =>
  (await getCollection('articulos', ({ data }) => !data.borrador)).sort(
    (a, b) => b.data.fecha.getTime() - a.data.fecha.getTime(),
  );

export const fechaLarga = (fecha: Date) =>
  fecha.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
