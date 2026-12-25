// Read and validate editorial sources. No page rendering, writes, or network access.
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

export const root = fileURLToPath(new URL('.', import.meta.url));
export const read = (...paths) => readFileSync(join(root, ...paths), 'utf8');
export const volumes = [
  { id: 'language', file: 'index.html', title: 'Английский язык' },
  { id: 'special', file: 'special.html', title: 'Специальные дисциплины' }
];
const key = /^[a-z][a-z0-9-]*$/;
const check = (ok, text) => { if (!ok) throw Error(text); };

export function parse(text, path) {
  const chapters = [];
  let chapter;
  for (const [i, raw] of text.replace(/^\uFEFF/, '').split(/\r?\n/).entries()) {
    const line = raw.trim();
    if (!line) continue;
    const at = `${path}:${i + 1}`;
    if (line.startsWith('# ')) {
      const match = line.match(/^# (.+?) \{#([a-z][a-z0-9-]*)\}$/u);
      check(match, `${at} — нужна глава с постоянным идентификатором`);
      chapter = { title: match[1], id: match[2], blocks: [] };
      chapters.push(chapter);
      continue;
    }
    check(chapter, `${at} — текст вне главы`);
    check(!/^#(?!# )|https?:\/\/|<\/?[a-z][^>]*>|\{\{/iu.test(line), `${at} — неизвестная разметка`);
    check((line.match(/\*/gu) || []).length % 2 === 0 && !line.includes('**'), `${at} — проверьте курсив`);
    const kind = line.startsWith('## ') ? 'section' : line.startsWith('> ') ? 'excerpt' : 'paragraph';
    const value = line.replace(/^(##|>) /u, '');
    check(!/^(?:упражнени[ея]|практикум|ответы|задани[ея]|самопроверка|итоговый проект|пре?промпты?)(?:\s|$)/iu.test(value), `${at} — служебный блок в тексте`);
    chapter.blocks.push({ kind, value });
  }
  check(chapters.length, `${path} — пустой файл`);
  for (const c of chapters) {
    check(c.blocks.some(b => b.kind === 'paragraph'), `${c.id} — нет объяснения`);
    check(c.blocks.at(-1).kind !== 'section', `${c.id} — заголовок без текста`);
  }
  return chapters;
}

export function load(volume) {
  const parts = JSON.parse(read(volume.id, 'contents.json'));
  check(Array.isArray(parts) && parts.length, `${volume.id} — нет содержания`);
  const files = new Set(readdirSync(join(root, volume.id)).filter(f => f.endsWith('.md')));
  const ids = new Set();
  for (const part of parts) {
    check(key.test(part.source) && files.delete(part.source + '.md') && part.title?.trim(), `Неизвестный или повторный раздел ${part.source}`);
    part.chapters = parse(read(volume.id, part.source + '.md'), part.source);
    for (const c of part.chapters) {
      check(!ids.has(c.id), `Повтор главы ${c.id}`);
      ids.add(c.id);
    }
  }
  check(!files.size, `Вне последовательности остались ${[...files]}`);
  return { ...volume, parts, chapters: parts.flatMap(part => part.chapters) };
}
