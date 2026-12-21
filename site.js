// grishchenko.org: views, motion and the Research controls. The page is complete without this file:
// with no script, all views are shown one after another.
{
  const root = document.documentElement;
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => mq.matches;
  if (!still()) root.classList.add('motion');
  mq.addEventListener?.('change', () => {
    root.classList.toggle('motion', !still());
    lens?.still(still()); follow();
    if (!still()) return;
    document.querySelectorAll('.rise').forEach(el => el.classList.add('in'));
    document.getElementById('strips').getAnimations({ subtree: true }).forEach(a => a.finish());
    endChat(); arrive();
  });

  const STORIES = ['engineer', 'researcher', 'powerlifter'];
  const VIEWS = ['home', ...STORIES, 'research', 'cv'];
  const MOVED = { optimizer: ['researcher'], work: ['powerlifter', 'work'], about: ['engineer'], experience: ['engineer'] };  // anchors of the old Home; any other hash lands on Home
  const views = Object.fromEntries(VIEWS.map(v => [v, document.getElementById(v)]));
  const onStage = v => v === 'home' || STORIES.includes(v);   // views that share the 3D scene
  const lock = on => { views.home.inert = document.querySelector('header').inert = on; };   // during a flight
  let current = null, busy = false, lens = null, trip = 0, swapping = false, story = null;   // story: the last one opened or headed for

  function parse(hash) {
    const h = (hash || '').replace(/^#/, '').split('/')[0];
    if (VIEWS.includes(h)) return { view: h };
    const [view, anchor] = Object.hasOwn(MOVED, h) ? MOVED[h] : ['home'];
    return { view, anchor };
  }

  const card = () => story && document.querySelector(`.node[data-area=${story}]`);
  function toAnchor(anchor, behavior = 'auto') {
    const spot = anchor && document.getElementById(anchor);
    if (spot) { spot.tabIndex = -1; spot.scrollIntoView({ behavior, block: 'start' }); }
    return spot;
  }

  // On a phone the picture scrolls away with the story: CSS does it where it can, and the scene stops drawing once it is out of sight.
  const stage = document.getElementById('stage'), narrow = matchMedia('(max-width:860px)');
  const byCss = !!window.CSS?.supports('(animation-timeline:scroll()) and (timeline-scope:--story)');
  function follow() {
    const y = narrow.matches && STORIES.includes(current) ? views[current].scrollTop : 0;
    stage.style.transform = y > 0 && (!byCss || still()) ? `translateY(${-y}px)` : '';   // reduced motion switches CSS animations off
    lens?.rest(y > 0 && y >= stage.clientHeight * .46);
  }
  STORIES.forEach(v => views[v].addEventListener('scroll', follow, { passive: true }));
  narrow.addEventListener?.('change', follow);

  function show(view, anchor, focus) {
    VIEWS.forEach(v => views[v].classList.toggle('on', v === view));
    root.dataset.at = view;
    root.classList.toggle('stage', onStage(view));
    document.querySelectorAll('[data-view]').forEach(a =>
      a.dataset.view === view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    const name = { engineer: 'Engineer', researcher: 'Researcher', powerlifter: 'Powerlifter', research: 'Research', cv: 'CV' }[view];
    document.title = name ? name + ' — Dmitry Grishchenko' : 'Dmitry Grishchenko — SRE & AI engineer';
    current = view;
    views[view].scrollTop = 0; scrollTo(0, 0);
    if (STORIES.includes(view)) story = view;
    const spot = toAnchor(anchor);
    follow();
    // back from a story: focus the card that opened it
    if (focus) ((view === 'home' && card()) || spot || document.getElementById('h-' + view))?.focus({ preventScroll: true });
    observe();
  }

  // Home <-> story moves are camera flights when the 3D scene is live; `trip` makes the latest click win.
  async function travel(view, anchor) {
    const id = ++trip;
    root.classList.remove('homing');
    const land = () => { swapping = false; root.classList.remove('fly'); lock(false); };
    if (view === 'home') {   // the cards are invisible until the camera is back, so they wait for it
      const was = views[current], left = current;
      land(); show('home'); views.home.inert = true; root.classList.add('homing');
      if (STORIES.includes(left) && !still()) {   // the text leaves, it does not blink out
        was.classList.add('on', 'off'); was.inert = true;
        setTimeout(() => { was.classList.remove('off'); was.inert = false; if (current !== left) was.classList.remove('on'); }, 200);
      }
      await lens.close();
      if (id === trip) { root.classList.remove('homing'); views.home.inert = false; card()?.focus({ preventScroll: true }); }
      return;
    }
    story = view;
    if (current === 'home' && !root.classList.contains('fly')) {
      root.classList.add('fly'); lock(true);
      await lens.open(view);
      if (id !== trip) return;
      land(); show(view, anchor, true);
    } else { swapping = true; await lens.swap(view, () => { if (id === trip) { land(); show(view, anchor, true); } }); }
  }

  // Everything under way ends now, on the view the URL names.
  function arrive() {
    const { view, anchor } = parse(location.hash), moving = view !== current, back = view === 'home' && views.home.inert;
    trip++; swapping = false; root.classList.remove('fly', 'homing'); lock(false);
    lens?.set(STORIES.includes(view) ? view : null);
    if (moving) show(view, anchor, true); else if (back) card()?.focus({ preventScroll: true });
  }

  // Seven strips in the portrait's colours cross the page, the view swaps under them, they leave.
  const COLORS = ['#4A1030', '#4A1030', '#C42848', '#1B1712', '#FF8A3D', '#F0357F', '#FFC46B'];
  const rnd = (a, b) => a + Math.random() * (b - a);
  // The view swaps at once; thin translucent bands pass over it as an accent (~220 ms). Nothing waits for them.
  function strips(swap) {
    swap();
    const box = document.getElementById('strips');
    const order = COLORS.slice().sort(() => Math.random() - .5);
    box.innerHTML = order.map((c, i) => {
      const h = rnd(2, 5), top = (i / order.length) * 92 + rnd(0, 6);
      return `<i style="background:${c};top:${top.toFixed(1)}%;height:${h.toFixed(1)}%"></i>`;
    }).join('');
    box.style.top = Math.max(0, document.querySelector('header').getBoundingClientRect().bottom + 8) + 'px';  // the header stays
    box.hidden = false;
    const sweep = [...box.children].map(el => el.animate(
      [{ transform: 'translateX(-101%)' }, { transform: 'translateX(101%)' }],
      { duration: rnd(180, 230), delay: rnd(0, 40), easing: 'cubic-bezier(.77,0,.175,1)', fill: 'both' }).finished);
    return Promise.all(sweep).finally(() => { box.hidden = true; box.innerHTML = ''; });
  }

  async function route(e) {
    const { view, anchor } = parse(location.hash);
    if (view === current && !root.classList.contains('fly')) {
      if (swapping) { trip++; swapping = false; lens?.cancel(); }   // back before the next story opened
      toAnchor(anchor, still() ? 'auto' : 'smooth')?.focus({ preventScroll: true });
      return;
    }
    if (lens && onStage(view) && onStage(current)) return travel(view, anchor);
    trip++; swapping = false; root.classList.remove('fly', 'homing'); lock(false);
    if (lens) lens.set(STORIES.includes(view) ? view : null);
    const samePlace = onStage(view) && onStage(current);
    if (busy || still() || !current || !e || !pointer || samePlace) {   // a click during a sweep swaps at once
      show(view, anchor, !!e); return; }
    busy = true;
    try { await strips(() => { const r = parse(location.hash); show(r.view, r.anchor, true); }); }
    finally { busy = false; }
  }
  // strips only for pointer navigation; keyboard and history moves swap at once
  let pointer = false;
  addEventListener('pointerdown', () => { pointer = true; }, true);
  addEventListener('keydown', () => { pointer = false; }, true);
  addEventListener('hashchange', route);
  document.querySelector('.skip')?.addEventListener('click', ev => { ev.preventDefault(); document.getElementById('main').focus(); });

  addEventListener('keydown', e => { if (e.key === 'Escape' && (STORIES.includes(current) || root.classList.contains('fly'))) location.hash = 'home'; });
  // a tap during a flight lands at once, and is not also a tap on what appears under the finger
  let tap = -1e9;
  addEventListener('pointerdown', () => { if (lens?.flying()) { lens.skip(); tap = performance.now(); } });
  addEventListener('click', e => { if (performance.now() - tap < 500 && !e.target.closest?.('header')) { tap = -1e9; e.preventDefault(); e.stopPropagation(); } }, true); // that one click only

  // ---------- the pictures on the cards play one small moment: once per visit of the pointer, the focus or the lens; it is always played to its end ----------
  const played = svg => Promise.allSettled(svg.getAnimations({ subtree: true }).map(a => a.finished));
  const moments = [...document.querySelectorAll('.node')].map(node => {
    const svg = node.querySelector('.art'); let over = false, ready = false;
    const end = async () => {
      node.classList.replace('play', 'bye'); ready = false;
      await played(svg); node.classList.remove('bye');
    };
    const start = async () => {
      if (still() || node.matches('.play,.bye')) return;
      node.classList.add('play'); await played(svg);
      ready = true; if (!over) end();
    };
    const enter = () => { over = true; start(); }, leave = () => { over = false; if (ready) end(); };
    node.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') enter(); }); node.addEventListener('pointerleave', leave);
    node.addEventListener('focus', () => { if (node.matches(':focus-visible')) enter(); }); node.addEventListener('blur', leave);
    node.addEventListener('lens', e => (e.detail ? enter : leave)());   // sent by lens.js: the pointer is on the lens that shows this room
    return start;
  });
  // nothing hovers on a touch screen: there each picture plays once, one after another
  if (matchMedia('(hover:none)').matches) moments.forEach((start, i) => setTimeout(() => { if (current === 'home' && !document.hidden) start(); }, 2200 + i * 4600));

  // ---------- the 3D scene: loaded after the page is usable; without it stories open next to a still picture ----------
  function loadLens() {
    if (navigator.connection?.saveData) return;
    const lost = () => {
      lens = window.__lens = null;
      root.classList.remove('gl'); views.home.style.opacity = ''; arrive();
    };
    import('./assets/lens/lens.js').then(m => m.start({
      canvas: document.getElementById('gl'), veil: document.getElementById('veil'), hub: views.home,
      nodes: [...document.querySelectorAll('.node')], base: 'assets/lens/', still: still(), fine: matchMedia('(pointer:fine)').matches, onLost: lost,
      first: STORIES.includes(current),   // a story is open already: its room comes before the portrait
    })).then(l => {
      lens = window.__lens = l; l.still(still()); l.set(STORIES.includes(current) ? current : null); follow();
      requestAnimationFrame(() => requestAnimationFrame(() => { if (lens === l) root.classList.add('gl'); }));
    })
      .catch(err => { console.warn('3D scene is off:', err.message); });
  }
  const idle = window.requestIdleCallback || (f => setTimeout(f, 200));
  if (document.readyState === 'complete') idle(loadLens); else addEventListener('load', () => idle(loadLens), { once: true });

  // ---------- reveal on scroll: once per element ----------
  var io;
  function observe() {
    const els = document.querySelectorAll('.view.on .rise:not(.in)');
    if (still() || !('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('in')); return; }
    io ||= new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in'); io.unobserve(en.target);
      if (en.target.closest('.phone') && en.target.querySelector('#chat')) playChat();
    }), { rootMargin: '0px 0px -8% 0px', threshold: .12 });
    els.forEach(el => io.observe(el));
  }

  // ---------- coach chat: plays once when it comes into view, then stays ----------
  var chat = document.getElementById('chat'), chatPlayed = false, chatTimers = [];
  if (chat && !still() && 'IntersectionObserver' in window) chat.querySelectorAll('.msg').forEach(m => m.style.display = 'none');
  function endChat() {
    if (!chat) return; chatPlayed = true; chatTimers.forEach(clearTimeout);
    chat.getAnimations({ subtree: true }).forEach(a => a.cancel());
    chat.querySelectorAll('.msg').forEach(m => m.style.display = ''); chat.querySelector('.typing').style.display = 'none';
  }
  function playChat() {
    if (chatPlayed || !chat) return; chatPlayed = true;
    if (still()) return endChat();
    const msgs = [...chat.querySelectorAll('.msg')], typing = chat.querySelector('.typing');
    let t = 400;
    msgs.forEach(m => {
      if (!m.classList.contains('me')) {
        chatTimers.push(setTimeout(() => { typing.style.display = 'flex'; }, t)); t += 900;
      }
      chatTimers.push(setTimeout(() => {
        typing.style.display = 'none'; m.style.display = '';
        m.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' });
      }, t));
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
