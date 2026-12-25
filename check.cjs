// Run with Node.js. No network or third-party packages required.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const path=require('node:path');
const src=n=>fs.readFileSync(path.join(__dirname,'docs',n),'utf8');
const scripts=[...src('index.html').matchAll(/<script src="([\w.]+)"><\/script>/g)].map(v=>v[1]);
const ctx=vm.createContext({});for(const file of scripts){
 const script=new vm.Script(src(file),{filename:file});
 if(file!=='study.js')script.runInContext(ctx);
}
const {course,lessons,prompts,drills,cases,tests,reading,levels}=vm.runInContext('({course,lessons,prompts,drills,cases,tests,reading,levels})',ctx);
const text=v=>typeof v==='string'&&v.trim().length>0;
const each=(a,n,f)=>{assert.equal(a.length,n);a.forEach(f)};
const names=new Set();
each(course,5,(c,i)=>{
 assert.equal(c.level,levels[i]);assert(text(c.project));each(c.criteria,3,t=>assert(text(t)));
 each(c.units,8,u=>{assert(text(u.goal));each(u.topics,5,t=>{assert.equal(t.length,4);assert(t.every(text));names.add(t[0])})});
 assert.equal(cases.filter(v=>v.level===i).length,3);assert(reading.some(v=>v[0]===i))
});
assert.equal(names.size,200);
each(lessons,8,(l,i)=>{
 for(const k of ['title','goal','subtitle','passage','listening','speaking','writing','model','transfer'])assert(text(l[k]),k);
 assert(l.theory.length>=3&&l.glossary.length>=4);each(l.rubric,3,t=>assert(text(t)));
 l.theory.forEach(t=>{assert(t.examples.length);t.examples.forEach(a=>assert(a.length===2&&a.every(text)))});
 each(l.questions,5,q=>{assert(text(q.q)&&q.options[q.correct]);assert(q.options.length===3&&q.why.length===3&&q.why.every(text));assert.equal(new Set(q.options).size,3)});
 each(drills[i],6,d=>{assert(d.q.split('___').length===2);assert(d.answers.length&&d.answers.every(text)&&text(d.why))});
});
each(tests,16,t=>assert(t.options[t.correct]&&text(t.ex)));
each(cases,15,c=>assert([c.scene,c.input,c.task,c.model,c.why,c.twist].every(text)));
each(prompts.templates,23,t=>assert(t.body.length>400&&text(t.category)&&text(t.summary)));
reading.forEach(r=>{assert(r.length===9&&r.slice(1).every(text));assert(new URL(r[4]).protocol==='https:')});
assert(text(src('study.css'))&&text(src('desk.svg')));
console.log('OK: 40 modules, 200 topics, 8 long lessons, 40 questions, 48 typed exercises, 16 diagnostic items, 15 cases, 23 templates, '+reading.length+' reading/listening guides.');
