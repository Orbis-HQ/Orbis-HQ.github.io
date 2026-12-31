import products from '../content/products.js';
import suites from '../content/suites.js';
import { esc, pic } from '../layout.js';
import { closing } from './parts.js';

const index = {
  path: '/products/', title: 'Products', description: 'Revenue leakage, invoice rejections, short payments and customer terms, handled by five connected Windows apps from Orbis.',
  body: `<section class="head"><div class="wrap"><h1>Four products. Five connected apps.</h1><p class="lead">Windows apps that read the files you already have, explain every finding and leave the decision to your team.</p></div></section>
<section class="rows"><div class="wrap">${suites.map((s, i) => `<article class="side${i % 2 ? ' flip' : ''}" id="${s.id}"><a class="shot" href="/products/${s.apps[0].slug}/" tabindex="-1" aria-hidden="true">${pic(s.img, '', [1500, 1150], { sizes: '(min-width:860px) 50vw, 92vw' })}</a><div><h2>${esc(s.name)}</h2><p class="lead">${s.line}</p><p>${s.intro}</p><h3>${s.apps.length > 1 ? 'The apps' : 'The app'}</h3><ul class="plain">${s.apps.map(a => `<li><a href="/products/${a.slug}/">${a.name}</a></li>`).join('')}</ul></div></article>`).join('')}</div></section>
<section class="band"><div class="wrap"><h2>What they share</h2><ul class="points">${[['Works offline', 'Your data stays on your own computers. Nothing is sent to us.'], ['Reads your files', 'Excel, CSV and text PDF, with columns matched for you.'], ['Shows its reasons', 'Every score and finding points back to the row it came from.'], ['Keeps people in charge', 'Four roles, approvals where they matter, and an audit log.'], ['Exports cleanly', 'Reports in Excel, CSV and PDF, ready to send or enter.'], ['Remembers what was agreed', 'Customer rates, codes and terms, each with its source and approver.'], ['Works together', 'Connect the apps through a folder in your office and follow one order from quote to payment.'], ['Runs on Windows', 'A native application for 64-bit Windows 10 and 11.']].map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul></div></section>
${closing('See one with your own files.', 'Tell us which problem costs you the most. We will walk you through the product that handles it.', 'Product demo')}`
};

const page = (p, i) => {
  const next = products[(i + 1) % products.length];
  return {
    path: `/products/${p.slug}/`, title: p.name, description: `${p.line} ${p.intro}`,
    body: `<section class="head product"><div class="wrap"><p class="crumb">Part of ${suites.filter(s => s.apps.includes(p)).map(s => `<a href="/products/#${s.id}">${esc(s.name)}</a>`).join(' ')}</p><h1>${p.name}</h1><p class="lead">${p.line}</p><p class="acts"><a class="btn" href="/contact/?topic=${encodeURIComponent(p.name)}">Request a demo</a></p>${pic(p.img, `Laptop showing ${p.name} with sample data`, [1500, 1150], { eager: true, sizes: '(min-width:1000px) 900px, 92vw' })}</div></section>
<section class="intro"><div class="wrap"><p>${p.intro}</p><p>${p.for}</p></div></section>
<section class="example"><div class="wrap"><p class="figure">${p.example.figure}</p><p>${p.example.text}</p></div></section>
<section class="band white"><div class="wrap"><h2>How it works</h2><ol class="steps">${p.steps.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol></div></section>
<section class="screen"><div class="wrap"><h2>A closer look</h2><div class="scroll" tabindex="0" role="region" aria-label="${p.name} screen">${pic('screen-' + p.img, `${p.name} main screen with sample data`, [2400, 1500], { widths: [1200, 2400], sizes: '(min-width:1200px) 1100px, 92vw' })}</div></div></section>
<section class="band white"><div class="wrap two"><div><h2>What it does</h2><ul class="ticks">${p.does.map(x => `<li>${x}</li>`).join('')}</ul></div><div><h2>What it leaves to you</h2><p>${p.not}</p><h3>Requirements</h3><p>64-bit Windows 10 or 11. No internet connection is needed. Each company’s data is kept in its own file on the computer.</p></div></div></section>
<section class="next"><div class="wrap"><p>Next app</p><a href="/products/${next.slug}/">${next.name}</a></div></section>
${closing('See it with your own files.', `Bring a real example and we will show you what ${p.name} makes of it.`, p.name)}`
  };
};
export default [index, ...products.map(page)];
