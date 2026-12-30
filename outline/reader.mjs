import {cues} from './learning.mjs';
import {alphabet,glyphs,letterTracks,letterComparison} from './alphabet.mjs';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {strict as assert} from 'node:assert';
import {studies,audioSets,signalNotes,signalWindows} from './studies.mjs';

const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
// Keep short phonemic transcriptions intact in narrow columns.
const prose=s=>escape(s)
  .replace(/\/[a-z\u0250-\u02FF\u0300-\u036F.θðæœŋ()ⁿ]{1,34}\/|\[[a-z\u0250-\u02FF\u0300-\u036F.θðæœŋ()ⁿ]{1,34}\]/gu,t=>`<span class="phonemic">${t}</span>`)
  .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+?)\*/g,(_,word)=>/[а-яё]/i.test(word)?`<i>${word}</i>`:`<i lang="en">${word}</i>`);
const highlight=s=>escape(s).replace(/\[([^\]]+)\]/g,'<mark>$1</mark>');
export const manuscript=id=>new URL('chapters/'+id+'.md',import.meta.url);
export const analysis=id=>new URL('analyses/'+id+'.md',import.meta.url);
// A second analysis may highlight another part of the same recording.
const transcripts=new Map();
for(const {lines} of Object.values(audioSets)){
  for(const [clip,words,detail] of lines){
    const plain=words.replaceAll(/[\[\]]/g,'');
    assert(plain.trim()&&detail.trim(),'Missing transcript or gloss for '+clip);
    if(transcripts.has(clip))assert.equal(plain,transcripts.get(clip),'Conflicting transcript for '+clip);
    transcripts.set(clip,plain);
  }
}
const speech=JSON.parse(fs.readFileSync(new URL('speech.json',import.meta.url),'utf8'));
for(const [line,{clip,words}] of Object.entries(speech)){
  assert(!transcripts.has(clip)&&/^v-[a-z0-9-]+$/.test(clip),clip);
  assert.equal(words.map(w=>w[0]).join(' '),line);
  let last=0;
  for(const [text,ipa,start,end] of words){
    assert(text&&ipa&&Number.isInteger(start)&&Number.isInteger(end)&&start>=last&&end>start,line);
    last=end;
  }
  transcripts.set(clip,line);
}
function pronounce(line,version){
  const item=speech[line];
  if(!item)return '';
  const parts=item.words.map(([word,ipa,start,end])=>
    `<button type="button" class="ipa-piece" data-gate-start="${start}" data-gate-end="${end}" data-ipa-start="${start}" aria-pressed="false" aria-label="Повторить ${escape(word)}"><span lang="en">${escape(word)}</span><span>${escape(ipa)}</span></button>`).join('');
  return `<span class="speech-sample voice-row"><button type="button" class="play" data-sound="./audio/${item.clip}.mp3?v=${version}" aria-pressed="false" aria-label="Слушать · ${escape(line)}"><span class="play-icon" aria-hidden="true"></span><span class="play-text">Слушать</span></button><button type="button" class="ipa-toggle" aria-expanded="false" aria-label="Транскрипция · ${escape(line)}">МФА</button><span class="ipa-panel" hidden><span class="ipa-parts" role="group" aria-label="Слова в записи">${parts}</span><span class="ipa-note">Американское произношение · синтез Flite. Нажмите на слово, чтобы повторить его в записи.</span></span><span class="audio-status" role="status"></span></span>`;
}
function addSpeech(html,version){
  return html.replace(/<i lang="en">([^<>]+)<\/i>/g,(markup,line)=>markup+pronounce(line,version));
}

export const tracks=[...transcripts.keys()].map(id=>id+'.mp3').concat(letterTracks).sort();

