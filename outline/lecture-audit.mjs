// Read the assembled academic route, not the editor's division into files.
// Diagnostic only. No length, markup or activity count is a passing score.
import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
const read = p => readFileSync(new URL(p, import.meta.url), 'utf8');
const archive = new Set(JSON.parse(read('special.json')));
const course = JSON.parse(read('program.json')).filter(p => !archive.has(p.id));
const chapters = course.flatMap(p => p.chapters);
const html = read('../docs/index.html');
const pieces = new Map();
for (const [, id, body] of html.matchAll(/<div class="edition" id="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)) {
  pieces.set(id, body.split('<div class="reading-block">').slice(1));
}
function words(block) {
  const clean = block.split('<nav class="after-text"')[0].replace(/<[^>]*>|&(?:#?\w+);/gu,' ');
  return (clean.match(/[\p{L}]+(?:[-’'][\p{L}]+)*/gu) || []).length;
}
const rows = [];
for (const {id,subsections} of chapters) {
  const theory = pieces.get('read-'+id), analysis = pieces.get('analysis-'+id);
  if (!theory && !analysis) continue;
  assert(theory && analysis && theory.length === analysis.length, id);
  const start = rows.length;
  for (const [i,t] of theory.entries()) {
    const a = analysis[i], both = t+a;
    const sections = [...t.matchAll(/<section class="passage" id="([^"]+)"/g)].map(m=>m[1]);
    assert(sections.length && a.includes('id="'+sections[0].replace(/^read-/,'analysis-')+'"'),id);
    rows.push({chapter:id, anchor:sections[0], sections:sections.length, words:words(t),
      headings:(t.match(/<h4\b/g)||[]).length,
      write:(both.match(/class="guide note"/g)||[]).length,
      remember:(both.match(/class="guide remember"/g)||[]).length,
      audio:(both.match(/<figure class="study audio-study\b/g)||[]).length,
      comparison:(both.match(/<figure class="study compare\b/g)||[]).length,
      figures:(both.match(/<figure\b/g)||[]).length});
  }
  assert.equal(rows.slice(start).reduce((s,r)=>s+r.sections,0),subsections.length,id);
}
assert.equal(pieces.size,2*new Set(rows.map(r=>r.chapter)).size);
const [arg,extra] = process.argv.slice(2);
if (extra || (arg && arg!=='--json' && !chapters.some(c=>c.id===arg))) {
  console.error('Запуск — node outline/lecture-audit.mjs [--json | идентификатор академической главы]');
  process.exitCode = 2;
} else if(arg==='--json') console.log(JSON.stringify(rows,null,2));
else {
  const data = rows.filter(r=>!arg||r.chapter===arg);
  const sum = k => data.reduce((s,r)=>s+r[k],0);
  console.log('Глав с текстом',new Set(data.map(r=>r.chapter)).size,'из',arg?1:chapters.length,
    '· подразделов',sum('sections'),'· переходов от теории к разбору',data.length);
  console.log('Запишите',sum('write'),'· Запомните',sum('remember'),'· аудиоблоков',sum('audio'),
    '· переключаемых сравнений',sum('comparison'),'· пар без figure',data.filter(r=>!r.figures).length);
  console.log(arg?'Все переходы главы':'Несколько подразделов до одного перехода к разбору');
  for(const r of data.filter(r=>arg||r.sections>1))
    console.log(r.chapter,'· подразделов',r.sections,'· подзаголовков',r.headings,
      '· примерно слов в теории',r.words,'· помет в паре',r.write+r.remember,'· #'+r.anchor);
  console.log('Объём учитывает заголовки и таблицы. Это ориентиры для чтения, не оценка качества. См. outline/LECTURE_AUDIT.md.');
}
