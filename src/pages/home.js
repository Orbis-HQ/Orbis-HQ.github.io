import suites from '../content/suites.js';
import { cloud } from '../content/services.js';
import { esc, pic } from '../layout.js';
import { closing, custom } from './parts.js';

const wide = i => i === 0 || i === suites.length - 1;
const tile = (p, i) => `<article class="tile${wide(i) ? ' wide' : ''}"><div><h3>${esc(p.name)}</h3><p>${p.line}</p><a class="more" href="/products/#${p.id}" aria-label="Learn more about ${esc(p.name)}">Learn more</a></div>${pic(p.img, `Laptop showing ${p.apps[0].name}`, [1500, 1150], { sizes: wide(i) ? '(min-width:760px) 60vw, 92vw' : '(min-width:760px) 45vw, 92vw' })}</article>`;

export default {
  path: '/', title: 'Software and cloud for B2B companies',
  body: `
<section class="hero"><div class="wrap"><h1>Software for the core operations of B2B.</h1>
<p class="lead">We build products that fix costly everyday problems.</p>
<p class="acts"><a class="btn" href="/products/">See the products</a><a class="more" href="#custom">Get one built for you</a></p></div>
${pic('hero', 'Three laptops showing Orbis products: rate revision, pre-billing checks and payment allocation', [2600, 1200], { widths: [1000, 2600], eager: true })}
</section>
${custom()}
<section class="story" id="story" aria-label="What Orbis does"><div class="stage">
<canvas width="1100" height="786" aria-hidden="true" data-frames="48"></canvas>
<img class="still" src="/assets/seq/47.webp" width="1100" height="786" alt="The Orbis mark: a crimson half and a blue half, joined" loading="lazy">
<div class="words">
<div><h2>We make products.</h2><p>Five Windows applications for billing, payments, collections, pricing and quotes.</p></div>
<div><h2>We provide services.</h2><p>Custom software, integration and cloud infrastructure, built and run for you.</p></div>
<div><h2>Together, one Orbis.</h2><p>The team that understands your problem also builds and operates the answer.</p></div>
</div></div></section>

<section class="band"><div class="wrap"><h2>The products</h2><p class="lead">Four ways to stop losing money between the quote and the payment.</p>
<div class="tiles">${suites.map(tile).join('')}</div></div></section>

<section class="night"><div class="wrap"><h2>Cloud, ready when you are.</h2><p class="lead">We design, move and run the infrastructure behind your business, so your team can get on with its own work.</p><p class="acts"><a class="btn light" href="/cloud/">Explore cloud services</a></p></div>
${pic('cloud', 'A server hall lit in crimson and blue', [2600, 1300], { widths: [1000, 2600] })}
<div class="wrap"><ul class="points">${cloud.map(c => `<li><h3>${c.name}</h3><p>${c.text}</p></li>`).join('')}</ul></div></section>

<section class="band"><div class="wrap sides">
<div class="side flip">${pic('warehouse', 'Warehouse racks holding cable drums', [1024, 683], { widths: [1024], sizes: '(min-width:860px) 50vw, 92vw' })}<div><h2>Made for businesses that move real goods.</h2><p>Our products come from the daily work of industrial suppliers, distributors and manufacturers: purchase orders, price circulars, bank statements and long lists of part numbers.</p><p><a class="more" href="/company/">About Orbis</a></p></div></div>
</div></section>
${closing()}`
};
