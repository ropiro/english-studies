'use strict';

const byId = id => document.getElementById(id);
const back = byId('back');
if (back) {
  if (/^#(?:part|chapter|unit|section|read|analysis|notes)-[a-z0-9-]+$/.test(location.hash)) back.hash = location.hash;
} else {
  startOutline();
}

function startOutline() {
  const directory = byId('directory');
  const sheets = byId('sheets');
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
    byId('switch').hash = hash;
  }
  function updateToggle(sheet) {
    sheet.querySelector('.toggle').textContent = sheet.querySelector('details:not([open])') ? 'Развернуть всё' : 'Свернуть всё';
  }
  function displaySheet(sheet, visible) {
    sheet.classList.toggle('expanded', visible);
    sheet.querySelector('.heading').setAttribute('aria-expanded', String(visible));
    sheet.querySelector('.preview').hidden = visible;
    sheet.querySelector('.reader').hidden = !visible;
  }
  function collapse() {
    if (!current) return;
    displaySheet(current, false);
    current.querySelectorAll('details[open]').forEach(row => row.open = false);
    current = null;
  }
  function navigate(focus) {
    closeSearch(false);
    const hash=location.hash.slice(1);
    const target = byId(hash) || reading.resolve(hash);
    const sheet = target?.closest('.sheet');
    if (sheet !== current) collapse();
    if (reading.open(target,focus)) { setPath('#'+target.id); return; }
    if (target?.classList.contains('discipline')) {
      setPath('#' + hash);
      target.scrollIntoView({block:'start'});
      if (focus) target.focus({preventScroll:true});
      return;
    }
    if (!sheet) {
      setPath('');
      if (focus) window.scrollTo(0, 0);
      return;
    }
    current = sheet;
    displaySheet(sheet, true);
    const chapter = target.closest('.chapter') || sheet.querySelector('.chapter');
    chapter.open = true;
    if (target.matches('.sub')) target.open = true;
    updateToggle(sheet);
    const dest = target.matches('details') ? target : sheet;
    setPath('#' + dest.id);
    dest.scrollIntoView({block:'start'});
    if (focus) dest.querySelector('.heading, summary').focus({preventScroll:true});
  }

  sheets.addEventListener('click', event => {
    if(!event.target.closest('.sheet'))return;
    const button = event.target.closest('button');
    if (button) {
      const sheet = button.closest('.sheet');
      if (button.matches('.toggle')) {
        const open = !!sheet.querySelector('details:not([open])');
        sheet.querySelectorAll('details').forEach(item => item.open = open);
        setPath('#' + sheet.id);
        updateToggle(sheet);
      } else if (sheet === current) {
        const top = sheet.getBoundingClientRect().top;
        collapse();
        setPath('');
        if (top < 0) sheet.scrollIntoView({block:'start'});
      } else {
        history.pushState(null, '', '#' + sheet.id);
        navigate(true);
      }
      return;
    }
    const summary = event.target.closest('summary');
    if (!summary) return;
    const item = summary.parentElement;
    const parent = item.parentElement.closest('details,.sheet');
    setPath('#' + (item.open ? parent.id : item.id));
  });
  sheets.addEventListener('toggle', e => {
    if (current && e.target.closest('.sheet') === current) updateToggle(current);
  },true);

  // Reuse the published text for search so that there is no second copy of the course.
  function searchIndex() {
    return Array.from(sheets.querySelectorAll('.sheet'), sheet => ({
      group:sheet.previousElementSibling,
      id:sheet.id, title:sheet.querySelector('.heading').textContent,
      chapters:Array.from(sheet.querySelectorAll('.chapter'), chapter => ({
        id:chapter.id, title:chapter.querySelector('h4').textContent,
        sections:Array.from(chapter.querySelectorAll('.sub'), section => ({
          id:section.id, title:section.querySelector('summary').textContent,
          topics:Array.from(section.querySelectorAll('li'), li => ({name:li.textContent,theory:li.dataset.theory}))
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
    statusLine.textContent = statusLine.hidden ? '' : 'Совпадений в оглавлении нет.';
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
    const selected = reading.shown() ? menu.querySelector('[href="#part-'+reading.part()+'"]') : !term && visible && menu.querySelector('[href="#' + visible.id + '"]');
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
