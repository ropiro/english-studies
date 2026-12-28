// Inventory of the academic route. Counts describe the edition, never a learner.
import { readFileSync, existsSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const file = path => new URL(path, import.meta.url);
const read = path => readFileSync(file(path), 'utf8');
const json = name => JSON.parse(read(name+'.json'));
const archived = new Set(json('special'));
const program = json('program');
const parts = program.filter(p => !archived.has(p.id));
const names = new Map(parts.map(p=>[p.id,p]));
const units = new Map(json('divisions').map(d=>[d.id,d.blocks]));
const html = read('../docs/index.html');
const anchors = new Set(Array.from(html.matchAll(/ id="([^"]+)"/g), m=>m[1]));
const lectures = JSON.parse(execFileSync(process.execPath,[fileURLToPath(file('lecture-audit.mjs')),'--json'],
  {encoding:'utf8',maxBuffer:32*1024*1024}));
const sum = (rows,fn) => rows.reduce((s,r)=>s+fn(r),0);
const routeTable = read('REVIEW.md').split('## Что должно меняться')[1].split('## Международные')[0];
const dependencies = read('COVERAGE.md').split('<!-- dependencies -->')[1].split('<!-- /dependencies -->')[0];
const routes = [
  ...Array.from(routeTable.matchAll(/`([a-z-]+(?: [a-z-]+)+)`/g),m=>m[1].split(' ')),
  ...Array.from(dependencies.matchAll(/^\|.*?`([a-z-]+(?: [a-z-]+)*)`.*?\|$/gm),m=>m[1].split(' '))
];
assert(routes.length);
const inRoutes = new Set(routes.flat());
const rows = [];
for(const p of program){
  const active = !archived.has(p.id);
  assert.equal(anchors.has('part-'+p.id),active,p.id);
  for(const c of p.chapters){
    assert.equal(anchors.has('chapter-'+c.id),active,c.id);
    const blocks = lectures.filter(r=>r.chapter===c.id);
    const present = blocks.length>0;
    for(const prefix of ['read-', 'analysis-'])assert.equal(anchors.has(prefix+c.id),present,c.id);
    if(!active)continue;
    for(const folder of ['chapters','analyses'])
      assert.equal(existsSync(file(folder+'/'+c.id+'.md')),present,c.id);
    const waits = blocks.flatMap(b=>b.questions?.map(q=>q.words)??[b.words]);
    rows.push({section:p.id,id:c.id,title:c.title,subsections:c.subsections.length,
      topics:sum(c.subsections,s=>s.topics.length),present,inRoutes:inRoutes.has(c.id),
      blocks:blocks.length,joined:blocks.filter(b=>b.questions?.length>1).length,
      questions:sum(blocks,b=>b.questions?.length||0),recaps:sum(blocks,b=>b.recaps),
      audio:sum(blocks,b=>b.audio),comparisons:sum(blocks,b=>b.comparison),
      maxWordsToExample:waits.length?Math.max(...waits):null});
  }
}
assert.deepEqual(rows.filter(r=>r.present).map(r=>r.id),[...new Set(lectures.map(b=>b.chapter))]);
const stages=json('stages').map(s=>{
  const sections=s.units.flatMap(u=>units.get(u)).filter(id=>!archived.has(id));
  assert(sections.every(id=>names.has(id)));
  const chapters=rows.filter(r=>sections.includes(r.section)), written=chapters.filter(c=>c.present);
  return {title:s.title,sections,withText:new Set(written.map(c=>c.section)).size,
    planned:chapters.length,written:written.length,
    routes:chapters.filter(c=>c.inRoutes).length,recaps:sum(written,c=>c.recaps),
    audio:sum(written,c=>c.audio),comparisons:sum(written,c=>c.comparisons)};
});
assert.deepEqual(stages.flatMap(s=>s.sections),[...names.keys()]);
const index=new Map(rows.map((c,i)=>[c.id,i]));
const written = rows.filter(c=>c.present);
const ready = new Set(written.map(c=>c.id));
const gaps = rows.findIndex(c=>!c.present);
const paths = routes.map(ids=>{
  const active=ids.filter(id=>index.has(id));
  const unknown=ids.filter(id=>!program.some(p=>p.chapters.some(c=>c.id===id)));
  assert.deepEqual(unknown,[]);
  for(let i=1;i<active.length;i++)assert(index.get(active[i])>index.get(active[i-1]));
  return {ids,academic:active.length,absent:active.filter(id=>!ready.has(id))};
});
const academic=paths.filter(p=>p.academic===p.ids.length);
const sounds=Array.from(html.matchAll(/ data-sound="([^"?]+)[^"]*"/g),m=>m[1]);
const stats={
 sections:parts.length,chapters:rows.length,subsections:sum(rows,r=>r.subsections),topics:sum(rows,r=>r.topics),
 written:written.length,continuous:gaps<0?rows.length:gaps,firstGap:rows[gaps]?.id??null,
 writtenSubsections:sum(written,c=>c.subsections),joined:sum(written,c=>c.joined),
 joinedChapters:written.filter(c=>c.joined).length,questions:sum(written,c=>c.questions),
 recapChapters:written.filter(c=>c.recaps).length,recapBlocks:lectures.filter(b=>b.recaps).length,recaps:sum(written,c=>c.recaps),
 comparisonChapters:written.filter(c=>c.comparisons).length,comparisons:sum(written,c=>c.comparisons),
 audioChapters:written.filter(c=>c.audio).length,audio:sum(written,c=>c.audio),soundButtons:sounds.length,files:new Set(sounds).size,
 routes:paths.length,academicRoutes:academic.length,allTexts:academic.filter(p=>!p.absent.length).length,
 inRoutes:rows.filter(c=>c.inRoutes).length,writtenInRoutes:written.filter(c=>c.inRoutes).length
};
const args = process.argv.slice(2);
assert(args.length<=1 && (!args.length || ['--json','--check-report'].includes(args[0])),
  'Use --json, --check-report or no options');
if(args[0]==='--check-report'){
  // Opt in to checking this historical snapshot against its own edition.
  const report=read('METHOD_AUDIT.md'), samples=read('METHOD_SECTIONS.md');
  const links=Array.from((report+'\n'+samples).matchAll(/english-studies\/#([a-z0-9-]+)\)/g),m=>m[1]);
  assert(links.length);
  for(const id of links)assert(anchors.has(id),id);
  assert.deepEqual(Array.from(samples.matchAll(/^## (.+)$/gm),m=>m[1]),stages.map(s=>s.title));
  const probes=samples.split(/^### /m).slice(1);
  assert.equal(probes.length,parts.length);
  for(const [i,p] of parts.entries()){
    const [heading,,target]=probes[i].split('\n');
    const count=p.chapters.filter(c=>ready.has(c.id)).length;
    assert(heading.includes('#part-'+p.id+') · '+count+' из '+p.chapters.length),p.id);
    assert(p.chapters.some(c=>target.includes(ready.has(c.id)?'#read-'+c.id+')':'#chapter-'+c.id+')')),target);
  }
  for(const s of stages){
    const row=[s.title,s.withText+'/'+s.sections.length,s.written+'/'+s.planned,s.routes,s.recaps,s.comparisons,s.audio];
    assert(report.includes('| '+row.join(' | ')+' |'),s.title);
  }
  console.log('Разделов',probes.length,'· частей',stages.length,'· переходов в курс',links.length);
}else if(args[0]==='--json')console.log(JSON.stringify({stats,stages,paths,rows},null,2));
else {
  console.log(stats);
  console.table(stages.map(({sections,...s})=>({...s,sections:sections.length})));
  console.log('Длина теории до разбора по главам, включая таблицы. Повод прочесть, без порога качества.');
  console.log(written.sort((a,b)=>b.maxWordsToExample-a.maxWordsToExample).slice(0,8).map(c=>c.id+' '+c.maxWordsToExample).join(' · '));
}
