// Static export. Only titles and stable identifiers are accepted.
import fs from 'node:fs';
import { strict as assert } from 'node:assert';
const data = JSON.parse(fs.readFileSync(new URL('program.json', import.meta.url), 'utf8'));
const dest = new URL('../docs/', import.meta.url);
const ids = new Set(), checking = process.argv.includes('--check');
function verify(item, field) {
  const hasId = field !== 'topics';
  assert.deepEqual(Object.keys(item).sort(),[field,'title',...(hasId?['id']:[])].sort());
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
// Short deterministic link derived from the heading. Reordering does not break links.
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
const totals=[
  count(data.length,'раздел','раздела','разделов'),
  count(chapters.length,'глава','главы','глав'),
  count(subs.length,'подраздел','подраздела','подразделов'),
  count(subs.reduce((n,s)=>n+s.topics.length,0),'тема','темы','тем')
];
const index=[],body=[];
for(const [i,p] of data.entries()){
  verify(p,'chapters');
  index.push(`<li><a href="#part-${p.id}">${label(p.title)}</a></li>`);
  const rows=p.chapters.map(c=>{
    verify(c,'subsections');
    const sections=c.subsections.map(s=>{
      verify(s,'topics');
      return `<details class="sub" id="${fragment(c.id,s.title)}"><summary>${label(s.title)}</summary>
<ul>${s.topics.map(t=>`<li>${label(t)}</li>`).join('\n')}</ul></details>`;
    });
    return `<details class="chapter" id="chapter-${c.id}"><summary><h3>${label(c.title)}</h3></summary>
${sections.join('\n')}</details>`;
  });
  const neighbor=(delta,role,caption)=>{
    const dest=data[i+delta];
    return dest?`<a rel="${role}" href="#part-${dest.id}"><small>${caption}</small>${label(dest.title)}</a>`:'';
  };
  body.push(`<section class="part" id="part-${p.id}" aria-labelledby="heading-${p.id}">
<h2 tabindex="-1" id="heading-${p.id}">${label(p.title)}</h2>
${rows.join('\n')}
<nav class="paging" aria-label="Порядок разделов">${neighbor(-1,'prev','← Назад')}${neighbor(1,'next','Далее →')}</nav>
</section>`);
}
const mark = `<svg width="35" height="32" aria-hidden="true" viewBox="0 0 36 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M18 7c-4-3-9-4-14-4v21c5 0 10 1 14 4 4-3 9-4 14-4V3c-5 0-10 1-14 4v21M8 9c2 .1 4 .5 6 1.6M8 14c2 .1 4 .5 6 1.6M22 10.6C24 9.5 26 9.1 28 9M22 15.6c2-1.1 4-1.5 6-1.6"/></svg>`;
const list=`<nav class="sections" aria-label="Разделы курса"><ul>${index.join('\n')}</ul></nav>`;
function page(special) {
  const title=special?'Специальные дисциплины':'Академический английский';
  const tabs=[['index.html','Основной курс'],['special.html','Специальные дисциплины']].map(([url,name],i)=>
    i===Number(special)?`<span aria-current="page">${name}</span>`:`<a id="switch" href="${url}">${name}</a>`);
  return `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} · English Studies</title>
  <meta name="theme-color" content="#fcfbf7">
  <link rel="stylesheet" href="outline.css">
  <script defer src="outline.js"></script>
</head>
<body>
<header><div class="wrap head">
  <a class="brand" lang="en" href="index.html">${mark}English Studies</a>
  <nav class="tabs" aria-label="Страницы курса">${tabs.join('')}</nav>
</div></header>
${special?`<main class="wrap pending"><h1>${title}</h1><p>В подготовке</p></main>`:`
<main class="wrap">
  <div class="mast">
    <div><h1>${title}</h1>
      <p class="meta">${totals.map(t=>`<span>${t.replaceAll(' ','&nbsp;')}</span>`).join('')}</p>
    </div>
    <div class="tools" hidden>
      <button id="open" aria-haspopup="dialog" aria-controls="directory"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18M3 12h18M3 19h18"/></svg>Разделы</button>
      <label class="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input type="search" aria-label="Поиск по оглавлению" placeholder="Поиск по оглавлению" autocomplete="off" spellcheck="false" id="query"></label>
    </div>
  </div>
  <div class="layout">
    <aside><div class="rail"><h2>Разделы курса</h2>${list}</div></aside>
    <div class="program">
      <noscript><details><summary>Разделы курса</summary>${list}</details></noscript>
      <div class="bar" hidden><span id="status" role="status"></span><button id="toggle"></button></div>
      <div id="results" hidden></div>
      <div id="outline">${body.join('\n')}</div>
    </div>
  </div>
</main>
<dialog id="directory" aria-labelledby="drawer"><div class="dialoghead"><h2 id="drawer">Разделы курса</h2><form method="dialog"><button aria-label="Закрыть">×</button></form></div><div id="mobile-index"></div></dialog>`}
</body>
</html>
`;
}
for(const [file,special] of [['index.html',false],['special.html',true]]) {
  const url = new URL(file,dest), html=page(special);
  if (checking) assert.equal(fs.readFileSync(url,'utf8')===html,true,file+' is out of sync');
  else fs.writeFileSync(url,html);
}
if(checking){
  const files=['.nojekyll','fonts','index.html','outline.css','outline.js','special.html'];
  assert.deepEqual(fs.readdirSync(dest).sort(),files);
  assert(fs.readdirSync(new URL('fonts/',dest)).every(n=>/(?:\.woff2|-OFL\.txt)$/.test(n)));
  assert(!/<(?:article|blockquote|textarea|form action)\b/i.test(page(false)));
  assert(!/<(?:li|details|section|input)\b/i.test(page(true)));
  assert(!/<(?:summary|h[123]|li)>\s*\d+[.)]/i.test(page(false)));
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
    ['part',data.map(p=>p.title)], ['chapter',chapters.map(c=>c.title)],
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
