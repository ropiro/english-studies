// Run with Node.js. No network or third-party packages required.
const fs = require('node:fs'),
  vm = require('node:vm'),
  assert = require('node:assert/strict');
const path = require('node:path');
require('node:child_process').execFileSync(process.execPath, [path.join(__dirname, 'outline/build.mjs'), '--check'], {stdio:'inherit'});
const src = (n) => fs.readFileSync(path.join(__dirname, fs.existsSync(path.join(__dirname, 'authors/reader-v6', n)) ? 'authors/reader-v6' : 'authors/previous', n), 'utf8');
// Validate earlier materials kept for the editors independently of the public reader.
const legacyScripts = ["course.js", "lessons.js", "prompts.js", "reading.js", "practice.js", "cases.js", "drills.js", "paths.js", "meaning.js", "seminars.js", "recall.js", "foundations.js", "grammarscope.js", "discourse.js", "language.js", "academy.js", "grammar.js", "spelling.js", "academic.js", "lexis1.js", "lexis2.js", "lexis3.js", "editing.js", "train.js", "opening.js", "scenes1.js", "scenes2.js", "scenes3.js", "syntax1.js", "syntax2.js", "syntax3.js", "reader.js", "immersion.js", "unpack.js", "programme.js", "study.js"];
const scripts = legacyScripts;
assert.equal(scripts.length, 36);
assert.equal(scripts.at(-1), 'study.js');
const ctx = vm.createContext({});
for (const file of scripts) {
  const script = new vm.Script(src(file), { filename: file });
  if (file !== 'study.js') script.runInContext(ctx);
}
const { course, lessons, prompts, drills, cases, reading } = vm.runInContext(
  '({course,lessons,prompts,drills,cases,reading})',
  ctx,
);
const text = (v) => typeof v === 'string' && v.trim().length > 0;
const each = (a, n, f) => {
  assert.equal(a.length, n);
  a.forEach(f);
};
const names = new Set();
each(course, 5, (c, i) => {
  assert(c.units.length === 8);
  assert(!('project' in c || 'criteria' in c));
  each(c.units, 8, (u) => {
    assert(text(u.goal));
    each(u.topics, 5, (t) => {
      assert.equal(t.length, 4);
      assert(t.every(text));
      names.add(t[0]);
    });
  });
  assert.equal(cases.filter((v) => v.level === i).length, 3);
  assert(reading.some((v) => v[0] === i));
});
assert.equal(names.size, 200);
each(lessons, 8, (l, i) => {
  for (const k of [
    'title',
    'goal',
    'subtitle',
    'passage',
    'listening',
    'speaking',
    'writing',
    'model',
    'transfer',
  ])
    assert(text(l[k]), k);
  assert(l.theory.length >= 3 && l.glossary.length >= 4);
  each(l.rubric, 3, (t) => assert(text(t)));
  l.theory.forEach((t) => {
    assert(t.examples.length);
    t.examples.forEach((a) => assert(a.length === 2 && a.every(text)));
  });
  each(l.questions, 5, (q) => {
    assert(text(q.q) && q.options[q.correct]);
    assert(q.options.length === 3 && q.why.length === 3 && q.why.every(text));
    assert.equal(new Set(q.options).size, 3);
  });
  each(drills[i], 6, (d) => {
    assert(d.q.split('___').length === 2);
    assert(d.answers.length && d.answers.every(text) && text(d.why));
  });
});
each(cases, 15, (c) => assert([c.scene, c.input, c.task, c.model, c.why, c.twist].every(text)));
each(prompts.templates, 23, (t) => assert(t.body.length > 400 && text(t.category) && text(t.summary)));
reading.forEach((r) => {
  assert(r.length === 9 && r.slice(1).every((x, n) => (n === 3 ? x === '' : text(x))));
});
assert(text(src('study.css')) && text(src('desk.svg')));
const { meaning, paths, recall, seminars, readingsOfLanguage, firstSteps, nav, bookMarks } =
  vm.runInContext('({meaning,paths,recall,seminars,readingsOfLanguage,firstSteps,nav,bookMarks})', ctx);
const strings = (a, n) => each(a, n, (v) => assert(text(v)));
const fields = (o, keys) => keys.split(' ').forEach((k) => assert(text(o[k]), k));
const unique = (a, n) => assert.equal(new Set(a).size, n);
const link = (url) => assert.equal(new URL(url).protocol, 'https:');
each(meaning, 40, (m) => {
  fields(m, 'title scene a b ask explain transfer model criterion');
  assert.notEqual(m.a, m.b);
  strings(m.options, 3);
  strings(m.feedback, 3);
  unique(m.options, 3);
  assert(Number.isInteger(m.key) && m.options[m.key]);
});
unique(
  meaning.map((m) => m.title),
  40,
);
each(paths, 40, (p) => {
  fields(p, 'problem result');
  strings(p.prerequisites, 2);
  assert(!('test' in p || 'checks' in p));
  each(p.branches, 5, (b) => strings(b, 4));
});
unique(
  paths.flatMap((p) => p.branches.flat()),
  800,
);

