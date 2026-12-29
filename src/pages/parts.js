import { pic } from '../layout.js';
import { steps } from '../content/services.js';
export const closing = (title = 'Tell us what slows you down.', text = 'Describe the problem in your own words. We will tell you whether a product, a custom build or a cloud service is the right answer.', topic = '') =>
  `<section class="close"><div class="wrap"><div><h2>${title}</h2><p class="lead">${text}</p><p class="acts"><a class="btn" href="/contact/${topic ? `?topic=${encodeURIComponent(topic)}` : ''}">Contact us</a></p></div>${pic('mark', '', [1800, 1200], { widths: [900, 1800], sizes: '(min-width:860px) 50vw, 92vw' })}</div></section>`;
export const process = () => `<section class="band"><div class="wrap"><h2>How we work</h2><ol class="steps">${steps.map(([n, t]) => `<li><h3>${n}</h3><p>${t}</p></li>`).join('')}</ol></div></section>`;
