import { TOOLS_LINKS } from '../lib/constants';
export const GET = () => new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/', ...TOOLS_LINKS.map(t=>t.link), '/pad-make/pad-specification'].map(path=>`<url><loc>https://tools.vasilkoff.com${path}</loc></url>`).join('')}</urlset>`, {headers:{'Content-Type':'application/xml'}});