function comparison(id,version) {
  const {title,variants,clips}=studies[id];
  function playback(i,line){
    if(!clips)return pronounce(line.replaceAll(/[\[\]]/g,''),version);
    assert.equal(clips.length,variants.length,id);
    const clip='v-'+clips[i];
    assert.equal(transcripts.get(clip),line.replaceAll(/[\[\]]/g,''),clip);
    return `<button type="button" class="play" data-sound="./audio/${clip}.mp3?v=${version}" aria-pressed="false" aria-label="Слушать · ${escape(transcripts.get(clip))}"><span class="play-icon" aria-hidden="true"></span><span class="play-text">Слушать</span></button>`;
  }
  assert(title.trim()&&variants.length>1 && new Set(variants.map(v=>v[0])).size===variants.length,id);
  for(const v of variants)assert(v.length===4 && v.every(item=>item.trim()) && !/[\[\]]/.test(v[1].replace(/\[[^\[\]]+\]/g,'')),id);
  const buttons=variants.map(([name],i)=>`<button aria-pressed="${!i}" aria-controls="${id}-${i}" data-variant="${i}">${escape(name)}</button>`).join('');
  const both=id.startsWith('sl-');
  const texts=variants.map(([name,line,translation,detail],i)=>`<div id="${id}-${i}" class="variant" data-caption="${escape(name)}" ${i&&!both?'hidden':''}><p lang="en" class="spoken">${highlight(line)}</p>${playback(i,line)}<p class="translation">${escape(translation)}</p><p class="explanation">${prose(detail)}</p></div>`).join('');
  return `<figure class="study compare${both?' show-all':''}"><figcaption>${escape(title)}</figcaption><div class="variation-line" role="group" aria-label="${escape(title)}">${buttons}<button type="button" class="compare-all" aria-pressed="${both}">${both?'Один вариант':'Сравнить все'}</button></div><div aria-live="polite">${texts}</div>${clips?'<small>Синтез речи, Flite · американское произношение</small><span class="audio-status" role="status"></span>':''}</figure>`;
}
function finalK(){
  const forms=[
    ['pa','ck','pæk','пачка','пачки','Краткий /æ/ записан одной буквой, за ним сразу /k/.'],
    ['boo','k','bʊk','книга','книги','Краткий /ʊ/ записан двумя буквами oo.'],
    ['comi','c','ˈkɒmɪk','комикс','комиксы','Основа оканчивается безударным -ic.'],
    ['bi','ke','baɪk','велосипед','велосипеды','Буква e уже была в обозначении гласного /aɪ/ вместе с i.'],
    ['techni','que','tekˈniːk','метод','методы','Буквы que вместе обозначают конечное /k/.'],
    ['bo','x','bɒks','коробка','коробки','В основе уже есть /s/ в составе /ks/.']
  ];
  const choices=(key,label,options)=>'<div class="variation-line" role="group" aria-label="'+label+'">'+
    options.map((word,i)=>'<button type="button" data-'+key+'="'+i+'" aria-pressed="'+(i===0)+'">'+escape(word)+'</button>').join('')+'</div>';
  const pairs=forms.map(([start,end,ipa,one,many,why],i)=>[false,true].map(plural=>{
    const suffix=end==='x'?'es':'s', word=start+end;
    const phonemes=ipa+(plural?(end==='x'?'ɪz':'s'):'');
    const detail=plural?(end==='x'?' У прибавленного -es есть свой гласный /ɪ/.':' У прибавленного -s нет своего гласного. После /k/ слышится /s/.'):'';
    const split=plural?word+' + '+suffix:'Основа целиком';
    return '<div data-pair="'+i+Number(plural)+'"'+(i||plural?' hidden':'')+'><p lang="en" class="spoken">'+
      (plural?word+'<mark>'+suffix+'</mark>':start+'<mark>'+end+'</mark>')+' /'+phonemes+'/</p>'+
      '<p class="translation">'+(plural?many:one)+' · '+split+'</p><p class="explanation">'+why+detail+'</p></div>';
  }).join('')).join('');
  return '<figure class="study agreement spelling-matrix"><figcaption>Конец основы и показатель числа</figcaption>'+
    choices('head','Основа',forms.map(([start,end])=>start+end))+
    choices('work','Число',['Единственное','Множественное'])+'<div aria-live="polite" aria-atomic="true">'+pairs+'</div></figure>';
}
function editorAgreement(){
  const choices=(key,label,singular,plural)=>
    `<div class="variation-line" role="group" aria-label="${label}"><button type="button" data-${key}="0" aria-pressed="true">${singular}</button><button type="button" data-${key}="1" aria-pressed="false">${plural}</button></div>`;
  const pairs=['00','01','10','11'].map((pair,i)=>{
    const many=pair[0]==='1', journals=pair[1]==='1';
    const editor=many?'editors':'editor', verb=many?'are':'is';
    const ru=[many?'Редакторы':'Редактор',journals?'журналов':'журнала',many?'готовы.':'готов.'].join(' ');
    const reason=[
      'Один редактор и один журнал. По этой строке ещё нельзя понять, на какое из двух слов мы опирались при выборе is.',
      'Журналов несколько, а к встрече готов один человек. Ближайшее к глаголу слово journals могло бы подсказать неверный ответ.',
      'Журнал один, а готовы несколько человек. Даже рядом с journal нам нужна форма are.',
      'Здесь оба существительных стоят во множественном числе. Если оставить один журнал, форма are сохранится. Если оставить одного редактора, она сменится на is.'
    ][i];
    return `<div data-pair="${pair}"${i?' hidden':''}><p lang="en" class="spoken">The <mark>${editor}</mark> of the journal${journals?'s':''} <mark>${verb}</mark> ready.</p><p class="translation">${ru}</p><p>Без уточнения — <i lang="en">The ${editor} ${verb} ready.</i></p><p class="explanation">${reason}</p></div>`;
  });
  return '<figure class="study agreement"><figcaption>От чего зависит выбор между is и are?</figcaption>'+
    choices('head','Кто готов','Один редактор','Несколько редакторов')+
    choices('work','Сколько изданий','Один журнал','Несколько журналов')+
    '<div aria-live="polite" aria-atomic="true">'+pairs.join('')+'</div></figure>';
}
function vowelMap(lines,formants){
  assert.equal(formants.length,lines.length,'Each recording needs one vowel measurement');
  // Both axes run from high to low values, as on a conventional vowel plot.
  const x=f=>52+(3000-f)*.22, y=f=>35+(f-300)*.34;
  const grid=[3000,2500,2000,1750].map(f=>
    `<path d="M${x(f)} 35v204"/><text x="${x(f)}" y="24" text-anchor="middle">${f}</text>`).join('')+
    [300,500,700,900].map(f=>
    `<path d="M52 ${y(f)}h275"/><text x="43" y="${y(f)+5}" text-anchor="end">${f}</text>`).join('');
  const points=formants.map(([f1,f2],i)=>{
    assert(Number.isFinite(f1)&&f1>=300&&f1<=900&&Number.isFinite(f2)&&f2>=1750&&f2<=3000,'Point outside vowel plot');
    const word=escape(lines[i][1].replaceAll(/[\[\]]/g,''));
    const left=x(f2)>230;
    return `<g data-point="${i}" transform="translate(${x(f2)},${y(f1)})"><circle r="5"/><text lang="en" x="${left?-13:13}" y="5" text-anchor="${left?'end':'start'}">${word}</text></g>`;
  }).join('');
  return `<div class="vowel-map"><svg viewBox="0 0 360 272" aria-hidden="true">${grid}${points}<text x="52" y="263">F1 ↓</text><text x="327" y="263" text-anchor="end">← F2</text></svg></div>`;
}
function terrain(){
  const routes=[
    ['От станции',362,'M180 323l-9 13h18Z','Cross the bridge. Number 18 is on your left.','Переезжайте мост. Дом 18 будет слева.'],
    ['Из центра',164,'M180 207l-9 -13h18Z','Stop before the bridge. Number 18 is on your right.','Остановитесь перед мостом. Дом 18 будет справа.']
  ];
  const buttons=routes.map(([name],i)=>`<button aria-pressed="${!i}" aria-controls="route-${i}" data-variant="${i}">${name}</button>`).join('');
  const views=routes.map(([name,y,arrow,line,ru],i)=>`
    <div id="route-${i}" class="variant" data-caption="${name}" ${i?'hidden':''}>
      <svg viewBox="0 0 360 398" role="img" aria-label="Уэстфорд. ${name}. ${ru} Север сверху. Река течёт на восток. Дом на северном берегу западнее Милл-роуд. Библиотека южнее северной границы города, ферма севернее.">
        <rect width="360" height="398" fill="#eef2e6"/>
        <rect y="64" width="360" height="334" fill="#f7f4ed"/>
        <path d="M0 64H360" stroke="#546244" stroke-width="2" stroke-dasharray="6 4"/>
        <path d="M0 301Q82 276 180 287T360 274" fill="none" stroke="#acd6df" stroke-width="40"/>
        <path d="M40 293l52 -6m-11 -7l11 7 -9 9" stroke="#19556b" stroke-width="3" fill="none"/>
        <path d="M180 0V398" stroke="#ddd4c3" stroke-width="24"/>
        <path d="M166 257V316M194 257V316" stroke="#5d5549" stroke-width="4"/>
        <g fill="#28372f">
          <path d="M27 27l-8 22 8 -5 8 5Z"/>
          <rect x="198" y="23" width="15" height="15"/>
          <rect x="198" y="102" width="15" height="15"/>
          <circle cx="180" cy="164" r="7"/><circle cx="180" cy="362" r="7"/>
          <text x="20" y="21">N</text><text x="224" y="37">Farm</text>
          <text x="12" y="85">Town boundary</text><text x="224" y="116">Library</text>
          <text x="10" y="170">Town centre</text><text x="208" y="222">Mill Road</text>
          <text x="212" y="294">Bridge</text><text x="210" y="368">Station</text>
        </g>
        <path d="M180 ${y}V243H149" stroke="#a5371c" stroke-width="5" fill="none"/>
        <path fill="#a5371c" d="${arrow}M143 243l12 -8v16Z M102 237l16 -13 16 13v20h-32Z"/>
        <text x="118" y="251" fill="white" text-anchor="middle" font-weight="bold">18</text>
      </svg>
      <p class="spoken" lang="en">${line}</p><p class="translation">${ru}</p>
    </div>`).join('');
  return `<figure class="study compare terrain"><figcaption>Уэстфорд · схема без масштаба</figcaption><div class="variation-line" role="group" aria-label="Путь к дому 18">${buttons}</div><div aria-live="polite">${views}</div></figure>`;
}

