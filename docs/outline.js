(() => {
  'use strict';
  const one = q => document.querySelector(q);
  const many = q => Array.from(document.querySelectorAll(q));
  const parts = many('.part'), chapters = many('.chapter');
  const dialog = one('dialog'), open = one('#open'), toggle = one('#toggle');
  const rail = one('.rail'), bar = one('.bar'), header = one('header');
  const mainLinks = Array.from(rail.querySelectorAll('a'));
  const mobile = matchMedia('(max-width:54rem)');
  one('#mobile-index').append(rail.querySelector('.sections').cloneNode(true));
  const links = Array.from(dialog.querySelectorAll('a'));
  let active = -1;
  let frame = 0;
  let limit = 0;

  function position() {
    frame = 0;
    const edge = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    let n = 0;
    for (let i=1; i<parts.length; i++) {
      if (parts[i].getBoundingClientRect().top > limit + 45) break;
      n = i;
    }
    if (edge) n = parts.length - 1;
    if (n === active) return;
    for (const list of [mainLinks,links]) {
      list[active]?.removeAttribute('aria-current');
      list[n].setAttribute('aria-current','location');
    }
    active=n;
    if (mobile.matches) return;
    const rect=mainLinks[n].getBoundingClientRect(), box=rail.getBoundingClientRect();
    if (rect.top<box.top || rect.bottom>box.bottom)
      rail.scrollTop += rect.top - box.top - box.height / 3;
  }
  function schedule() {
    if (!frame) frame=requestAnimationFrame(position);
  }
  function measure(){
    const height=header.getBoundingClientRect().height;
    // The title can wrap when text is enlarged.
    document.documentElement.style.setProperty('--measured',height+'px');
    limit=height + (mobile.matches ? bar.offsetHeight : 0);
    schedule();
  }
  function label(){
    toggle.textContent=chapters.some(c=>c.open) ? 'Свернуть все' : 'Развернуть все';
    schedule();
  }
  open.hidden = toggle.hidden = false;
  toggle.addEventListener('click',()=>{
    const expand=!chapters.some(c=>c.open);
    // On small screens the button remains visible throughout the outline.
    // Keep the chapter being read in view when preceding chapters change height.
    const anchor = chapters.find(c=>c.getBoundingClientRect().bottom > limit);
    const top = anchor?.getBoundingClientRect().top;
    for(const c of chapters) c.open=expand;
    if (anchor && mobile.matches)
      window.scrollTo(0,anchor.offsetTop - Math.max(top,limit+4));
    label();
  });
  for (const c of chapters) c.addEventListener('toggle',label);
  open.addEventListener('click',()=>{
    dialog.showModal();
    const link=links[active] || links[0];
    dialog.scrollTop = Math.max(0, link.offsetTop - dialog.clientHeight / 3);
    link.focus({preventScroll:true});
  });
  function go(event) {
    const link=event.target.closest('a');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target=document.getElementById(link.hash.slice(1));
    if(!target) return;
    event.preventDefault();
    if(dialog.open) dialog.close();
    if (location.hash!==link.hash) history.pushState(null,'',link.hash);
    target.querySelector('h2').focus({preventScroll:true});
    target.scrollIntoView();
    schedule();
  }
  rail.addEventListener('click',go);
  dialog.addEventListener('click',go);
  mobile.addEventListener('change',()=>{
    if(dialog.open)dialog.close();
    measure();
  });
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',measure);
  function openChapter() {
    const element = document.getElementById(location.hash.slice(1));
    if (element?.matches('.chapter')) element.open = true;
    schedule();
  }
  window.addEventListener('hashchange',openChapter);
  if('ResizeObserver' in window) {
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    observer.observe(bar);
  }
  measure();
  openChapter();
  document.fonts.ready.then(measure);
})();
