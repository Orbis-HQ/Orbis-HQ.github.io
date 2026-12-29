// Checks the built site: links, files, page titles, picture descriptions and ids.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist'), problems = [], titles = new Map();
const pages = readdirSync(dist, { recursive: true }).map(String).filter(f => f.endsWith('.html'));
const html = new Map(pages.map(f => [f, readFileSync(join(dist, f), 'utf8')]));
const all = (s, re) => [...s.matchAll(re)].map(m => m[1]);
const fileFor = path => (path.endsWith('/') ? path + 'index.html' : path).slice(1);

for (const [page, s] of html) {
  const say = t => problems.push(`${page}: ${t}`);
  const title = all(s, /<title>(.*?)<\/title>/g)[0];
  if (!title) say('no title'); else if (titles.has(title)) say(`same title as ${titles.get(title)}`); else titles.set(title, page);
  if (all(s, /(<h1[ >])/g).length !== 1) say('needs exactly one h1');
  if (/undefined|\[object |NaN/.test(s)) say('contains an unfilled value');
  const ids = all(s, /\sid="([^"]+)"/g); for (const id of new Set(ids)) if (ids.filter(x => x === id).length > 1) say(`id "${id}" is used twice`);
  for (const img of all(s, /(<img[^>]*>)/g)) if (!/\salt="/.test(img)) say(`picture without alt: ${img.slice(0, 80)}`);
  const links = [...all(s, /\s(?:href|src)="(\/[^"]*)"/g), ...all(s, /srcset="([^"]+)"/g).flatMap(x => x.split(', ').map(y => y.split(' ')[0]))];
  for (const l of new Set(links)) {
    const [path, hash] = l.split('?')[0].split('#'), file = fileFor(path);
    if (!existsSync(join(dist, file))) say(`missing ${l}`); else if (hash && !html.get(file)?.includes(`id="${hash}"`)) say(`no section ${l}`);
  }
}
for (const l of all(readFileSync(join(dist, 'assets/site.css'), 'utf8'), /url\(([^)]+)\)/g)) if (!existsSync(join(dist, 'assets', l))) problems.push(`site.css: missing ${l}`);
if (!existsSync(join(dist, 'assets/share.jpg'))) problems.push('missing assets/share.jpg');
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`Checked ${pages.length} pages: no problems.`);
