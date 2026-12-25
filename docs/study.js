"use strict";
const $=s=>document.querySelector(s), main=$('main'), modal=$('dialog'), side=$('#side');
const icons={
book:'M12 6C8 3 5 3 2 4v15c3-1 6-1 10 2 4-3 7-3 10-2V4c-3-1-6-1-10 2v15M5 8l4 1m6 0 4-1',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
shelf:'M4 4v16M8 4v16M12 7v13M15 4l5 16M2 20h20',
chat:'M4 3h16a2 2 0 012 2v10a2 2 0 01-2 2H9l-6 4v-4a2 2 0 01-1-2V5a2 2 0 012-2M7 8h10M7 12h6',
note:'M5 4h9M4 5v15h15v-9M9 15l1-4L19 2l3 3-9 9-4 1Z',
repeat:'M3 11a9 9 0 1 1 2 7M3 4v7h7',
test:'M3 12l5 5 13-13M3 4h9M13 20h8',
prompt:'M4 6l6 6-6 6M13 18h8',
search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0m-2 6 6 6',
mic:'M8 6a4 4 0 018 0v5a4 4 0 01-8 0zM5 11a7 7 0 0014 0M12 18v4M8 22h8',
sound:'M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 010 8M19 5a10 10 0 010 14',
right:'M4 12h16m-7-7 7 7-7 7',close:'M5 5l14 14M19 5 5 19',menu:'M3 6h18M3 12h18M3 18h18',
down:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',head:'M3 14v-2a9 9 0 0 1 18 0v2M3 13h5v8H5a2 2 0 0 1-2-2zM21 13h-5v8h3a2 2 0 0 0 2-2z',
pages:'M6 3h8l5 5v13H6zM14 3v6h5M9 13h7m-7 4h5',time:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
copy:'M9 9h12v12H9zM15 6V3H3v12h3',flag:'M5 22V3h14l-3 5 3 5H5'
};
const ico=(k,n=19)=>`<svg width="${n}" height="${n}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`;
const num=i=>String(i+1).padStart(2,'0'),h=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const title=(a,b,c='')=>`<div class="title"><span class="eyebrow">${a}</span><h1>${b}</h1>${c?'<p class="lead">'+c+'</p>':''}</div>`;
const go=(path,t,light=false)=>`<a class="btn${light?' light':''}" href="#${path}">${t} ${ico('right',17)}</a>`;
const disclosure=(t,v)=>`<details><summary>${t}</summary>${v}</details>`;
const list=a=>'<ul>'+a.map(t=>'<li>'+h(t)+'</li>').join('')+'</ul>';
const ext=(url,t)=>`<a href="${h(url)}" target="_blank" rel="noopener noreferrer" class="link">${h(t)} ↗</a>`;
const allUnits=course.flatMap(x=>x.units);
const key='english-studies-v1';
let st={},failed=false,toastTimer,section,unit,page,subId,voice,rec,recordURL;
try{st=JSON.parse(localStorage.getItem(key))||{}}catch{failed=true}
const s=(k,v)=>Object.hasOwn(st,k)?st[k]:v;
function save(k,v){if(v===undefined)delete st[k];else st[k]=v;try{localStorage.setItem(key,JSON.stringify(st))}catch{if(!failed)toast('Не удалось сохранить в браузере. Скачайте данные из тетради.');failed=true}}
function toast(t){const el=$('#toast');el.innerText=t;el.style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.style.display='none',3200)}
function zoom(d){save('size',Math.max(14,Math.min(22,s('size',16)+d)));document.documentElement.style.fontSize=st.size+'px'}
function menu(show){document.body.classList.toggle('open',show);$('#menu').setAttribute('aria-expanded',String(show));if(show)$('#close').focus()}
function popup(t,body){$('#inside').innerHTML=`<div class="mhead"><h2 id="modalHeading">${t}</h2><button class="icon" onclick="modal.close()" aria-label="Закрыть">${ico('close')}</button></div>${body}`;if(!modal.open)modal.showModal();modal.scrollTop=0}
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false);if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();searchCourse()}});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){menu(false);modal.close();if(a.hash===location.hash){e.preventDefault();route()}}});
function download(name,content,type='text/plain'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type:type+';charset=utf-8'}));a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
async function copyText(id){const el=document.getElementById(id);try{await navigator.clipboard.writeText(el.value);showCopy(id,'Скопировано')}catch{el.focus();el.select();showCopy(id,document.execCommand('copy')?'Скопировано':'Выделено для копирования')}}
function showCopy(id,text){const m=document.getElementById(id+'Result');if(m){m.textContent=text;setTimeout(()=>m.textContent='',2600)}else toast(text)}
function words(v){return (v.trim().match(/\S+/g)||[]).length}
function note(k,label,placeholder='Пишите здесь…'){return `<label><strong>${h(label)}</strong><textarea data-note="${k}" placeholder="${h(placeholder)}" oninput="writeNote(this,'${k}')" spellcheck="true">${h(s('n:'+k,''))}</textarea></label><div class="small" id="count-${k}">Слов — ${words(s('n:'+k,''))} · ${failed?'Память недоступна':'Автосохранение в этом браузере'}</div>`}
function writeNote(el,k){save('n:'+k,el.value);document.getElementById('count-'+k).textContent='Слов — '+words(el.value)+(failed?' · Скачайте из тетради':' · Сохранено на устройстве')}
function tick(k,label){return `<label class="tick"><input type="checkbox" ${st[k]?'checked':''} onchange="save('${k}',this.checked);sidebar()">${h(label)}</label>`}
function sound(v,t='',speed=1){return `<button type="button" class="${t?'btn light':'icon'}" aria-label="${t||'Прослушать пример'}" data-speech="${h(v)}" onclick="speak(this,${speed})">${ico('sound',18)}${t}</button>`}
function stopSpeech(){voice=null;window.speechSynthesis?.cancel();document.querySelectorAll('.playing').forEach(e=>e.classList.remove('playing'))}
function speak(button,speed){
const playing=button.classList.contains('playing');stopSpeech();if(playing)return;
if(!('speechSynthesis' in window)){toast('Озвучка недоступна. Откройте текст или запись в разделе чтения.');return}
const u=new SpeechSynthesisUtterance(button.dataset.speech);voice=u;u.lang=s('lang','en-GB');u.rate=speed;
const vs=speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith('en'));
u.voice=vs.find(v=>v.lang===u.lang&&v.localService)||vs.find(v=>v.lang===u.lang)||vs[0]||null;
button.classList.add('playing');u.onend=()=>{if(voice===u)stopSpeech()};u.onerror=()=>{if(voice===u){stopSpeech();toast('Нет английского голоса. Откройте текст или выберите другой голос.')}};speechSynthesis.speak(u)
}
const player=v=>`<div class="actions">${sound(v,'Слушать')}${sound(v,'Медленно',.78)}<button class="flat" onclick="stopSpeech()">Стоп</button><select style="width:auto;padding:8px" aria-label="Вариант произношения" onchange="stopSpeech();save('lang',this.value)"><option value="en-GB">UK</option><option value="en-US" ${st.lang==='en-US'?'selected':''}>US</option></select></div><p class="small">Синтез речи в браузере. Выбор акцента зависит от доступных голосов.</p>`;
const pair=([en,ru])=>`<div class="pair">${sound(en)}<div><div class="en" lang="en">${h(en)}</div><span class="small">${h(ru)}</span></div></div>`;
const nav=[['lesson','book','Занятия'],['plan','grid','Программа'],['cases','chat','Разговоры и кейсы'],['library','shelf','Книги и лекции'],['review','repeat','Повторение'],['notes','note','Тетрадь'],['test','test','Диагностика'],['prompts','prompt','Препромпты'],['about','flag','Как заниматься']];
function sidebar(){
const navLink=([id,icon,label])=>`<a href="#${id==='lesson'?s('last','lesson/0/0'):id}" class="navrow ${id===section?'on':''}" ${id===section?'aria-current="page"':''}>${ico(icon)}${label}</a>`;
const count=lessons.filter((l,i)=>st['done'+i]).length;
side.innerHTML=`<a class="brand" href="#${s('last','lesson/0/0')}">${ico('book',31)} English Studies</a><button class="icon" id="close" onclick="menu(false)" aria-label="Закрыть меню">${ico('close')}</button><nav>${nav.slice(0,6).map(navLink).join('')}</nav>
<div class="toc"><div class="small"><span>B1 · Основа</span><span>${count} / 8</span></div><progress value="${count}" max="8" aria-label="Пройдено уроков B1"></progress>${areas.map((a,i)=>`<a href="#lesson/${i}/0" class="${section==='lesson'&&i===unit?'on':''}"><span>${st['done'+i]?'✓':num(i)}</span> ${a}</a>`).join('')}</div>
<nav class="bottom">${nav.slice(6).map(navLink).join('')}</nav>`;
}
function route(){
menu(false);modal.close();stopSpeech();stopRecording(true);
let [r,i,j,k]=(location.hash.slice(1)||s('last','lesson/0/0')).split('/');
section=nav.some(n=>n[0]===r)?r:'lesson';
const idx=(value,max)=>Number.isInteger(+value)&&+value>=0&&+value<max?+value:0;
unit=idx(i,({lesson:8,plan:5,library:6,prompts:40,cases:6})[section]||1);
page=idx(j,section==='plan'?8:section==='lesson'?5:section==='prompts'?prompts.templates.length:100);
subId=j===undefined?null:page;
if(section==='lesson')save('last','lesson/'+unit+'/'+page);
sidebar();
$('#crumb').innerHTML=`<span class="trail">Английский &nbsp; /</span><b>${nav.find(x=>x[0]===section)[2]}</b>`;
const views={lesson,plan,library,cases:casePage,review,notes,test:diagnosis,prompts:promptPage,about};
main.innerHTML=views[section]();
document.title=(main.querySelector('h1')?.innerText||'Курс')+' · English Studies';
window.scrollTo(0,0);const tab=$('.tabs .on');if(tab)tab.parentElement.scrollLeft=Math.max(0,tab.offsetLeft-tab.parentElement.offsetLeft-30);
if(section==='plan'&&k!==undefined){const t=document.getElementById('topic'+idx(k,5));if(t){t.open=true;t.scrollIntoView({block:'start'})}}
main.focus({preventScroll:true})
}
window.addEventListener('hashchange',route);
function lesson(){
const l=lessons[unit],k='L'+unit;
const theory=l.theory.map((v,i)=>`<section><h2><span class="num">${num(i)}</span> ${h(v.title)}</h2><p>${h(v.body)}</p><div class="example">${v.examples.map(pair).join('')}</div></section>`).join('');
const body=[
theory+`<div class="panel"><h3>Проверьте себя без подсказки</h3><p>${h(l.goal)}</p>${go('plan/0/'+unit,'Ещё пять тем модуля',true)}</div>`,
`<h2>Прочитайте и найдите ответ</h2><p>${h(l.questions[0].q)}</p><div class="box"><div lang="en" class="en">${h(l.passage)}</div>${player(l.passage)}</div>${quiz(unit,0)}
<h2>Слова из текста</h2><div class="example">${l.glossary.map(pair).join('')}</div><div class="actions">${go('review','Повторить слова',true)}${go('library','Книги и лекции',true)}</div>`,
`<h2>Сначала послушайте</h2><p>${h(l.questions[4].q)}</p><div class="panel">${player(l.listening)}${disclosure('Открыть расшифровку','<div class="en" lang="en">'+h(l.listening)+'</div>')}</div>${quiz(unit,4)}
<div class="box"><h3>Повторите вслух</h3>Выберите две короткие фразы. Сначала повторите их с паузой, затем произнесите в темпе записи. Закройте текст и перескажите сообщение от третьего лица.</div>${go('library/1/1','Послушать совещание British Council',true)}`,
`<h2>Выберите точную формулировку</h2>${[1,2,3].map(i=>quiz(unit,i)).join('')}<h2>Впишите пропущенное</h2><p class="small">Проверяется только пропуск. После попытки можно увидеть подсказку и ответ.</p>${drills[unit].map((d,i)=>drill(unit,i)).join('')}`,
`<h2>Письменная работа</h2><p>${h(l.writing)}</p>${note(k,'Ваш текст','Write your first draft…')}<div class="actions"><button class="btn light" onclick="openCoach(${unit},14,'${k}')">${ico('prompt')} Препромпт для разбора</button></div>
<div class="bar"><h3>Проверьте свой вариант</h3></div>${l.rubric.map((x,i)=>tick('rub'+unit+'-'+i,x)).join('')}${disclosure('Сравнить с образцом','<div class="en" lang="en">'+h(l.model)+'</div>'+player(l.model))}
<div class="box"><h2>Скажите вслух</h2><p>${h(l.speaking)}</p>${recorder()}<div class="actions"><button class="flat" onclick="openCoach(${unit},9)">Диалог с собеседником ${ico('right')}</button></div></div>
<div class="panel"><h3>Вернитесь к этому завтра</h3>${h(l.transfer)}</div>${tick('done'+unit,'Урок пройден. Могу выполнить задачу без образца.') }`
];
return `<div class="hero"><div><div class="eyebrow"><span class="tag">B1</span> Урок ${num(unit)} <span class="sub" style="letter-spacing:0;text-transform:none;font-weight:400">${ico('time',15)} ${l.minutes} мин</span></div><h1>${h(l.title).replace(/ be$/,' <i>be</i>')}</h1><p>${h(l.subtitle)}</p></div><img src="desk.svg" alt=""></div>
<nav class="tabs">${parts.map((p,i)=>`<a href="#lesson/${unit}/${i}" class="${i===page?'on':''}">${ico(['book','pages','head','note','mic'][i],17)}${p}</a>`).join('')}</nav>
<div class="read">${body[page]}<div class="next">${page?go('lesson/'+unit+'/'+(page-1),'Назад',true):'<a class="flat" href="#test">'+ico('test')+' Пройти диагностику</a>'}${page<4?go('lesson/'+unit+'/'+(page+1),parts[page+1]):unit<7?go('lesson/'+(unit+1)+'/0','Урок '+num(unit+1)):go('plan/0','Итоговый проект B1')}</div></div>`
}


