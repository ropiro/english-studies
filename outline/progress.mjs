// Read-only inventory of manuscripts. Run with an optional chapter id.
import { readFileSync, readdirSync } from 'node:fs';

const source = path => new URL(path, import.meta.url);
const read = path => readFileSync(source(path), 'utf8');
const program = JSON.parse(read('program.json'));
const special = new Set(JSON.parse(read('special.json')));
const folders = ['chapters', 'analyses'];
const files = new Set(folders.flatMap(dir =>
  readdirSync(source(dir + '/')).filter(name => name.endsWith('.md')).map(name => dir + '/' + name)
));
const issues = [];
const byId = new Map();
const [requested, ...extra] = process.argv.slice(2);

function inspect(path, chapter) {
  const sections = [];
  for (const [i, raw] of read(path).split(/\r?\n/).entries()) {
    const line = raw.trimEnd();
    if (line === '##' || line.startsWith('## ')) {
      sections.push({ title: line.slice(3), line: i + 1, body: false });
    } else if (sections.length && line && !/^\s*(?:#+(?:\s|$)|<!--.*-->$)/.test(line)) {
      sections.at(-1).body = true;
    }
  }
  const expected = chapter.subsections;
  for (let i = 0; i < Math.max(expected.length, sections.length); i++) {
    const actual = sections[i], title = expected[i]?.title;
    if (!actual) {
      issues.push(`${path} — отсутствует подраздел ${i + 1} «${title}»`);
      continue;
    }
    const location = `${path}:${actual.line}`;
    if (!expected[i]) issues.push(`${location} — лишний подраздел «${actual.title}»`);
    else if (!actual.title || actual.title !== title)
      issues.push(`${location} — ожидается «${title}», найдено «${actual.title}»`);
    if (!actual.body) issues.push(`${location} — нет содержимого под «${actual.title}»`);
  }
}

for (const part of program) {
  for (const chapter of part.chapters) {
    const { id } = chapter;
    if (byId.has(id)) throw new Error('Повтор идентификатора главы ' + id);
    const paths = folders.map(dir => dir + '/' + id + '.md');
    const present = paths.filter(path => files.has(path));
    const before = issues.length;
    if (present.length === 1)
      issues.push(`${id} — есть ${present[0]}, отсутствует ${paths.find(path => !files.has(path))}`);
    for (const path of present) {
      inspect(path, chapter);
      files.delete(path);
    }
    const paired = present.length === 2 && before === issues.length;
    byId.set(id, { part, chapter, paired });
  }
}
for (const path of files) issues.push(path + ' — нет главы с таким идентификатором в program.json');

for (const [page, isSpecial] of [['Академический английский', false], ['Специальные дисциплины', true]]) {
  const entries = [...byId.values()].filter(({ part }) => special.has(part.id) === isSpecial);
  if(isSpecial){
    console.log(`Архив · ${page} — пар ${entries.filter(e=>e.paired).length} из ${entries.length}. В учебную очередь не входит.`);
    continue;
  }
  const gap = entries.findIndex(entry => !entry.paired);
  const prefix = gap < 0 ? entries.length : gap;
  const later = entries.slice(prefix).filter(entry => entry.paired);
  console.log(`${page} — пар ${prefix + later.length} из ${entries.length}, подряд с начала ${prefix}, после пропусков ${later.length}.`);
  if (gap >= 0) {
    const { part, chapter } = entries[gap];
    console.log(`  Первый пробел — ${chapter.id} «${chapter.title}» в разделе «${part.title}».`);
  }
}
console.log('Проверены файлы, заголовки и наличие содержимого. Глубина изложения требует отдельной проверки.');
if (issues.length) {
  for (const issue of issues) console.error(issue);
  process.exitCode = 1;
}
if (extra.length || (requested !== undefined && !byId.has(requested))) {
  console.error(extra.length ? 'Запуск — node outline/progress.mjs [id]' : 'Неизвестная глава — ' + requested);
  process.exitCode = 2;
} else if (requested) {
  const { chapter } = byId.get(requested);
  console.log('\n' + chapter.title);
  for (const section of chapter.subsections) {
    console.log('\n## ' + section.title);
    for (const topic of section.topics) console.log('- ' + topic);
  }
}
