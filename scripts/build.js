// Builds the whole site into dist/. No packages needed.
import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import site from '../site.config.js';
import { layout } from '../src/layout.js';
import { mark } from '../src/logo.js';
import home from '../src/pages/home.js';
import products from '../src/pages/products.js';
import other from '../src/pages/other.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..'), dist = join(root, 'dist'), pages = [home, ...products, ...other];
const put = async (file, text) => { const f = join(dist, file); await mkdir(dirname(f), { recursive: true }); await writeFile(f, text); };

await rm(dist, { recursive: true, force: true });
await cp(join(root, 'src/assets'), join(dist, 'assets'), { recursive: true });
for (const p of pages) await put(p.path.endsWith('/') ? p.path + 'index.html' : p.path, layout(p));
await put('assets/icon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -168 1200 1200">${mark('i')}</svg>`);
await put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.filter(p => p.index !== false).map(p => `<url><loc>${site.url}${p.path}</loc></url>`).join('')}</urlset>\n`);
await put('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
await put('.nojekyll', '');
console.log(`Built ${pages.length} pages into dist/`);
if (!site.email) console.warn('Note: no email address in site.config.js, so the contact form uses public GitHub issues.');
