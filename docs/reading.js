'use strict';
const reading=(()=>{
  const host=document.getElementById('reading');
  const sheets=document.getElementById('sheets');
  let active, observer, sound, playing, sequence, sections=[];
  const compact=matchMedia('(max-width:930px)');
  const title=document.title;
  const preference='english.reading.sidebar.hidden';
  const aliases=JSON.parse(host.dataset.aliases);
  const bookmark='english.reading.last-section'+(document.getElementById('back')?'.special':'');
  const position=document.getElementById('last-read');
  let saved=null;
  function showBookmark(node){
    if(!position||!node||!host.contains(node)||!node.matches('.edition,.passage,.passage h4[id]'))return;
    const chapter=node.closest('.edition');
    const label=node.matches('h4')?node.textContent:node.querySelector('h2,h3').textContent;
    const link=position.querySelector('a');
    link.href='#'+node.id;
    link.textContent=label+' →';
    position.querySelector('span').textContent='Продолжить · '+(chapter.dataset.kind==='read'?'Теория':'Разборы');
    position.hidden=node.id==='read-english';
  }
  try{
    saved=localStorage.getItem(bookmark);
    if(saved)showBookmark(document.getElementById(saved)||document.getElementById(aliases[saved]));
  }catch{}
  function remember(node){
    if(node.id===saved)return;
    saved=node.id;
    try{localStorage.setItem(bookmark,saved);}catch{}
    showBookmark(node);
  }
  let collapsed=false;
  try {collapsed=localStorage.getItem(preference)==='yes';} catch {}
  function fit(){
    if(!active)return;
    const nav=active.querySelector('.contents');
    const toggle=active.querySelector('.toc-toggle');
    const hidden=collapsed&&!compact.matches;
    active.classList.toggle('reading-alone',hidden);
    nav.hidden=hidden;
    nav.open=!collapsed&&!compact.matches;
    toggle.textContent=hidden?'Показать оглавление':'Скрыть оглавление';
    toggle.setAttribute('aria-expanded',String(!hidden));
  }
  function toggleSidebar(){
    const lines=Array.from(active.querySelectorAll('.essay h2,.reading-block:not([hidden]) :is(h3,h4,p,table,figure,li)'));
    const baseline=host.querySelector('.edition:not([hidden]) .chapters-nav').getBoundingClientRect().top+56;
    const ref=lines.find(el=>el.getBoundingClientRect().bottom>=baseline);
    const before=ref?.getBoundingClientRect().top;
    const reading=window.scrollY>64;
    collapsed=!collapsed;
    try{localStorage.setItem(preference,collapsed?'yes':'no');}catch{}
    fit();
    if(ref&&reading)window.scrollBy(0,ref.getBoundingClientRect().top-before);
    mark();
  }
  compact.addEventListener('change',fit);
  function mark() {
    if (!active || host.hidden) return;

    const top=Math.ceil(parseFloat(getComputedStyle(active).scrollMarginTop))+10;
    const visible=sections.filter(section=>section.getBoundingClientRect().top<=top);
    const target=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4 ? sections.at(-1) : visible.at(-1);
    remember(target||(active.querySelector('.reading-block')===sections[0].closest('.reading-block')?active:sections[0]));
    const prev=active.querySelector('[aria-current="location"]');
    const current=visible.findLast(el=>el.matches('.passage,[data-major]'));
    const next=current&&active.querySelector('a[href="#'+current.id+'"]');
    if(prev===next)return;
    prev?.removeAttribute('aria-current');
    next?.setAttribute('aria-current','location');
    if(next&&!compact.matches&&!collapsed){
      const nav=next.closest('nav'), rect=next.getBoundingClientRect();
      if(rect.top<nav.getBoundingClientRect().top||rect.bottom>nav.getBoundingClientRect().bottom) nav.scrollTop+=rect.top-nav.getBoundingClientRect().top-nav.clientHeight/2;
    }
  }
  function stop(){
    if(sound){
      sound.onended=null;
      sound.pause();
      sound=null;
    }
    if(playing){
      playing.querySelector('.play-text').textContent='Слушать';
      playing.setAttribute('aria-pressed','false');
      playing=null;
    }
    if(sequence)sequence.textContent='Слушать подряд';
    sequence=null;
  }
  function play(button,all=null){
    const same=playing===button;
    stop();
    if(same&&!all)return;
    sequence=all;
    if(all)all.textContent='Остановить';
    playing=button;
    const group=button.closest('figure');
    const status=group.querySelector('.audio-status');
    status.textContent='';
    sound=new Audio(button.dataset.sound);
    const current=sound;
    button.setAttribute('aria-pressed','true');
    button.querySelector('.play-text').textContent='Стоп';
    const list=Array.from(group.querySelectorAll('.play:not([hidden])'));
    const next=list[list.indexOf(button)+1];
    sound.onended=()=>{
      if(all&&next)setTimeout(()=>{if(sound===current)play(next,all);},560);
      else stop();
    };
    sound.play().catch(()=>{
      if(sound!==current)return;
      stop();
      status.textContent='Запись не воспроизвелась. ';
      const a=document.createElement('a');
      a.href=button.dataset.sound;
      a.textContent='Открыть MP3';
      status.append(a);
    });
  }
  host.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!button)return;
    if(button.matches('.toc-toggle'))return toggleSidebar();
    const box=button.closest('figure');
    if(button.hasAttribute('data-voice')){
      stop();
      box.querySelector('.audio-status').textContent='';
      box.querySelectorAll('[data-voice]').forEach(x=>x.setAttribute('aria-pressed',String(x===button)));
      box.querySelectorAll('[data-accent]').forEach(x=>x.hidden=x.dataset.accent!==button.dataset.voice);
    }else if(button.hasAttribute('data-variant')){
      box.querySelectorAll('[data-variant]').forEach(x=>x.setAttribute('aria-pressed',String(x===button)));
      box.querySelectorAll('.variant').forEach(x=>x.hidden=x.id!==button.getAttribute('aria-controls'));
    }else if(button.matches('.play'))play(button);
    else if(button.matches('.listen-all')) {
      if(sequence===button)stop();
      else play(box.querySelector('.play:not([hidden])'),button);
    }else if(button.matches('.reveal')){
      const hidden=box.classList.toggle('blind');
      button.setAttribute('aria-pressed',String(hidden));
      button.textContent=hidden?'Показать текст':'Скрыть текст';
      box.querySelectorAll('.transcript').forEach(el=>el.hidden=hidden);
    }
  });
  window.addEventListener('pagehide',stop);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&active&&compact.matches){
    const details=active.querySelector('.contents');
    if(details.open){details.open=false;details.querySelector('summary').focus({preventScroll:true});}
  }});
  document.addEventListener('click',e=>{if(active&&compact.matches&&!e.target.closest('.contents'))active.querySelector('.contents').open=false;});
  function open(target,focus){
    stop();
    observer?.disconnect();
    const edition=target?.closest('.edition');
    if(active!==edition&&active)active.hidden=true;
    active=edition;
    host.hidden=!active;
    sheets.hidden=Boolean(active);
    if(!active){document.title=title;return false;}
    active.hidden=false;
    const block=target.closest('.reading-block')||active.querySelector('.reading-block');
    for(const item of active.querySelectorAll('.reading-block'))item.hidden=item!==block;
    sections=Array.from(block.querySelectorAll('.passage,.passage h4[id]'));
    document.title=active.querySelector('h2').textContent+(active.dataset.kind==='analysis'?' · Разборы':'')+' · English';
    fit();
    const section=target.closest('.passage h4[id],.passage');
    if(section)section.scrollIntoView({block:'start'});
    else window.scrollTo(0,0);
    if(focus)(section?.matches('h4')?section:section?.querySelector('h3')||active.querySelector('h2')).focus({preventScroll:true});
    if(typeof IntersectionObserver!=='undefined'){
      observer=new IntersectionObserver(mark,{rootMargin:'-20% 0px -65% 0px'});
      block.querySelectorAll('.passage').forEach(s=>observer.observe(s));
    }
    mark();
    return true;
  }
  let frame=0;
  addEventListener('scroll',()=>{if(active&&!frame)frame=requestAnimationFrame(()=>{frame=0;mark()})},{passive:true});
  return {open,stop,part:()=>active?.dataset.part,resolve:hash=>Object.hasOwn(aliases,hash)?document.getElementById(aliases[hash]):null,shown:()=>Boolean(active), search:on=>{
    stop();host.hidden=on||!active;
    sheets.hidden=on||Boolean(active);
  }};
})();
