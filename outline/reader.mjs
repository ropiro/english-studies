import fs from 'node:fs';
import {strict as assert} from 'node:assert';
import {studies,audioSets} from './studies.mjs';

const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const prose=s=>escape(s).replace(/\*\*([^*]+?)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+?)\*/g,'<i lang="en">$1</i>');
const highlight=s=>escape(s).replace(/\[([^\]]+)\]/g,'<mark>$1</mark>');
export const manuscript=id=>new URL('introduction/'+id+'.md',import.meta.url);
export const tracks=Object.values(audioSets).flatMap(set=>set.lines.map(row=>row[0]+'.mp3')).sort();

function comparison(id) {
  const {title,variants}=studies[id];
  const buttons=variants.map(([name],i)=>`<button aria-pressed="${!i}" aria-controls="${id}-${i}" data-variant="${i}">${escape(name)}</button>`).join('');
  const texts=variants.map(([,line,translation,detail],i)=>`<div id="${id}-${i}" class="variant" ${i?'hidden':''}><p lang="en" class="spoken">${highlight(line)}</p><p class="translation">${escape(translation)}</p><p class="explanation">${escape(detail)}</p></div>`).join('');
  return `<figure class="study compare"><figcaption>${escape(title)}</figcaption><div class="variation-line" role="group" aria-label="${escape(title)}">${buttons}</div><div aria-live="polite">${texts}</div></figure>`;
}
function listen(id,version) {
  const {title,note,lines}=audioSets[id];
  const rows=lines.map(([clip,words,detail],i)=>`<div class="voice-row">
    <button class="play" data-sound="./audio/${clip}.mp3?v=${version}" aria-label="Слушать вариант ${i+1}" aria-pressed="false"><span class="play-icon" aria-hidden="true"></span><span class="play-text">Слушать</span></button>
    <div class="transcript"><span lang="en">${highlight(words)}</span> <span>${escape(detail)}</span></div></div>`).join('');
  return `<figure class="study audio-study"><figcaption>${title}</figcaption>
  <div class="sound-line"><button class="reveal" aria-pressed="false">Скрыть текст</button><button class="listen-all">Слушать подряд</button></div>
  ${rows}<small>${note}</small><span class="audio-status" role="status"></span></figure>`;
}
function table(group){
  const cells=line=>line.trim().slice(1,-1).split('|').map(v=>prose(v.trim()));
  const headers=cells(group[0]);
  assert(group[1].startsWith('|---'),group[0]);
  const head=headers.map(s=>`<th scope="col">${s}</th>`).join('');
  const rows=group.slice(2).map(line=>{
    const row=cells(line);
    assert.equal(row.length,headers.length,line);
    return '<tr>'+row.map((s,i)=>`<td><b class="cell-label" aria-hidden="true">${headers[i]}</b>${s}</td>`).join('')+'</tr>';
  });
  return `<table><thead><tr>${head}</tr></thead><tbody>${rows.join('')}</tbody></table>`;
}
function render(md,sections,version){
  const lines=md.split(/\r?\n/), out=[];
  let i=0, next=0;
  while(i<lines.length){
    const l=lines[i++].trimEnd();
    if(!l) continue;
    if(l.startsWith('## ')){
      const sec=sections[next++];
      assert.equal(l.slice(3).trim(),sec?.title,'Missing or unexpected heading '+l);
      if(next>1)out.push('</section>');
      out.push(`<section class="passage" id="${sec.key}"><h3 tabindex="-1">${prose(sec.title)}</h3>`);
      if(sec.notes)out.push('<div class="note-tools"><button data-copy>Скопировать конспект</button><button data-print>Распечатать конспект</button><span role="status"></span></div>');
    }else if(l.startsWith('### '))out.push(`<h4>${prose(l.slice(4))}</h4>`);
    else if(l.startsWith(':::switch '))out.push(comparison(l.split(' ')[1]));
    else if(l.startsWith(':::listen '))out.push(listen(l.split(' ')[1],version));
    else if(/^(?:\||>|- )/.test(l)){
      const group=[l];
      while(i<lines.length&&lines[i].startsWith(l[0]))group.push(lines[i++]);
      if(l[0]==='|')out.push(table(group));
      else if(l[0]==='>')out.push('<blockquote class="quotation">'+group.map(x=>x.slice(1).trim()).filter(Boolean).map(x=>'<p>'+prose(x)+'</p>').join('')+'</blockquote>');
      else out.push('<ul>'+group.map(x=>'<li>'+prose(x.slice(2))+'</li>').join('')+'</ul>');
    }else{
      assert(!l.startsWith('#')&&!l.startsWith(':::'),l);
      out.push('<p>'+prose(l)+'</p>');
    }
  }
  assert.equal(next,sections.length);
  return out.join('\n')+'</section>';
}

export function printBook(first,version,anchors){
 const chapters=first.chapters;
 return chapters.map((chapter,i)=>{
   const md=fs.readFileSync(manuscript(chapter.id),'utf8');
   const sections=chapter.subsections.map(s=>({title:s.title,key:'read-'+anchors.get(s)}));
   sections.push({title:'Для конспекта',key:'notes-'+chapter.id,notes:true});
   const items=chapters.map(c=>{
    const same=c===chapter;
    const jump=`<a class="chapter-jump" href="#read-${c.id}"${same?' aria-current="page"':''}>${escape(c.title)}</a>`;
    return jump+(same?sections.map(s=>`<a class="section-jump" href="#${s.key}">${escape(s.title)}</a>`).join(''):'');
   });
   const after=chapters[i+1];
   const content=render(md,sections,version);
   return `<div class="edition" id="read-${chapter.id}" data-chapter="${i+1}" hidden>
    <nav class="chapters-nav" aria-label="Введение в английский язык">
      <a class="outline-return" href="#chapter-${chapter.id}">← Оглавление</a>
      <details class="contents" open><summary>Во введении</summary><div class="chapter-list">${items.join('')}</div></details>
    </nav>
    <article class="essay"><h2 tabindex="-1">${escape(chapter.title)}</h2>
    ${content}
    <nav class="after-text" aria-label="Дальше по курсу">${after?`<span>Следующая глава</span><a rel="next" href="#read-${after.id}">${escape(after.title)} →</a>`:'<span>Введение завершено</span><a href="#part-units">К плану следующего раздела →</a>'}</nav></article>
   </div>`;
 }).join('\n');
}
