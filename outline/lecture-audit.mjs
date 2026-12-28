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
// Count the first reading separately from optional reference material.
const firstRead = body => body.replace(/<details class="aside[^"]*"><summary>(.*?)<\/summary>[\s\S]*?<\/details>/g,' $1 ');
function words(block) {
  const clean = block.split('<nav class="after-text"')[0].replace(/<[^>]*>|&(?:#?\w+);/gu,' ');
  return (clean.match(/[\p{L}]+(?:[-’'][\p{L}]+)*/gu) || []).length;
}
const rows = [];
for (const {id,subsections} of chapters) {
  const theory = pieces.get('read-'+id), analysis = pieces.get('analysis-'+id);
  if (!theory && !analysis) continue;
  const joined = theory?.[0].includes('class="explanation-part"');
  assert(joined ? !analysis : theory && analysis && theory.length === analysis.length, id);
  const start = rows.length;
  for (const [i,t] of theory.entries()) {
    const both = joined ? t : t+analysis[i];
    const questions = joined ? [...t.matchAll(/<div class="explanation-part" data-question="([^"]+)">([\s\S]*?)<\/div>\n(?:<div class="worked"|<div id="analysis-)/g)] : [];
    if (joined) assert.equal(questions.length, t.split('<!--end-question-->').length-1, id);
    const theoryOnly = joined ? questions.map(m=>m[2]).join(' ') : t;
    const sections = [...t.matchAll(/<section class="passage" id="([^"]+)"/g)].map(m=>m[1]);
    assert(sections.length && both.includes('id="'+sections[0].replace(/^read-/,'analysis-')+'"'),id);
    rows.push({chapter:id, anchor:sections[0], sections:sections.length, words:words(theoryOnly),
      questions:joined?questions.map(([,key,body])=>({key,words:words(firstRead(body)),includingReference:words(body)})):null,
      headings:(theoryOnly.match(/<h4\b/g)||[]).length,
      write:(both.match(/class="guide note"/g)||[]).length,
      remember:(both.match(/class="guide remember"/g)||[]).length,
      legacy:(both.match(/data-editorial="(?:remember|note)"/g)||[]).length,
      audio:(both.match(/<figure class="study audio-study\b/g)||[]).length,
      recaps:(both.match(/<aside class="recap"/g)||[]).length,
      comparison:(both.match(/<figure class="study (?:compare|agreement)\b/g)||[]).length,
      figures:(both.match(/<figure\b/g)||[]).length});
  }
  assert.equal(rows.slice(start).reduce((s,r)=>s+r.sections,0),subsections.length,id);
}
assert.equal(pieces.size,2*new Set(rows.map(r=>r.chapter)).size-new Set(rows.filter(r=>r.questions).map(r=>r.chapter)).size);
const [arg,extra] = process.argv.slice(2);
if (extra || (arg && arg!=='--json' && !chapters.some(c=>c.id===arg))) {
  console.error('Запуск — node outline/lecture-audit.mjs [--json | идентификатор академической главы]');
  process.exitCode = 2;
} else if(arg==='--json') console.log(JSON.stringify(rows,null,2));
else {
  const data = rows.filter(r=>!arg||r.chapter===arg);
  const sum = k => data.reduce((s,r)=>s+r[k],0);
  console.log('Глав с текстом',new Set(data.map(r=>r.chapter)).size,'из',arg?1:chapters.length,
    '· подразделов',sum('sections'),'· переходов от теории к разбору',data.reduce((n,r)=>n+(r.questions?.length||1),0));
  console.log('Запишите',sum('write'),'· Запомните',sum('remember'),'· прежних помет в исходнике',sum('legacy'),'· аудиоблоков',sum('audio'),
    '· переключаемых сравнений',sum('comparison'),'· конспектов',sum('recaps'),'· пар без figure',data.filter(r=>!r.figures).length);
  const grouped=data.filter(r=>r.questions?.length>1);
  console.log('Подразделов с несколькими парами теории и разбора',grouped.length,'· вопросов в них',grouped.reduce((n,r)=>n+r.questions.length,0));
  console.log(arg?'Все переходы главы':'Несколько подразделов до одного перехода к разбору');
  for(const r of data.filter(r=>arg||r.sections>1)){
    console.log(r.chapter,'· подразделов',r.sections,'· подзаголовков',r.headings,
      r.questions?'· слов до разборов по вопросам':'· примерно слов в теории',r.questions?r.questions.map(q=>q.words).join(' / '):r.words,'· помет в паре',r.write+r.remember,'· #'+r.anchor);
  }
  console.log('Числа по вопросам учитывают заголовки и таблицы основного текста без раскрываемых справок. Это ориентиры для чтения, не оценка качества. См. outline/LECTURE_AUDIT.md.');
}
