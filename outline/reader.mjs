import {alphabet,glyphs,letterTracks,letterComparison} from './alphabet.mjs';
import fs from 'node:fs';
import {strict as assert} from 'node:assert';
import {studies,audioSets} from './studies.mjs';

const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const prose=s=>escape(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+?)\*/g,(_,word)=>/[а-яё]/i.test(word)?`<i>${word}</i>`:`<i lang="en">${word}</i>`);
const highlight=s=>escape(s).replace(/\[([^\]]+)\]/g,'<mark>$1</mark>');
export const manuscript=id=>new URL('chapters/'+id+'.md',import.meta.url);
export const tracks=Object.values(audioSets).flatMap(set=>set.lines.map(row=>row[0]+'.mp3')).concat(letterTracks).sort();

function comparison(id) {
  const {title,variants}=studies[id];
  const buttons=variants.map(([name],i)=>`<button aria-pressed="${!i}" aria-controls="${id}-${i}" data-variant="${i}">${escape(name)}</button>`).join('');
  const texts=variants.map(([name,line,translation,detail],i)=>`<div id="${id}-${i}" class="variant" data-caption="${escape(name)}" ${i?'hidden':''}><p lang="en" class="spoken">${highlight(line)}</p><p class="translation">${escape(translation)}</p><p class="explanation">${escape(detail)}</p></div>`).join('');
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
    }else if(l.startsWith('### '))out.push(`<h4>${prose(l.slice(4))}</h4>`);
    else if(l===':::alphabet')out.push(alphabet(version));
    else if(l.startsWith(':::letters '))out.push(letterComparison(l.split(' ')[1],version));
    else if(l===':::glyphs')out.push(glyphs());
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
      const text=prose(l);
      const principle=/^<strong>(?:(?!<\/strong>).)+<\/strong>$/.test(text);
      out.push((principle?'<p class="principle">':'<p>')+text+'</p>');
    }
  }
  assert.equal(next,sections.length);
  return out.join('\n')+'</section>';
}

export function printBook(parts,version,anchors,available){
  const chain=parts.flatMap(part=>part.chapters);
  return parts.flatMap((part,partIndex)=>part.chapters.filter(c=>available.has(c.id)).map(c=>{
    const md=fs.readFileSync(manuscript(c.id),'utf8');
    const sections=c.subsections.map(s=>({title:s.title,key:'read-'+anchors.get(s)}));
    const items=part.chapters.map(target=>{
      const same=c===target;
      const path=available.has(target.id)?'read':'chapter';
      const link=`<a class="chapter-jump" href="#${path}-${target.id}"${same?' aria-current="page"':''}>${escape(target.title)}</a>`;
      return link+(same?sections.map(s=>`<a class="section-jump" href="#${s.key}">${escape(s.title)}</a>`).join(''):'');
    });
    const pos=chain.indexOf(c);
    const after=chain[pos+1];
    const end=part.chapters.at(-1)===c;
    const next=after&&(available.has(after.id)?[end?'Следующий раздел · '+escape(parts[partIndex+1].title):'Следующая глава','read-'+after.id,after.title]:
         end?['Следующий раздел','part-'+parts[partIndex+1].id,parts[partIndex+1].title]:
             ['Дальше в программе','chapter-'+after.id,after.title]);
    const content=render(md,sections,version);
    const navId='contents-'+c.id;
    return `<div class="edition" id="read-${c.id}" data-chapter="${pos+1}" data-part="${part.id}" hidden>
    <nav class="chapters-nav" aria-label="${escape(part.title)}">
      <div class="nav-options">
        <a class="outline-return" href="#chapter-${c.id}">← К программе</a>
        <button class="toc-toggle" aria-expanded="true" aria-controls="${navId}">Скрыть оглавление</button>
      </div>
      <details class="contents" id="${navId}" open><summary>Оглавление</summary><div class="chapter-list">${items.join('')}</div></details>
    </nav>
    <article class="essay"><h2 tabindex="-1">${escape(c.title)}</h2>
    ${content}
    ${next?`<nav class="after-text" aria-label="Дальше по курсу"><span>${next[0]}</span><a rel="next" href="#${next[1]}">${escape(next[2])} →</a></nav>`:''}</article>
   </div>`;
  })).join('\n');
}
