// Static export. Only titles and stable identifiers are accepted.
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { strict as assert } from 'node:assert';
const data = JSON.parse(fs.readFileSync(new URL('program.json', import.meta.url), 'utf8'));
const divisions=JSON.parse(fs.readFileSync(new URL('divisions.json',import.meta.url),'utf8'));
const stages=JSON.parse(fs.readFileSync(new URL('stages.json',import.meta.url),'utf8'));
const dest = new URL('../docs/', import.meta.url);
// Bind both documents and their assets to the same release, including when Pages caches the previous files.
const digest=createHash('sha256');
for(const src of [import.meta.url, ...['program.json','divisions.json','stages.json'].map(p=>new URL(p,import.meta.url)),
                  ...['outline.css','outline.js','mark.svg'].map(p=>new URL(p,dest))]){
  digest.update(fs.readFileSync(new URL(src)));
}
const version=digest.digest('hex').slice(0,12);
const ids = new Set(), checking = process.argv.includes('--check');
function verify(item, field) {
  const hasId = field !== 'topics';
  const moved=field==='topics' && Object.hasOwn(item,'anchorFrom');
  if(moved)assert(chapters.some(c=>c.id===item.anchorFrom),'Invalid original chapter '+item.anchorFrom);
  assert.deepEqual(Object.keys(item).sort(),[field,'title',...(hasId?['id']:[]),...(moved?['anchorFrom']:[])].sort());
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
function topic(text) {
  // Distinguish English examples without splitting contractions or IPA.
  const phrase=/(?<![A-Za-z/])[a-zA-Z]+(?:[’'-][A-Za-z]+)*(?: [A-Za-z]+(?:[’'-][A-Za-z]+)*)*(?![A-Za-z/])/g;
  return label(text).split(/(&amp;|\/[^/]+\/)/g)
    .map((part,index)=>index%2?part:part.replace(phrase,'<span lang="en">$&</span>')).join('');
}
// Preserve old links when a subsection is moved to another chapter.
function fragment(chapter,title) {
  let h=0;
  for (const c of title) h=(Math.imul(h,31)+c.codePointAt(0))>>>0;
  const key='section-'+chapter+'-'+h.toString(36);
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
  count(divisions.length,'раздел','раздела','разделов'),
  count(data.length,'блок','блока','блоков'),
  count(chapters.length,'глава','главы','глав'),
  count(subs.length,'подраздел','подраздела','подразделов'),
  count(subs.reduce((n,s)=>n+s.topics.length,0),'тема','темы','тем')
];
const index=[],body=[],blocks=new Map();
const roman=n=>{
  let result='';
  for (const [value,name] of [[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']])
    while (n>=value){ result+=name; n-=value; }
  return result;
};
const blockTitle=id=>data.find(p=>p.id===id).title;
const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>';
for(const p of data){
  verify(p,'chapters');
  const rows=p.chapters.map(c=>{
    verify(c,'subsections');
    const sections=c.subsections.map(s=>{
      verify(s,'topics');
      return `<details class="sub" id="${fragment(s.anchorFrom||c.id,s.title)}"><summary><span>${label(s.title)}</span>${arrow}</summary>
<ul>${s.topics.map(t=>`<li>${topic(t)}</li>`).join('\n')}</ul></details>`;
    });
    return `<section class="chapter" id="chapter-${c.id}" aria-labelledby="name-${c.id}"><h3 id="name-${c.id}" tabindex="-1">${label(c.title)}</h3>
${sections.join('\n')}</section>`;
  });
  blocks.set(p.id,rows.join('\n'));
}
for (const [i,group] of divisions.entries()) {
  verify(group,'blocks');
  const ordinal=roman(i+1);
  const start=stages.find(s=>s.units[0]===group.id);
  if(start)index.push(`<h2 class="stage">${label(start.title)}</h2>`);
  index.push(`<details class="group"${i?'':' open'}><summary><small>${ordinal}</small><span>${label(group.title)}</span>${arrow}</summary>
${group.blocks.map(id=>`<a href="#part-${id}">${label(blockTitle(id))}</a>`).join('\n')}</details>`);
  const items=group.blocks.map(id=>{
    const ix=data.findIndex(p=>p.id===id);
    function neighbor(delta,role,caption){
      const target=data[ix+delta];
      return target?`<a rel="${role}" href="#part-${target.id}"><small>${caption}</small><span>${label(target.title)}</span></a>`:'';
    }
    return `<div class="part" id="part-${id}">
<h2 tabindex="-1">${label(blockTitle(id))}</h2>
${blocks.get(id)}
<nav class="paging" aria-label="Порядок чтения">${neighbor(-1,'prev','← Назад')}${neighbor(1,'next','Далее →')}</nav>
</div>`;
  });
  body.push(`<section class="unit" id="unit-${group.id}" aria-labelledby="heading-${group.id}">
<div class="place"><h1 id="heading-${group.id}">Раздел ${ordinal}<span>${label(group.title)}</span></h1><div class="block-tools"><button class="expand" hidden aria-label="Раскрыть все темы блока"></button><button class="mark" aria-label="Добавить закладку" hidden></button></div></div>
${items.join('\n')}
</section>`);
}
function page(special) {
  const title=special?'Специальные дисциплины':'Академический английский';
  const tabs=[['index.html','Основной курс'],['special.html','Специальные дисциплины']].map(([url,name],i)=>
    i===Number(special)?`<span aria-current="page">${name}</span>`:`<a id="switch" href="${url}?v=${version}">${name}</a>`);
  return `<!doctype html>
<html lang="ru"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#ffffff">
<title>${title} · English</title>
<link rel="icon" href="mark.svg?v=${version}"><link rel="stylesheet" href="outline.css?v=${version}">
<link rel="preload" href="fonts/Manrope_400Regular.woff" as="font" type="font/woff" crossorigin>
<script defer src="outline.js?v=${version}"></script>
</head><body${special?' class="special"':''}>
<a class="skip" href="#text">Перейти к содержимому</a>
<header><div class="top">
${special?'':'<button id="menu" aria-label="Содержание" aria-controls="panel" aria-expanded="false"></button>'}
<a class="brand" href="index.html?v=${version}#part-${data[0].id}" lang="en"><img src="mark.svg?v=${version}" width="30" height="30" alt="">English</a>
<nav class="tabs" aria-label="Страницы курса">${tabs.join('')}</nav>
${special?'':`<div class="tools" hidden><button id="find" aria-label="Поиск по оглавлению"></button><button id="saved" aria-label="Закладки" aria-pressed="false"></button><button id="font" aria-label="Настройки чтения" aria-haspopup="dialog">Aa</button></div>`}
</div></header>
${special?`<main class="pending" id="text" tabindex="-1"><h1>Специальные дисциплины</h1><p>В подготовке</p></main>`:`<div id="layout">
<aside id="panel" aria-label="Содержание">
<div class="panel-head"><b id="navTitle">Содержание</b><button id="close" aria-label="Закрыть содержание"></button></div>
<label id="searchbar" hidden><span id="lens"></span><input id="query" type="search" autocomplete="off" spellcheck="false" placeholder="Поиск по оглавлению" aria-label="Поиск по оглавлению"></label>
<nav id="toc" aria-label="Разделы">${index.join('\n')}</nav>
<div id="matches" hidden><p id="count" role="status"></p><nav id="results" aria-label="Найденные темы"></nav><button id="whole">Всё содержание</button></div>
</aside>
<main id="text" tabindex="-1" aria-label="Академический английский"><div id="outline">${body.join('\n')}</div></main>
</div>
<dialog id="prefs" aria-labelledby="pTitle">
<div class="panel-head"><b id="pTitle">Настройки чтения</b><form method="dialog"><button aria-label="Закрыть" id="done"></button></form></div>
<div class="row"><label for="size">Размер текста</label><output id="measure" for="size"></output></div><input id="size" type="range" min="16" max="26" step="1">
<div class="row"><label for="serif">Шрифт с засечками</label><input id="serif" type="checkbox"></div>
<div class="row"><label for="paper">Тёплый фон</label><input id="paper" type="checkbox"></div>
</dialog><div id="status" role="status"></div>`}
</body>
</html>
`;
}
for(const [file,special] of [['index.html',false],['special.html',true]]) {
  const url = new URL(file,dest), html=page(special);
  if (checking) {
    assert.equal(fs.readFileSync(url,'utf8')===html,true,file+' is out of sync');
    for(const asset of ['outline.js','outline.css',special?'index.html':'special.html']){
      assert(html.includes(asset+'?v='+version),file+' has an unversioned link to '+asset);
    }
  }
  else fs.writeFileSync(url,html);
}
if(checking){
  const files=['.nojekyll','fonts','index.html','mark.svg','outline.css','outline.js','special.html'];
  assert.deepEqual(fs.readdirSync(dest).sort(),files);
  assert(fs.readdirSync(new URL('fonts/',dest)).every(n=>/(?:\.woff2?|-(?:LICENSE|OFL)\.txt)$/.test(n)));
  assert(!/<(?:article|blockquote|textarea|form action)\b/i.test(page(false)));
  assert(!/<(?:li|details|section|input)\b/i.test(page(true)));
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
  for(const [kind,labels] of [
    ['division',divisions.map(p=>p.title)], ['part',data.map(p=>p.title)], ['chapter',chapters.map(c=>c.title)],
    ['subsection',subs.map(s=>s.title)], ['topic',subs.flatMap(s=>s.topics)]
  ]) {
    const seen=new Set();
    for(const title of labels){
      const key=title.trim().toLowerCase().replaceAll('ё','е');
      assert(!seen.has(key),'Duplicate '+kind+': '+title);
      seen.add(key);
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
  const pageIds=new Set(Array.from(page(false).matchAll(/ id="([^"]+)"/g),m=>m[1]));
  const refs=Array.from(audit.matchAll(/english-studies\/#([a-z-]+)/g),m=>m[1]);
  for(const ref of refs)assert(pageIds.has(ref),'Broken reader link in COVERAGE.md: '+ref);
  for(const path of routes){
    for(let i=1;i<path.length;i++){
      assert(order.get(path[i-1])<order.get(path[i]),'Broken dependency: '+path.join(' → '));
    }
  }
  console.log('Verified references in '+rows.length+' audit rows and ordering of '+routes.length+' prerequisite sequences.');
}
