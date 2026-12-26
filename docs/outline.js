(()=>{
'use strict';
const $=(q,r=document)=>r.querySelector(q);
const all=(q,r=document)=>Array.from(r.querySelectorAll(q));
const link=$('#switch'),outline=$('#outline');
const allowed=/^(unit|part|chapter|section)-[a-z0-9-]+$/;
const slug=()=>location.hash.slice(1);
const KEY='english.reader.1';
const state={saved:[],last:'',warm:false,serif:false};
try{
 const raw=JSON.parse(localStorage.getItem(KEY));
 if(raw){
  if(Array.isArray(raw.saved))state.saved=raw.saved.filter(id=>typeof id==='string' && id.startsWith('part-'));
  if(typeof raw.last==='string'&&allowed.test(raw.last))state.last=raw.last;
  if(Number.isInteger(raw.size)&&raw.size>=16&&raw.size<=26)state.size=raw.size;
  state.warm=!!raw.warm;state.serif=!!raw.serif;
 }
}catch{}
document.body.classList.toggle('warm',state.warm);
if(!outline){
 if(allowed.test(slug()))link.hash=slug();
 return;
}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}};
let now,onlySaved=false,noticeTimer;
const paths={
 menu:'M3 5h18M3 12h18M3 19h18',close:'M5 5l14 14m0-14L5 19',
 more:'M6 9l6-6 6 6 M6 15l6 6 6-6',
 less:'M6 4l6 6 6-6 M6 20l6-6 6 6',
 book:'M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z',
 find:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',
};
const icon=(name,fill=false)=>`<svg viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
for(const [id,k] of Object.entries({menu:'menu',find:'find',lens:'find',saved:'book',close:'close',done:'close'}))$('#'+id).innerHTML=icon(k);
const panel=$('#panel'),toc=$('#toc'),q=$('#query'),mobile=matchMedia('(max-width:940px)'),pref=$('#prefs');
function notice(message){
 $('#status').textContent=message;
 clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('#status').textContent='',3700)
}
function style(){
 document.body.classList.toggle('warm',state.warm);
 document.body.style.setProperty('--reading',state.serif?'var(--serif)':'var(--heading)');
 const size=state.size||(mobile.matches?17:18);
 $('#measure').textContent=size+' px';$('#size').value=size;
 document.body.style.setProperty('--size',size/16+'rem');
 $('#serif').checked=state.serif;$('#paper').checked=state.warm;
}
style();
$('#size').oninput=e=>{state.size=+e.target.value;save();style()};
$('#serif').onchange=e=>{state.serif=e.target.checked;save();style()};
$('#paper').onchange=e=>{state.warm=e.target.checked;save();style()};
$('#font').onclick=()=>pref.showModal();

pref.onclick=e=>{
 if(e.target!==pref)return;
 const b=pref.getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)pref.close();
};
const groups=all('.group',toc),links=all('a',toc);
const units=all('.unit'),parts=all('.part');
const clean=s=>s.toLowerCase().replaceAll('ё','е').replace(/['‘’ʼ]/g,"'").replace(/[‐‑–—]/g,'-');
const title=(el,sel)=>$(sel,el).textContent;
const data=parts.map(part=>({
 part,title:title(part,'h2'),unit:title(part.closest('.unit'),'h1 span'),
 chapters:all('.chapter',part).map(ch=>({
  ch,title:title(ch,'h3'),subs:all('details',ch).map(sub=>({
   sub,title:title(sub,'summary span'),topics:all('li',sub).map(t=>t.textContent)
  }))
 }))
}));
function updatePlace(id){
 link.hash=id;
 state.last=id;
 save();
}
function bookmark(){
 const saved=state.saved.includes(now.id),mark=$('.mark',now.closest('.unit'));
 mark.hidden=false;
 mark.innerHTML=icon('book',saved);
 mark.setAttribute('aria-pressed',String(saved));
 mark.title=saved?'Убрать закладку':'Добавить закладку';
 mark.setAttribute('aria-label',mark.title);
 mark.onclick=()=>{
  state.saved=saved?state.saved.filter(id=>id!==now.id):[now.id,...state.saved];
  save();bookmark();if(onlySaved)search();
  notice(saved?'Закладка удалена':'Блок добавлен в закладки');
 };
}
function syncExpand(){
 const button=$('.expand',now.closest('.unit'));
 const expand=!!$('details:not([open])',now);
 button.hidden=false;
 button.title=expand?'Раскрыть все темы блока':'Свернуть все темы блока';
 button.setAttribute('aria-label',button.title);
 button.innerHTML=icon(expand?'more':'less');
 button.onclick=()=>{
  for(const section of all('.sub',now))section.open=expand;
  updatePlace(now.id);
  history.replaceState(null,'','#'+now.id);
  syncExpand();
 };
}
let queued=false;
outline.addEventListener('toggle',()=>{
 if(queued)return;
 queued=true;
 requestAnimationFrame(()=>{queued=false;syncExpand()});
},true);
function scrollPanel(){
 const anchor=$('[aria-current]',toc);
 if(!anchor||!panel.clientHeight||toc.hidden)return;
 const box=panel.getBoundingClientRect(),row=anchor.getBoundingClientRect();
 if(row.bottom>box.bottom-40||row.top<box.top)panel.scrollTop+=row.top-box.top-panel.clientHeight*.42;
}
function drawer(open){
 open=open&&mobile.matches;
 document.body.classList.toggle('navigating',open);
 $('#menu').setAttribute('aria-expanded',String(open));
 $('#menu').innerHTML=icon(open?'close':'menu');
 $('#text').inert=open;
}
function show(mode='all'){
 q.value='';
 onlySaved=mode==='saved';
 search();drawer(true);
 if(mode==='search')q.focus();
 else if(mobile.matches)$('#close').focus({preventScroll:true});
 if(mode==='all')scrollPanel();
}
function close(){drawer(false);if(mobile.matches)$('#menu').focus()}
function render(focus){
 const id=slug()||state.last;
 const target=allowed.test(id)?document.getElementById(id):null;
 const unit=target?.closest('.unit')||units[0];
 now=target?.closest('.part')||$('.part',unit);
 const selected=target?.closest('.sub');
 const chapter=target?.closest('.chapter');
 units.forEach(p=>{p.hidden=p!==unit});
 parts.forEach(p=>{p.hidden=p!==now});
 const first=selected||$('.sub',chapter||now);
 for(const d of all('.sub',now))d.open=d===first;
 groups.forEach((g,i)=>{g.open=units[i]===unit});
 links.forEach(a=>{
  if(a.hash==='#'+now.id)a.setAttribute('aria-current','page');
  else a.removeAttribute('aria-current');
 });
 drawer(false);q.value='';onlySaved=false;search();
 updatePlace(target?.id||now.id);
 document.title=title(now,'h2')+' · Академический английский';
 bookmark();syncExpand();
 scrollPanel();
 if(chapter)(selected||chapter).scrollIntoView({block:'start'});
 else window.scrollTo(0,0);
 if(focus)(selected?$('summary',selected):chapter?$('h3',chapter):$('h2',now)).focus({preventScroll:true});
}
function search(){
 const value=clean(q.value.trim());
 const results=$('#results');
 results.replaceChildren();
 $('#navTitle').textContent=onlySaved?'Закладки':'Содержание';
 $('#saved').innerHTML=icon('book',onlySaved);
 $('#saved').setAttribute('aria-pressed',String(onlySaved));
 toc.hidden=!!value||onlySaved;
 $('#matches').hidden=!toc.hidden;
 panel.scrollTop=0;
 if(!toc.hidden)return;
 const fragment=document.createDocumentFragment();
 function marked(parent,str){
  const text=clean(str);
  let start=0,pos;
  while(value&&(pos=text.indexOf(value,start))>=0){
    const tag=document.createElement('mark');
    tag.textContent=str.slice(pos,pos+value.length);
    parent.append(str.slice(start,pos),tag);start=pos+value.length;
  }
  parent.append(str.slice(start));
 }
 function add(target,path,name,topics=[]){
   const a=document.createElement('a');
   a.className='result';a.href='#'+target.id;
   const crumb=document.createElement('small');crumb.textContent=path;
   const head=document.createElement('strong');marked(head,name);a.append(crumb,head);
   for(const topic of topics){
    const line=document.createElement('span');marked(line,topic);a.append(line);
   }
   fragment.append(a);
 }
 for(const p of data){
  if(onlySaved&&!state.saved.includes(p.part.id))continue;
  if(!value||clean(p.title).includes(value)||clean(p.unit).includes(value))add(p.part,p.unit,p.title);
  if(!value)continue;
  for(const c of p.chapters){
   if(clean(c.title).includes(value))add(c.ch,p.title,c.title);
   for(const s of c.subs){
    const hits=s.topics.filter(t=>clean(t).includes(value));
    if(hits.length||clean(s.title).includes(value))add(s.sub,p.title+' › '+c.title,s.title,hits);
   }
  }
 }
 const count=fragment.childElementCount;
 $('#count').textContent=count?(value?'Найдено в оглавлении · '+count:''):(value?'Совпадений нет':'Здесь появятся блоки, отмеченные закладкой рядом с заголовком.');
 results.append(fragment);
}
$('#menu').onclick=()=>document.body.classList.contains('navigating')?close():show();
$('#find').onclick=()=>show('search');
$('#saved').onclick=()=>show(onlySaved?'all':'saved');
$('#close').onclick=close;
$('#whole').onclick=()=>show();
q.oninput=search;
q.onkeydown=e=>{
 if(e.key==='Enter'&&$('.result')){e.preventDefault();$('.result').click()}
};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!pref.open){
  e.preventDefault();
  if(q.value||onlySaved)show();
  else if(document.body.classList.contains('navigating'))close();
  else q.blur();
 }
});
document.addEventListener('click',e=>{
 if(e.target.closest('.skip')){
  e.preventDefault();drawer(false);$('#text').focus();scrollTo(0,0);return;
 }
 if(document.body.classList.contains('navigating')&&!e.composedPath().some(el=>el.matches?.('header,aside,dialog'))){close();return}
 const a=e.target.closest('a[href^="#"]');
 if(!a||!a.hash||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button)return;
 e.preventDefault();
 if(location.hash!==a.hash)history.pushState(null,'',a.hash);
 render(true);
});
outline.addEventListener('click',e=>{
 const d=e.target.closest('summary')?.parentElement;
 if(!d||e.defaultPrevented)return;
 const id=d.open?now.id:d.id;
 updatePlace(id);history.replaceState(null,'','#'+id);
});
window.addEventListener('hashchange',()=>render(true));
mobile.onchange=()=>{drawer(false);style();scrollPanel()};
$('#searchbar').hidden=$('.tools').hidden=false;
document.body.classList.add('ready');
render(false);
})();
