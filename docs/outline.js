(() => {
  'use strict';
  const one = (q,root=document)=>root.querySelector(q);
  const all = (q,root=document)=>Array.from(root.querySelectorAll(q));
  const outline=one('#outline'), link=one('#switch');
  if (!outline) {
    // Only copy an internal fragment, never a URL supplied in the address.
    if (/^#(part|chapter|section)-[a-z0-9-]+$/.test(location.hash)) link.hash=location.hash;
    return;
  }
  const header=one('header'),menu=one('.rail .sections'),dialog=one('dialog');
  const input=one('#query'),toggle=one('#toggle'),status=one('#status'),results=one('#results');
  const parts=all('.part'),rail=all('a',menu);
  one('#mobile-index').append(menu.cloneNode(true));
  const mobile=all('a',dialog);
  const slug=()=>location.hash.slice(1);
  const clean=s=>s.toLowerCase().replaceAll('ё','е').replace(/['‘’ʼ]/g,"'").replace(/[‐‑–—]/g,'-');
  const heading=(el)=>one('summary',el).textContent;
  const data=parts.map(part=>({
    part,title:one('h2',part).textContent,
    chapters:all('.chapter',part).map(ch=>({
      ch,title:heading(ch),
      subs:all('.sub',ch).map(sub=>({
        sub,title:heading(sub),topics:all('li',sub).map(t=>t.textContent)
      }))
    }))
  }));
  let active=parts[0], previous=null,query='',scheduled=false;
  const setHash=id=>{
    link.hash=id;
    if(id!==slug()) history.replaceState(null,'','#'+id);
  };
  function sizeHeader(){
    document.documentElement.style.setProperty('--measured',header.offsetHeight+'px');
  }
  function updateToggle(){
    toggle.textContent=one('details:not([open])',active)?'Развернуть всё':'Свернуть всё';
  }
  function updateRail(){
    const n=parts.indexOf(active);
    for(const list of [rail,mobile])list.forEach((a,i)=>{
      if(i===n)a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });
    const row=rail[n].getBoundingClientRect(),box=menu.getBoundingClientRect();
    if(row.top<box.top||row.bottom>box.bottom)menu.scrollTop+=row.top-box.top-box.height/3;
  }
  function render(focus){
    query=input.value='';
    results.hidden=true;
    results.replaceChildren();
    outline.hidden=false;
    const target=document.getElementById(slug());
    const hit=target?.closest('.part');
    active=hit||parts[0];
    const chapter=target?.closest('.chapter');
    parts.forEach(p=>{p.hidden=p!==active;});
    if(previous!==active || chapter){
      const first=chapter||one('.chapter',active);
      for(const row of all('details',active))
        row.open=row===first || row===target || (!chapter && row===one('.sub',first));
    }
    previous=active;
    link.hash=chapter?target.id:active.id;
    status.textContent='Оглавление';
    updateRail();
    updateToggle();
    if(chapter) {
      target.scrollIntoView({block:'start'});
      if(focus)one('summary',target).focus({preventScroll:true});
    } else if(focus) {
      window.scrollTo(0,0);
      one('h2',active).focus({preventScroll:true});
    }
  }
  function search(){
    const value=clean(input.value.trim());
    if(query===value)return;
    query=value;
    if(!value) {
      results.hidden=true;
      outline.hidden=false;
      results.replaceChildren();
      status.textContent='Оглавление';
      updateToggle();
      return;
    }
    const fragment=document.createDocumentFragment();
    let hits=0;
    function marked(parent,title){
      const text=clean(title);
      let start=0,pos;
      while((pos=text.indexOf(value,start))>=0){
        const tag=document.createElement('mark');
        tag.textContent=title.slice(pos,pos+value.length);
        parent.append(title.slice(start,pos),tag);
        start=pos+value.length;
      }
      parent.append(title.slice(start));
    }
    function add(target,path,name,topics=[]){
      const a=document.createElement('a');
      a.className='match';
      a.href='#'+target.id;
      const crumb=document.createElement('small');
      crumb.textContent=path;
      const title=document.createElement('strong');
      marked(title,name);
      a.append(crumb,title);
      for(const topic of topics){
        const r=document.createElement('span');
        marked(r,topic);
        a.append(r);
      }
      fragment.append(a);
      hits++;
    }
    for (const p of data){
      if(clean(p.title).includes(value))add(p.part,'Раздел',p.title);
      for(const c of p.chapters){
        if(clean(c.title).includes(value))add(c.ch,p.title,c.title);
        for(const s of c.subs){
          const filtered=s.topics.filter(t=>clean(t).includes(value));
          if(filtered.length||clean(s.title).includes(value))add(s.sub,p.title+' › '+c.title,s.title,filtered);
        }
      }
    }
    outline.hidden=true;
    results.hidden=false;
    results.replaceChildren(fragment);
    status.textContent=hits?'Найдено в оглавлении · '+hits:'Совпадений нет';
    toggle.textContent='Очистить';
  }
  function change(event){
    const a=event.target.closest('a');
    if(!a || !a.hash || !a.getAttribute('href')?.startsWith('#') || event.metaKey || event.shiftKey || event.ctrlKey || event.altKey || event.button) return;
    event.preventDefault();
    if(dialog.open)dialog.close();
    if(location.hash!==a.hash)history.pushState(null,'',a.hash);
    render(true);
  }
  document.addEventListener('click',change);
  window.addEventListener('hashchange',()=>render(true));
  input.addEventListener('input',search);
  input.addEventListener('keydown',e=>{
    if(e.key==='Escape'){input.value='';search();}
    else if(e.key==='Enter')one('.match')?.click();
  });
  outline.addEventListener('click',event=>{
    const summary=event.target.closest('summary');
    if(!summary)return;
    const d=summary.parentElement;
    setHash(d.open?d.parentElement.closest('details,section').id:d.id);
  });
  outline.addEventListener('toggle',()=>{
    if(scheduled)return;
    scheduled=true;
    requestAnimationFrame(()=>{scheduled=false;if(!query)updateToggle();});
  },true);
  toggle.addEventListener('click',()=>{
    if(query){input.value='';search();input.focus();return;}
    const expand=!!one('details:not([open])',active);
    for(const d of all('details',active))d.open=expand;
    setHash(active.id);
    updateToggle();
  });
  one('#open').addEventListener('click',()=>{
    dialog.showModal();
    const a=mobile[parts.indexOf(active)];
    dialog.scrollTop=Math.max(0,a.offsetTop-dialog.clientHeight/3);
    a.focus({preventScroll:true});
  });
  dialog.addEventListener('click',event=>{
    if(event.target!==dialog)return;
    const box=dialog.getBoundingClientRect();
    if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dialog.close();
  });
  window.addEventListener('resize',()=>{
    if(dialog.open && !one('#open').offsetWidth)dialog.close();
    sizeHeader();
  });
  if('ResizeObserver' in window)new ResizeObserver(sizeHeader).observe(header);
  sizeHeader();
  one('.tools').hidden=false;
  one('.bar').hidden=false;
  document.documentElement.classList.add('ready');
  render(false);
})();
