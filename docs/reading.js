'use strict';
const reading=(()=>{
  const host=document.getElementById('reading');
  const sheets=document.getElementById('sheets');
  let active, observer, sound, playing, sequence;
  const compact=matchMedia('(max-width:930px)');
  const title=document.title;
  function fit() {
    if(active)active.querySelector('.contents').open=!compact.matches;
  }
  compact.addEventListener('change',fit);
  function mark() {
    if (!active || host.hidden) return;
    const sections=Array.from(active.querySelectorAll('.passage'));
    const top=window.innerWidth<=930?165:112;
    const visible=sections.filter(section=>section.getBoundingClientRect().top<=top);
    const target=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4 ? sections.at(-1) : visible.at(-1);
    const prev=active.querySelector('[aria-current="location"]');
    const next=target&&active.querySelector('a[href="#'+target.id+'"]');
    if(prev===next)return;
    prev?.removeAttribute('aria-current');
    next?.setAttribute('aria-current','location');
    if(next&&!compact.matches){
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
    const list=Array.from(group.querySelectorAll('.play'));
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
  async function copyNotes(button){
    const section=button.closest('.passage');
    const dest=button.parentElement.querySelector('[role=status]');
    const clean=section.cloneNode(true);
    clean.querySelectorAll('h3,.note-tools,.cell-label').forEach(el=>el.remove());
    const text=Array.from(clean.children,el=>el.matches('table')?
      Array.from(el.rows,row=>Array.from(row.cells,cell=>cell.textContent).join(' — ')).join('\n'):
      el.matches('ul')?Array.from(el.children,li=>'• '+li.textContent).join('\n'):el.textContent).join('\n\n');
    try{
      await navigator.clipboard.writeText(active.querySelector('h2').textContent+'\n\n'+text);
      dest.textContent='Конспект скопирован.';
    }catch{
      const range=document.createRange(),selection=getSelection();
      range.setStartAfter(button.parentElement);
      range.setEndAfter(section.lastElementChild);
      selection.removeAllRanges();
      selection.addRange(range);
      dest.textContent='Текст выделен. Выберите «Копировать».';
    }
  }
  host.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!button)return;
    const box=button.closest('figure');
    if(button.hasAttribute('data-variant')){
      box.querySelectorAll('[data-variant]').forEach(x=>x.setAttribute('aria-pressed',String(x===button)));
      box.querySelectorAll('.variant').forEach(x=>x.hidden=x.id!==button.getAttribute('aria-controls'));
    }else if(button.matches('.play'))play(button);
    else if(button.matches('.listen-all')) {
      if(sequence===button)stop();
      else play(box.querySelector('.play'),button);
    }else if(button.matches('.reveal')){
      const hidden=box.classList.toggle('blind');
      button.setAttribute('aria-pressed',String(hidden));
      button.textContent=hidden?'Показать текст':'Скрыть текст';
      box.querySelectorAll('.transcript').forEach(el=>el.hidden=hidden);
    }else if(button.matches('[data-copy]'))copyNotes(button);
    else if(button.matches('[data-print]')){
      document.body.classList.add('only-notes');
      window.print();
    }
  });
  window.addEventListener('afterprint',()=>document.body.classList.remove('only-notes'));
  window.addEventListener('pagehide',stop);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&active&&compact.matches)active.querySelector('.contents').open=false;});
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
    document.title=active.querySelector('h2').textContent+' · English';
    fit();
    const section=target.closest('.passage');
    if(section)section.scrollIntoView({block:'start'});
    else window.scrollTo(0,0);
    if(focus)(section?.querySelector('h3')||active.querySelector('h2')).focus({preventScroll:true});
    if(typeof IntersectionObserver!=='undefined'){
      observer=new IntersectionObserver(mark,{rootMargin:'-20% 0px -65% 0px'});
      active.querySelectorAll('.passage').forEach(s=>observer.observe(s));
    }
    mark();
    return true;
  }
  let frame=0;
  addEventListener('scroll',()=>{if(active&&!frame)frame=requestAnimationFrame(()=>{frame=0;mark()})},{passive:true});
  return {open,stop,shown:()=>Boolean(active), search:on=>{
    stop();host.hidden=on||!active;
    sheets.hidden=on||Boolean(active);
  }};
})();
