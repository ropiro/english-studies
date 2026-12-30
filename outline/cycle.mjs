// Scheduling state is private to the editorial repository, outside the reader.
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {strict as assert} from 'node:assert';
const root=new URL('./',import.meta.url);
const file=name=>new URL(name,root);
const has=name=>fs.existsSync(file(name));
const read=name=>fs.readFileSync(file(name),'utf8');
const load=name=>JSON.parse(read(name));
const save=(name,data)=>{
  const path=file(name);
  fs.mkdirSync(new URL('./',path),{recursive:true});
  fs.writeFileSync(file(name+'.new'),JSON.stringify(data,null,2)+'\n');
  fs.renameSync(file(name+'.new'),path);
};
const fingerprint=data=>createHash('sha256').update(JSON.stringify(data)).digest('hex');
const archived=new Set(load('special.json'));
const parts=load('program.json').filter(p=>!archived.has(p.id));
const chapters=parts.flatMap(p=>p.chapters);
const state=load('cycle.json');
const sources=c=>['chapters','analyses'].map(folder=>folder+'/'+c.id+'.md');
const paired=c=>sources(c).every(has);
const key=c=>fingerprint([c,read('ENGLISH-STANDARD.md'),...sources(c).map(p=>has(p)?read(p):null)]);
const accepted=c=>paired(c)&&state.accepted[c.id]===key(c);
const unitKey=p=>fingerprint([p,p.chapters.map(key)]);
const finalKey=()=>fingerprint(parts.map(unitKey));
const missing=chapters.filter(c=>!paired(c));
const old=chapters.filter(c=>paired(c)&&!accepted(c));
const incomplete=parts.filter(p=>state.units[p.id]!==unitKey(p));
const active=state.pending;
if(active)assert(chapters.some(c=>c.id===active),'Уточни состав программы. Текущая глава исключена или перенесена.');
const chapter=active?chapters.find(c=>c.id===active):missing[0]||old[0];
const part=chapter?parts.find(p=>p.chapters.includes(chapter)):incomplete[0];
const phase=chapter?(active&&paired(chapter)?'review':'write'):part?'section':state.final===finalKey()?'done':'final';
const id=chapter?.id||part?.id||'course';
const topics=chapter?.subsections.flatMap(s=>s.topics.map(topic=>({section:s.title,topic})))||[];
const record=chapter?'reviews/'+id+'.json':'reviews/'+phase+'-'+id+'.json';
const [action='status',expected]=process.argv.slice(2);
const status={step:state.step,phase,id,title:chapter?.title||part?.title,parts:parts.length,
 chapters:chapters.length,paired:chapters.length-missing.length,accepted:chapters.length-old.length-missing.length,
 missing:missing.length,nextGap:missing[0]?.id,record:phase==='done'?undefined:'outline/'+record,topics:topics.length};
const checks=Object.fromEntries(Array.from({length:11},(_,n)=>[String(n+1).padStart(2,'0'),'']));
const text=s=>typeof s==='string'&&s.trim()&&!/^(ok|да|проверено|—|нет|готово|todo|n\/a)$/i.test(s.trim());
function checkSheet(){
  const s=load(record);
  assert.equal(s.id,id);
  assert(!s.open.length,'Остались открытые замечания');
  assert(text(s.build)&&text(s.live)&&text(s.retest),'Зафиксируй сборку, действующую публикацию и результат повторного прохода');
  if(!chapter){
    const members=part?part.chapters.map(c=>c.id):parts.map(p=>p.id);
    assert.deepEqual(s.items.map(x=>x.id),members);
    assert(s.items.every(x=>text(x.result))&&text(s.connections)&&text(s.speech)&&text(s.reader));
    return;
  }
  assert(paired(chapter));
  assert.equal(s.items.length,topics.length);
  const html=read('../docs/index.html');
  for(const [i,t] of topics.entries()){
    const item=s.items[i];
    assert.equal(item.topic,t.topic);assert.equal(item.section,t.section);
    for(const [side,prefix] of [['theory','read-'],['analysis','analysis-']]){
      const target=item[side];
      assert(target.startsWith(prefix)&&html.includes('id="'+target+'"'),'Проверь адрес '+side+' для '+t.topic);
    }
    assert(text(item.source),'Укажи основание проверки '+t.topic);
    for(const k of Object.keys(checks))assert(text(item.checks[k]),k+' · '+t.topic);
    assert(text(item.fresh)&&item.checks['08'].trim()!==item.fresh.trim(),'Укажи свежий случай и его результат отдельно');
  }
  for(const k of ['07','08'])assert.equal(new Set(s.items.map(i=>i.checks[k].trim())).size,topics.length,'Повтор общего ответа '+k);
}
if(action==='status'||action==='brief'){
  console.log(JSON.stringify(status,null,2));
  if(action==='brief')console.log(JSON.stringify(topics,null,2));
}else{
  assert.equal(expected,id,'Очередь уже изменилась. Сначала сверь status и HEAD.');
  assert.notEqual(phase,'done');
  if(action==='sheet'){
    if(!has(record))save(record,{id,build:'',live:'',retest:'',open:[],...(chapter?
      {items:topics.map(t=>({...t,theory:'',analysis:'',source:'',fresh:'',checks:{...checks}}))}:
      {connections:'',reader:'',speech:'',items:(part?part.chapters:parts).map(c=>({id:c.id,result:''}))})});
    console.log('outline/'+record);
  }else if(action==='verify'){
    assert(phase!=='write');checkSheet();console.log('Проверена структура отчёта. Очередь не менялась.');
  }else{
    if(action==='prepared'){
      assert.equal(phase,'write');assert(paired(chapter));
      const html=read('../docs/index.html');
      for(const prefix of ['read-','analysis-'])assert(html.includes('id="'+prefix+id+'"'),id);
      state.pending=id;
    }else if(action==='accept'){
      assert(phase==='review'||phase==='section'||phase==='final');checkSheet();
      if(chapter){state.accepted[id]=key(chapter);state.pending=null;}
      else if(part)state.units[id]=unitKey(part);
      else state.final=finalKey();
    }else throw Error('Используй status, brief, sheet, prepared, verify или accept');
    state.step++;
    save('cycle.json',state);
    console.log('Состояние сохранено. Проверь node outline/cycle.mjs status');
  }
}
