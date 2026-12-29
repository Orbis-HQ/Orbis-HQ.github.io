// Local preview: builds, serves dist/ and rebuilds when a source file changes.
import { spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { watch } from 'node:fs';
import { dirname, extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..'), dist = join(root, 'dist'), port = Number(process.env.PORT ?? 3000);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
const build = () => spawnSync(process.execPath, [join(root, 'scripts/build.js')], { stdio: 'inherit' });
build();
let timer;
for (const p of ['src', 'site.config.js']) watch(join(root, p), { recursive: p === 'src' }, () => { clearTimeout(timer); timer = setTimeout(build, 150); });

createServer(async (req, res) => {
  const send = async (file, code) => { const body = await readFile(file); res.writeHead(code, { 'content-type': types[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' }); res.end(body); };
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname), file = normalize(join(dist, path.endsWith('/') ? path + 'index.html' : path));
    if (!file.startsWith(dist + sep)) throw new Error('outside dist');
    await send(file, 200);
  } catch { await send(join(dist, '404.html'), 404).catch(() => res.writeHead(500).end()); }
}).listen(port, '127.0.0.1', () => console.log(`Open http://localhost:${port}`));
