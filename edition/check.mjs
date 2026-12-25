// Static checks for the unpublished sources. No HTML output is created.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { load, parse, read, root, volumes } from './source.mjs';

assert.deepEqual(volumes.map(v => v.file), ['index.html','special.html']);
const books = volumes.map(load);
const positions = new Map();
for (const [i, book] of books.entries()) {
  const page = read('pages',book.file);
  const other = books[1 - i];
  assert(page.includes(`data-volume="${book.id}"`));
  assert(page.includes(`<a data-switch href="${other.file}">${other.title}</a>`));
  assert(page.includes(`<span aria-current="page">${book.title}</span>`));
  assert.deepEqual([...page.matchAll(/\{\{(\w+)\}\}/g)].map(m=>m[1]),['controls','contents','chapters']);
  assert.deepEqual([...page.matchAll(/src="([^"]+)"/g)].map(m=>m[1]),['reader.js']);
  assert(!/https?:\/\/|<iframe|<form|<input|<textarea/iu.test(page));
  const names = new Set();
  for (const [n, c] of book.chapters.entries()) {
    assert(!positions.has(c.id) && !names.has(c.title), c.id);
    names.add(c.title);
    positions.set(c.id,{n,book:book.id});
    for (const text of [c.title,...c.blocks.map(b=>b.value)]) {
      assert(!/https?:\/\/|пр[ео]?(?:пр)?омп?ты?|итогов(?:ая работа|ый проект)|самопроверка/iu.test(text), c.id);
      if (book.id === 'language') {
        assert(!/(?:^|[^\p{L}])(?:заполните|выполните|выберите|послушайте|перепишите|прочитайте|выпишите|проверьте себя|попробуйте|упражнение|практикум|ваш ответ|правильный ответ)(?!\p{L})/iu.test(text), c.id);
      }
    }
  }
  console.log(`${book.title} — ${book.parts.length} разделов. Главы — ${book.chapters.length}`);
}

const threads = JSON.parse(read('editor','connections.json'));
for (const {subject,steps} of threads) {
  let prev;
  for (const [id,purpose] of steps) {
    const current = positions.get(id);
    assert(current && purpose.trim(),`${subject} / ${id}`);
    if (prev && prev.book === current.book) assert(prev.n < current.n,`Нарушена последовательность ${subject} — ${id}`);
    prev = current;
  }
}
for (const [,file] of read('reader','reader.css').matchAll(/url\(fonts\/([^)]+)\)/g))
  assert(existsSync(join(root,'..','docs','fonts',file)),file);
assert.throws(()=>parse('# Заголовок без идентификатора','invalid'));
assert.throws(()=>parse('# Текст {#x}\n*Пропуск','invalid'));
assert.throws(()=>parse('# Текст {#x}\nДо\n## Оборванное продолжение','invalid'));
assert.throws(()=>parse('# Текст {#x}\n<script>alert(1)</script>','invalid'));
assert.equal(parse('# Текст {#x}\nТеория без цитат','sample')[0].blocks.length,1);
assert.deepEqual(parse('# Текст {#x}\nАбзац\n> A\n> B\nИной абзац','sample')[0].blocks.map(b=>b.kind),['paragraph','excerpt','excerpt','paragraph']);
console.log('Порядок, связи, источники страниц и разметка проверены без сборки.');

