// Menu on small screens.
const menu = document.querySelector('.menu'), top_ = document.querySelector('.top');
const setMenu = open => { menu.setAttribute('aria-expanded', open); top_.classList.toggle('open', open); };
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
addEventListener('keydown', e => { if (e.key === 'Escape' && top_.classList.contains('open')) { setMenu(false); menu.focus(); } });

// The logo that joins as you scroll. Without motion, the finished picture is shown instead.
const story = document.getElementById('story');
if (story && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const canvas = story.querySelector('canvas'), ctx = canvas.getContext('2d'), n = +canvas.dataset.frames, words = [...story.querySelectorAll('.words > div')], frames = [];
  let queued = false, drawn = -1;
  const draw = () => {
    queued = false;
    const box = story.getBoundingClientRect(), p = Math.min(1, Math.max(0, -box.top / (box.height - innerHeight)));
    words.forEach((w, i) => w.classList.toggle('on', i === Math.min(2, Math.floor(p * 3))));
    let i = Math.round(Math.min(1, p / 0.8) * (n - 1));
    while (i > 0 && !frames[i]?.ready) i--;            // nearest frame that has arrived
    if (i === drawn || !frames[i]?.ready) return;
    drawn = i; ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.drawImage(frames[i], 0, 0, canvas.width, canvas.height);
  };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  const start = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    start.disconnect();
    for (let i = 0; i < n; i++) { const f = new Image(); f.onload = () => { f.ready = true; story.classList.add('live'); ask(); }; f.src = `/assets/seq/${String(i).padStart(2, '0')}.webp`; frames.push(f); }
  }, { rootMargin: '100% 0px' });
  story.classList.add('scrub'); start.observe(story);
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); ask();
}

// Contact form: prepares an email, or a GitHub issue while no email address is set.
const form = document.getElementById('contact');
if (form) {
  const wanted = new URLSearchParams(location.search).get('topic');
  if (wanted && [...form.topic.options].some(o => o.value === wanted)) form.topic.value = wanted;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(form)), title = `${v.topic}: ${v.company || v.name}`, text = `${v.message}\n\n${v.name}${v.company ? `\n${v.company}` : ''}`;
    const q = o => Object.entries(o).map(([k, x]) => `${k}=${encodeURIComponent(x)}`).join('&');
    location.href = form.dataset.email ? `mailto:${form.dataset.email}?${q({ subject: title, body: text })}` : `${form.dataset.issues}?${q({ title, body: text })}`;
  });
}
