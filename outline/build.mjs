// Static course export. Only chapters with a corresponding manuscript open for reading.
import {manuscript,analysis,printBook,tracks,referenceStart} from './reader.mjs';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { strict as assert } from 'node:assert';
const data = JSON.parse(fs.readFileSync(new URL('program.json', import.meta.url), 'utf8'));
const divisions=JSON.parse(fs.readFileSync(new URL('divisions.json',import.meta.url),'utf8'));
const goals=JSON.parse(fs.readFileSync(new URL('goals.json',import.meta.url),'utf8'));
assert.deepEqual(Object.keys(goals),data.map(p=>p.id),'Each section requires a learning goal in program order');
const stages=JSON.parse(fs.readFileSync(new URL('stages.json',import.meta.url),'utf8'));
const dest = new URL('../docs/', import.meta.url);
// Preserve the original material for editorial checks, with only academic content in Pages.
const archiveAudio=new URL('archive/special/audio/',import.meta.url);
// Sparse builds receive the GitHub tree of an immutable revision. Local
// recordings take precedence. Both build modes use identical Git blob IDs.
const remote = process.env.COURSE_GIT_TREE ?
  JSON.parse(fs.readFileSync(process.env.COURSE_GIT_TREE,'utf8')) : null;
const knownAudio=new Map();
if(remote){
  assert(remote.truncated===false && /^[a-f0-9]{40}$/.test(remote.sha),'Use a complete, pinned Git tree');
  for(const entry of remote.tree){
    if(entry.type!=='blob'||! /^(?:docs|outline\/archive\/special)\/audio\//.test(entry.path))continue;
    assert(entry.size>0 && /^[a-f0-9]{40}$/.test(entry.sha),entry.path);
    knownAudio.set(entry.path,entry.sha);
  }
  console.log('Unchanged audio verified by Git tree',remote.sha,'·',knownAudio.size,'files');
}
function audioFiles(prefix,dir){
  const files=new Set([...knownAudio.keys()].filter(path=>path.startsWith(prefix)).map(p=>p.slice(prefix.length)));
  if(!remote||fs.existsSync(dir))for(const name of fs.readdirSync(dir))files.add(name);
  return [...files].sort();
}
function audioHash(name){
  const url=new URL('audio/'+name,dest);
  if(remote&&!fs.existsSync(url)){
    const sha=knownAudio.get('docs/audio/'+name);
    assert(sha,'Missing local and remote recording '+name);
    return sha;
  }
  const bytes=fs.readFileSync(url);
  assert(bytes.length>0,name);
  return createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
}
const archivedTracks=audioFiles('outline/archive/special/audio/',archiveAudio);
const liveTracks=tracks.filter(name=>!archivedTracks.includes(name));
const available=new Set(fs.readdirSync(new URL('chapters/',import.meta.url)).filter(f=>f.endsWith('.md')).map(f=>f.slice(0,-3)));
const aliases=JSON.parse(fs.readFileSync(new URL('aliases.json',import.meta.url),'utf8'));
const digest=createHash('sha256');
for(const name of liveTracks)digest.update(name+'\0'+audioHash(name));
for(const src of [import.meta.url, ...[...available].sort().flatMap(id=>[manuscript(id),analysis(id)]), ...['speech.json','gates.json','pitch.json','aliases.json','special.json','goals.json','learning.mjs','focus.json','alphabet.mjs','studies.mjs','reader.mjs','program.json','divisions.json','stages.json'].map(p=>new URL(p,import.meta.url)),
                  ...['audio-credits.txt','reading.js','reading.css','outline.css','outline.js','mark.svg','fonts/source-serif-4-latin-wght-normal.woff2'].map(p=>new URL(p,dest))]){
  digest.update(fs.readFileSync(new URL(src)));
}
const version=digest.digest('hex').slice(0,12);
const ids = new Set(), checking = process.argv.includes('--check');
function verify(item, field) {
  const hasId = field !== 'topics';
  const pinned=field==='topics' && Object.hasOwn(item,'anchor');
  if(pinned) assert(/^section-[a-z-]+-[a-z0-9]+$/.test(item.anchor), 'Invalid subsection id '+item.anchor);
  const moved=field==='topics' && Object.hasOwn(item,'anchorFrom');
  // The five historical topics still accept their original links.
  if(moved)assert(item.anchorFrom==='english' || chapters.some(c=>c.id===item.anchorFrom),'Invalid original chapter '+item.anchorFrom);
  assert.deepEqual(Object.keys(item).sort(),[field,'title',...(hasId?['id']:[]),...(moved?['anchorFrom']:[]),...(pinned?['anchor']:[])].sort());
  if (hasId) {
    assert(/^[a-z][a-z-]+$/.test(item.id) && !ids.has(item.id), item.id);
    ids.add(item.id);
  }
  assert(Array.isArray(item[field]) && item[field].length, item.title);
  const names = item[field].map(x=>(typeof x === 'string'?x:x.title).toLowerCase().replace(/ё/g,'е'));
  assert.equal(new Set(names).size,names.length, item.title);
}
function label(t) {
  assert(typeof t === 'string' && t.trim().length && t.trim()===t && !/[<>\r\n]|https?:|^\d+[.)]/i.test(t),t);
  return t.replaceAll('&','&amp;');
}
// Point searches at the start of the corresponding theory, including the prerequisites
// for the individual rules within this long section.
const groupStarts=new Map([
  ['Разряды определителей','determiners'],
  ['Определённость, число','articles'],
  ['Указательные формы','pronouns'],
  ['Классификация предлогов','prepositions'],
  ['Сочинительные и подчинительные','conjunctions'],
  ['Функции вспомогательных','auxiliaries']
]);
function studyList(key,titles){
  let group='';
  const seen=new Set();
  const result=titles.map(t=>{
    if(key==='section-writing-system-entry-letters'){
      const letter=/^([A-Z]) [a-z]\. /.exec(t);
      group=letter?'read-letter-'+letter[1].toLowerCase():'';
    }
    if(key==='section-category-f6k76e'){
      for(const [name,id] of groupStarts)if(t.startsWith(name)){
        group='read-category-'+id;
        seen.add(id);
      }
      assert(group);
    }
    return `<li${group?' data-theory="'+group+'"':''}>${topic(t)}</li>`;
  }).join('\n');
  if(key==='section-category-f6k76e')assert.equal(seen.size,groupStarts.size);
  return result;
}
function topic(text) {
  // Distinguish English examples without splitting contractions or IPA.
  const phrase=/(?<![A-Za-z/])[a-zA-Z]+(?:[’'-][A-Za-z]+)*(?: [A-Za-z]+(?:[’'-][A-Za-z]+)*)*(?![A-Za-z/])/g;
  return label(text).split(/(&amp;|\/[^/]+\/)/g)
    .map((part,index)=>index%2?part:part.replace(phrase,'<span lang="en">$&</span>')).join('');
}
// Preserve old links when a subsection is moved to another chapter.
function fragment(chapter,title,anchor) {
  let h=0;
  for (const c of title) h=(Math.imul(h,31)+c.codePointAt(0))>>>0;
  const key=anchor || 'section-'+chapter+'-'+h.toString(36);
  assert(!ids.has(key),key);
  ids.add(key);
  return key;
}
function count(n,one,few,many){
  const k=n%10;
  return n.toLocaleString('ru-RU')+' '+(n%100>=11 && n%100<=14 ? many : k===1 ? one : k>=2 && k<=4 ? few : many);
}
const chapters=data.flatMap(p=>p.chapters);
const subs=chapters.flatMap(c=>c.subsections);
assert.deepEqual(divisions.flatMap(d=>d.blocks),data.map(p=>p.id),'Each block belongs to exactly one division in reading order');
assert.deepEqual(stages.flatMap(s=>s.units),divisions.map(d=>d.id),'Every division must belong to one stage in order');
for(const stage of stages){
  assert.deepEqual(Object.keys(stage).sort(),['title','units']);
  assert(stage.units.length && stage.title);
}
assert.equal(new Set(stages.map(s=>s.title)).size,stages.length,'Repeated stage title');
const totals=[
  count(stages.length,'часть','части','частей'),
  count(divisions.length,'группа','группы','групп'),
  count(data.length,'раздел','раздела','разделов'),
  count(chapters.length,'глава','главы','глав'),
  count(subs.length,'подраздел','подраздела','подразделов'),
  count(subs.reduce((n,s)=>n+s.topics.length,0),'тема','темы','тем')
];
const anchors=new Map();
const home=`./index.html?v=${version}`;

