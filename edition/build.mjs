// An explicit, local-only build. No hooks, network access, deployment or docs writes.
import { cpSync, mkdirSync, writeFileSync, realpathSync } from 'node:fs';
import { join, resolve, dirname, basename, sep } from 'node:path';
import { root, load, read, volumes } from './source.mjs';

const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const prose = s => escape(s).replace(/\*([^*]+)\*/gu, (_, t) => `<em${/[a-z]/i.test(t) && !/[а-яё]/iu.test(t) ? ' lang="en"' : ''}>${t}</em>`);
const link = (c, content) => `<a href="#chapter-${c.id}">${content}</a>`;
const num = n => String(n).padStart(2, '0');
const controls = `<div class="tools">
  <button type="button" class="menu" aria-expanded="false" aria-controls="contents">Содержание</button>
  <div class="size" role="group" aria-label="Размер текста">
    <button type="button" data-size="-1" aria-label="Уменьшить шрифт">А−</button>
    <button type="button" data-size="1" aria-label="Увеличить шрифт">А+</button>
  </div>
</div>`;

function chapterText(blocks) {
  const result = [];
  let excerpts = [];
  function flush() {
    if (!excerpts.length) return;
    result.push(`<blockquote>${excerpts.join('')}</blockquote>`);
    excerpts = [];
  }
  for (const {kind, value} of blocks) {
    if (kind === 'excerpt') {
      const en = /[a-z]/i.test(value) && !/[а-яё]/iu.test(value);
      excerpts.push(`<p${en ? ' lang="en"' : ''}>${prose(value)}</p>`);
    } else {
      flush();
      const tag = kind === 'section' ? 'h2' : 'p';
      result.push(`<${tag}>${prose(value)}</${tag}>`);
    }
  }
  flush();
  return result.join('\n');
}

function page(volume) {
  const {parts,chapters,file} = volume;
  const contents = [], articles = [];
  let index = 0;
  for (const part of parts) {
    const links = [];
    for (const c of part.chapters) {
      const previous = chapters[index-1], next = chapters[index+1];
      index++;
      links.push(`<li>${link(c,`<span>${num(index)}</span>${escape(c.title)}`)}</li>`);
      articles.push(`<article id="chapter-${c.id}" data-title="${escape(c.title).replaceAll('"','&quot;')}">
  <p class="part">${escape(part.title)} <span>·</span> ${num(index)}</p>
  <h1 tabindex="-1">${escape(c.title)}</h1>
  ${chapterText(c.blocks)}
  <nav class="step" aria-label="Переход между главами">
    ${previous ? link(previous,`<small>Назад</small>${escape(previous.title)}`) : ''}
    ${next ? link(next,`<small>Далее</small>${escape(next.title)}`) : ''}
  </nav>
</article>`);
    }
    contents.push(`<section><h2>${escape(part.title)}</h2><ol>${links.join('\n')}</ol></section>`);
  }
  const slots = {controls,contents:contents.join('\n'),chapters:articles.join('\n')};
  return read('pages',file).replace(/\{\{(\w+)\}\}/g, (_,slot) => slots[slot]);
}

if (process.argv.length !== 3) throw Error('Укажите новую папку для сборки.');
const requested = resolve(process.argv[2]);
const dest = join(realpathSync(dirname(requested)), basename(requested));
const live = realpathSync(join(root,'..','docs'));
if (dest === live || dest.startsWith(live + sep)) throw Error('Для черновика нужна папка за пределами docs.');
const pages = volumes.map(load).map(v => [v.file,page(v)]);
mkdirSync(dest, {recursive:false});
for (const [file,html] of pages) writeFileSync(join(dest,file),html);
for (const file of ['reader.js','reader.css']) cpSync(join(root,'reader',file),join(dest,file));
cpSync(join(root,'../docs/fonts'),join(dest,'fonts'),{recursive:true});
writeFileSync(join(dest,'.nojekyll'),'');

