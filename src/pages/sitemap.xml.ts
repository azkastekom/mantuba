import type { APIRoute } from 'astro';
import { semuaBuku, urlBuku } from '../lib/buku';
export const GET: APIRoute = async ({ site }) => {
  const statis = ['/', '/mulai/', '/kurikulum/', '/kurikulum/ab1/', '/kurikulum/ab2/', '/kurikulum/ab3/', '/katalog/', '/tentang/', '/ruang-aktivis/'];
  const buku = (await semuaBuku()).map(urlBuku);
  const urls = [...statis, ...buku].map((p) => `<url><loc>${new URL(p, site)}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