const specials=new Set(JSON.parse(fs.readFileSync(new URL('special.json',import.meta.url),'utf8')));
assert.deepEqual(data.filter(p=>specials.has(p.id)).map(p=>p.id),[...specials]);
const academic=data.filter(p=>!specials.has(p.id));
const thematic=data.filter(p=>specials.has(p.id));
const sections=new Map(data.map(p=>[p.id,p]));
for(const group of divisions){
  verify(group,'blocks');
}
for(const p of data){
  verify(p,'chapters');
  for(const c of p.chapters){
    verify(c,'subsections');
    for(const s of c.subsections){
      verify(s,'topics');
      anchors.set(s,fragment(s.anchorFrom||c.id,s.title,s.anchor));
    }
  }
}
function catalog(special){
  const program=special?thematic:academic;
  const groups=special?[{id:'thematic',title:'Тематическая лексика',blocks:[...specials]}]:
    divisions.map(g=>({...g,blocks:g.blocks.filter(id=>!specials.has(id))})).filter(g=>g.blocks.length);
  const own=home;
  const index=[],body=[],programs=[];
  const sheets=new Map();
  const planned='<span class="planned">План</span>';
  for(const [i,p] of program.entries()){
    const preview=[],plans=[],rows=[];
    const readyChapters=p.chapters.filter(c=>available.has(c.id));
    const hasText=readyChapters.length>0;
    for(const c of p.chapters){
      const ready=available.has(c.id);
      (ready||!hasText?preview:plans).push(`<a href="#${ready?'read':'chapter'}-${c.id}">${label(c.title)}</a>`);
      const links=c.subsections.map(s=>{
        const key=anchors.get(s);
        const title=label(s.title);
        const list=studyList(key,s.topics);
        // Keep detailed topic names searchable without putting an intermediate list in the reading path.
        return ready?
          `<div class="sub" id="${key}"><a class="sub-title" href="#read-${key}">${title}</a><template>${list}</template></div>`:
          `<div class="sub" id="${key}" tabindex="-1"><h4 class="sub-title">${title}</h4><ul>${list}</ul></div>`;
      });
      const heading=ready?`<a href="#read-${c.id}">${label(c.title)}</a>`:label(c.title);
      rows.push(`<div class="chapter" id="chapter-${c.id}" tabindex="-1">${ready?'':'<div class="plan-label">План главы</div>'}<h3>${heading}</h3>
${links.slice(0,referenceStart(c)).join('\n')}
${links.length>referenceStart(c)?'<div hidden>'+links.slice(referenceStart(c)).join('')+'</div>':''}</div>`);
    }
    function nearby(delta,rel,text){
      const ref=program[i+delta];
      return ref?`<a rel="${rel}" href="#part-${ref.id}" aria-label="${text} · ${label(ref.title).replaceAll('"','&quot;')}">${text}</a>`:'';
    }
    const title=label(p.title);
    const single=groups.some(g=>g.blocks.length===1&&g.blocks[0]===p.id);
    const rest=plans.length?`<details class="syllabus-rest"><summary>В плане · ${count(plans.length,'глава','главы','глав')}</summary><div class="columns">${plans.join('')}</div></details>`:'';
    const intro=`<div class="intro"><h3><a class="heading" href="#part-${p.id}">${title}${hasText?'':planned}</a></h3></div>`;
    sheets.set(p.id,`<section class="sheet" id="row-${p.id}" tabindex="-1">
${single?'':intro}
      <div class="preview"><div class="columns">${preview.join('\n')}</div>${rest}</div>
      ${single?`<a class="all-topics" href="#part-${p.id}" aria-label="Все темы · ${title}">Все темы раздела →</a>`:''}</section>`);
    programs.push(`<section class="program" id="part-${p.id}" tabindex="-1" hidden>
      <div class="program-intro"><a href="#row-${p.id}">← Все разделы</a><h2>${title}</h2></div>
      <div class="program-content" id="reader-${p.id}">${rows.join('\n')}
        <nav class="paging" aria-label="Переход между разделами">${nearby(-1,'prev','Предыдущий раздел')}<a href="${own}">К началу</a>${nearby(1,'next','Следующий раздел')}</nav>
      </div></section>`);
  }
  // Use the same order and archive filter for the overview and the reading menu.
  const units=new Map(groups.map(group=>[group.id,group]));
  const contents=special?[{title:'Тематическая лексика',units:['thematic']}]:stages;
  for(const stage of contents){
    const visible=stage.units.map(id=>units.get(id)).filter(Boolean);
    if(!visible.length)continue;
    body.push(`<section class="course-stage"><h2>${label(stage.title)}</h2><div class="course-units">`);
    index.push(`<details class="directory-group"><summary>${label(stage.title)}</summary>`);
    for(const group of visible){
      const parts=group.blocks.map(id=>sections.get(id));
      const all=parts.flatMap(p=>p.chapters);
      const ready=all.filter(c=>available.has(c.id)).length;
      const status=!ready?'План':ready===all.length?'Лекции':`Глав с лекциями · ${ready} из ${all.length}`;
      body.push(`<section class="course-unit"><h3 class="discipline" id="unit-${group.id}"><span>${label(group.title)}</span><small>${status}</small></h3>`);
      if(parts.length>1)index.push(`<h3 class="stage">${label(group.title)}</h3>`);
      for(const p of parts){
        body.push(sheets.get(p.id));
        index.push(`<a href="#part-${p.id}">${label(p.title)}${p.chapters.some(c=>available.has(c.id))?'':planned}</a>`);
      }
      body.push('</section>');
    }
    body.push('</div></section>');
    index.push('</details>');
  }
  if(!special){
    index.unshift('<a href="#alphabet">Справочник · Алфавит A–Z</a>');
    // Keep the continuous sequence separate from chapters beyond the first gap.
    const sequence=[],standalone=[];
    let beyondGap=false;
    for(const p of program){
      const groups=[[],[]];
      for(const c of p.chapters){
        if(!available.has(c.id)){beyondGap=true;continue;}
        groups[Number(beyondGap)].push(`<a href="#read-${c.id}">${label(c.title)}</a>`);
      }
      for(const [i,links] of groups.entries()){
        if(!links.length)continue;
        (i?standalone:sequence).push(`<section class="lecture-row" data-part="${p.id}"><h3>${label(p.title)}</h3><div>${links.join('')}</div></section>`);
      }
    }
    const first=program[0].chapters[0];
    const route=`<nav class="view-links" aria-label="Обзор курса">
        <a id="catalog" href="#catalog" aria-controls="full-program" aria-current="page">Оглавление</a>
        <a id="lectures" href="#lectures" aria-controls="lecture-route">Только лекции</a>
        <a href="#alphabet">Алфавит</a>
      </nav>
      <a id="read-now" href="#read-${first.id}"><strong>Начать курс</strong><span>${label(first.subsections[0].title)}</span></a>
      <div id="lecture-route" hidden>
        <h2 class="lecture-heading">Лекции по порядку</h2>
        ${sequence.join('\n')}
        ${standalone.length?'<h2 class="lecture-heading">Отдельные лекции</h2>'+standalone.join('\n'):''}
      </div>`;
    body.unshift(route+'<div id="full-program">');
    body.push('</div>');
  }
  return {body:body.join('\n'),programs:programs.join('\n'),index:index.join('\n')};
}
const core=catalog(false), fields=catalog(true);
const books=[academic,thematic].map(parts=>printBook(parts,version,anchors,available));
const book=books.join('');
const lectures=new Set([...available].filter(id=>/^:::turn /m.test(fs.readFileSync(manuscript(id),'utf8'))));
function page(special){
  const view=special?fields:core;
  const title=special?'Специальные дисциплины · English':'Академический английский · Программа';
  const tab='<h1 class="course">Академический английский</h1>';
  const tools=`
      <div class="tools">
        <button id="find" aria-label="Поиск по программе" aria-controls="search" aria-expanded="false">
          <svg aria-hidden="true" viewBox="0 0 26 26"><circle cx="10.8" cy="10.8" r="8.3"/><path d="m17 17 7 7"/></svg>
        </button>
        <button id="open" aria-label="Все разделы" aria-haspopup="dialog" aria-controls="directory">
          <svg aria-hidden="true" viewBox="0 0 30 24"><path d="M1 4h28M1 12h28M1 20h28"/></svg>
        </button>
      </div>`;
  return `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <link rel="icon" href="./mark.svg?v=${version}">
  <link rel="preload" href="./fonts/Manrope_400Regular.woff" as="font" type="font/woff" crossorigin>
  <link rel="stylesheet" href="./outline.css?v=${version}">
  <link rel="stylesheet" href="./reading.css?v=${version}">
  <script defer src="./reading.js?v=${version}"></script>
  <script defer src="./outline.js?v=${version}"></script>
  <noscript><style>.tools,.view-links{display:none}.program[hidden],#reading[hidden],.edition[hidden]{display:block!important}</style></noscript>
</head>
<body>
  <header class="mast">
    <nav class="bar" aria-label="Курс">
      <a class="brand" href="${home}" aria-label="English. В начало"><span lang="en">English</span></a>
      ${tab}${tools}
    </nav>
    <form id="search" class="search" role="search" hidden>
      <input id="query" type="search" aria-label="Поиск по программе" placeholder="Поиск по программе" autocomplete="off" spellcheck="false">
      <button id="reset" type="button" class="dismiss" aria-label="Закрыть поиск"></button>
    </form>
  </header>
  <main>
    <div id="status" role="status" hidden></div>
    <div id="sheets">${view.body}</div>
    <div id="programs">${view.programs}</div>
    <div id="results" hidden></div>
    <div id="reading" hidden data-aliases="${JSON.stringify(special?{}:aliases).replaceAll('"','&quot;')}">${books[Number(special)]}</div>
  </main>
  <dialog id="directory" aria-labelledby="dialog-title">
    <div class="directory-head">
      <h2 id="dialog-title">Разделы</h2>
      <form method="dialog"><button class="dismiss" aria-label="Закрыть список"></button></form>
    </div>
    <nav id="parts" aria-label="Разделы курса"><div id="last-read" hidden><span>Продолжить</span><a></a></div>${view.index}</nav>
  </dialog>
</body>
</html>
`;
}

