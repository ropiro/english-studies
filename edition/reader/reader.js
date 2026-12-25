(() => {
  'use strict';
  const all = selector => Array.from(document.querySelectorAll(selector));
  const one = selector => document.querySelector(selector);
  const articles = all('main article');
  const contents = one('#contents');
  const links = all('#contents a');
  const menu = one('.menu');
  const top = one('header');
  const volume = document.body.dataset.volume;
  const key = 'english-studies:reader:2:' + volume;
  const baseTitle = document.title;
  const narrow = matchMedia('(max-width: 62rem)');
  const get = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const set = (k,v) => { try { localStorage.setItem(k,v); } catch {} };
  const sizeKey = 'english-studies:reader:2:type';
  let size = 0;
  function setSize(value) {
    size = Math.max(-2, Math.min(5, Number.isFinite(value) ? value : 0));
    document.documentElement.style.setProperty('--reading-size', (1.22 + size * .10) + 'rem');
    for (const button of all('[data-size]')) button.disabled = Number(button.dataset.size) < 0 ? size === -2 : size === 5;
  }
  setSize(Number(get(sizeKey)));
  for (const button of all('[data-size]')) button.addEventListener('click', () => {
    setSize(size + Number(button.dataset.size));
    set(sizeKey,String(size));
  });

  function toggle(open) {
    menu.setAttribute('aria-expanded',String(open));
    contents.classList.toggle('open',open);
    one('main').inert = open;
    if (open) one('#contents [aria-current]')?.focus({preventScroll:true});
    revealLink();
  }
  function revealLink() {
    const link = one('#contents [aria-current]');
    if (!link || !contents.clientHeight) return;
    const rect = link.getBoundingClientRect(), box = contents.getBoundingClientRect();
    if (rect.top < box.top || rect.bottom > box.bottom)
      contents.scrollTop += rect.top - box.top - box.height / 3;
  }
  menu.addEventListener('click', () => toggle(!contents.classList.contains('open')));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && contents.classList.contains('open')) {
      toggle(false);
      menu.focus();
    }
  });
  document.addEventListener('click', e => {
    if (!contents.contains(e.target) && !menu.contains(e.target)) toggle(false);
  });
  contents.addEventListener('click', e => {
    if (!e.target.closest('a')) return;
    toggle(false);
    if (e.target.closest('a').hash === location.hash) show(false);
  });
  narrow.addEventListener('change', () => toggle(false));

  let current;
  function save() {
    if (!current) return;
    set(key, JSON.stringify({id: current.id, y: Math.max(0, scrollY)}));
  }
  function show(initial) {
    let saved = {};
    if (initial) {
      try { saved = JSON.parse(get(key)) || {}; } catch {}
    }
    const target = location.hash.slice(1) || saved.id;
    const active = articles.find(a => a.id === target) || articles[0];
    current = active;
    if (initial && location.hash !== '#' + active.id) {
      // Keep Back on the restored chapter, even when the incoming URL was bare.
      try { history.replaceState(null, '', '#' + active.id); } catch {}
    }
    for (const article of articles) article.hidden = article !== active;
    for (const a of links) {
      if (a.hash.slice(1) === active.id) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    }
    document.title = active.dataset.title + ' · ' + baseTitle;
    toggle(false);
    if (!initial) active.querySelector('h1').focus({preventScroll:true});
    const y = saved.id === active.id && Number.isFinite(saved.y) ? saved.y : 0;
    window.scrollTo(0,y);
    if (y) document.fonts.ready.then(() => {
      if (active === current && Math.abs(scrollY - y) < 3) window.scrollTo(0,y);
    });
  }
  function headerHeight() {
    document.documentElement.style.setProperty('--mast', top.offsetHeight + 'px');
  }
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  document.documentElement.classList.add('reader');
  headerHeight();
  if ('ResizeObserver' in window) new ResizeObserver(headerHeight).observe(top);
  window.addEventListener('hashchange', () => {
    if (location.hash === '#reading') {
      toggle(false);
      current.querySelector('h1').focus();
      return;
    }
    show(false);
  });
  one('.skip').addEventListener('click', e => {
    e.preventDefault();
    toggle(false);
    current.querySelector('h1').focus();
  });
  window.addEventListener('pagehide', save);
  window.addEventListener('pageshow', event => { if (event.persisted) toggle(false); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
  one('[data-switch]').addEventListener('click', save);
  show(true);
})();