// Milliseconds from the start of the decoded MP3, then F0 samples at 10 ms.
// Zero is a missing estimate. Never draw a line through it.
const gateSources=JSON.parse(fs.readFileSync(new URL('gates.json',import.meta.url),'utf8'));
const contours=JSON.parse(fs.readFileSync(new URL('pitch.json',import.meta.url),'utf8'));
function phrasedText(words,cuts){
  if(!cuts.length)return highlight(words);
  const parts=words.split(' | ');
  assert.equal(parts.length,cuts.length+1,words);
  return parts.map((part,i)=>{
    assert(part.trim()&&!part.includes('|')&&!part.replace(/\[[^\]]+\]/g,'').match(/[\[\]]/),words);
    return `<span data-phrase-start="${i?cuts[i-1]:0}">${highlight(part)}</span>`;
  }).join(' <span class="phrase-break" aria-hidden="true">|</span> ');
}
function contour(clip,detail,cuts){
  const [duration,offset,values,sha]=contours[clip];
  assert.equal(sha,createHash('sha256').update(fs.readFileSync(new URL('../docs/audio/'+clip+'.mp3',import.meta.url))).digest('hex'),'Pitch recording changed: '+clip);
  assert(values.length>0&&offset>=0&&offset+10*(values.length-1)<=duration&&values.some(Boolean),clip);
  const x=t=>42+300*t/duration, y=f=>12+(300-f)*.4;
  const path=values.map((hz,i)=>{
    assert(Number.isInteger(hz)&&(hz===0||hz>=50&&hz<=300),clip);
    return hz?(values[i-1]?'L':'M')+x(offset+i*10).toFixed(1)+' '+y(hz).toFixed(1):'';
  }).join('');
  const grid=[100,200,300].map(hz=>`<path d="M42 ${y(hz)}h300"/><text x="34" y="${y(hz)+4}" text-anchor="end">${hz}</text>`).join('');
  const boundaries=cuts.map((time,i)=>{
    assert(Number.isInteger(time)&&time>(cuts[i-1]??0)&&time<duration,clip);
    return `<path class="pitch-cut" d="M${x(time).toFixed(1)} 6v109"/>`;
  }).join('');
  const label=escape(detail)+' Длина записи '+duration+' мс. Разрывы там, где нет надёжной оценки.';
  return `<svg class="pitch" viewBox="0 0 360 142" role="img" aria-label="Частота основного тона, Гц. ${label}">
    <g class="pitch-grid">${grid}<text x="34" y="115" text-anchor="end">Гц</text><text x="42" y="133">0</text>
      <text x="192" y="133" text-anchor="middle">${Math.round(duration/2)}</text><text x="342" y="133" text-anchor="end">${duration} мс</text></g>
    ${boundaries}<path d="${path}" class="pitch-line"/><path class="pitch-now" d="M42 6v109" visibility="hidden"/></svg>`;
}