function quiz(u,i){
const x=lessons[u].questions[i],k='q'+u+'-'+i,ans=st[k],tried=Number.isInteger(ans),win=ans===x.correct;
return `<div class="q box" id="${k}"><h4>${h(x.q)}</h4>${x.options.map((a,j)=>`<button class="opt ${ans===j?(win?'good':'bad'):''}" aria-pressed="${ans===j}" onclick="answer(${u},${i},${j})"><span>${'ABC'[j]}</span>${h(a)}</button>`).join('')}${tried?`<div role="status" class="feedback ${win?'good':'bad'}"><strong>${win?'Верно.':'Попробуйте ещё раз.'}</strong> ${h(x.why[ans])}<br><button class="flat" onclick="answer(${u},${i})">Начать заново</button></div>`:''}</div>`
}
function answer(u,i,j){const k='q'+u+'-'+i;save(k,j);if(j!==undefined&&j!==lessons[u].questions[i].correct)save('err'+k,true);$('#'+k).outerHTML=quiz(u,i);$('#'+k+' button:nth-of-type('+((j??0)+1)+')').focus({preventScroll:true})}
function norm(v){return v.trim().toLowerCase().replace(/[‘’]/g,"'").replace(/[—–−]/g,'-').replace(/\s+/g,' ')}
function drill(u,i){
const x=drills[u][i],k='d'+u+'-'+i,val=s(k,''),tried=!!st[k+'ok'],win=x.answers.some(a=>norm(a)===norm(val));
return `<form id="${k}" class="box" onsubmit="checkDrill(event,${u},${i})"><label><span class="eyebrow">${num(i)} / 06</span>${h(x.q)}<input type="search" autocomplete="off" spellcheck="false" autocapitalize="off" name="entry" style="margin-top:13px" value="${h(val)}" placeholder="Ответ на английском" oninput="save('${k}',this.value);save('${k}ok',false);this.form.querySelector('.feedback')?.remove()" required></label><div class="actions"><button type="submit" class="btn light">Проверить</button></div>${tried?`<div class="feedback ${win?'good':'bad'}" role="status">${win?'Верно. '+h(x.why):'Пока нет совпадения с ключом. Проверьте форму и написание.'+disclosure('Ответ и объяснение','<b>'+h(x.answers[0])+'</b> · '+h(x.why))}</div>`:''}</form>`
}
function checkDrill(e,u,i){e.preventDefault();const k='d'+u+'-'+i;const v=e.target.elements.entry.value;save(k,v);save(k+'ok',true);if(!drills[u][i].answers.some(a=>norm(a)===norm(v)))save('err'+k,true);$('#'+k).outerHTML=drill(u,i);$('#'+k+' button').focus({preventScroll:true})}
function recorder(){return `<div class="actions"><button class="btn light" type="button" id="record" onclick="record()">${ico('mic')} Записать ответ</button><span class="small" id="rstatus" role="status"></span></div><div id="audio"></div><small>Запись можно прослушать до перехода на другую страницу. Микрофон включается только по кнопке.</small>`}
function stopRecording(discard){
if(rec){const r=rec;rec=null;if(discard)r.onstop=null;if(r.state!=='inactive')r.stop();r.stream.getTracks().forEach(t=>t.stop())}
if(recordURL&&discard){URL.revokeObjectURL(recordURL);recordURL=null}
}
async function record(){
const b=$('#record'),out=$('#audio'),label=$('#rstatus');
if(rec){stopRecording(false);return}
stopSpeech();stopRecording(true);out.innerHTML='';b.disabled=true;label.textContent='Разрешите доступ к микрофону';
try{
if(!window.MediaRecorder||!navigator.mediaDevices?.getUserMedia)throw Error();
const stream=await navigator.mediaDevices.getUserMedia({audio:true});
if(!b.isConnected){stream.getTracks().forEach(t=>t.stop());return}
let r;try{r=new MediaRecorder(stream)}catch(err){stream.getTracks().forEach(t=>t.stop());throw err}
const chunks=[];rec=r;r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
r.onstop=()=>{if(!b.isConnected)return;recordURL=URL.createObjectURL(new Blob(chunks,{type:r.mimeType}));out.innerHTML='<audio controls src="'+recordURL+'"></audio>';b.innerText='Записать ещё раз';label.textContent='Готово'};
r.start();label.textContent='Идёт запись';b.innerText='Остановить';
}catch{stopRecording(true);label.textContent='Микрофон недоступен. Ответьте вслух и проверьте себя по критериям.'}finally{b.disabled=false}
}
window.addEventListener('pagehide',()=>{stopRecording(true);stopSpeech()});
function diagnosis(){
if(subId===1)return placement();
const a=s('test',[]),i=a.length;
if(i<tests.length){const t=tests[i];return title('Стартовая проверка','Какие темы повторить?','16 коротких вопросов по восьми темам. Если не уверены, выбирайте «Пока не знаю». Результат покажет пробелы в грамматике, без оценки общего уровня.')+
`<div class="read"><div class="panel"><h3>Как обстоят дела с другими навыками?</h3>Два сообщения, письмо в библиотеку и голосовой ответ другу.<div class="actions">${go("test/0/1","Проверить чтение, слух и речь",true)}</div></div><div class="box"><div class="eyebrow">Вопрос ${i+1} из 16</div><progress value="${i}" max="16"></progress><h3>${h(t.q)}</h3>${t.options.map((v,j)=>`<button class="opt" onclick="diagnose(${j})"><span>${'ABC'[j]}</span> ${h(v)}</button>`).join('')}<div class="bar">${i?'<button class="flat" onclick="diagnose(-1)">← Назад</button>':''}${go(s('last','lesson/0/0'),'К занятиям',true)}</div></div></div>`}
const scores=areas.map((x,j)=>[j,j+8].filter(n=>a[n]===tests[n].correct).length), order=areas.map((x,j)=>j).sort((a,b)=>scores[a]-scores[b]);
return title('Диагностика · грамматика',scores.reduce((a,b)=>a+b,0)+' из 16',scores.every(v=>v===2)?'Ответы верны. Проверьте те же навыки в письме и на слух.':'Сначала разберите темы с двумя ошибками, затем закрепите те, в которых была одна. В каждой строке можно открыть объяснение.')+
`<div class="read"><div class="panel"><h3>${scores[order[0]]===2?'Следующий шаг — самостоятельный ответ':'Начните с темы «'+areas[order[0]]+'»'}</h3>${go(scores[order[0]]===2?'cases':'lesson/'+order[0]+'/0','Перейти')}</div>${order.map(j=>`<details class="box"><summary>${scores[j]} / 2 · ${areas[j]}</summary>${[j,j+8].map(n=>`<p>${h(tests[n].q)}</p><div class="small">Ваш ответ — ${h(tests[n].options[a[n]])}</div><b>${h(tests[n].options[tests[n].correct])}</b><p>${h(tests[n].ex)}</p>`).join('')}${go('lesson/'+j+'/0','Разобрать тему',true)}</details>`).join('')}<div class="actions">${go("test/0/1","Проверить другие навыки")}<button class="btn light" onclick="save('test',[]);route()">Пройти повторно</button></div></div>`
}
function diagnose(j){const a=s('test',[]);if(j===-1)a.pop();else a.push(j);save('test',a);route()}
function plan(){
const c=course[unit],u=c.units[page],id=unit*8+page;
if(subId===null)return title('B1 → C2','Программа','Пять ступеней, 40 модулей и 200 тем. На B1 к каждому модулю добавлен развёрнутый урок. Дальше работают краткие разборы, самостоятельные задания и проекты.')+
`<div class="tabs">${levels.map((a,i)=>`<a href="#plan/${i}" class="${i===unit?'on':''}">${a}</a>`).join('')}</div>
<h2>${h(c.title)}</h2><p>${h(c.goal)}</p>${c.units.map((x,j)=>`<a class="row" href="#plan/${unit}/${j}"><span class="tag">${num(unit*8+j)}</span><div class="space"><h3>${h(x.title)}</h3><div class="small">${h(x.goal)}</div></div><small>${x.topics.filter((_,t)=>st['topic'+(unit*8+j)+'-'+t]).length}/5</small>${ico('right')}</a>`).join('')}<div class="bar"><h2>Итоговый проект · ${c.level}</h2></div><div class="panel">${h(c.project)}${list(c.criteria)}</div><div class="box"><span class="eyebrow">${projectInputs[unit][0]}</span><div class="en" lang="en">${h(projectInputs[unit][1])}</div><p>${h(projectInputs[unit][2])}</p>${recorder()}</div>${note('P'+unit,'Работа над проектом')}<div class="actions">${go('cases/'+(unit+1),'Ситуации '+c.level,true)}${go('library/'+(unit+1),'Читать и слушать',true)}<button class="flat" onclick="openCoach(${unit*8+7},3)">Препромпт проекта</button></div>`;
return `<a class="flat" href="#plan/${unit}">← Программа ${c.level}</a>`+title(c.level+' · Модуль '+num(id),h(u.title),h(u.goal))+
`${unit===0?go('lesson/'+page+'/0','Открыть подробный урок'):''}<div class="read"><div class="bar"><h2>Пять тем</h2>${go('prompts/'+id,'Детализировать',true)}</div>
${u.topics.map(([t,th,en,q],i)=>`<details class="box" id="topic${i}" ${!i?'open':''}><summary>${h(t)}</summary><span class="eyebrow">${strands[i]}</span><p>${h(th)}</p><div class="example">${pair([en,''])}</div><p>${h(q)}</p>${note('M'+id+'-'+i,'Ваш вариант')}${tick('topic'+id+'-'+i,'Могу применить самостоятельно')}<button class="flat" onclick="openCoach(${id},${[5,6,11,8,14][i]},'M${id}-${i}',${i})">${ico('prompt')} Углубить тему</button></details>`).join('')}
<div class="next">${go('plan/'+unit,'К списку',true)}${page<7?go('plan/'+unit+'/'+(page+1),'Следующий модуль'):go('plan/'+unit,'К проекту')}</div></div>`
}
function filterLevels(type){return `<div class="chips">${['Все',...levels].map((v,i)=>`<a href="#${type}/${i}" class="${i===unit?'on':''}">${v}</a>`).join('')}</div>`}
function library(){
const b=reading[page];
if(subId!==null&&b){const [l,type,author,t,url,how,ask,task,rub]=b;
return `<a href="#library/${unit}" class="flat">← Книги и лекции</a>`+title(levels[l]+' · '+type,h(t),h(author))+`<div class="read"><div class="panel"><h3>С чего начать</h3><p>${h(how)}</p>${ext(url,'Открыть материал')}</div>
<h2>Вопрос для разбора</h2><p>${h(ask)}</p><h3>Задание</h3><p>${h(task)}</p>${note('R'+page,'Читательский дневник')}${disclosure('Самопроверка','<p>'+h(rub)+'</p>')}${tick('read'+page,'Материал разобран')}
<div class="actions"><button class="btn light" onclick="openCoach(${l*8},${type==='Лекция'||type==='Аудио'?13:10},'R${page}')">Детальный план разбора</button>${go('library/'+unit,'К списку')}</div></div>`}
return title('Читательский дневник','Книги и лекции','Выберите материал. Внутри есть ссылка, конкретный фрагмент, вопрос и самостоятельная работа. Уровень обозначает сложность задания. Для оригиналов может понадобиться словарь.')+filterLevels('library')+
reading.map((b,i)=>[b,i]).sort(([a],[b])=>a[0]-b[0]).map(([[l,type,author,t],i])=>unit===0||l===unit-1?`<a class="row" href="#library/${unit}/${i}"><span class="tag">${levels[l]}</span><div class="space"><h3 lang="en">${h(t)}</h3><span class="small">${type} · ${h(author)}</span></div>${st['read'+i]?'✓':ico('right')}</a>`:'').join('')
}
function casePage(){
const c=cases[page];
if(subId!==null&&c)return `<a class="flat" href="#cases/${unit}">← Все ситуации</a>`+title(levels[c.level]+' · '+h(c.field),h(c.title),h(c.scene))+
`<div class="read"><div class="panel"><div class="en" lang="en">${h(c.input)}</div>${player(c.input)}</div>
<h2>Ваш ход</h2><p>${h(c.task)}</p>${note('C'+page,'Ответ на английском')}${recorder()}${disclosure('Сравнить с образцом','<div class="en" lang="en">'+h(c.model)+'</div><p>'+h(c.why)+'</p>')}<div class="box">${disclosure('Обстоятельства изменились','<p>'+h(c.twist)+'</p>'+note('T'+page,'Второй ответ'))}</div>
${tick('case'+page,'Оба ответа готовы')}<div class="actions"><button class="btn light" onclick="openCoach(${c.level*8},14,'C${page}')">Разобрать ответ</button>${go('cases/'+unit,'Все ситуации')}</div></div>`;
return title('Практика','Разговоры и кейсы','Сначала ответьте собеседнику самостоятельно. Сравните с образцом и откройте следующий поворот разговора. Все истории и данные вымышлены.')+filterLevels('cases')+`<div class="grid">${cases.map((v,i)=>!unit||v.level===unit-1?`<a class="box" href="#cases/${unit}/${i}"><span class="eyebrow">${levels[v.level]} · ${h(v.field)}</span><h3>${h(v.title)}</h3><div class="small">${h(v.scene)}</div><div class="actions"><span class="link">${st['case'+i]?'✓ Повторить':'Открыть'} →</span></div></a>`:'').join('')}</div>`
}


