'use strict';
let chapterNow=0, idleTimer, pauseMark=false, pageKey=0;
const validN=n=>Number.isInteger(n) && n>=1 && n<=sequence.length;
const savedN=()=>validN(st.lastChapter)?st.lastChapter:1;
function showIndex(){
 stopSpeech();
 modal.innerHTML=`<div class="topIndex"><h2 id="bookName">Содержание</h2><button aria-label="Закрыть" onclick="modal.close()">${ico('close')}</button></div><div class="indexBody">
 <input id="filter" type="search" aria-label="Поиск по книге" placeholder="Поиск по книге" oninput="filterBook(this.value)">
 <nav>${periods.map(([start,t,lead],j)=>{
 const end=(periods[j+1]?.[0]||41)-1;
 return `<details class="indexPart" ${periodAt(chapterNow)===j?'open':''}><summary>${romanPath[j]}. ${t}</summary><p>${lead}</p>
 ${sequence.slice(start-1,end).map(([id,title],a)=>`<button data-unit="${start+a}" ${chapterNow===start+a?'aria-current="page"':''} onclick="openCh(${start+a})"><small>${num(start+a-1)}</small><span>${h(title)}<em>${h(scenes[id].title)}</em></span></button>`).join('')}</details>`;
 }).join('')}</nav><p id="empty" hidden>По вашему запросу ничего не найдено.</p>
 </div>`;
 modal.showModal();
 modal.querySelector('.topIndex button').focus({preventScroll:true});
 modal.querySelector('[aria-current="page"]')?.scrollIntoView({block:'nearest'});
}
function openCh(n){
 modal.close();
 if(chapterNow===n){
  window.scrollTo(0,0);
  main.focus({preventScroll:true});
 }else location.hash='unit/'+n;
}
let searchIndex;
function filterBook(q){
 const normalise=t=>t.trim().toLowerCase().replace(/ё/g,'е');
 if(!searchIndex) searchIndex=sequence.map(([id,t,bridge],j)=>normalise([t,bridge,passage(id),scenes[id].title,
   ...topicsIn(j+1).map(k=>topicSource(k)[0]),...fields6.map(b=>b[id].title),litPath[id]?.[0],
   contextAt(j+1)[0],pairsAt(j+1)[1],synthesis[j+1]?.[0]].join(' ')));
 const parts=normalise(q).split(/\s+/);
 let found=0;
 for(const el of modal.querySelectorAll('.indexPart')){
   let visible=0;
   for(const b of el.querySelectorAll('button')){
     b.hidden=!parts.every(p=>searchIndex[+b.dataset.unit-1].includes(p));
     if(!b.hidden)visible++;
   }
   found+=visible;
   el.hidden=!visible;
   el.open=q.trim()?!!visible:!!el.querySelector('[aria-current="page"]');
 }
 $('#empty').hidden=found>0;
}
function point(){
 const [name,a,b]=location.hash.slice(1).split('/');
 const n=+a;
 if(name==='unit'&&validN(n))return [n,b];
 if(name==='topic'&&firstAt(a+'.'+b))return [firstAt(a+'.'+b),'term-'+a+'.'+b];
 if(name==='chapter'&&firstAt(a+'.1'))return [firstAt(a+'.1'),'term-'+a+'.1'];
 if(['read','lesson','learn','edit','study'].includes(name)&&cycleAt(n)){
   return [cycleAt(n),name==='read'?(b==='6'?'syntax':'source'):name==='learn'?['syntax','words','words','practice','meaning'][+b]:'syntax'];
 }
 return [savedN(),'resume'];
}
function chapterMark(){
 if(pauseMark||!chapterNow)return;
 const blocks=[...main.querySelectorAll('.opening,article>section,.chapterNav')];
 const i=Math.max(0,blocks.filter(el=>el.getBoundingClientRect().top<=95).length-1);
 const el=blocks[i],box=el.getBoundingClientRect();
 const ratio=scrollY<12?0:Math.min(1,Math.max(0,(80-box.top)/Math.max(1,box.height)));
 save('position',{n:chapterNow,at:i,ratio,opened:[...main.querySelectorAll('details')].map(e=>e.open)});
 save('lastChapter',chapterNow);
}
function reportPosition(){
 const bottom=Math.max(1,document.documentElement.scrollHeight-innerHeight);
 $('#progress').style.width=Math.min(100,Math.max(0,100*scrollY/bottom))+'%';
 clearTimeout(idleTimer);
 if(!pauseMark)idleTimer=setTimeout(chapterMark,250);
}
function renderChapter(){
 stopSpeech();stopRecording(true);modal.close();
 clearTimeout(idleTimer);
 const stamp=++pageKey;
 pauseMark=true;
 const [n,at]=point(), mark=st.position;
 chapterNow=n;
 main.innerHTML=sequenceView(n);
 document.title=sequence[n-1][1]+' · English Studies';
 main.focus({preventScroll:true});
 const resume=at==='resume' && mark?.n===n && Number.isInteger(mark.at) && Number.isFinite(mark.ratio);
 if(resume&&Array.isArray(mark.opened))main.querySelectorAll('details').forEach((el,j)=>el.open=!!mark.opened[j]);
 const restore=()=>{
   if(stamp!==pageKey)return;
   if(resume){
     const el=main.querySelectorAll('.opening,article>section,.chapterNav')[mark.at];
     if(el)window.scrollTo(0,el.getBoundingClientRect().top+scrollY+mark.ratio*el.offsetHeight-80);
   } else if(at?.startsWith('term-')&&/^\d+\.\d+$/.test(at.slice(5))){
     const el=main.querySelector('[data-term="'+at.slice(5)+'"]');
     if(el) el.scrollIntoView();
   } else if(at && main.contains(document.getElementById(at))) document.getElementById(at).scrollIntoView();
   else window.scrollTo(0,0);
   reportPosition();
 };
 restore();
 document.fonts.ready.then(()=>requestAnimationFrame(()=>{
    if(stamp!==pageKey)return;
    restore();pauseMark=false;chapterMark();
 }));
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
window.addEventListener('hashchange',renderChapter);
window.addEventListener('scroll',reportPosition,{passive:true});
window.addEventListener('resize',reportPosition);
window.addEventListener('pagehide',chapterMark);
document.addEventListener('visibilitychange',()=>{if(document.hidden)chapterMark()});
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
$('#contents').innerHTML=ico('menu',21)+'<span>Содержание</span>';
zoom(0);
renderChapter();