function listen(id,version) {
  const {title,note,lines,blind=false,formants,corpus,pitch,gates}=audioSets[id];
  if(gates)assert.equal(gates.length,lines.length,id);
  const plot=formants?vowelMap(lines,formants):'';
  const recorded=corpus==='fsdd';
  const order=recorded?`<div class="variation-line" role="group" aria-label="Порядок записей"><button data-order="word" aria-pressed="true">По словам</button><button data-order="speaker" aria-pressed="false">По голосам</button></div>`:'';
  const credit=corpus==='librispeech'?` <a href="./audio-credits.txt?v=${version}" target="_blank" rel="noopener">LibriSpeech · CC BY 4.0</a>`:corpus==='nasa'?` <a href="./audio-credits.txt?v=${version}" target="_blank" rel="noopener">NASA · Источники записей</a>`:recorded?` <a href="./audio-credits.txt?v=${version}" target="_blank" rel="noopener">FSDD · CC BY-SA 4.0</a>`:'';
  const rows=lines.map(([clip,words,detail,cuts=[]],i)=>{
    assert(!cuts.length||pitch,clip);
    const meta=recorded&&clip.match(/^v-(?:acc|str)-([0478])-(jackson|theo)-([01])$/);
    if(recorded)assert(meta,'Missing digit, speaker or take in '+clip);
    if(gates){
      const recorded=gateSources[clip];
      assert(recorded&&recorded[1]===createHash('sha256').update(fs.readFileSync(new URL('../docs/audio/'+clip+'.mp3',import.meta.url))).digest('hex'),'Gated recording changed: '+clip);
    }
    const gateButtons=gates?gates[i].map(([label,start,end])=>{
      assert(label.trim()&&Number.isInteger(start)&&Number.isInteger(end)&&start>=0&&end>start,id);
      assert(end<=gateSources[clip][0],clip);
      return `<button data-gate-start="${start}" data-gate-end="${end}" aria-pressed="false">${escape(label)}</button>`;
    }).join(''):'';
    return `<div class="voice-row${gates?' gated-row':''}"${meta?` data-word="${meta[1]}" data-speaker="${meta[2]}" data-take="${meta[3]}"`:''}>
    ${gates?'<div class="gate-options" role="group" aria-label="Участки записи, вариант '+(i+1)+'">'+gateButtons:''}<button class="play" data-sound="./audio/${clip}.mp3?v=${version}" aria-label="${gates?'Слушать запись целиком, вариант':'Слушать вариант'} ${i+1}" aria-pressed="false"><span class="play-icon" aria-hidden="true"></span><span class="play-text">${gates?'Целиком':'Слушать'}</span></button>${gates?'</div>':''}
    <div class="transcript"${blind?" hidden":""}><span lang="en">${phrasedText(words,cuts)}</span> <span>${escape(detail)}${formants?' F1 ≈ '+formants[i][0]+' Гц, F2 ≈ '+formants[i][1]+' Гц.':''}</span></div>${pitch?contour(clip,detail,cuts):''}</div>`;
  }).join('');
  return `<figure class="study audio-study${blind?" blind":""}"><figcaption>${title}</figcaption>
  <div class="sound-line"><button class="reveal" aria-pressed="${blind}">${blind?"Показать":"Скрыть"} текст${pitch?" и график":""}</button><button class="listen-all">Слушать подряд</button></div>
  ${order}${plot}${rows}<small>${note}${credit}</small><span class="audio-status" role="status"></span></figure>`;
}
function signal(keys,version){
  assert(keys.length===1||keys.length===2,'One or two recordings per plot');
  assert.equal(new Set(keys).size,keys.length,'Duplicate recording in plot');
  const clips=keys.map(key=>{
    const name=transcripts.get('v-'+key);
    assert(name&&Object.hasOwn(signalNotes,key),'Unknown signal '+key);
    return {title:escape(name),note:escape(signalNotes[key]),url:`./audio/v-${key}.mp3?v=${version}`};
  });
  if(clips.length===2&&clips[0].title===clips[1].title){
    clips[0].title+=' · A';
    clips[1].title+=' · B';
  }
  const title=clips.map(c=>c.title).join(' / '),pair=clips.length===2;
  const selector=pair?`<div class="variation-line" role="group" aria-label="Записи для сравнения">${clips.map(({title,note},i)=>
    `<button lang="en" data-recording="${i}" data-description="${note}" aria-pressed="${i===0}">${title}</button>`).join('')}</div>`:'';
  const windows=signalWindows[keys[0]]||[];
  const presets=windows.map(([label,ms,...starts])=>{
    const widths=Array.isArray(ms)?ms:clips.map(()=>ms);
    assert(widths.length===clips.length&&widths.every(x=>Number.isSafeInteger(x)&&x>0)&&
      label.trim()&&starts.length===clips.length&&
      starts.every(x=>Number.isSafeInteger(x)&&x>=0),'Invalid listening window for '+keys[0]);
    return `<button data-window="${starts.join(',')}" data-width="${widths.join(',')}" aria-pressed="false">${escape(label)}</button>`;
  }).join('');
  return `<figure class="study signal" data-trace="${clips[0].url}"${pair?' data-second="'+clips[1].url+'"':''}>
    <figcaption>Осциллограмма и спектрограмма · <span lang="en">${title}</span></figcaption>
    <div class="trace-view" hidden>
      ${selector}
      ${presets?`<div class="variation-line" role="group" aria-label="Участки речи">${presets}</div>`:''}
      <canvas role="img" aria-label="${clips[0].title}. ${clips[0].note}"></canvas>
      <div class="variation-line" role="group" aria-label="Интервал для ${title}">
        <button data-span="0" aria-pressed="true">${pair?'Общий интервал':'Вся запись'}</button><button data-span="200" aria-pressed="false">200 мс</button><button data-span="50" aria-pressed="false">50 мс</button>
      </div>
      <label hidden>Начало участка <input type="range" min="0" step="1" value="0"></label>
      <div class="sound-line"><button class="slice" aria-pressed="false">Слушать участок</button><output></output></div>
    </div>
    <small>${pair?'Одна шкала до конца более короткой записи. ':''}${pair&&presets?'При выборе участка речи время подстраивается под запись. При ручном выборе интервал сохраняется. ':''}${windows.some(([,ms])=>Array.isArray(ms))?'Выбранный участок занимает всю ширину графика. Его длительность указана в скобках. ':''}Время от начала файла. Размах волны показан относительно максимума в этой записи. Чем темнее участок спектрограммы, тем больше энергии в этой полосе частот. Окно анализа 6 мс.</small>
    <span class="audio-status" role="status">${clips.map(c=>'<span lang="en">'+c.title+'</span> — '+c.note).join(' ')}</span>
  </figure>`;
}
function table(group){
  const cells=line=>line.trim().slice(1,-1).split('|').map(v=>prose(v.trim()));
  const headers=cells(group[0]);
  assert(group[1].startsWith('|---'),group[0]);
  const head=headers.map(s=>`<th scope="col">${s}</th>`).join('');
  const rows=group.slice(2).map(line=>{
    const row=cells(line);
    assert.equal(row.length,headers.length,line);
    return '<tr>'+row.map((s,i)=>`<td><b class="cell-label" aria-hidden="true">${headers[i]}</b>${s}</td>`).join('')+'</tr>';
  });
  return `<table><thead><tr>${head}</tr></thead><tbody>${rows.join('')}</tbody></table>`;
}
// Only major topics inside this otherwise very long section need separate menu entries.
const topics=new Map([
  ['Определители и их совместимость','determiners'],
  ['Артикли и отсутствие артикля','articles'],
  ['Указательные формы и местоимения','pronouns'],
  ['Предлоги и предложные отношения','prepositions'],
  ['Сочинение, подчинение и союзы','conjunctions'],
  ['Вспомогательные и смысловые глаголы','auxiliaries']
]);
function render(md,sections,version){
  const anchors=new Set();
  function heading(name){
    const sec=sections[next-1];
    if(!sec)return `<h4>${prose(name)}</h4>`;
    let h=0;
    for(const c of name)h=(Math.imul(h,31)+c.codePointAt(0))>>>0;
    const topic=sec.key==='read-section-category-f6k76e' && topics.get(name);
    const letter=sec.key==='read-section-writing-system-entry-letters' && /^([A-Z]) [a-z]\. /.exec(name);
    const id=letter?'read-letter-'+letter[1].toLowerCase():topic?'read-category-'+topic:sec.key+'-'+h.toString(36);
    (sec.headings??=[]).push({name,id,letter:!!letter});
    assert(!anchors.has(id),id);
    anchors.add(id);
    return `<h4 id="${id}" tabindex="-1"${topic?' data-major="true"':''}>${prose(name)}</h4>`;
  }
  const lines=md.split(/\r?\n/), out=[];
  let i=0, next=0, aside=false;
  while(i<lines.length){
    const l=lines[i++].trimEnd();
    if(!l) continue;
    const cue=l.match(/^:::(note|reference|remember|use|outcome) (.+)$/);
    if(aside)assert(!/^(?:#|:::turn)/.test(l),'Close the aside before a heading or turn');
    if(l.startsWith(':::turn ')){
      assert(next>0 && /^:::turn [a-z][a-z0-9-]*$/.test(l),l);
      out.push('<!--turn '+l.slice(8)+'-->');
    }else if(l===':::matrix final-k'){
      out.push(finalK());
    }else if(l===':::matrix editors'){
      out.push(editorAgreement());
    }else if(l.startsWith(':::recap ')){
      const title=l.slice(9).trim(), body=[];
      assert(!aside && next && title,l);
      while(i<lines.length && lines[i]!==':::end'){
        const note=lines[i++].trim();
        assert(note && !/^(?:#|:::|[>|])/.test(note),'Unexpected recap line '+note);
        body.push('<p>'+prose(note)+'</p>');
      }
      assert(i<lines.length && body.length>=2,'Incomplete recap '+title);
      i++;
      const section=sections[next-1];
      section.notes=(section.notes||0)+1;
      const id='recap-'+section.key+'-'+section.notes;
      out.push(`<aside class="recap" id="${id}" tabindex="-1"><div class="recap-body"><strong>Конспект · ${prose(title)}</strong>${body.join('')}</div><button type="button" class="copy-recap">Скопировать конспект</button> <span role="status"></span></aside>`);
    }else if(l.startsWith(':::aside ')){
      assert(!aside && l.slice(9).trim(),l);
      aside=true;
      out.push('<details class="aside"><summary>'+prose(l.slice(9))+'</summary>');
    }else if(l===':::end'){
      assert(aside,l);
      aside=false;
      out.push('</details>');
    }else if(cue){
      const [,kind,meaning]=cue;
      if(cues[kind]===null)out.push(`<p data-editorial="${kind}">${prose(meaning)}</p>`);
      else out.push(`<div class="guide ${kind}"><strong class="cue">${cues[kind]}</strong><p>${prose(meaning)}</p></div>`);
    }else if(l.startsWith('## ')){
      const sec=sections[next++];
      assert.equal(l.slice(3).trim(),sec?.title,'Missing or unexpected heading '+l);
      if(next>1)out.push('</section>');
      out.push(`<section class="passage" id="${sec.key}"><h3 tabindex="-1">${prose(sec.title)}</h3>`);
    }else if(l.startsWith('### '))out.push(heading(l.slice(4)));
    else if(l===':::alphabet')out.push(alphabet(version));
    else if(l.startsWith(':::letters '))out.push(letterComparison(l.split(' ')[1],version));
    else if(l===':::glyphs')out.push(glyphs());
    else if(l===':::glyph office')out.push(
      '<figure class="study office-ligature"><figcaption>Одна строка в двух режимах набора</figcaption>'+
      '<div class="office-ligature-pair">'+
      '<div><span>Без лигатуры</span><strong lang="en" class="office-separated">office</strong></div>'+
      '<div><span>С лигатурой ffi</span><strong lang="en" class="office-joined">office</strong></div>'+
      '</div></figure>');
    else if(l.startsWith(':::switch '))out.push(comparison(l.split(' ')[1],version));
    else if(l===':::terrain')out.push(terrain());
    else if(l.startsWith(':::signal '))out.push(signal(l.split(' ').slice(1),version));
    else if(l.startsWith(':::listen '))out.push(listen(l.split(' ')[1],version));
    else if(/^(?:\||>|- )/.test(l)){
      const group=[l];
      while(i<lines.length&&lines[i].startsWith(l[0]))group.push(lines[i++]);
      if(l[0]==='|')out.push(table(group));
      else if(l[0]==='>')out.push('<blockquote class="quotation">'+group.map(x=>x.slice(1).trim()).filter(Boolean).map(x=>'<p>'+prose(x)+'</p>').join('')+'</blockquote>');
      else out.push('<ul>'+group.map(x=>'<li>'+prose(x.slice(2))+'</li>').join('')+'</ul>');
    }else{
      assert(!l.startsWith('#')&&!l.startsWith(':::'),l);
      const text=prose(l);
      const principle=/^<strong>(?:(?!<\/strong>).)+<\/strong>$/.test(text);
      out.push((principle?'<p class="principle">':'<p>')+text+'</p>');
    }
  }
  assert(!aside,"Unclosed aside");
  assert.equal(next,sections.length);
  return out.join('\n')+'</section>';
}

// These three articles belong to the reference, outside the lecture sequence.
export const referenceStart=c=>c.id==='writing-system-entry'?4:c.subsections.length;

function contentsSelect(keys){
  const options=keys.map(section=>{
    const list=(section.headings||[]).filter(x=>!x.letter);
    if(!list.length)return '';
    const items=list.map(x=>`<option value="${x.id}">${escape(x.name.replaceAll('*',''))}</option>`).join('');
    return `<optgroup label="${escape(section.title)}">${items}</optgroup>`;
  }).join('');
  if(!options)return '';
  return `<select class="topic-choice" aria-label="Темы этой главы"><option value="">Темы этой главы</option>${options}</select>`;
}

function alphabetGuide(entries,keys){
  const links=keys.map(k=>`<a href="#${k.key}">${escape(k.title)}</a>`).join('');
  const letters=entries.split(/(?=<h4 id="read-letter-)/).filter(Boolean);
  assert.equal(letters.length,26);
  const buttons=letters.map((entry,i)=>{
    const letter=String.fromCharCode(97+i);
    assert(entry.startsWith('<h4 id="read-letter-'+letter+'"'));
    return `<a href="#read-letter-${letter}" lang="en">${letter.toUpperCase()}</a>`;
  }).join('');
  return `<div class="edition reference-book" id="alphabet" data-kind="read" data-part="script" hidden>
    <nav class="chapters-nav"><a class="outline-return" href="#catalog">← К программе</a><a href="#read-writing-system-entry">Правила чтения →</a></nav>
    <article class="essay">
      <h2 tabindex="-1">Английский алфавит</h2>
      <div class="reading-block reference">
        <nav class="guide-links" aria-label="Алфавит и диктовка">${links}</nav>
        <h3>Чтение букв в словах</h3>
        <nav class="letter-list" aria-label="Выбор буквы">${buttons}</nav>
        ${letters.map(entry=>'<div class="letter-entry">'+entry+'</div>').join('')}
      </div>
    </article>
  </div>`;
}

// A named turn is one independently explained question, followed by its analysis.
function pairPassages(theory,examples,keys,other,id){
  const split=html=>html.split(/(?=<section class="passage")/);
  const t=split(theory), a=split(examples);
  const intro=t.length>keys.length?t.shift():'';
  assert.equal(a.length,keys.length,id+' — move introductory examples into the first question');
  assert.equal(t.length,keys.length,id);
  function unpack(fragment){
    const [start,heading,body]=fragment.trim().match(/^(<section [^>]+><h3[^>]*>.*?<\/h3>)([\s\S]*)<\/section>$/)||[];
    assert(start,'Malformed passage '+id);
    const [preface,...bits]=body.split(/<!--turn ([a-z][a-z0-9-]*)-->/);
    assert(!preface.trim() && bits.length>0,'Start with :::turn after '+heading);
    const turns=new Map();
    for(let i=0;i<bits.length;i+=2){
      assert(!turns.has(bits[i])&&bits[i+1].replace(/<h4.*?<\/h4>/g,'').trim(),id+' empty or repeated '+bits[i]);
      turns.set(bits[i],bits[i+1].trim());
    }
    return {heading,turns};
  }
  return intro+t.map((fragment,i)=>{
    const text=unpack(fragment), sample=unpack(a[i]);
    const key=keys[i].key, exampleKey=other[i].key;
    assert.deepEqual([...text.turns.keys()],[...sample.turns.keys()],'Mismatched questions '+key);
    const joined=Array.from(text.turns,([name,body],n)=>{
      const worked=sample.turns.get(name);
      const target=n?exampleKey+'-turn-'+name:exampleKey;
      const analysis='<div class="worked" id="'+target+'" tabindex="-1">'+worked+'</div>';
      const entry=!i&&!n?'<div id="analysis-'+id+'" class="first-example" tabindex="-1">'+analysis+'</div>':analysis;
      return '<div class="explanation-part" data-question="'+name+'">'+body+'</div>\n'+entry+'\n<!--end-question-->';
    }).join('\n');
    // Both sets of headings in the actual reading order, with no duplicated text.
    const all=[...(keys[i].headings||[]),...(other[i].headings||[])].filter(x=>!x.letter);
    const order=new Map([...joined.matchAll(/<h4 id="([^"]+)"/g)].map((x,j)=>[x[1],j]));
    assert.equal(order.size,all.length,key);
    keys[i].headings=all.sort((x,y)=>order.get(x.id)-order.get(y.id));
    return text.heading+joined+'</section>';
  }).join('\n');
}

export function printBook(parts,version,anchors,available){
  const chain=parts.flatMap(part=>part.chapters);
  const markup=[];
  const slug=(kind,x)=>kind+'-'+x.id;
  for(const [pos,c] of chain.entries()){
    if(!available.has(c.id))continue;
    const sources={read:fs.readFileSync(manuscript(c.id),'utf8').trim(),
      analysis:fs.readFileSync(analysis(c.id),'utf8').trim()};
    const lecture=/^:::turn /m.test(sources.read);
    assert.equal(lecture,/^:::turn /m.test(sources.analysis),c.id);
    const blocks=c.subsections.map(s=>[s]);
    for(const kind of lecture?['read']:['read','analysis']){
        const theory=kind==='read';
        const part=parts.find(p=>p.chapters.includes(c));
        const md=sources[kind];
        assert(!md.includes(':::aim '),'Remove chapter aims');
        if(theory){
          assert(!/^:::(?:switch|matrix|recap|listen|signal|letters|glyphs?)\b|^>\s/m.test(md),'Move examples to the analysis of '+c.id);
        }
        const keys=c.subsections.map(s=>({title:s.title,key:kind+'-'+anchors.get(s)}));
        let content=render(md,keys,version);
        if(c.id==='writing-system-entry'&&theory){
          const order=keys.flatMap(s=>s.headings||[]).filter(x=>x.letter).map(x=>x.id.slice(-1)).join('');
          assert.equal(order,'abcdefghijklmnopqrstuvwxyz','Each letter needs its own explanation, in order');
          const start='<h4 id="read-letter-a"';
          const end='>Общие закономерности и словарные ограничения</h4>';
          const close=content.lastIndexOf('<h4 ',content.indexOf(end));
          assert(close>content.indexOf(start)&&content.includes(end),'Missing end of letter reference');
          const from=content.indexOf(start);
          markup.push(alphabetGuide(content.slice(from,close),keys.slice(referenceStart(c))));
          content=content.slice(0,from)+'<a class="reference-link" href="#alphabet">Справочник по буквам A–Z →</a>'+content.slice(close);
        }
        if(lecture){
          const other=c.subsections.map(s=>({title:s.title,key:'analysis-'+anchors.get(s)}));
          assert(!sources.analysis.includes(':::aim '));
          content=pairPassages(content,render(sources.analysis,other,version),keys,other,c.id);
        }
        if(c.id==='silent-letters'){
          content=addSpeech(content,version);
          // The analysis splits some rules across two contexts.
          const links=[[0,0,1,2,3,4],[0,0,1,1,2,3,4,4,0]];
          for(const [i,block] of keys.entries()){
            const heads=block.headings||[];
            const rules=heads.filter(h=>h.id.startsWith('read-'));
            const cases=heads.filter(h=>h.id.startsWith('analysis-'));
            assert.equal(links[i].length,cases.length,block.title);
            cases.forEach((head,j)=>{
              const target=rules[links[i][j]].id;
              content=content.replace('<h4 id="'+head.id+'"','<h4 id="'+head.id+'" data-rule-heading="'+target+'"');
            });
          }
        }
        function sectionLink(s){
          const links=[`<a class="section-jump" href="#${s.key}">${escape(s.title)}</a>`];
          if(s.key==='read-section-category-f6k76e'){
            for(const [title,topic] of topics){
              const key='read-category-'+topic;
              assert(content.includes('id="'+key+'"'),title+' needs a heading');
              links.push(`<a class="section-jump minor" href="#${key}">${escape(title)}</a>`);
            }
          }
          return links.join('');
        }
        const notes=[...content.matchAll(/<aside class="recap" id="([^"]+)"[^>]*><div class="recap-body"><strong>Конспект · (.*?)<\/strong>/g)];
        const noteMenu=notes.length?'<select class="topic-choice recap-choice" aria-label="Конспекты главы"><option value="">Конспекты главы</option>'+
          notes.map(([,id,title])=>'<option value="'+id+'">'+title.replace(/<[^>]+>/g,'')+'</option>').join('')+'</select>':'';
        const items=part.chapters.filter(t=>available.has(t.id)).map(target=>{
          const same=c===target;
          const link=`<a class="chapter-jump" href="#${kind}-${target.id}"${same?' aria-current="page"':''}>${escape(target.title)}</a>`;
          return link+(same?keys.slice(0,referenceStart(c)).map(sectionLink).join(''):'');
        });
        const refs=keys.slice(referenceStart(c));
        if(items.length<part.chapters.length)items.push('<a class="chapter-jump" href="#part-'+part.id+'">Все темы раздела и план →</a>');
        const refLinks=refs.length?'<div class="reference-topics" hidden>'+refs.map(sectionLink).join('')+'</div>':'';
        const after=chain[pos+1];
        const separate=after&&!available.has(after.id) && chain.slice(pos+2).find(item=>available.has(item.id));
        const fragments=content.split(/(?=<section class="passage")/);
        const intro=fragments.length>keys.length?fragments.shift():'';
        assert.equal(fragments.length,keys.length,c.id);
        content=blocks.map((group,i)=>{
          const key=anchors.get(group[0]);
          const following=i+1===referenceStart(c)?null:blocks[i+1]?.[0];
          const next=theory&&!lecture?['Разбор',i?'analysis-'+key:slug('analysis',c),group[0].title]:
            following?[i>=referenceStart(c)?'Дальше в справочнике':'Следующая тема','read-'+anchors.get(following),following.title]:
            i>=referenceStart(c)?['Справочник','alphabet','Алфавит A–Z']:
            after&&available.has(after.id)?[part.chapters.includes(after)?'Следующая глава':'Следующий раздел · '+parts.find(p=>p.chapters.includes(after)).title,slug('read',after),after.title]:
            after?['Дальше по программе · план главы','chapter-'+after.id,after.title]:null;
          const back=theory?'':`<div class="theory-back"><a href="#read-${i?key:c.id}">К теории</a></div>`;
          // A separate chapter remains optional. Never advance the sequence across a gap.
          const extra=separate&&next?.[1]==='chapter-'+after.id?
            `<span>Отдельная глава с лекциями</span><a class="separate-reading" href="#read-${separate.id}">${escape(separate.title)} →</a>`:'';
          const nav=next?`<nav class="after-text" aria-label="Дальше по курсу"><span>${escape(next[0])}</span><a rel="next" href="#${next[1]}">${escape(next[2])} →</a>${extra}</nav>`:'';
          const reference=i>=referenceStart(c)?'<span data-reference hidden></span>':'';
          return `<div class="reading-block">${reference}${back}${i?'':intro}${fragments.splice(0,group.length).join('')}${nav}</div>`;
        }).join('');
        const navId='contents-'+(theory?c.id:slug(kind,c));
        const context=lecture?'Лекция':theory?'Теория':'Разборы после теории';
        markup.push(`<div class="edition" id="${slug(kind,c)}" data-kind="${kind}"${lecture?' data-lecture="true"':''} data-chapter="${pos+1}" data-part="${part.id}" hidden>
          <nav class="chapters-nav" aria-label="${escape(part.title)}">
            <a class="outline-return" href="#row-${part.id}">← К программе</a>
            <details class="contents" id="${navId}"><summary>Оглавление</summary><div class="chapter-list">${contentsSelect(keys.slice(0,referenceStart(c)))}${noteMenu}${items.join('')}${refLinks}</div></details>
          </nav>
          <article class="essay">
          <div class="reading-context"><b>${context}</b> · ${escape(part.title)}</div>
          <h2 tabindex="-1">${escape(c.title)}</h2>
          ${content}</article>
         </div>`);
    }
  }
  return markup.join('\n');
}