function buildPrompt(id,template,k='',focus=-1){
const c=course[Math.floor(id/8)],u=allUnits[id],t=prompts.templates[template];
const next=allUnits[id+1],prev=allUnits[id-1];
let extra='';
if(k.startsWith('R')){const b=reading[+k.slice(1)];extra='\nГлавный материал для этой работы — '+b[2]+', '+b[3]+' ('+b[4]+').\n'+b.slice(5,8).join('\n')}
if(k.startsWith('C')){const v=cases[+k.slice(1)];extra='\nОсновная ситуация для разбора\n'+[v.scene,v.input,v.task].join('\n')}
if(k.startsWith('L'))extra='\nИсходное задание\n'+lessons[id].writing;
if(focus>=0)extra+='\nРаботай подробно только с темой '+(focus+1)+'. Остальные используй как контекст.';
if(template===3)extra+='\nОхвати все модули ступени\n'+c.units.map(v=>v.title).join(', ')+'\nПроект\n'+c.project+'\n'+c.criteria.join('\n')+'\n'+projectInputs[Math.floor(id/8)].join('\n');
if(template===9&&lessons[id])extra+='\nСитуация для диалога\n'+lessons[id].speaking;
const prior=prev?prev.title:'Уточнить базовые пробелы по ходу работы';
const work=k&&s('n:'+k,'').trim()?'\n\nМоя попытка, только для разбора\n'+st['n:'+k]:'';
return [prompts.master,'МОДУЛЬ '+num(id)+' · '+c.level+' · '+u.title+'\nЦель — '+u.goal+'\nПредыдущий модуль — '+prior+'\nСледующий шаг — '+(next?.title||c.project),
u.topics.map(([t,th,en,q],i)=>[i+1+'. '+strands[i]+' · '+t,th,'Пример — '+en,'Задание — '+q].join('\n')).join('\n\n')+extra,
t.title.toUpperCase()+'\n'+t.body+work].join('\n\n')
}
function promptBox(v){
return `<p class="small">Текст можно изменить и скопировать в чат. Перед отправкой уберите личные сведения. Сайт сам ничего не отправляет.</p><textarea id="promptText" class="prompt" aria-label="Готовый препромпт">${h(v)}</textarea><div class="actions"><button class="btn" onclick="copyText('promptText')">${ico('copy')} Скопировать</button><button class="btn light" onclick="download('English_Prompt.txt',$('#promptText').value)">${ico('down')} Скачать</button><span id="promptTextResult" class="small" role="status"></span></div>`
}
function openCoach(id,t,k='',focus=-1){popup(h(prompts.templates[t].title),promptBox(buildPrompt(id,t,k,focus)))}
function promptPage(){
const selector=`<label class="small">Подставить в препромпт модуль<select onchange="location.hash='prompts/'+this.value+${subId===null?"''":"'/"+page+"'"}">${allUnits.map((u,i)=>`<option value="${i}" ${unit===i?'selected':''}>${num(i)} · ${levels[Math.floor(i/8)]} · ${h(u.title)}</option>`).join('')}</select></label>`;
if(subId!==null){const t=prompts.templates[page];return `<a class="flat" href="#prompts/${unit}">← Все препромпты</a>`+title(t.category,h(t.title),h(t.summary))+selector+promptBox(buildPrompt(unit,page))}
return title('Методика','Препромпты','Выберите модуль и задачу. К инструкции добавятся уровень, цель, пять тем, примеры и соседние модули. Так можно углублять курс по одному разделу.')+
selector+`<div class="actions"><button class="btn light" onclick="exportPrompts()">${ico('down')} Скачать все 23 шаблона</button>${go('plan/'+Math.floor(unit/8)+'/'+unit%8,'К модулю',true)}</div>${disclosure('Общая инструкция для всех заданий','<p class="pre">'+h(prompts.master)+'</p>')}`+
[...new Set(prompts.templates.map(v=>v.category))].map(group=>`<div class="bar"><span class="eyebrow">${group}</span></div>${prompts.templates.map((t,i)=>t.category!==group?'':`<a class="row" href="#prompts/${unit}/${i}"><span class="num">${num(i)}</span><div class="space"><h3>${h(t.title)}</h3><div class="small">${h(t.summary)}</div></div>${ico('right')}</a>`).join('')}`).join('')
}
function exportPrompts(){download('English_Studies_Prompts.md','# English Studies · Препромпты\n\nОбъедините общую инструкцию, карточку нужного модуля с сайта и один шаблон.\n\n## Общая инструкция\n\n'+prompts.master+'\n\n'+prompts.templates.map((t,i)=>'## '+num(i)+' · '+t.title+'\n\n'+t.body).join('\n\n'))}
const vocab=lessons.flatMap((l,i)=>l.glossary.map(([a,b],j)=>({k:'word'+i+'-'+j,a,b,i})));
const due=()=>vocab.filter(x=>!st[x.k]||st[x.k].at<=Date.now());
const mistakes=()=>lessons.flatMap((l,i)=>[...l.questions.map((_,j)=>['q',i,j]),...drills[i].map((_,j)=>['d',i,j])]).filter(([t,i,j])=>st['err'+t+i+'-'+j]);
function review(){
const bad=mistakes(),active=due(),x=active[0];
return title('Слова и ошибки','Повторение','Вспомните фразу по-английски и употребите её в своём предложении. После удачной попытки она вернётся через 1, 3, 7, 14 и затем 30 дней. Сложные слова вернутся через 10 минут.')+
`<div class="read"><div class="panel"><div class="eyebrow">На сегодня · ${active.length} из ${vocab.length}</div>${x?`<div class="word">${h(x.b)}</div><button class="btn" id="reveal" onclick="this.hidden=true;this.style.display='none';$('#flip').hidden=false">Показать ответ</button><div id="flip" hidden><div class="pair">${sound(x.a)}<div class="en">${h(x.a)}</div></div><a class="flat" href="#lesson/${x.i}/1">В контексте урока ${num(x.i)} →</a><div class="actions"><button class="btn light" onclick="rate('${x.k}',false)">Ещё раз</button><button class="btn" onclick="rate('${x.k}',true)">Получилось</button></div></div>`:`<h3>На сегодня всё</h3>Следующее повторение — ${new Date(Math.min(...vocab.map(v=>st[v.k].at))).toLocaleString('ru-RU')}`}</div>
${disclosure('Словарь всех уроков',lessons.map((l,i)=>'<h3 style="margin-top:24px">'+num(i)+' · '+h(l.title)+'</h3><div class="example">'+l.glossary.map(pair).join('')+'</div>').join(''))}
<div class="bar"><h2>Работа над ошибками · ${bad.length}</h2></div>${bad.length?bad.map(([type,i,j])=>`<div class="bar"><a class="flat" href="#lesson/${i}/${type==='d'?3:j===0?1:j===4?2:3}">Урок ${num(i)} · ${areas[i]} →</a><button class="flat" onclick="save('err${type}${i}-${j}',false);route()">Убрать из повторения</button></div>${type==='q'?quiz(i,j):drill(i,j)}`).join(''):'<p>Здесь появятся задания, в которых вы ошиблись. После разбора их можно убрать из списка.</p>'}</div>`
}
function rate(k,good){const step=good?Math.min(5,(st[k]?.step||0)+1):0;save(k,{step,at:Date.now()+(step?[0,1,3,7,14,30][step]*86400000:600000)});route()}
function entries(){
const out=[];function add(k,t,path){if(s('n:'+k,'').trim())out.push([k,t,path,st['n:'+k]])}
lessons.forEach((v,i)=>add('L'+i,v.title,'lesson/'+i+'/4'));
cases.forEach((v,i)=>{add('C'+i,v.title,'cases/0/'+i);add('T'+i,v.title+' · второй ответ','cases/0/'+i)});
reading.forEach((v,i)=>add('R'+i,v[3],'library/0/'+i));
course.forEach((v,i)=>add('P'+i,'Проект '+v.level,'plan/'+i));
allUnits.forEach((v,i)=>v.topics.forEach((a,j)=>add('M'+i+'-'+j,a[0],'plan/'+Math.floor(i/8)+'/'+i%8+'/'+j)));
add('baseline','Входная работа','test/0/1');add('free','Свободная запись','notes');return out
}
function notes(){
const out=entries(),completed=lessons.filter((_,i)=>st['done'+i]).length;
return title('Ваши работы','Тетрадь','Черновики, результаты и отметки хранятся в этом браузере. Чтобы перенести их на другое устройство или сохранить перед очисткой истории, скачайте резервную копию.')+
`<div class="panel"><strong>Уроки B1 · ${completed}/8 &nbsp; &nbsp; Темы · ${Object.keys(st).filter(k=>k.startsWith('topic')&&st[k]).length}/200 &nbsp; &nbsp; Ситуации · ${cases.filter((_,i)=>st['case'+i]).length}/15</strong>
<div class="actions"><button class="btn" onclick="download('English_Studies_progress.json',JSON.stringify({format:key,progress:st},null,2),'application/json')">${ico('down')} Резервная копия</button><button class="btn light" onclick="exportNotes()">Скачать тексты</button></div>
${disclosure('Восстановить из копии','<p>Выберите ранее сохранённый JSON. Перед заменой текущих записей появится запрос подтверждения.</p><input type="file" accept=".json" aria-label="Копия прогресса" onchange="restore(this)">')}</div>
${note('free','Свободная запись','Новые выражения, вопросы к преподавателю…')}<div class="bar"><h2>Сохранённые ответы</h2></div>${out.filter(x=>x[0]!=='free').map(([k,t,path,v])=>`<a class="row" href="#${path}"><div class="space"><h3>${h(t)}</h3><div class="small">${h(v.slice(0,170))}${v.length>170?'…':''}</div></div>${ico('right')}</a>`).join('')||'<p>Напишите ответ в уроке или кейсе. Ссылка на него появится здесь.</p>'}`
}
function exportNotes(){download('English_Studies_notes.txt',entries().map(([k,t,path,v])=>t+'\n\n'+v).join('\n\n────\n\n')||'Записей пока нет.')}
async function restore(input){
try{
const f=input.files[0];if(!f)return;if(f.size>5500000)throw Error();
const {format,progress}=JSON.parse(await f.text());
if(format!==key||!progress||Object.getPrototypeOf(progress)!==Object.prototype)throw Error();
for(const [k,v] of Object.entries(progress)){
let ok=false;
if(k==='last')ok=typeof v==='string'&&/^lesson\/[0-7]\/[0-4]$/.test(v);
else if(k==='size')ok=Number.isInteger(v)&&v>=14&&v<=22;
else if(k==='test')ok=Array.isArray(v)&&v.length<=16&&v.every(n=>[0,1,2].includes(n));
else if(k==='lang')ok=['en-GB','en-US'].includes(v);
else if(/^word\d+-\d+$/.test(k))ok=Number.isFinite(v.at)&&Number.isInteger(v.step)&&v.step>=0&&v.step<=5;
else if(/^q\d+-\d+$/.test(k))ok=[0,1,2].includes(v);
else if(/^(n:[a-zA-Z0-9-]+|d\d+-\d+)$/.test(k))ok=typeof v==='string';
else if(/^(base|done|rub|errq|errd|topic|read|case|d)[\d-]+(ok)?$/.test(k))ok=typeof v==='boolean';
if(!ok)throw Error()
}
if(!confirm('Заменить текущие ответы и прогресс данными этой копии?'))return;
localStorage.setItem(key,JSON.stringify(progress));st=progress;zoom(0);route();toast('Данные восстановлены')
}catch{toast('Не удалось загрузить копию. Данные не изменены.')}finally{input.value=''}
}
function about(){return title('English Studies','Как заниматься','Рабочая цель — уверенный C2, академическая грамотность и естественная речь в разных обстоятельствах. Ваш акцент и биография могут оставаться вашими.')+
`<div class="read"><section><h2>С чего начать</h2><p>Если трудно строить фразы, начните с первого урока. Диагностика займёт несколько минут и подскажет, где задержаться. Алфавит отдельно учить не нужно. Буквы пригодятся, например, когда вы диктуете имя или уточняете аббревиатуру.</p>
<div class="actions">${go('test','Диагностика')}${go('lesson/0/0','Первый урок',true)}</div></section>
<section><h2>Разделите урок на три подхода</h2><ol><li>Разберите теорию. Переведите два примера обратно с русского, не глядя в оригинал. Прочитайте текст и перескажите его своими словами.</li><li>На следующий день послушайте сообщение дважды. Назовите главное и детали. Откройте расшифровку и проверьте, где потеряли смысл. Пройдите практику.</li><li>Напишите ответ и запишите голос. Сравните с образцом, отметьте критерии. Спустя несколько дней перенесите тот же приём в другую ситуацию.</li></ol></section>
<section><h2>Как понять, что пора дальше</h2><p>Пройдите пять тем модуля и примените их без образца. В конце ступени выполните проект и сверьтесь с тремя критериями. Если один не выполнен, повторите соответствующий навык на другом материале. Для речи и письма попросите собеседника дать обратную связь. Итоговый уровень оценивайте по независимым образцам работы.</p><p>B1+ здесь служит промежуточной ступенью. Курс использует международные ориентиры, собственные темы и задания. Он не выдаёт сертификаты.</p></section>
<section><h2>Как углубить тему</h2><p>Откройте «Препромпты», выберите модуль и «Карта модуля без пробелов». Скопируйте инструкцию в чат. По полученной карте последовательно закажите один подробный урок, практику, разбор ответа и повторение. После выполнения следующего задания проверьте, переносится ли навык. Для занятий с книгой начните с её страницы.</p></section>
<h2>Методические ориентиры</h2>
<p>${ext('https://rm.coe.int/16809ea0d4','Council of Europe · CEFR Companion Volume')} — понимание, самостоятельное высказывание, взаимодействие и передача смысла другому человеку.</p>
<p>${ext('https://www.cambridgeenglish.org/exams-and-tests/qualifications/proficiency/format/','Cambridge English · C2 Proficiency')} — комплексные задания по чтению, письму, аудированию и речи.</p>
<p>${ext('https://www.phrasebank.manchester.ac.uk/using-cautious-language/','University of Manchester · Academic Phrasebank')} — точность научной формулировки.</p>
<p>${ext(reading[12][4],'Harvard College Writing Center')} — тезис и работа с возражениями.</p></div>`}
function searchCourse(){
popup('Поиск по курсу','<input type="search" id="find" placeholder="Например, артикли, переговоры, love" aria-label="Запрос" oninput="results(this.value)"><div id="results"></div>');$('#find').focus();results('')
}
function results(q){
const all=[];
function add(t,label,path,extra=''){all.push([t,label,path,(t+' '+label+' '+extra).toLowerCase()])}
lessons.forEach((v,i)=>add(v.title,'Урок '+num(i),'lesson/'+i+'/0',v.subtitle+' '+v.theory.map(b=>b.body).join(' ')));
cases.forEach((v,i)=>add(v.title,v.field,'cases/0/'+i,v.scene+' '+v.input));
reading.forEach(([l,type,a,t],i)=>add(t,a,'library/0/'+i,type));
prompts.templates.forEach((v,i)=>add(v.title,'Препромпт','prompts/0/'+i,v.summary));
allUnits.forEach((v,i)=>v.topics.forEach((a,j)=>add(a[0],levels[Math.floor(i/8)]+' · '+v.title,'plan/'+Math.floor(i/8)+'/'+i%8+'/'+j,a.join(' '))));
vocab.forEach(v=>add(v.a,v.b,'lesson/'+v.i+'/1'));
const words=q.toLowerCase().trim().split(/\s+/);
$('#results').innerHTML=all.filter(x=>words.every(w=>x[3].includes(w))).sort((a,b)=>Number(b[0].toLowerCase().includes(words[0]))-Number(a[0].toLowerCase().includes(words[0]))).slice(0,30).map(([v,d,p])=>`<a class="row" href="#${p}"><div class="space"><strong>${h(v)}</strong><div class="small">${h(d)}</div></div>${ico('right')}</a>`).join('')||'Совпадений нет. Попробуйте часть слова.'
}
$('#menu').innerHTML=ico('menu',23);$('.searchBtn').innerHTML=ico('search',18)+'<span>Поиск</span> <kbd>⌘ K</kbd>';
zoom(0);route();


