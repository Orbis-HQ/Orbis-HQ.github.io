import site from '../../site.config.js';
import products from '../content/products.js';
import suites from '../content/suites.js';
import { pic, esc } from '../layout.js';
import { steps, needs } from '../content/services.js';

const mail = site.email !== '';
/** Where a form sends its message, and the button and note that go with it. */
export const target = mail ? `data-email="${esc(site.email)}"` : `data-issues="${esc(site.issues)}"`;
export const send = `<button class="btn">${mail ? 'Write the email' : 'Continue on GitHub'}</button>
<p class="note">${mail ? 'This opens your email app with the message ready to send.' : '<strong>This message will be public.</strong> The button opens a GitHub issue that anyone can read, and you need a GitHub account to post it. Leave out phone numbers and confidential details.'}</p>
<noscript><p class="note">This form needs JavaScript. ${mail ? `Please write to ${esc(site.email)}.` : `Please <a href="${esc(site.issues)}">open an issue on GitHub</a>.`}</p></noscript>`;

const options = list => list.map(t => `<option>${esc(t)}</option>`).join('');
export const custom = () => `
<section class="band white" id="custom"><div class="wrap contact"><div><h2>Need something of your own?</h2><p class="lead">When no product fits, we build one that does. We start with your files and your exceptions, agree a written scope, and deliver in pieces you can use.</p><p><a class="more" href="/services/">See all services</a></p>${pic('team', 'Colleagues discussing a project around a table', [960, 640], { widths: [960], sizes: '(min-width:860px) 45vw, 92vw' })}</div>
<form class="enquiry" ${target}>
<fieldset><legend>What do you need?</legend><p class="hint">Choose one or more.</p><div class="choices">${needs.map(([n, t]) => `<label><input type="checkbox" name="need" value="${esc(n)}"><span><b>${n}</b>${t}</span></label>`).join('')}</div></fieldset>
<div class="which" hidden><label for="which">Which product?</label><select id="which" name="which">${options([...suites, ...products].map(p => p.name))}</select></div>
<label for="message">What should it do for you?</label><textarea id="message" name="message" rows="5" maxlength="1200" placeholder="For example: we copy 40 orders a day from email into Tally." required></textarea>
<label for="uses">Software you use today <small>(optional)</small></label><input id="uses" name="uses" maxlength="150" placeholder="Tally, Excel, SAP">
<label for="when">When do you need it?</label><select id="when" name="when">${options(['As soon as possible', 'In 1 to 3 months', 'Later', 'Just exploring'])}</select>
<div class="pair"><div><label for="name">Your name</label><input id="name" name="name" maxlength="80" autocomplete="name" required></div><div><label for="company">Company <small>(optional)</small></label><input id="company" name="company" maxlength="100" autocomplete="organization"></div></div>
${mail ? '<label for="phone">Phone <small>(optional)</small></label><input id="phone" name="phone" type="tel" maxlength="30" autocomplete="tel">' : ''}
${send}
</form></div></section>
`
export const closing = (title = 'Tell us what slows you down.', text = 'Describe the problem in your own words. We will tell you whether a product, a custom build or a cloud service is the right answer.', topic = '') =>
  `<section class="close"><div class="wrap"><div><h2>${title}</h2><p class="lead">${text}</p><p class="acts"><a class="btn" href="/contact/${topic ? `?topic=${encodeURIComponent(topic)}` : ''}">Contact us</a></p></div>${pic('mark', '', [1800, 1200], { widths: [900, 1800], sizes: '(min-width:860px) 50vw, 92vw' })}</div></section>`;
export const process = () => `<section class="band"><div class="wrap"><h2>How we work</h2><ol class="steps">${steps.map(([n, t]) => `<li><h3>${n}</h3><p>${t}</p></li>`).join('')}</ol></div></section>`;