// The previous public address stays valid even for bookmarks with a chapter fragment.
const redirect=`<!doctype html>
<html lang="ru"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Академический английский</title>
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0;url=./index.html">
</head><body><a href="./index.html">Академический английский</a></body></html>
`;
const published=page(false);
for(const [file,html] of [['index.html',published],['special.html',redirect]]) {
  const url = new URL(file,dest);
  if(checking)assert.equal(fs.readFileSync(url,'utf8')===html,true,file+' is out of sync');
  else fs.writeFileSync(url,html);
}
if(checking){
  for(const asset of ['outline.js','outline.css','reading.js','reading.css'])
    assert(published.includes(asset+'?v='+version),'Unversioned asset '+asset);
  assert(!/special\.html|id="switch"|data-moved=|Специальные дисциплины/i.test(published));
  for (const part of thematic){
    assert(!published.includes('id="part-'+part.id+'"'));
    for (const c of part.chapters)
      for (const prefix of ['chapter','read','analysis'])
        assert(!published.includes('id="'+prefix+'-'+c.id+'"'),'Archived chapter in publication: '+c.id);
  }
  const sounds=html=>[...new Set(Array.from(html.matchAll(/data-sound="\.\/audio\/([^?]+)\?v=/g), m=>m[1]))].sort();
  assert.deepEqual(sounds(published),liveTracks);
  assert.deepEqual(sounds(books[1]).filter(x=>!liveTracks.includes(x)),archivedTracks);
  assert.deepEqual([...liveTracks,...archivedTracks].sort(),tracks);
  const files=['.nojekyll','audio','audio-credits.txt','fonts','index.html','mark.svg','outline.css','outline.js','reading.css','reading.js','special.html'];
  assert.deepEqual(fs.readdirSync(dest).sort(),files);
  assert(fs.readdirSync(new URL('fonts/',dest)).every(n=>/(?:\.woff2?|-(?:LICENSE|OFL)\.txt)$/.test(n)));
  assert.deepEqual(audioFiles('docs/audio/',new URL('audio/',dest)),liveTracks);
  assert(!/<(?:textarea|form action)\b/i.test(page(false)));
  assert.equal((book.match(/<article /g)||[]).length,2*available.size-lectures.size+1);
  assert.equal((published.match(/id="alphabet"/g)||[]).length,1);
  assert.equal((published.match(/class="letter-entry"/g)||[]).length,26);
  assert.equal((published.match(/data-reference hidden/g)||[]).length,3);
  assert.deepEqual(sections.get('units').chapters.map(c=>c.id),['lexeme','category']);
  assert.deepEqual(sections.get('script').chapters.slice(0,3).map(c=>c.id),['writing-system-entry','grapheme','morpheme']);
  assert(published.includes('href="#alphabet">Алфавит</a>'));
  assert(!published.includes('class="toc-toggle"'));
  for(const heading of published.matchAll(/<details class="contents"([^>]*)>/g))assert(!/\bopen\b/.test(heading[1]));
  for(const letter of 'abcdefghijklmnopqrstuvwxyz')assert(published.includes('href="#read-letter-'+letter+'"'));
  for(const doc of [page(false),page(true)]){
    assert(!/Цель главы|Цель раздела|course-start|Читать подраздел|С чего начать|Порядок изучения|<details class="(?:sub|chapter)"/i.test(doc));
  }
  assert.equal((page(false).match(/class="sheet"/g)||[]).length,academic.length);
  assert.equal((page(true).match(/class="sheet"/g)||[]).length,thematic.length);
  assert.equal(((page(false)+page(true)).match(/<a class="sub-title" href="#read-/g)||[]).length,chapters.filter(c=>available.has(c.id)).flatMap(c=>c.subsections).length);
  for(const part of data.slice(0,3))assert(part.chapters.every(c=>available.has(c.id)),part.title);
  for(const id of available)assert(chapters.some(c=>c.id===id),'Orphan manuscript '+id);
  assert(!/Запишите|Запомните/.test(published),'Unexpected dictation prompt');
  const notes=[...book.matchAll(/<aside class="recap" id="([^"]+)"[^>]*>([\s\S]*?)<\/aside>/g)];
  const noteCount=[...available].reduce((n,id)=>n+(fs.readFileSync(analysis(id),'utf8').match(/^:::recap /gm)||[]).length,0);
  assert.equal(notes.length,noteCount);
  assert.equal(new Set(notes.map(m=>m[1])).size,noteCount);
  for(const [,key,body] of notes){
    assert(body.includes('class="copy-recap"') && body.includes('role="status"') && (body.match(/<p>/g)||[]).length>=2,key);
  }
  for(const sub of ['lexeme','english-history','english-varieties','write-consonants','read-consonants'].flatMap(id=>chapters.find(c=>c.id===id).subsections)){
    assert(books[0].includes('id="recap-analysis-'+anchors.get(sub)+'-1"'),sub.title);
  }
  for(const pair of ['00','01','10','11'])assert(books[0].includes('data-pair="'+pair+'"'));
  // A single rule and a complete worked text per heading. The reader moves
  // these pairs to the two parts of one chapter without cloning controls.
  const spelling=published.split('id="read-write-consonants"')[1].split('</article>')[0];
  const pairs=spelling.split('<div class="reading-block">').slice(1);
  assert.equal(pairs.length,sections.get('spelling').chapters[0].subsections.length);
  for(const block of pairs){
    for(const token of ['class="explanation-part"','class="worked"','class="recap"'])
      assert.equal(block.split(token).length,2,'A spelling topic needs one '+token);
    assert(block.includes('class="study compare"'),'A spelling topic is missing its comparison');
  }
  const reading=published.split('id="read-read-consonants"')[1].split('</article>')[0];
  const topics=reading.split('<div class="reading-block">').slice(1);
  assert.equal(topics.length,chapters.find(c=>c.id==='read-consonants').subsections.length);
  for(const block of topics){
    for(const key of ['explanation-part','worked','recap'])
      assert.equal(block.split('class="'+key+'"').length,2,'Invalid reading pair: '+key);
    assert(block.includes('class="study compare"') && block.includes('class="study audio-study"'));
  }
  const matrix=spelling.split('class="study agreement spelling-matrix"')[1].split('</figure>')[0];
  const choices=key=>Array.from(matrix.matchAll(new RegExp('data-'+key+'="([0-9]+)"','g')),m=>m[1]);
  assert.deepEqual(choices('pair'),choices('head').flatMap(head=>choices('work').map(n=>head+n)));
  assert.equal(new Set(choices('pair')).size,12);
  const usedAudio=Array.from(book.matchAll(/data-sound="\.\/audio\/([^?]+)\?v=/g), m=>m[1]);
  assert.deepEqual([...new Set(usedAudio)].sort(),tracks);
  const listeningSections=['first-voice','form-in-speech','phoneme','transcription','speech-signal','consonants','sonorants','vowels','vowel-notation','accent-systems','syllables','stress','stress-families','speech-rhythm','connected-speech','weak-forms','junction','tone-unit','focus','spoken-structure','hearing-words','hearing-phrases','hearing-gaps','listener-text','grapheme','morpheme','contact-force','object-properties','fabrication','inhabited-space','journey-words','landscape'].flatMap(id=>{
    assert(available.has(id),'Missing listening manuscript '+id);
    const pageBook=books[Number(thematic.some(part=>part.chapters.some(c=>c.id===id)))];
    return chapters.find(c=>c.id===id).subsections.map(section=>({section,pageBook}));
  });
  for(const {section,pageBook} of listeningSections){
    const id='analysis-'+anchors.get(section);
    const start=pageBook.indexOf('<section class="passage" id="'+id+'">');
    assert(start>=0,id);
    const passage=pageBook.slice(start,pageBook.indexOf('</section>',start));
    assert(passage.includes('data-sound='),'Missing listening example in '+section.title);
    assert.equal((passage.match(/data-sound=/g)||[]).length,(passage.match(/class="transcript"/g)||[]).length,id);
  }
  for(const [chapter,counts] of Object.entries({focus:[1,4,6,9,7],'spoken-structure':[7,8,7]})){
    const sections=chapters.find(c=>c.id===chapter).subsections;
    assert.deepEqual(sections.map(section=>{
      const start=books[0].indexOf('<section class="passage" id="analysis-'+anchors.get(section)+'">');
      assert(start>=0,section.title);
      const passage=books[0].slice(start,books[0].indexOf('</section>',start));
      const curves=(passage.match(/<svg class="pitch"/g)||[]).length;
      assert.equal(curves,(passage.match(/data-sound=/g)||[]).length,section.title);
      return curves;
    }),counts,chapter+' contours by section');
  }
  assert.equal((books[0].match(/class="pitch-cut"/g)||[]).length,18,'Spoken phrase boundaries');
  assert.equal((books[0].match(/data-phrase-start=/g)||[]).length,31,'Timed phrases');
  const contours=JSON.parse(fs.readFileSync(new URL('pitch.json',import.meta.url),'utf8'));
  const pitchRows=[...books[0].matchAll(/data-sound="\.\/audio\/([^?]+)\.mp3\?[^"]+"[^\n]*\n[^\n]*<svg class="pitch"/g)];
  assert.deepEqual([...new Set(pitchRows.map(m=>m[1]))].sort(),Object.keys(contours).sort());
  assert.equal(pitchRows.length,83,'Check the number of F0 plots');
  for(const [id,count] of Object.entries({'time-register':3,'time-retelling':4,'event-reading':4,'event-deadline':4,'focus-calendar':3,'focus-log':3,'sg-invite':3,'sg-date':3,'lt-p-report':2})){
    assert.equal(books[0].split('aria-controls="'+id+'-').length-1,count,id);
    for(let i=0;i<count;i++)assert(books[0].includes('id="'+id+'-'+i+'" class="variant"'),id);
  }
  const sourceGates=JSON.parse(fs.readFileSync(new URL('gates.json',import.meta.url),'utf8'));
  const gatedRows=[...books[0].matchAll(/<div class="voice-row gated-row">[\s\S]*?data-sound="\.\/audio\/([^?]+)\.mp3\?[^"]+"/g)];
  assert.equal(gatedRows.length,Object.keys(sourceGates).length,'Gated audio rows');
  const intervals=Object.fromEntries(gatedRows.map(m=>[m[1],[...m[0].matchAll(/data-gate-start="(\d+)" data-gate-end="(\d+)"/g)].map(g=>g.slice(1).map(Number))]));
  assert.deepEqual(Object.keys(intervals).sort(),Object.keys(sourceGates).sort());
  const ligatures=[...books[0].matchAll(/class="office-(separated|joined)">([^<]+)<\/strong>/g)];
  if(available.has('grapheme'))assert.deepEqual(ligatures.map(row=>row.slice(1)),[['separated','office'],['joined','office']]);
  assert.deepEqual(intervals,{
    'v-sp-break':[[0,1990],[1990,3280]],'v-hw-pay':[[0,478]],'v-hw-payment':[[0,316],[0,388]],
    'v-hw-pavement':[[0,439],[0,501]],'v-hw-part':[[0,478],[0,600]],'v-hw-partner':[[0,418],[0,438],[0,513]],
    'v-hp-splans-n':[[0,1180],[0,1858]],'v-hp-splans-v':[[0,1183],[0,1804]],
    'v-hp-splans-late':[[0,1189],[0,2508],[0,3205]],'v-hp-q-repair':[[0,5400]],
    'v-lt-call':[[0,4250],[4250,10350],[10350,15950]]
  },'Listening intervals');
  const plots=Array.from(book.matchAll(/data-trace="\.\/audio\/v-([^?]+)\.mp3\?v=[^"]+"(?: data-second="\.\/audio\/v-([^?]+)\.mp3\?v=[^"]+")?/g),
    m=>m.slice(1).filter(Boolean));
  assert.deepEqual(plots,[['a-pay'],['a-bay'],['a-easy'],['a-sight'],['c-keyrms','c-skirms'],
    ['c-white','c-choose'],['c-backrms','c-bagrms'],['c-saferms','c-saverms'],['r-try','r-dry'],
    ['u-fitr','u-feetr'],['u-lot','u-thought'],['u-seatr','u-seedr'],['u-photograph','u-photography'],
    ['u-mouth','u-goat'],['n-pool'],['acc-write','acc-ride'],['acc-low','acc-high'],
    ['acc-4-jackson-0','acc-4-theo-0'],['syl-text','syl-texts'],['syl-worked','syl-it'],
    ['str-7-jackson-0','str-7-theo-0'],['str-canweak','str-canfull'],['str-obnoun','str-obverb'],
    ['str-banana'],['str-calculate'],['str-economy','str-economic'],['fam-sbb','fam-sb'],['fam-bearly','fam-blate'],
    ['rhy-rose','rhy-roseend'],['rhy-count'],['rhy-eagle'],['rhy-both','rhy-cle'],
    ['rhy-pause','rhy-less'],['rhy-name','rhy-namepause'],['con-gra','con-gra2'],
    ['con-but','con-bt'],['str-canfull','con-negative'],
    ['wf-of','wf-ofless'],['wf-reader'],['wf-togo','wf-alone'],['wf-do'],['wf-pair','wf-know'],['wf-that'],
    ['jun-me','jun-ask'],['jun-d1','jun-d2'],['jun-back'],['jun-toldh','jun-told'],['jun-daycl','jun-aimcl'],['jun-last','jun-las'],['str-7-jackson-0','str-7-theo-0'],['acc-4-jackson-0','acc-4-theo-0'],['sp-names','sp-aims']]);
  assert.equal((book.match(/data-window=/g)||[]).length,62);
  assert.equal((book.match(/aria-label="Участки речи"/g)||[]).length,29);
  const credit=fs.readFileSync(new URL('audio-credits.txt',dest),'utf8');
  assert.equal(credit.charCodeAt(0),0xfeff,'Missing UTF-8 marker in plain text credits');
  assert(credit.includes('https://creativecommons.org/licenses/by-sa/4.0/'));
  assert(book.includes('href="./audio-credits.txt?v='+version+'"'));
  assert(credit.includes('https://www.nasa.gov/historical-sounds/'));
  assert(book.includes('NASA · Источники записей'));
  for(const name of ['v-rhy-count.mp3','v-rhy-eagle.mp3'])assert(credit.includes(name),'Missing NASA credit for '+name);
  assert(book.includes('LibriSpeech · CC BY 4.0'));
  for(const item of ['v-wf-reader.mp3','1272-128104-0000.flac','John Rose','https://creativecommons.org/licenses/by/4.0/'])
    assert(credit.includes(item),'Missing LibriSpeech credit for '+item);
  assert(!books[0].includes('class="study compare terrain"'));
  assert.equal((books[1].match(/class="study compare terrain"/g)||[]).length,1);
  for(const id of ['route-0','route-1']){
    assert(books[1].includes('aria-controls="'+id+'"'));
    assert(books[1].includes('id="'+id+'" class="variant"'));
  }
  const takes=tracks.filter(name=>/^v-(?:acc-[48]|str-[07])-/.test(name));
  assert.equal(takes.length,16);
  assert.equal((book.match(/data-speaker=/g)||[]).length,32);
  for(const name of takes)assert(credit.includes(name),'Missing credit for '+name);
  assert.equal((book.match(/class="vowel-map"/g)||[]).length,1);
  assert.deepEqual(Array.from(book.matchAll(/data-point="(\d+)"/g),m=>Number(m[1])),[0,1,2,3]);
  assert.equal(plots.length,(book.match(/data-trace=/g)||[]).length);
  for(const plot of plots.flat())assert(usedAudio.includes('v-'+plot+'.mp3'),'Missing audio for '+plot);
  assert.equal(usedAudio.length,(book.match(/data-sound=/g)||[]).length);
  assert.equal((book.match(/class="study contrast"/g)||[]).length,4);
  assert.equal((book.match(/class="study alphabet"/g)||[]).length,1);
  assert.equal((book.match(/data-voice=/g)||[]).length,2);
  assert.equal((book.match(/class="study letterforms"/g)||[]).length,1);
  assert.equal((book.match(/class="passage"/g)||[]).length,chapters.filter(c=>available.has(c.id)).reduce((n,c)=>n+c.subsections.length*(lectures.has(c.id)?1:2),0));
  // Check the published questions against both source files, including old entry points.
  for(const id of lectures){
    const chapter=chapters.find(c=>c.id===id);
    assert(book.includes('id="analysis-'+id+'" class="first-example"'),id);
    assert(!book.includes('id="analysis-'+id+'" data-kind='),id);
    const area=book.split('id="read-'+id+'" data-kind=')[1].split('</article>')[0];
    const pairs=[...area.matchAll(/<div class="explanation-part" data-question="([^"]+)">([\s\S]*?)<!--end-question-->/g)];
    const questionKeys=file=>[...fs.readFileSync(file,'utf8').matchAll(/^:::turn (.+)$/gm)].map(m=>m[1]);
    for(const path of [manuscript(id),analysis(id)])assert.deepEqual(pairs.map(m=>m[1]),questionKeys(path),id);
    for(const [,key,html] of pairs)assert.equal(html.split('<div class="worked"').length,2,key);
    for(const sub of chapter.subsections)assert(area.includes('id="analysis-'+anchors.get(sub)+'"'),sub.title);
  }
  assert(!/https?:|препром|:::|\*\*/i.test(book),'Unparsed text in manuscript');
  assert(!/<(?:summary|h[1234]|li)>\s*\d+[.)]/i.test(page(false)));
  assert(!/<span class="(?:no|idx|num)">/i.test(page(false)));
}
console.log(totals.join(' · '));
if(checking){
  const review=fs.readFileSync(new URL('REVIEW.md',import.meta.url),'utf8');
  const routeTable=review.split('## Что должно меняться')[1].split('## Международные')[0];
  const routes=Array.from(routeTable.matchAll(/`([a-z-]+(?: [a-z-]+)+)`/g),m=>m[1].split(' '));
  assert(routes.length>0, 'Missing progression routes');
  const order=new Map(chapters.map((chapter,index)=>[chapter.id,index]));
  for(const path of routes){
    let previous=-1;
    for(const id of path){
      assert(order.has(id),'Unknown chapter '+id);
      assert(order.get(id)>previous,'Broken sequence '+path.join(' → '));
      previous=order.get(id);
    }
  }
  console.log('Verified chapter order in '+routes.length+' editorial sequences.');
}

if(checking){
  const audit=fs.readFileSync(new URL('COVERAGE.md',import.meta.url),'utf8');
  const order=new Map(chapters.map((chapter,index)=>[chapter.id,index]));
  const references=text=>Array.from(text.matchAll(/^\|.*?`([a-z-]+(?: [a-z-]+)*)`.*?\|$/gm),m=>m[1].split(' '));
  const rows=references(audit);
  for(const id of rows.flat())assert(order.has(id),'Unknown chapter in COVERAGE.md: '+id);
  const externalIds=Array.from(audit.matchAll(/^\| (\d+) \|/gm),m=>Number(m[1]));
  assert.deepEqual(externalIds,Array.from({length:20},(_,i)=>i+1),'CGEL chapter references');
  const wordNet=audit.split('| Классы WordNet |')[1].split('\n\n')[0];
  const classes=Array.from(wordNet.matchAll(/^\| ([\d, ]+) \|/gm),m=>m[1].split(', ').map(Number)).flat().sort((a,b)=>a-b);
  assert.deepEqual(classes,Array.from({length:40},(_,i)=>i+4),'WordNet noun and verb categories');
  const routes=references(audit.split('<!-- dependencies -->')[1].split('<!-- /dependencies -->')[0]);
  assert(routes.length>0,'Missing prerequisite sequences');
  const pageIds=new Set(Array.from((page(false)+page(true)).matchAll(/ id="([^"]+)"/g),m=>m[1]));
  const refs=Array.from(audit.matchAll(/english-studies\/#([a-z-]+)/g),m=>m[1]);
  for(const ref of refs)assert(pageIds.has(ref),'Broken reader link in COVERAGE.md: '+ref);
  for(const path of routes){
    for(let i=1;i<path.length;i++){
      assert(order.get(path[i-1])<order.get(path[i]),'Broken dependency: '+path.join(' → '));
    }
  }
  console.log('Verified references in '+rows.length+' audit rows and ordering of '+routes.length+' prerequisite sequences.');
}
if(checking){
  for(const doc of [page(false),page(true)]){
    const ids=Array.from(doc.matchAll(/ id="([^"]+)"/g),m=>m[1]);
    const links=new Set(ids);
    assert.equal(ids.length,links.size,'Duplicate HTML id');
    for(const [,id] of doc.matchAll(/(?:href="#|aria-controls="|data-theory=")([^"]+)"/g))assert(links.has(id),'Unknown anchor '+id);
  }
  const html=page(false)+page(true);
  const unique=new Set(Array.from(html.matchAll(/ id="([^"]+)"/g),m=>m[1]));
  for(const [oldKey,newKey] of Object.entries(aliases)){
    assert(!unique.has(oldKey) && unique.has(newKey),'Invalid redirect '+oldKey+' -> '+newKey);
  }
  for(const [,id] of book.matchAll(/<option value="([^"]+)"/g))assert(unique.has(id),'Unknown reading destination '+id);
  for(const [,id] of html.matchAll(/data-theory="([^"]+)"/g))assert(id.startsWith('read-'),'Send search results to theory');
  assert.equal((book.match(/<h4 id="read-letter-[a-z]"/g)||[]).length,26);
  const topicCount=subs.reduce((n,s)=>n+s.topics.length,0);
  assert.equal(((core.programs+fields.programs).match(/<li(?: data-theory="[^"]+")?>/g)||[]).length,topicCount);
  assert.equal((html.match(/class="sheet"/g)||[]).length,data.length);
  assert.equal((html.match(/class="chapter"/g)||[]).length,chapters.length);
  assert.equal((html.match(/class="sub"/g)||[]).length,subs.length);
  assert.equal(chapters[0].id,'lexeme');
  assert(!/Введение в английский язык|id="part-language"|id="read-english"/.test(published));
  const visibleUnits=divisions.filter(d=>d.blocks.some(id=>!specials.has(id)));
  const idsFor=(source,prefix)=>Array.from(source.matchAll(new RegExp(' id="'+prefix+'-([a-z-]+)"','g')),m=>m[1]);
  assert.deepEqual(idsFor(core.body,'unit'),visibleUnits.map(d=>d.id));
  assert.deepEqual(idsFor(core.body,'row'),academic.map(p=>p.id));
  assert.deepEqual(Array.from(core.index.matchAll(/href="#part-([a-z-]+)"/g),m=>m[1]),academic.map(p=>p.id));
  assert.equal((core.body.match(/class="course-stage"/g)||[]).length,stages.length);
  assert.equal((core.index.match(/class="directory-group"/g)||[]).length,stages.length);
  assert.equal((html.match(/class="discipline"/g)||[]).length,visibleUnits.length+1);
  for(const name of [...stages,...divisions,...data,...chapters,...subs].map(x=>x.title).concat(subs.flatMap(s=>s.topics))){
    assert(!/^(?:Как|Кто|Почему|Зачем|Что|О чём|Откуда|Где|Куда|Когда|Сколько|На чём|Чем|В чём|Какие|Какая|Какой|Каким|Какую|Кому|Чей|Чьё|Чья|Из чего|К чему|По каким)\s/i.test(name),'Topic needs a specific subject: '+name);
  }
  const comparison=fs.readFileSync(new URL('COMPARISON.md',import.meta.url),'utf8');
  for(const [,id] of comparison.matchAll(/english-studies\/#([a-z0-9-]+)/g))assert(unique.has(id),'Unknown comparison link '+id);
  const rows=comparison.split('## Изменение по каждому английскому разделу')[1].split('## Сверка с испанской программой')[0];
  const entries=Array.from(rows.matchAll(/^\| \[.+?\]\(.*?#part-([a-z-]+)\) \| .+? \| ([\d \u202f]+) \|/gm),m=>[m[1],Number(m[2].replace(/\s/g,''))]);
  const actual=data.map(p=>[p.id,p.chapters.flatMap(c=>c.subsections).reduce((n,s)=>n+s.topics.length,0)]);
  assert.deepEqual(entries,actual,'Update the English comparison rows');
  console.log('Verified reader links, outline counts and the per-section comparison.');
}
// Follow rendered links, independently of the block partition used by the renderer.
// A missing manuscript is a stop in the program, never permission to skip ahead.
function verifyReading(parts,html){
  const chain=parts.flatMap(p=>p.chapters);
  const editions=new Map(Array.from(html.matchAll(/<div class="edition" id="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g),m=>[m[1],m[2]]));
  const links=new Map();
  for(const [id,body] of editions){
    for(const fragment of body.split('<div class="reading-block">').slice(1)){
      const ids=Array.from(fragment.matchAll(/<section class="passage" id="([^"]+)"/g),m=>m[1]);
      assert.equal(ids.length,1,'Each section needs its own immediate analysis in '+id);
      const next=Array.from(fragment.matchAll(/rel="next" href="#([^"]+)"/g),m=>m[1]);
      assert(next.length<=1,id);
      const node={ids,next:next[0],fragment};
      if(!links.has(id))links.set(id,node);
      for(const key of ids)links.set(key,node);
    }
  }
  const alternatives=[...html.matchAll(/class="separate-reading" href="#read-([a-z-]+)"/g)].map(m=>m[1]);
  const expected=chain.filter((c,i)=>i>0&&available.has(c.id)&&!available.has(chain[i-1].id)&&
    chain.slice(0,i).some(earlier=>available.has(earlier.id))).map(c=>c.id);
  assert.deepEqual(alternatives,expected,'Separate reading should link only to the first manuscript beyond each gap');
  const seen=new Set();
  for(const [i,c] of chain.entries()){
    if(!available.has(c.id))continue;
    const queue=c.subsections.map(s=>anchors.get(s));
    const after=chain[i+1];
    const nextChapter=after&&(available.has(after.id)?'read-':'chapter-')+after.id;
    let target='read-'+c.id;
    while(queue.length){
      const theory=links.get(target);
      assert(theory&&!seen.has(theory),target);
      seen.add(theory);
      const keys=queue.splice(0,theory.ids.length);
      assert.deepEqual(theory.ids,keys.map(k=>'read-'+k));
      if(lectures.has(c.id)){
        assert.equal(keys.length,1,c.id);
        assert(theory.fragment.includes('id="analysis-'+keys[0]+'"'),target);
        assert(theory.fragment.indexOf('class="explanation-part"')<theory.fragment.indexOf('class="worked"'),target);
        target=theory.next;
        if(queue.length&&queue.length===c.subsections.length-referenceStart(c)){
          assert.equal(target,nextChapter,'The course must skip the alphabet reference');
          target='read-'+queue[0];
        }
        if(queue.length)assert.equal(target,'read-'+queue[0]);
        continue;
      }
      assert.equal(theory.next,target==='read-'+c.id?'analysis-'+c.id:'analysis-'+keys[0]);
      const example=links.get(theory.next);
      assert(example&&!seen.has(example),theory.next);
      seen.add(example);
      assert.deepEqual(example.ids,keys.map(k=>'analysis-'+k));
      target=example.next;
      if(queue.length)assert.equal(target,'read-'+queue[0]);
    }
    assert.equal(target,referenceStart(c)<c.subsections.length?'alphabet':nextChapter,c.id);
  }
  assert.equal(seen.size,new Set(links.values()).size);
  console.log('Verified '+seen.size+' reading blocks, including section boundaries.');
}
if(checking){
  verifyReading(academic,books[0]);
  verifyReading(thematic,books[1]);
}
