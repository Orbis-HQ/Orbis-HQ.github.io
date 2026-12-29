import site from '../site.config.js';
import products from './content/products.js';
import { mark } from './logo.js';
import { word } from './wordmark.js';

export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const logo = id => `<svg class="logo" viewBox="0 0 3160 864" role="img" aria-label="Orbis">${mark(id)}${word}</svg>`;

/** A responsive picture. `sizes` tells the browser how wide the picture appears; `widths` lists the files in src/assets/img. */
export const pic = (name, alt, [w, h], { widths = [800, 1600], sizes = '100vw', eager = false, cls = '' } = {}) =>
  `<img${cls ? ` class="${cls}"` : ''} src="/assets/img/${name}-${widths.at(-1)}.webp" srcset="${widths.map(x => `/assets/img/${name}-${x}.webp ${x}w`).join(', ')}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;

const nav = [['/products/', 'Products'], ['/services/', 'Services'], ['/cloud/', 'Cloud'], ['/company/', 'Company']];
const org = { '@context': 'https://schema.org', '@type': 'Organization', name: site.name, url: site.url + '/', logo: site.url + '/assets/icon-512.png', description: site.description, sameAs: [site.github] };

export function layout({ path, title, description = site.description, body, script = '', index = true }) {
  const full = path === '/' ? `${site.name} | ${title}` : `${title} | ${site.name}`;
  const link = ([href, text]) => `<a href="${href}"${path.startsWith(href) ? ' aria-current="page"' : ''}>${text}</a>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description)}">
${index ? `<link rel="canonical" href="${site.url}${path}">` : '<meta name="robots" content="noindex">'}
<meta property="og:type" content="website"><meta property="og:site_name" content="${site.name}"><meta property="og:title" content="${esc(full)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${site.url}${path}"><meta property="og:image" content="${site.url}/assets/share.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="/assets/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/assets/icon-180.png">
<link rel="preload" href="/assets/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
${path === '/' ? `<script type="application/ld+json">${JSON.stringify(org)}</script>` : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
<a class="home" href="/" aria-label="Orbis home">${logo('h')}</a>
<button class="menu" aria-expanded="false" aria-controls="nav"><span class="sr">Menu</span><i></i><i></i></button>
<nav id="nav" aria-label="Main">${nav.map(link).join('')}<a class="btn small" href="/contact/">Contact us</a></nav>
</div></header>
<main id="main">
${body}
</main>
<footer><div class="wrap">
<div class="cols">
<div>${logo('f')}<p>Software products and cloud infrastructure for B2B companies.</p></div>
<div><h2>Products</h2>${products.map(p => `<a href="/products/${p.slug}/">${p.name}</a>`).join('')}</div>
<div><h2>Services</h2><a href="/services/">All services</a><a href="/cloud/">Cloud infrastructure</a><a href="/services/#custom-software">Custom software</a><a href="/services/#integration">Systems integration</a></div>
<div><h2>Orbis</h2><a href="/company/">Company</a><a href="/contact/">Contact</a><a href="${site.github}" rel="noopener">GitHub</a></div>
</div>
<p class="fine">Product pictures are illustrations made with fictional sample data. Photos are stock images. This site sets no cookies and does not track visitors. © ${new Date().getFullYear()} Orbis.</p>
</div></footer>
<script src="/assets/site.js" defer></script>${script}
</body>
</html>
`;
}