each(recall, 40, (t) => strings(t, 3));
unique(
  recall.map((r) => r[0]),
  40,
);
each(seminars, 10, (v, i) => {
  assert.equal(v.level, Math.floor(i / 2));
  fields(v, 'title field lead text contrast analysis task model discussion');
  assert.notEqual(v.text, v.contrast);
  strings(v.questions, 3);
  strings(v.criteria, 3);
  assert(v.phrases.length >= 5);
  v.phrases.forEach((p) => strings(p, 2));
});
unique(
  seminars.map((s) => s.title),
  10,
);
each(readingsOfLanguage, 8, (v) => {
  fields(v, 'title concept line idea practice solution');
  each(v.contexts, 2, (c) => strings(c, 4));
  assert(meaning[v.link]);
});
each(firstSteps, 8, (v) => strings(v, 3));
assert.deepEqual([...nav.map(([r]) => r)].sort(), [...bookMarks].sort());
assert(text(src('college.svg')));
const fonts = [...src('edition.css').matchAll(/url\((fonts\/[^)]+\.woff2)\)/g)].map((v) => v[1]);
each(fonts, 4, (f) => assert.equal(src(f).slice(0, 4), 'wOF2'));

const { books, parseItem, matchKey, completedLine, connections, editing, at, validTrainingState } =
  vm.runInContext(
    '({books,parseItem,matchKey,completedLine,connections,editing,at,validTrainingState})',
    ctx,
  );
const subjects = books();
const labels = [],
  questions = [],
  chapterNames = [];