function placement(){
return title('Входная работа · B1','Одна встреча, два сообщения','Сохраните первую попытку. Через несколько модулей выполните похожую задачу с другими условиями и сравните, что теперь удаётся без подсказки.')+
`<div class="read"><div class="box"><h3>Прочитайте сообщение друга</h3><div lang="en" class="en">I’d love to come to the reading group on Thursday. I can be there at six, but I’m using crutches this week. Can we meet somewhere without stairs? I have to leave at seven.</div></div>
<h2>Послушайте ответ библиотеки</h2><p>Запишите, что точно изменилось и что ещё нужно уточнить. Успеет ли друг на всю встречу?</p>
<div class="panel">${player(placementAudio)}${disclosure('Проверить по расшифровке','<div class="en" lang="en">'+placementAudio+'</div>')}</div>
<h2>Ответьте по-английски</h2><p>Напишите в библиотеку 45–70 слов. Объясните, почему нужны изменения, запросите подходящее помещение и уточните время окончания. Затем за 30 секунд расскажите другу, что уже известно и чего вы пока не можете обещать.</p>
${note('baseline','Письмо и тезисы для разговора')}${recorder()}<div class="bar"><h3>Сравните после попытки</h3></div>${disclosure('Факты и возможный ответ',`<p>В четверг начало перенесли с 18:00 на 18:30. Комната наверху, лифт не работает. Комнату без лестницы нужно запросить до полудня завтра. Окончание встречи неизвестно.</p><div class="en" lang="en">Hi Kate, thanks for letting me know. One of our members is using crutches and can’t manage the stairs. Could you book the room next door for us and confirm that it has step-free access? He needs to leave at seven. What time will the meeting end?</div><p class="en" lang="en">We’re starting at half past six. I’m checking whether we can use a room without stairs. I’ll let you know as soon as I hear back.</p>`)}
${['Чтение. Учтены и лестница, и время ухода друга.','Слух. Начало встречи и срок звонка записаны точно.','Письмо. Библиотека понимает, что нужно подтвердить.','Речь. Получилось объяснить ситуацию без чтения с листа.','Точность. Новое помещение не названо уже согласованным.'].map((t,i)=>tick('base'+i,t)).join('')}
<div class="actions">${go('lesson/0/0','Первый урок')}${go('test','Грамматика',true)}</div></div>`
}

