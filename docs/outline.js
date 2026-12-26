'use strict';

const byId = id => document.getElementById(id);
const back = byId('back');
const other=back||byId('switch');
startOutline();

function startOutline() {
  const directory = byId('directory');
  const sheets = byId('sheets');
  const programs = byId('programs');
  const moved = new Set(programs.dataset.moved.split(' ').filter(Boolean));
  if(back){
    try{
      const origin=sessionStorage.getItem('english.program.return');
      if(origin && /^#[a-z0-9-]+$/.test(origin))back.hash=origin;
    }catch{}
  }else{
    other.addEventListener('click',()=>{
      try{sessionStorage.setItem('english.program.return',location.hash);}catch{}
    });
  }
  const query = byId('query');
  const items = byId('results');
  const statusLine = byId('status');

  function node(tag, name, value) {
    const element = document.createElement(tag);
    if (name) element.className = name;
    if (value) element.textContent = value;
    return element;
  }

  const fold = text => text.toLowerCase().replace(/ё/g, 'е')
    .replace(/[‘’ʼ]/g, "'").replace(/[‐‑–—]/g, '-');
  let parts;
  let term = '';
  let current;
  let savedY = 0;
  let pendingSearch;

  function titleText(el, text) {
    if (!term) { el.append(text); return; }
    const plain = fold(text);
    let start = 0;
    let index;
    while ((index = plain.indexOf(term, start)) !== -1) {
      el.append(text.slice(start, index), node('mark', '', text.slice(index, index + term.length)));
      start = index + term.length;
    }
    el.append(text.slice(start));
  }
  function setPath(hash) {
    if (hash !== location.hash) history.replaceState(null, '', hash || location.pathname + location.search);
  }
  function navigate(focus) {
    closeSearch(false);
    const hash=location.hash.slice(1);
    if (moved.has(hash)) {
      const url=new URL(other.href);
      url.hash=hash;
      location.replace(url);
      return;
    }
    const source=byId(hash)||reading.resolve(hash);
    const target=(source?.matches('.sub') && byId('read-'+source.id))||source;
    if(current)current.hidden=true;
    current=null;
    if (reading.open(target,focus)) { setPath('#'+target.id); return; }
    current=target?.closest('.program');
    sheets.hidden=Boolean(current);
    if(current){
      current.hidden=false;
      document.title=current.querySelector('h2').textContent+' · Программа';
    }
    if(!target||(!current&&!sheets.contains(target))){
      setPath('');
      window.scrollTo(0,0);
      return;
    }
    setPath('#'+target.id);
    target.scrollIntoView({block:'start'});
    if (focus)target.focus({preventScroll:true});
  }
  function searchableTopics(section){
    const labels=new Map();
    const source=section.querySelector('template')?.content||section;
    for(const li of source.querySelectorAll('li')){
      labels.set(fold(li.textContent),{name:li.textContent,theory:li.dataset.theory});
    }
    const theory=byId('read-'+section.id);
    if(theory)for(const h of theory.querySelectorAll('h4[id]')){
      labels.set(fold(h.textContent),{name:h.textContent,theory:h.id});
    }
    return [...labels.values()];
  }
  function searchIndex() {
    return Array.from(programs.querySelectorAll('.program'), part => ({
      group:byId('row-'+part.id.slice(5)).previousElementSibling,
      id:part.id, title:part.querySelector('h2').textContent,
      chapters:Array.from(part.querySelectorAll('.chapter'), chapter => ({
        id:chapter.id, title:chapter.querySelector('h3').textContent,
        sections:Array.from(chapter.querySelectorAll('.sub'), section => ({
          id:section.id, title:section.querySelector('.sub-title').textContent,
          topics:searchableTopics(section)
        }))
      }))
    }));
  }

  function searchLink(hash, text, name) {
    const link = node('a', name);
    link.href = hash;
    titleText(link, text);
    return link;
  }

  function resultFor(part, groupMatch) {
    const hash = '#' + part.id;
    const matches = text => fold(text).includes(term);
    const group = node('section', 'match');
    const title = node('h2');
    title.append(searchLink(hash, part.title));
    group.append(title);
    for (const chapter of part.chapters) {
      const link = byId('read-'+chapter.id.slice(8))?'#read-'+chapter.id.slice(8):'#'+chapter.id;
      const block = node('div', 'matches');
      const heading = node('h3');
      heading.append(searchLink(link, chapter.title));
      block.append(heading);
      for (const section of chapter.sections) {
        const topics = section.topics.filter(t=>matches(t.name));
        if (!topics.length && !matches(section.title)) continue;
        const path = (byId('read-'+section.id)?'#read-':'#') + section.id;
        const item = node('div', 'hit');
        item.append(searchLink(path, section.title));
        for (const t of topics) item.append(searchLink(t.theory?'#'+t.theory:path, t.name, 'topic'));
        block.append(item);
      }
      if (block.childElementCount > 1 || matches(chapter.title)) group.append(block);
    }
    if (group.childElementCount > 1 || matches(part.title) || groupMatch) return group;
  }

  function search() {
    const next = fold(query.value.trim());
    if (term === next) return;
    if (!term) savedY = window.scrollY;
    term = next;
    reading.search(Boolean(term));
    programs.hidden=Boolean(term);
    if(!term)sheets.hidden=Boolean(current)||reading.shown();
    items.hidden = !term;
    statusLine.hidden = true;
    items.replaceChildren();
    if (!term) {
      window.scrollTo(0, savedY);
      return;
    }
    const fragment = document.createDocumentFragment();
    parts ||= searchIndex();
    let parent, shown;
    for (const part of parts) {
      if (part.group.matches('.discipline')) parent = part.group;
      const group = resultFor(part, fold(parent.textContent).includes(term));
      if (!group) continue;
      if (shown !== parent) {
        const name = node('h2','discipline');
        name.append(searchLink('#'+parent.id, parent.textContent));
        fragment.append(name);
        shown = parent;
      }
      fragment.append(group);
    }
    items.append(fragment);
    statusLine.hidden = !!items.firstChild;
    statusLine.textContent = statusLine.hidden ? '' : 'В этой программе совпадений нет.';
    window.scrollTo(0, 0);
  }

  function closeSearch(restore) {
    clearTimeout(pendingSearch);
    const form = byId('search');
    if (form.hidden) return;
    form.hidden = true;
    byId('find').setAttribute('aria-expanded', 'false');
    query.value = '';
    search();
    if (restore) byId('find').focus({preventScroll: true});
  }

  function openDirectory() {
    const menu = byId('parts');
    menu.querySelector('[aria-current]')?.removeAttribute('aria-current');
    const visible = [...sheets.querySelectorAll('.sheet')].find(sheet => sheet.getBoundingClientRect().bottom > byId('open').getBoundingClientRect().bottom + 30);
    const selected = reading.shown() ? menu.querySelector('[href="#part-'+reading.part()+'"]') : !term && (current||visible) && menu.querySelector('[href="#' + (current?.id||visible.id.replace('row-','part-')) + '"]');
    directory.showModal();
    if (selected) {
      selected.setAttribute('aria-current', 'location');
      selected.scrollIntoView({block:'center'});
    } else menu.scrollTop = 0;
  }

  // Previously saved links stay accessible without restoring the reader's sidebar.
  function includeSavedLinks() {
    let saved;
    try { saved = JSON.parse(localStorage.getItem('english.reader.1'))?.saved; }
    catch { return; }
    if (!Array.isArray(saved)) return;
    const links = Array.from(byId('parts').querySelectorAll('a')).filter(link => saved.includes(link.hash.slice(1)));
    if (!links.length) return;
    byId('parts').prepend(node('h3', 'stage', 'Сохранённые разделы'), ...links.map(link => link.cloneNode(true)));
  }

  function start() {
    includeSavedLinks();
    byId('reading').addEventListener('change',event=>{
      const control=event.target.closest('.topic-choice');
      if(!control||!control.value)return;
      const hash='#'+control.value;
      control.selectedIndex=0;
      if(hash!==location.hash)history.pushState(null,'',hash);
      navigate(true);
    });
    document.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      event.preventDefault();
      if (directory.open) directory.close();
      if (link.hash !== location.hash) history.pushState(null, '', link.hash);
      navigate(true);
    });
    byId('open').onclick = openDirectory;
    directory.onclick = event => {
      const b = directory.getBoundingClientRect();
      if (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom) directory.close();
    };
    byId('find').onclick = () => {
      const form = byId('search');
      if (!form.hidden) return closeSearch(true);
      form.hidden = false;
      byId('find').setAttribute('aria-expanded', 'true');
      query.focus();
    };
    byId('search').onsubmit = event => { event.preventDefault(); search(); };
    byId('reset').onclick = () => closeSearch(true);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !directory.open && !byId('search').hidden) {
        e.preventDefault();
        closeSearch(true);
      }
    });
    query.addEventListener('input', () => {
      clearTimeout(pendingSearch);
      pendingSearch = setTimeout(search, 110);
    });
    statusLine.hidden = true;
    window.addEventListener('hashchange', () => navigate(true));
    navigate(false);
    const initialHash=location.hash;
    if(initialHash)document.fonts.ready.then(()=>{
      if(initialHash!==location.hash||term)return;
      const target=byId(initialHash.slice(1));
      if(target && (!reading.shown()||target.matches('.passage,.passage h4[id]')))target.scrollIntoView({block:'start'});
    });
  }
  start();
}
