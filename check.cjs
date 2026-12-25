// Run with Node.js. No network or third-party packages required.
const fs = require('node:fs'),
  vm = require('node:vm'),
  assert = require('node:assert/strict');
const path = require('node:path');
const src = (n) => fs.readFileSync(path.join(__dirname, 'docs', n), 'utf8');
const scripts = [...src('index.html').matchAll(/<script src="([\w.]+)(?:\?v=\d+)?"><\/script>/g)].map(
  (v) => v[1],
);
const ctx = vm.createContext({});
for (const file of scripts) {
  const script = new vm.Script(src(file), { filename: file });
  if (file !== 'study.js') script.runInContext(ctx);
}
const { course, lessons, prompts, drills, cases, tests, reading, levels } = vm.runInContext(
  '({course,lessons,prompts,drills,cases,tests,reading,levels})',
  ctx,
);
const text = (v) => typeof v === 'string' && v.trim().length > 0;
const each = (a, n, f) => {
  assert.equal(a.length, n);
  a.forEach(f);
};
const names = new Set();
each(course, 5, (c, i) => {
  assert.equal(c.level, levels[i]);
  assert(text(c.project));
  each(c.criteria, 3, (t) => assert(text(t)));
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
each(tests, 16, (t) => assert(t.options[t.correct] && text(t.ex)));
each(cases, 15, (c) => assert([c.scene, c.input, c.task, c.model, c.why, c.twist].every(text)));
each(prompts.templates, 23, (t) => assert(t.body.length > 400 && text(t.category) && text(t.summary)));
reading.forEach((r) => {
  assert(r.length === 9 && r.slice(1).every(text));
  assert(new URL(r[4]).protocol === 'https:');
});
assert(text(src('study.css')) && text(src('desk.svg')));
const {
  meaning,
  paths,
  recall,
  seminars,
  readingsOfLanguage,
  firstSteps,
  listening,
  references,
  nav,
  bookMarks,
} = vm.runInContext(
  '({meaning,paths,recall,seminars,readingsOfLanguage,firstSteps,listening,references,nav,bookMarks})',
  ctx,
);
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
  fields(p, 'problem result test');
  strings(p.prerequisites, 2);
  strings(p.checks, 3);
  each(p.branches, 5, (b) => strings(b, 4));
});
unique(
  paths.flatMap((p) => p.branches.flat()),
  800,
);
unique(
  paths.map((p) => p.test),
  40,
);
each(recall, 40, (t) => strings(t, 3));
unique(
  recall.map((r) => r[0]),
  40,
);
each(seminars, 10, (v, i) => {
  assert.equal(v.level, Math.floor(i / 2));
  fields(v, 'title field author source url fragment lead text contrast analysis task model discussion');
  assert.notEqual(v.text, v.contrast);
  link(v.url);
  strings(v.questions, 3);
  strings(v.criteria, 3);
  assert(v.phrases.length >= 5);
  v.phrases.forEach((p) => strings(p, 2));
});
unique(
  seminars.map((s) => s.url),
  10,
);
each(readingsOfLanguage, 8, (v) => {
  fields(v, 'title concept line idea practice solution');
  each(v.contexts, 2, (c) => strings(c, 4));
  assert(meaning[v.link]);
  link(v.source[1]);
});
each(firstSteps, 8, (v) => strings(v, 3));
each(listening, 8, (v) => {
  fields(v, 'level title url task check');
  link(v.url);
});
unique(
  listening.map((s) => s.url),
  8,
);
references.forEach((r) => link(r[2]));
assert.deepEqual([...nav.map(([r]) => r)].sort(), [...bookMarks].sort());
assert(text(src('college.svg')));
const fonts = [...src('edition.css').matchAll(/url\((fonts\/[^)]+\.woff2)\)/g)].map((v) => v[1]);
each(fonts, 4, (f) => assert.equal(src(f).slice(0, 4), 'wOF2'));
console.log(
  'OK: 40 modules, 200 topics, 800 distinct steps, 40 situations and review tasks, 8 language studies, 10 seminars, 8 external audio tasks, 8 B1 lessons, 88 exercises, 16 diagnostic items, 15 cases, 23 templates, ' +
    reading.length +
    ' reading/listening guides.',
);
