import site from '../../site.config.js';
import products from '../content/products.js';
import { services, cloud } from '../content/services.js';
import { pic, esc } from '../layout.js';
import { closing, process } from './parts.js';

const topics = [...products.map(p => p.name), 'Product demo', ...services.map(s => s.name), 'Something else'];
const mail = site.email !== '';

export default [
  {
    path: '/services/', title: 'Services', description: 'Custom B2B software, systems integration, cloud infrastructure, automation, reporting and support from Orbis.',
    body: `<section class="head"><div class="wrap split"><div><h1>We build it. We run it. We stay with it.</h1><p class="lead">Software and infrastructure services for companies that sell to other companies.</p><p class="acts"><a class="btn" href="/contact/">Discuss a project</a></p></div>${pic('team', 'Colleagues discussing a project around a table', [960, 640], { widths: [960], eager: true, sizes: '(min-width:860px) 50vw, 92vw' })}</div></section>
<section class="band white"><div class="wrap"><ul class="list">${services.map(s => `<li id="${s.id}"><h2>${s.name}</h2><p>${s.text}${s.id === 'cloud' ? ' <a href="/cloud/">See cloud services</a>' : ''}</p></li>`).join('')}</ul></div></section>
${process()}${closing()}`
  },
  {
    path: '/cloud/', title: 'Cloud infrastructure', description: 'Hosting, migration, backup, security, monitoring and delivery pipelines, designed and run by Orbis.',
    body: `<section class="night top0"><div class="wrap"><h1>Cloud, ready when you are.</h1><p class="lead">We design, move and run the digital infrastructure behind your business.</p><p class="acts"><a class="btn light" href="/contact/?topic=${encodeURIComponent('Cloud infrastructure')}">Plan your move</a></p></div>${pic('cloud', 'A server hall lit in crimson and blue', [2600, 1300], { widths: [1000, 2600], eager: true })}<div class="wrap"><ul class="points">${cloud.map(c => `<li><h2>${c.name}</h2><p>${c.text}</p></li>`).join('')}</ul></div></section>
<section class="band"><div class="wrap sides"><div class="side">${pic('racks', 'Rows of servers with network cables', [1024, 769], { widths: [1024], sizes: '(min-width:860px) 50vw, 92vw' })}<div><h2>Your choice of where it lives.</h2><p>Some systems belong in a public cloud, some in your own building, and many businesses need both. We recommend what suits the workload and the budget, and explain the running cost before you commit.</p><p>Accounts, domains and data stay in your company’s name.</p></div></div></div></section>
${process()}${closing('Ready to plan your move?', 'Tell us what you run today and what worries you about it. We will reply with a first view of the options.', 'Cloud infrastructure')}`
  },
  {
    path: '/company/', title: 'Company', description: 'Orbis is a product and service company that solves B2B software problems and builds digital infrastructure.',
    body: `<section class="head"><div class="wrap"><h1>A product company and a service company.</h1><p class="lead">Orbis exists to solve software problems between businesses, and to build the digital infrastructure they depend on.</p></div>${pic('mark', 'The Orbis mark, two interlocking halves in crimson and blue', [1800, 1200], { widths: [900, 1800], eager: true, sizes: '(min-width:900px) 820px, 92vw', cls: 'big' })}</section>
<section class="band"><div class="wrap sides"><div class="side">${pic('warehouse', 'Warehouse racks holding cable drums', [1024, 683], { widths: [1024], sizes: '(min-width:860px) 50vw, 92vw' })}<div><h2>Why both?</h2><p>Products teach us what many companies need. Services teach us what one company really does all day. Each makes the other better.</p></div></div></div></section>
<section class="band white"><div class="wrap"><h2>What we hold to</h2><ul class="points pairs">${[['Show the reason', 'Software should explain a result well enough for someone to disagree with it.'], ['People decide', 'Automation prepares the work. A responsible person approves it.'], ['Say what is missing', 'Every product page lists what the product does not do.'], ['Your data is yours', 'Our products keep it on your computer, and our services keep it in your accounts.']].map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ul></div></section>
${closing()}`
  },
  {
    path: '/contact/', title: 'Contact', description: 'Tell Orbis about a product demo, a custom software project or a move to the cloud.',
    body: `<section class="head"><div class="wrap contact"><div><h1>Let’s talk about your problem.</h1><p class="lead">A few sentences are enough to start.</p>${mail ? `<p>Or write to <a href="mailto:${esc(site.email)}">${esc(site.email)}</a>.</p>` : ''}</div>
<form id="contact" ${mail ? `data-email="${esc(site.email)}"` : `data-issues="${esc(site.issues)}"`}>
<label for="name">Your name</label><input id="name" name="name" autocomplete="name" required>
<label for="company">Company</label><input id="company" name="company" autocomplete="organization">
<label for="topic">What is it about?</label><select id="topic" name="topic">${topics.map(t => `<option>${esc(t)}</option>`).join('')}</select>
<label for="message">Message</label><textarea id="message" name="message" rows="6" required></textarea>
<button class="btn">${mail ? 'Write the email' : 'Continue on GitHub'}</button>
<p class="note">${mail ? 'This opens your email app with the message ready to send.' : '<strong>This message will be public.</strong> The button opens a GitHub issue that anyone can read, and you need a GitHub account to post it. Leave out phone numbers and confidential details.'}</p>
<noscript><p class="note">This form needs JavaScript. ${mail ? `Please write to ${esc(site.email)}.` : `Please <a href="${esc(site.issues)}">open an issue on GitHub</a>.`}</p></noscript>
</form></div></section>`
  },
  { path: '/404.html', title: 'Page not found', index: false, body: `<section class="head"><div class="wrap"><h1>This page isn’t here.</h1><p class="lead">The address may have changed. These will get you back on track.</p><p class="acts"><a class="btn" href="/">Go to the home page</a><a class="more" href="/products/">See the products</a></p></div></section>` }
];