let choiceCount = 0;
each(subjects, 4, (chapters, t) => {
  each(chapters, 40, (a, i) => {
    fields(a, 'title theory contrast task model');
    chapterNames.push(a.title);
    assert(a.theory.length > 140, a.title);
    assert.equal(at(i, t), 'learn/' + i + '/' + t);
    each(a.items, t === 2 ? 14 : 12, (row, j) => {
      strings(row, 4);
      const x = parseItem(i, t, j);
      const refs = [i, t, j, x.name].join(' · ');
      labels.push(x.name);
      questions.push(x.q + ' ' + x.clue);
      assert.equal(x.q.split('___').length, 2, refs);
      assert(!x.q.includes('['), refs);
      assert(
        x.key.split('|').every((k) => k.trim() && matchKey(k, x.key, t)),
        refs,
      );
      const line = completedLine(x.q, x.key.split('|')[0]);
      assert(!line.includes('___') && line.length > 2, refs);
      if (x.opts.length) {
        choiceCount++;
        assert.equal(x.opts.filter((o) => matchKey(o, x.key, t)).length, 1, refs);
        assert(
          x.opts.every((o) => o.trim() && !/[а-яё]/i.test(o)),
          refs + ' ' + x.opts,
        );
        unique(x.opts, x.opts.length);
      } else assert(t < 2, refs);
      assert(
        validTrainingState('item' + [i, t, j].join('-'), {
          value: x.key,
          ok: true,
          checked: true,
          retry: false,
          picked: false,
        }),
        refs,
      );
    });
  });
});
unique(labels, 2000);
unique(questions, 2000);
unique(chapterNames, 160);
assert.equal(matchKey('i', 'I', 1), false);
assert.equal(matchKey('you’re', "you're", 1), true);
assert.equal(matchKey('0', 'Ø', 0), true);
assert.equal(matchKey('desk', 'desk,', 1), false);
assert(!validTrainingState('reader', 'learn/40/0'));
assert(!validTrainingState('item0-1-12', { ok: true }));
assert(!validTrainingState('item0-3-0', { ok: 'true' }));
each(connections, 40, ([section, n, purpose]) => {
  const item = { library: reading, seminars, cases, language: readingsOfLanguage }[section][n];
  assert(item && text(purpose));
  assert(text(section === 'library' ? item[3] : item.title));
});
each(editing, 40, ([name, task, phrases, idx, corrected, why]) => {
  assert([name, task, corrected, why].every(text));
  strings(phrases, 3);
  assert([0, 1, 2].includes(idx));
  assert(!phrases.includes(corrected));
});
unique(
  editing.flatMap((a) => a[2]),
  120,
);
assert(!scripts.some((n) => /итогов(ая|ой|ую) (работ|проект)|итоговый проект|#project/iu.test(src(n))));
console.log(
  'OK · 40 units, 160 chapters, ' +
    labels.length +
    ' unique exercises (' +
    choiceCount +
    ' with a choice), 40 editing tasks, 800 prompt steps, 40 conversations, 8 language studies, 10 seminars, 8 extended lessons, 88 extra exercises, 15 cases, 23 templates, ' +
    reading.length +
    ' reading/listening guides.',
);

// Keep quotations, prompts and learner progress aligned with the actual passages.
const { scenes, structures, sourceOfSyntax, readAt, analysedSentence } = vm.runInContext(
  '({scenes,structures,sourceOfSyntax,readAt,analysedSentence})',
  ctx,
);
let fragments = 0,
  pieces = 0;
unique(
  scenes.map((x) => x.title),
  40,
);
unique(
  scenes.flatMap((x) => x.questions.map((q) => q[0])),
  120,
);
assert.equal(structures.length, 40);
each(scenes, 40, (v, i) => {
  fields(v, 'title genre brief');
  assert(v.lines.length >= 4 && v.lines.length <= 9);
  v.lines.forEach((l, n) => {
    assert([4, 5].includes(l.length));
    strings(l, l.length);
    assert(l[0].includes(l[2]), 'Missing quote ' + i + '-' + n);
    assert(validTrainingState('reader', readAt(i, 3, n)));
    assert(validTrainingState('savedLine' + i + '-' + n, true));
    fragments++;
  });
  for (let step = 0; step < 7; step++) assert(validTrainingState('textPage' + i, readAt(i, step)));
  each(v.questions, 3, ([q, choices, correct, evidence], j) => {
    assert(text(q));
    each(choices, 3, (choice) => strings(choice, 2));
    unique(
      choices.map((c) => c[0]),
      3,
    );
    assert(
      Number.isInteger(correct) && choices[correct] && Number.isInteger(evidence) && v.lines[evidence],
    );
    assert(validTrainingState('readPick' + i + '-' + j, correct));
  });
  strings(v.contrast, 3);
  assert(
    v.lines.some((l) => l[0].includes(v.contrast[0])),
    'Quote in contrast ' + i,
  );
  strings(v.turn, 4);
  const [q, bits, task, answer, noteText] = structures[i];
  strings([q, task, answer, noteText], 4);
  assert(bits.length >= 3 && bits.length <= 6);
  bits.forEach((bit) => strings(bit, 3));
  assert(
    sourceOfSyntax(i) >= 0 && v.lines[sourceOfSyntax(i)][0].includes(analysedSentence(i)),
    'Syntax example ' + i,
  );
  pieces += bits.length;
});
assert(!validTrainingState('reader', 'read/0/7'));
assert(!validTrainingState('textPage1', 'read/2/0'));
assert(!validTrainingState('savedLine0-8', true));
console.log(
  'OK · 40 original passages, ' +
    fragments +
    ' annotated fragments, 120 comprehension questions, 360 rationales, ' +
    pieces +
    ' syntax segments, 40 minimal contrasts, 40 responses.',
);

const { partsFor, openingPhrases } = vm.runInContext('({partsFor,openingPhrases})', ctx);
assert.equal(scenes.filter((v, i) => partsFor(i).length > 1).length, 12);
each(openingPhrases, scenes[0].lines.length, (row) => strings(row, 3));

const { outline, volumes, observations, linkedTitle, topicPath, volumeOf, isTopic } = vm.runInContext(
  '({outline,volumes,observations,linkedTitle,topicPath,volumeOf,isTopic})',
  ctx,
);
let direct = 0,
  comparisons = 0;
unique(
  outline.flatMap((v) => v.topics.map((t) => t[0])),
  192,
);
each(volumes, 8, ([number, title, aim, start, end], i) => {
  strings([number, title, aim], 3);
  assert.equal(start, i === 0 ? 1 : volumes[i - 1][4] + 1);
  assert.equal(volumeOf(end), i + 1);
});
each(outline, 32, (c, i) => {
  fields(c, 'title aim bridge');
  assert(volumeOf(i + 1) > 0);
  each(c.topics, 6, (t, j) => {
    const path = t[4];
    strings(t.slice(0, 4), 4);
    assert(isTopic(topicPath(i + 1, j + 1)));
    assert(validTrainingState('topicSpot', topicPath(i + 1, j + 1)));
    if (path) {
      assert(text(linkedTitle(path)), path);
      assert(/^(?:learn|read|edit|lesson|language|seminars|cases)\/\d+(?:\/\d+){0,2}$/.test(path), path);
      direct++;
    } else {
      strings(observations[i + 1 + '.' + (j + 1)], 2);
      comparisons++;
    }
  });
});
assert(!isTopic('topic/33/1'));
assert(!bookMarks.some((r) => ['test', 'review', 'retry', 'about'].includes(r)));
assert(!src('index.html').includes('href="#test"'));
assert(!/CEFR|[ABC][12]\b|\bhttps?:\/\//.test(JSON.stringify([outline, volumes, prompts.templates])));
console.log(
  'OK · 8 parts, 32 chapters, 192 topics, ' +
    direct +
    ' related materials, ' +
    comparisons +
    ' paired examples.',
);

// The published reader is independent of the legacy application and its navigation.
const liveFiles=[...src('index.html').matchAll(/\['([\w.]+\.js)(?:\?v=\d+)?', \(\) =>/g)].map(v=>v[1]);
const reader6=vm.createContext({window:{addEventListener(){}},document:{querySelector(){return null}}});
assert.equal(liveFiles.at(-1),'book.js');
for(const file of liveFiles){
 const script=new vm.Script(src(file),{filename:file});
 if(file!=='book.js')script.runInContext(reader6);
}
const inspect=expr=>vm.runInContext(expr,reader6);
const data=inspect('({sequence,scenes,earPath,transferPath,litPath,seminarAt,pairsAt,contextAt,sequenceView,topicsIn,synthesis,exampleSentence,fields6})');
assert.equal(new Set(data.sequence.map(d=>d[0])).size,40);
const publicFiles=liveFiles.map(f=>src(f)).join('\n')+src('index.html');
assert.doesNotMatch(publicFiles,/пре?промпт|промпт|препромт|промт\b|promptBox|openCoach|buildPrompt/i);
const corpus=n=>data.scenes[data.sequence[n-1][0]].lines.map(x=>x[0]).join('\n');
function original(n,t) {
 assert(t && corpus(n).includes(t), 'Missing quotation in chapter '+n+' — '+t);
}
const concepts=new Set(),shown=[],publishedLines=new Set();
let total=0,returns=0;
for(let n=1;n<=40;n++){
 const [id]=data.sequence[n-1];
 const pair=data.pairsAt(n), mainRead=data.seminarAt(n), wider=data.contextAt(n);
 assert.equal(pair.length,8);
 assert.equal(mainRead.length,8);
 assert.equal(wider.length,3);
 assert(pair[0]>=1 && (n===1 ? pair[0]===1:pair[0]<n));
 if(n>1)returns++;
 original(pair[0],pair[2]); original(n,pair[4]);
 original(n,mainRead[2]);original(n,wider[1]);original(n,data.earPath[id][0]);
 assert.equal(data.transferPath[id].length,3);
 for(const key of data.topicsIn(n))concepts.add(key);
 const html=data.sequenceView(n);
 assert.doesNotMatch(html,/undefined|\bNaN\b|___|тестирование уровня|итогов(?:ая работа|ый проект)|промпт|препромт|href="http/iu);
 assert.equal((html.match(/<h1>/g)||[]).length,1);
 assert.equal((html.match(/<a href=/g)||[]).length,n===1||n===40?1:2);
 if(n<40)assert(html.includes('href="#unit/'+(n+1)+'"'));
 shown.push(...[...html.matchAll(/data-term="([\d.]+)"/g)].map(x=>x[1]));
 for(const part of data.fields6){
   for(const row of part[id].items){
    const sample=data.exampleSentence(row);
    assert(html.includes(sample));
    const sentence=sample.match(/class="sample" lang="en">([^<]+)</)[1];
    assert(!publishedLines.has(sentence),'Duplicate '+sentence);
    publishedLines.add(sentence);
   }
 }
 total+=html.replace(/<[^>]*>/g,' ').trim().split(/\s+/).length;
}
assert.equal(shown.length,192);
assert.equal(concepts.size,192);
assert.deepEqual(new Set(shown),concepts);
assert.equal(publishedLines.size,2000);
assert.deepEqual(Object.keys(data.synthesis),['6','12','18','24','28','32','40']);
for(const [last,essay] of Object.entries(data.synthesis)){
 assert.equal(essay.length,6);
 const passages=essay.slice(2,5);
 assert.equal(new Set(passages.map(a=>a[0])).size,3);
 for(const [from,quote] of passages){assert(from<=+last); original(from,quote);}
}
assert.equal(Object.keys(data.litPath).length,16);
console.log('Reader · '+shown.length+' integrated topics, '+returns+' comparisons across chapters, 7 synthesis essays, 16 literary readings, '+publishedLines.size+' worked examples, '+total+' words including closed explanations.');
new vm.Script(fs.readFileSync('authors/lesson.js','utf8')).runInContext(reader6);
let count=0;
for(let n=1;n<=40;n++)for(const [j,label] of inspect('stepsAt('+n+')').entries()){
 const draft=inspect('cycleInstruction('+n+','+(j+1)+')');
 assert(draft.includes(label)&&!draft.includes('undefined'));
 count++;
}
console.log('Repository · '+count+' editorial instructions, excluded from the reader.');
