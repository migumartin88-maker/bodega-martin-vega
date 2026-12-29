import type { APIRoute } from 'astro';
import { articulosPublicados } from '../articulos';

export const GET: APIRoute = async ({ site }) => {
  const paginas = ['/', '/historia', '/vinedos', '/vinos', '/articulos'].map((ruta) => ({ ruta, fecha: '' }));
  const articulos = (await articulosPublicados()).map(({ id, data }) => ({
    ruta: `/articulos/${id}`,
    fecha: data.fecha.toISOString().slice(0, 10),
  }));
  const urls = [...paginas, ...articulos]
    .map(({ ruta, fecha }) => `  <url><loc>${new URL(ruta, site).href}</loc>${fecha ? `<lastmod>${fecha}</lastmod>` : ''}</url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
