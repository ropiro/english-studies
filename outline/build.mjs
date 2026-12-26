// Public export only reads names. The manuscript is kept on its source branch.
import fs from 'node:fs';
import { strict as assert } from 'node:assert';
const data = JSON.parse(fs.readFileSync(new URL('program.json', import.meta.url), 'utf8'));
const dest = new URL('../docs/', import.meta.url);
const ids = new Set();
const chapters = data.flatMap(p => p.chapters);
function verify(item, field) {
  assert.deepEqual(Object.keys(item).sort(),[field,'id','title'].sort());
  assert(/^[a-z][a-z-]+$/.test(item.id) && !ids.has(item.id));
  ids.add(item.id);
  assert(item.title.trim() && item[field].length);
}
function label(t) {
  assert(typeof t === 'string' && t.trim().length && !/[<>\r\n]|https?:/i.test(t));
  return t.replaceAll('&','&amp;').replace(/(?<![а-яёa-z])[-’]?[a-z]+-?(?: [a-z]+)*/giu,
    x => `<i lang="en">${x}</i>`);
}
function count(n,one,few,many){
  const k=n%10;
  return n+' '+(n%100>=11 && n%100<=14 ? many : k===1 ? one : k>=2 && k<=4 ? few : many);
}
function number(i){return String(i).padStart(2,'0')}
const totals = [
  count(data.length,'раздел','раздела','разделов'),
  count(chapters.length,'глава','главы','глав'),
  count(chapters.reduce((n,c)=>n+c.subsections.length,0),'подраздел','подраздела','подразделов')
];
let serial = 0;
const index = [], body = [];
for (const [partNo,part] of data.entries()) {
  verify(part,'chapters');
  index.push(`<li><a href="#part-${part.id}"><span>${number(partNo+1)}</span>${label(part.title)}</a></li>`);
  const items = part.chapters.map(c=>{
    verify(c,'subsections');
    const n=++serial;
    const sub=c.subsections.map((s,i)=>`<li><span>${n}.${i+1}</span><div>${label(s)}</div></li>`).join('\n');
    return `<details class="chapter" id="chapter-${c.id}" open>
  <summary><h3><span class="no"><span class="sr">Глава </span>${number(n)}</span><span>${label(c.title)}</span></h3></summary>
  <ol class="subsections">${sub}</ol>
</details>`;
  });
  body.push(`<section class="part" id="part-${part.id}" aria-labelledby="heading-${part.id}">
    <div class="overline">Раздел ${number(partNo+1)}</div>
    <h2 tabindex="-1" id="heading-${part.id}">${label(part.title)}</h2>
    ${items.join('\n')}
  </section>`);
}
const mark = `<svg width="35" height="32" aria-hidden="true" viewBox="0 0 36 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M18 7c-4-3-9-4-14-4v21c5 0 10 1 14 4 4-3 9-4 14-4V3c-5 0-10 1-14 4v21M8 9c2 .1 4 .5 6 1.6M8 14c2 .1 4 .5 6 1.6M22 10.6C24 9.5 26 9.1 28 9M22 15.6c2-1.1 4-1.5 6-1.6"/></svg>`;
const list = `<nav class="sections" aria-label="Разделы основной программы"><ol>${index.join('\n')}</ol></nav>`;
function page(placeholder){
  const tabs = [['index.html','Основной курс'],['special.html','Специальные дисциплины']]
    .map(([url,title],i)=>i===Number(placeholder) ? `<span aria-current="page">${title}</span>` : `<a href="${url}">${title}</a>`);
  const title = placeholder ? 'Специальные дисциплины' : 'Английский язык';
  return `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} · English Studies</title>
  <meta name="theme-color" content="#fcfbf7">
  <link rel="stylesheet" href="outline.css">
  ${placeholder ? '' : '<script defer src="outline.js"></script>'}
</head>
<body>
<header><div class="wrap head">
  <a class="brand" lang="en" href="index.html">${mark}English Studies</a>
  <nav class="tabs" aria-label="Страницы курса">${tabs.join('')}</nav>
</div></header>
${placeholder ? `<main class="wrap pending"><h1>${title}</h1><p>В подготовке</p></main>` : `
<main class="wrap">
  <div class="title"><h1>${title}</h1>
    <div class="meta">${totals.map(x=>`<span>${x}</span>`).join('')}</div>
  </div>
  <div class="layout">
    <aside><div class="rail">
      <h2>Разделы курса</h2>${list}
    </div></aside>
    <div class="program">
      <div class="bar">
        <h2>Оглавление</h2>
        <button id="open" hidden aria-haspopup="dialog">Разделы курса</button>
        <button id="toggle" hidden>Свернуть все</button>
      </div>
      <noscript><details><summary>Разделы курса</summary>${list}</details></noscript>
      ${body.join('\n')}
    </div>
  </div>
</main>
<dialog aria-labelledby="drawer"><div class="dialoghead"><h2 id="drawer">Разделы курса</h2><form method="dialog"><button aria-label="Закрыть" value="close">×</button></form></div><div id="mobile-index"></div></dialog>`}
</body>
</html>
`;
}
for(const [file,preview] of [['index.html',false],['special.html',true]]) {
  const url = new URL(file,dest), html=page(preview);
  if (process.argv.includes('--check')) assert.equal(fs.readFileSync(url,'utf8'),html,file);
  else fs.writeFileSync(url,html);
}
if (process.argv.includes('--check')) {
  const publicFiles = ['.nojekyll','fonts','index.html','outline.css','outline.js','special.html'];
  assert.deepEqual(fs.readdirSync(dest).sort(), publicFiles, 'Unexpected files in docs/');
  assert(fs.readdirSync(new URL('fonts/',dest)).every(n => /(?:\.woff2|-OFL\.txt)$/.test(n)));
  assert(!/<(?:article|blockquote|textarea|input)\b/i.test(page(false)));
  assert(!/<(?:li|details|script|section)\b/i.test(page(true)));
}
console.log(totals.join(' · '));
