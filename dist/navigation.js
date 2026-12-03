/* Browser history for the main workspace. Study data stays in its own stores. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory;
  else root.FysiikkaNavigation = {create: options => factory(root, options)};
})(typeof window !== 'undefined' ? window : globalThis, function (win, options) {
  'use strict';
  const key = 'fysiikkaNavigation';
  const hash = () => win.location.hash || '#library';
  const copy = value => JSON.parse(JSON.stringify(value));
  let current, started = false, duringClick = false, restoring = false, revision = 0, lastWrite = 0;
  const recent = new Map();
  const isRoute = options.isRoute || (value => /^#(?:library|course|study|saved|formulas|resources|exam-practice|exam-analysis|exam-focus|exam-topic|cross-revision)(?:\/|$)/.test(value));
  const sameTopic = (a, b) => {
    const x = a.split('/'), y = b.split('/');
    const length = x[0] === '#applications' ? 2 : 3;
    return ['#course', '#applications'].includes(x[0]) && x[0] === y[0] && x.length >= length && y.length >= length && x.slice(0, length).join('/') === y.slice(0, length).join('/');
  };
  const entry = previous => ({id: win.crypto.randomUUID(), hash: hash(), previous, snapshot: null});
  function write() {
    lastWrite = Date.now();
    recent.set(current.id, current);
    if (recent.size > 100) recent.delete(recent.keys().next().value);
    win.history.replaceState({...win.history.state, [key]: current}, '', win.location.href);
  }
  function remember(persist = true) {
    if (!started || restoring || current.hash !== hash()) return;
    current.snapshot = {
      x: win.scrollX, y: win.scrollY,
      panels: [...win.document.querySelectorAll('#topic-menu, .brief-contents, .side-scroll')].map(el => ({selector: el.id ? '#'+el.id : el.classList.contains('side-scroll') ? '.side-scroll' : '.brief-contents', top: el.scrollTop})),
      details: [...win.document.querySelectorAll('[data-cross-details]')].map(el => ({key:el.dataset.crossDetails, open:el.open})),
      view: copy(options.capture())
    };
    recent.set(current.id, current);
    if (persist || Date.now() - lastWrite > 500) write();
  }
  function show() {
    const snapshot = current.snapshot, version = ++revision;
    restoring = true;
    if (snapshot) options.restore(copy(snapshot.view));
    options.change({restoring: !!snapshot});
    const finish = () => {
      if (version !== revision) return;
      if (snapshot) {
        for (const detail of snapshot.details || []) {
          const el = [...win.document.querySelectorAll('[data-cross-details]')].find(el => el.dataset.crossDetails === detail.key);
          if (el) el.open = detail.open;
        }
        for (const panel of snapshot.panels) {
          const el = win.document.querySelector(panel.selector);
          if (el) el.scrollTop = panel.top;
        }
        win.scrollTo(snapshot.x, snapshot.y);
      }
      restoring = false;
      remember();
    };
    // Text metrics must settle before restoring a long lesson's scroll position.
    Promise.resolve(win.document.fonts?.ready).then(() => win.requestAnimationFrame(finish));
  }
  function go(destination, replace = false) {
    if (!isRoute(destination) || destination === hash()) return;
    if (!duringClick) remember();
    const previous = current;
    current = {...entry(previous.id), hash: destination};
    if (replace || sameTopic(previous.hash, destination)) {
      current.id = previous.id;
      current.previous = previous.previous;
      win.history.replaceState({...win.history.state, [key]: current}, '', destination);
    } else win.history.pushState({[key]: current}, '', destination);
    show();
  }
  function back(fallback) {
    if (!duringClick) remember();
    if (current.previous) win.history.back();
    else go(fallback, true);
  }
  function changed() {
    const saved = win.history.state?.[key];
    if (saved?.id === current.id && saved.hash === current.hash && hash() === current.hash) return;
    // Hashes entered in the address bar still work, as do older untracked links.
    current = saved?.hash === hash() ? copy(recent.get(saved.id) || saved) : entry(current.id);
    write();
    show();
  }
  function start() {
    if (started) return;
    started = true;
    win.history.scrollRestoration = 'manual';
    const saved = win.history.state?.[key];
    current = saved?.hash === hash() ? copy(saved) : entry(null);
    write();
    // Save before exam-link handlers change the destination's filters.
    win.document.addEventListener('click', () => {
      remember();
      const id = current.id;
      duringClick = true;
      win.queueMicrotask(() => { duringClick = false; if (current.id === id) remember(); });
    }, true);
    win.document.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest('a[href]');
      if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
      const url = new URL(link.href, win.location.href);
      if (url.origin !== win.location.origin || url.pathname !== win.location.pathname || url.search !== win.location.search || !isRoute(url.hash)) return;
      event.preventDefault();
      if (link.hasAttribute('data-navigation-back')) back(url.hash);
      else go(url.hash);
    });
    for (const type of ['input', 'change', 'submit', 'toggle']) {
      win.document.addEventListener(type, () => {
        const id = current.id;
        win.queueMicrotask(() => { if (current.id === id) remember(); });
      }, true);
    }
    win.addEventListener('scroll', () => remember(false), {capture: true, passive: true});
    win.addEventListener('pagehide', () => remember());
    win.addEventListener('popstate', changed);
    win.addEventListener('hashchange', changed);
    show();
  }
  return {start, go, back, remember};
});
