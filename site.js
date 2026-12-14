// grishchenko.org: views, motion and the Research controls. The page is complete without this file:
// with no script, all three views are shown one after another.
{
  const root = document.documentElement;
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => mq.matches;
  if (!still()) root.classList.add('motion');
  mq.addEventListener?.('change', () => {
    root.classList.toggle('motion', !still());
    if (still()) { document.querySelectorAll('.rise,.tl,h1.hl').forEach(el => el.classList.add('in')); document.querySelectorAll('#chat .msg').forEach(m => m.style.display = ''); }
  });

  const VIEWS = ['home', 'research', 'cv'];
  const RETIRED = ['writing', 'essay', 'lab'];          // removed sections (2026-11-27) land on Home
  const HOME_ANCHORS = ['work', 'about', 'experience'];  // sections inside Home
  const views = Object.fromEntries(VIEWS.map(v => [v, document.getElementById(v)]));
  let current = null, busy = false;

  function parse(hash) {
    const h = (hash || '').replace(/^#/, '').split('/')[0];
    if (VIEWS.includes(h)) return { view: h };
    if (HOME_ANCHORS.includes(h)) return { view: 'home', anchor: h };
    if (RETIRED.includes(h) || !h) return { view: 'home' };
    return { view: 'home' };
  }

  function show(view, anchor, focus) {
    VIEWS.forEach(v => views[v].classList.toggle('on', v === view));
    document.querySelectorAll('[data-view]').forEach(a =>
      a.dataset.view === view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    document.title = view === 'cv' ? 'CV — Dmitry Grishchenko'
      : view === 'research' ? 'Research — Dmitry Grishchenko' : 'Dmitry Grishchenko — SRE & AI engineer';
    current = view;
    if (anchor) document.getElementById(anchor)?.scrollIntoView({ block: 'start' });
    else scrollTo(0, 0);
    if (focus && !anchor) document.getElementById('h-' + view)?.focus({ preventScroll: true });
    observe();
    if (view === 'home') playHero();
  }

  // Seven strips in the portrait's colours cross the page, the view swaps under them, they leave.
  const COLORS = ['#14233B', '#14233B', '#14233B', '#1B1712', '#1B1712', '#F0357F', '#2EA6E6'];
  const rnd = (a, b) => a + Math.random() * (b - a);
  // Thin, translucent bands at scattered heights cross the page while the content dips out and back:
  // a glitch passing over the page, not a curtain over it.
  function strips(swap) {
    const box = document.getElementById('strips'), main = document.getElementById('main');
    const order = COLORS.slice().sort(() => Math.random() - .5);
    box.innerHTML = order.map((c, i) => {
      const h = rnd(2.5, 7), top = (i / order.length) * 92 + rnd(0, 6);
      return `<i style="background:${c};top:${top.toFixed(1)}%;height:${h.toFixed(1)}%"></i>`;
    }).join('');
    box.style.top = Math.max(0, document.querySelector('header').getBoundingClientRect().bottom + 8) + 'px';  // the header stays
    box.hidden = false;
    const s = [...box.children];
    const ease = 'cubic-bezier(.77,0,.175,1)';
    const sweep = s.map(el => el.animate(
      [{ transform: 'translateX(-101%)' }, { transform: 'translateX(101%)' }],
      { duration: rnd(380, 480), delay: rnd(0, 90), easing: ease, fill: 'both' }).finished);
    const dip = main.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, easing: 'ease-out', fill: 'forwards' }).finished;
    return dip.then(() => {
      swap();
      return main.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }],
        { duration: 240, easing: 'cubic-bezier(.23,1,.32,1)' }).finished;
    }).then(() => Promise.all(sweep)).finally(() => {
      main.getAnimations().forEach(a => a.cancel());
      box.hidden = true; box.innerHTML = '';
    });
  }

  async function route(e) {
    const { view, anchor } = parse(location.hash);
    if (view === current) { if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: still() ? 'auto' : 'smooth', block: 'start' }); return; }
    if (busy) return;                      // the sweep in flight re-reads the hash when it ends
    if (still() || !current || !e || !pointer) { show(view, anchor, !!e); return; }
    busy = true;
    try { await strips(() => { const r = parse(location.hash); show(r.view, r.anchor, true); }); }
    finally { busy = false; }
    const r = parse(location.hash);
    if (r.view !== current) show(r.view, r.anchor, true);
  }
  // strips only for pointer navigation; keyboard and history moves swap at once
  let pointer = false;
  addEventListener('pointerdown', () => { pointer = true; }, true);
  addEventListener('keydown', () => { pointer = false; }, true);
  addEventListener('hashchange', route);
  document.querySelector('.skip')?.addEventListener('click', ev => { ev.preventDefault(); document.getElementById('main').focus(); });

  // ---------- Home: portrait assembles once from horizontal strips, like the picture itself ----------
  const portrait = document.getElementById('portrait');
  const pimg = document.getElementById('portrait-img');
  let heroPlayed = false;
  function glitchPortrait() {
    const h = portrait.clientHeight, N = 14, src = pimg.currentSrc || pimg.src;
    const wrap = document.createElement('div'); wrap.className = 'slices'; wrap.setAttribute('aria-hidden', 'true');
    wrap.innerHTML = Array.from({ length: N }, (_, i) =>
      `<div style="top:${(i * h / N).toFixed(1)}px;height:${(h / N + .8).toFixed(1)}px"><img src="${src}" alt="" style="top:${(-i * h / N).toFixed(1)}px;height:${h}px"></div>`).join('')
      + Array.from({ length: 5 }, () => '<i class="flash"></i>').join('');
    portrait.appendChild(wrap);
    pimg.style.visibility = 'hidden';
    const anims = [...wrap.querySelectorAll('div')].map(d => {
      const x = rnd(-80, 80);
      return d.animate([{ transform: `translateX(${x}px)`, opacity: .2 }, { transform: `translateX(${-x * .3}px)`, opacity: 1, offset: .6 }, { transform: 'none', opacity: 1 }],
        { duration: rnd(520, 820), delay: rnd(0, 260), easing: 'steps(6,end)', fill: 'backwards' }).finished;
    });
    wrap.querySelectorAll('.flash').forEach(b => {
      b.style.background = Math.random() < .5 ? 'var(--pink)' : 'var(--cyan)';
      b.style.top = rnd(8, 92) + '%'; b.style.left = rnd(15, 60) + '%'; b.style.width = rnd(12, 40) + '%';
      b.animate([{ opacity: 0, transform: 'translateX(-24px)' }, { opacity: .9, transform: 'none' }, { opacity: 0, transform: 'translateX(32px)' }],
        { duration: rnd(220, 380), delay: rnd(0, 520), easing: 'steps(3,end)' });
    });
    Promise.all(anims).finally(() => { pimg.style.visibility = ''; wrap.remove(); });
  }
  function playHero() {
    const h1 = document.getElementById('h-home');
    if (still()) { h1.classList.add('in'); return; }
    if (heroPlayed) return;
    heroPlayed = true;
    requestAnimationFrame(() => h1.classList.add('in'));
    // assemble when the portrait is actually on screen: on a phone it sits below the text
    const go = () => {
      if (!portrait.clientHeight) return;
      const r = portrait.getBoundingClientRect();
      if (r.top < innerHeight * .75 || !('IntersectionObserver' in window)) { glitchPortrait(); return; }
      portrait.classList.add('wait');
      const pio = new IntersectionObserver(es => {
        if (!es.some(x => x.isIntersecting)) return;
        pio.disconnect(); portrait.classList.remove('wait'); glitchPortrait();
      }, { threshold: .35 });
      pio.observe(portrait);
    };
    pimg.complete ? go() : pimg.addEventListener('load', go, { once: true });
  }

  // ---------- reveal on scroll: once per element ----------
  var io;
  function observe() {
    const els = document.querySelectorAll('.view.on .rise:not(.in), .view.on .tl:not(.in)');
    if (still() || !('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('in')); return; }
    io ||= new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in'); io.unobserve(en.target);
      if (en.target.closest('.phone') && en.target.querySelector('#chat')) playChat();
    }), { rootMargin: '0px 0px -8% 0px', threshold: .12 });
    els.forEach(el => io.observe(el));
  }

  // ---------- coach chat: plays once when it comes into view, then stays ----------
  var chat = document.getElementById('chat'), chatPlayed = false;
  if (chat && !still() && 'IntersectionObserver' in window) chat.querySelectorAll('.msg').forEach(m => m.style.display = 'none');
  function playChat() {
    if (chatPlayed || !chat) return; chatPlayed = true;
    if (still()) { chat.querySelectorAll('.msg').forEach(m => m.style.display = ''); return; }
    const msgs = [...chat.querySelectorAll('.msg')], typing = chat.querySelector('.typing');
    let t = 400;
    msgs.forEach(m => {
      if (!m.classList.contains('me')) {
        setTimeout(() => { typing.style.display = 'flex'; }, t); t += 900;
      }
      setTimeout(() => {
        typing.style.display = 'none'; m.style.display = '';
        m.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' });
      }, t);
      t += m.classList.contains('me') ? 900 : 1100;
    });
  }
  if (chat && !('IntersectionObserver' in window)) chat.querySelectorAll('.msg').forEach(m => m.style.display = '');

  // ---------- Research: tabs and topic filter ----------
  const tabs = [...document.querySelectorAll('[role=tab]')];
  tabs.forEach(t => t.addEventListener('click', () => select(t)));
  tabs.forEach((t, i) => t.addEventListener('keydown', e => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (d) { e.preventDefault(); const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); select(n); }
  }));
  function select(tab) {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  }
  select(tabs.find(t => t.getAttribute('aria-selected') === 'true') || tabs[0]);
  const topics = [...document.querySelectorAll('.topics button')];
  topics.forEach(b => b.addEventListener('click', () => {
    topics.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    const t = b.dataset.topic;
    document.querySelectorAll('#p-papers .plist > li').forEach(li => {
      li.hidden = !(t === 'all' || li.dataset.topic.split(' · ').includes(t));
    });
    const n = document.querySelectorAll('#p-papers .plist > li:not([hidden])').length;
    document.getElementById('papers-count').textContent = n + (n === 1 ? ' record' : ' records');
  }));

  document.getElementById('print')?.addEventListener('click', () => print());

  route(null);
}
