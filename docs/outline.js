'use strict';

const byId = id => document.getElementById(id);
startOutline();

function startOutline() {
  const directory = byId('directory');
  const sheets = byId('sheets');
  const programs = byId('programs');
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
  // Existing row and discipline links always open the full program.
  function showIndex(target) {
    const full=target!==byId('lectures');
    byId('lecture-route').hidden=full;
    byId('full-program').hidden=!full;
    for(const link of sheets.querySelectorAll('.view-links a')){
      if(link.id===(full?'catalog':'lectures'))link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
    document.title=(full?'Оглавление':'Лекции')+' · English';
  }
  function followBookmark() {
    const position=byId('last-read');
    const button=byId('read-now');
    const first=button.cloneNode(true);
    function update() {
      const saved=position.querySelector('a');
      if(position.hidden||!saved.hash){
        button.href=first.hash;
        button.replaceChildren(...first.cloneNode(true).childNodes);
      }else{
        button.href=saved.hash;
        button.replaceChildren(node('strong','','Продолжить'),node('span','',saved.textContent.replace(/ →$/,'')));
      }
    }
    update();
    new MutationObserver(update).observe(position,{attributes:true,childList:true,subtree:true});
  }
  function navigate(focus) {
    closeSearch(false);
    const hash=location.hash.slice(1);
    const source=byId(hash)||reading.resolve(hash);
    const target=(source?.matches('.sub') && byId('read-'+source.id))||source;
    if(current)current.hidden=true;
    current=null;
    if (reading.open(target,focus)) { setPath('#'+target.id); return; }
    current=target?.closest('.program');
    sheets.hidden=Boolean(current);
    if(!current)showIndex(target);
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
  function searchableTopics(section,examples){
    const labels=new Map();
    const source=section.querySelector('template')?.content||section;
    for(const li of source.querySelectorAll('li')){
      labels.set(fold(li.textContent),{name:li.textContent,theory:li.dataset.theory});
    }
    const theory=byId('read-'+section.id);
    if(theory)for(const h of theory.querySelectorAll('h4[id^="read-"]')){
      labels.set(fold(h.textContent),{name:h.textContent,theory:h.id});
    }
    const topics=[...labels.values()];
    for(const h of examples.get(section.id)||[])topics.push({name:h.textContent,analysis:h.id});
    return topics;
  }
  function searchIndex() {
    // A worked example can sit in a separate edition or next to its explanation.
    const examples=new Map();
    for(const h of byId('reading').querySelectorAll('h4[id^="analysis-"]')){
      const key=h.id.slice('analysis-'.length,h.id.lastIndexOf('-'));
      if(!examples.has(key))examples.set(key,[]);
      examples.get(key).push(h);
    }
    return Array.from(programs.querySelectorAll('.program'), part => ({
      group:byId('row-'+part.id.slice(5)).closest('.course-unit').querySelector('.discipline'),
      id:part.id, title:part.querySelector('h2').textContent,
      chapters:Array.from(part.querySelectorAll('.chapter'), chapter => ({
        id:chapter.id, title:chapter.querySelector('h3').textContent,
        sections:Array.from(chapter.querySelectorAll('.sub'), section => ({
          id:section.id, title:section.querySelector('.sub-title').textContent,
          topics:searchableTopics(section,examples)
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
      if(link.startsWith('#chapter-'))heading.append(node('span','planned','План'));
      block.append(heading);
      for (const section of chapter.sections) {
        const topics = section.topics.filter(t=>matches(t.name));
        if (!topics.length && !matches(section.title)) continue;
        const path = (byId('read-'+section.id)?'#read-':'#') + section.id;
        const item = node('div', 'hit');
        item.append(searchLink(path, section.title));
        for (const t of topics) {
          const target=t.analysis||t.theory;
          const entry=searchLink(target?'#'+target:path,t.name,'topic');
          if(t.analysis)entry.prepend(node('span','example-label','Разбор · '));
          item.append(entry);
        }
        block.append(item);
      }
      if (block.childElementCount > 1 || matches(chapter.title)) group.append(block);
    }
    if (group.childElementCount > 1 || matches(part.title) || groupMatch) return group;
  }

  function search() {
    const next = fold(query.value.trim());
    if (term === next) return;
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
    if(fold('Английский алфавит A–Z').includes(term)){
      const guide=node('h2','discipline');
      guide.append(searchLink('#alphabet','Английский алфавит · A–Z'));
      fragment.append(guide);
    }
    parts ||= searchIndex();
    let shown;
    for (const part of parts) {
      const parent = part.group;
      const subject = parent.closest('.course-stage').querySelector('h2').textContent;
      const title = parent.querySelector('span').textContent;
      const group = resultFor(part, [subject,title].some(name=>fold(name).includes(term)));
      if (!group) continue;
      if (shown !== parent) {
        const name = node('h2','discipline');
        name.append(searchLink('#'+parent.id, title));
        fragment.append(name);
        shown = parent;
      }
      if(title===part.title)group.querySelector('h2').remove();
      if(group.children.length)fragment.append(group);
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
    if (restore) {
      window.scrollTo(0, savedY);
      byId('find').focus({preventScroll: true});
    }
  }

  function openDirectory() {
    const menu = byId('parts');
    menu.querySelector('[aria-current]')?.removeAttribute('aria-current');
    const visible = [...sheets.querySelectorAll('.sheet,.lecture-row')].find(sheet => !sheet.closest('details:not([open])') && sheet.getBoundingClientRect().bottom > byId('open').getBoundingClientRect().bottom + 30);
    const target = reading.shown() ? 'part-'+reading.part() : current?.id ||
      (visible?.dataset.part?'part-'+visible.dataset.part:visible?.id.replace('row-','part-'));
    const selected = !term && target && menu.querySelector('.directory-group [href="#'+target+'"]');
    directory.showModal();
    if (selected) {
      const group=selected.closest('.directory-group');
      if(group)group.open=true;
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

  function rememberReadingPosition(link){
    if(!reading.shown()||term)return;
    const origin=link?.closest('.reading-block')?link:null;
    history.replaceState({readingY:scrollY,origin:origin?.hash,top:origin?.getBoundingClientRect().top},'');
  }
  function start() {
    includeSavedLinks();
    followBookmark();
    byId('reading').addEventListener('change',event=>{
      const control=event.target.closest('.topic-choice');
      if(!control||!control.value)return;
      const hash='#'+control.value;
      control.selectedIndex=0;
      if(hash!==location.hash){
        rememberReadingPosition();
        history.pushState(null,'',hash);
      }
      navigate(true);
    });
    document.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      event.preventDefault();
      if (directory.open) directory.close();
      if (link.hash !== location.hash) {
        // Save the originating link and its on-screen position, even if the
        // bookmark above it changes height while the reader is open.
        if (sheets.contains(link) && !link.closest('.view-links')) {
          const index = Array.from(sheets.querySelectorAll('a')).indexOf(link);
          history.replaceState({index, top:link.getBoundingClientRect().top}, '');
        }else rememberReadingPosition(link);
        history.pushState(null, '', link.hash);
      }
      navigate(true);
    });
    byId('open').onclick = openDirectory;
    directory.onclick = event => {
      if (event.target !== directory) return;
      const b = directory.getBoundingClientRect();
      if (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom) directory.close();
    };
    byId('find').onclick = () => {
      const form = byId('search');
      if (!form.hidden) return closeSearch(true);
      savedY = window.scrollY;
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
    window.addEventListener('hashchange', () => {
      navigate(true);
      const state=history.state;
      if(reading.shown()&&Number.isFinite(state?.readingY)){
        const links=byId('reading').querySelectorAll('.edition:not([hidden]) .reading-block:not([hidden]) a');
        const origin=state.origin&&Array.from(links).find(a=>a.hash===state.origin);
        if(origin){
          origin.focus({preventScroll:true});
          window.scrollBy(0,origin.getBoundingClientRect().top-state.top);
        }else window.scrollTo(0,state.readingY);
        return;
      }
      if(sheets.hidden || !Number.isInteger(state?.index))return;
      const link=sheets.querySelectorAll('a')[state.index];
      if(!link)return;
      for(let node=link.parentElement;node&&node!==sheets;node=node.parentElement){
        if(node.tagName==='DETAILS')node.open=true;
      }
      link.focus({preventScroll:true});
      window.scrollBy(0,link.getBoundingClientRect().top-state.top);
    });
    navigate(false);
    const initialHash=location.hash;
    if(initialHash)document.fonts.ready.then(()=>{
      if(initialHash!==location.hash||term)return;
      const target=byId(initialHash.slice(1));
      if(target && (!reading.shown()||target.matches('.passage,.passage h4[id],.letter-entry h4[id],.worked,.first-example,.explanation-part,.recap')))target.scrollIntoView({block:'start'});
    });
  }
  start();
}

;// Move only the sticky limits. Leave the document height and anchors intact.
(()=>{
  const root=document.documentElement;
  const mast=document.querySelector('.mast');
  const search=document.getElementById('search');
  const directory=document.getElementById('directory');
  const bars='#reading .edition:not([hidden]) .chapters-nav';
  let away=false, pivot=0, width=root.clientWidth, restoring=true, restored;

  function visibility(hide){
    if(hide===away)return;
    if(hide){
      // Measure the actual rows, including wrapping on phones and larger text sizes.
      const heights=Array.from(document.querySelectorAll(bars),el=>[el,el.offsetHeight]);
      const top=mast?.offsetHeight||0;
      let extra=0;
      for(const [el,h] of heights){
        if(!h)continue;
        el.style.setProperty('--nav-away',(-h-1)+'px');
        extra=Math.max(extra,h);
      }
      mast?.style.setProperty('--nav-away',(-top-extra-1)+'px');
    }
    away=hide;
    root.classList.toggle('nav-away',hide);
  }
  function position(){
    // Safari can report positions outside both ends while the page bounces.
    return Math.max(0,Math.min(window.scrollY,root.scrollHeight-root.clientHeight));
  }
  function reset(){
    restoring=true;
    clearTimeout(restored);
    // Native scrollbar drags and assistive scrolling need no preceding DOM input.
    restored=setTimeout(begin,1200);
    visibility(false);
    pivot=position();
  }
  function begin(){
    if(!restoring)return;
    clearTimeout(restored);
    pivot=position();
    restoring=false;
  }
  function scroll(){
    const y=position();
    if(restoring||y<=2||(search&&!search.hidden)||
      directory?.open||document.querySelector(bars+' .contents[open]')){
      visibility(false);
      pivot=y;
      return;
    }
    // Accumulate small movements and ignore minor reversals during inertial scrolling.
    if(away){
      pivot=Math.max(pivot,y);
      if(pivot-y>=10){visibility(false);pivot=y;}
    }else{
      pivot=Math.min(pivot,y);
      if(y-pivot>=18){visibility(true);pivot=y;}
    }
  }

  // A chapter may load asynchronously and restore a deep link long after navigation.
  // Wait for a scrolling gesture before following movement on the new page.
  for(const name of ['wheel','touchstart','touchmove','pointerdown']){
    window.addEventListener(name,begin,{passive:true,capture:true});
  }
  window.addEventListener('keydown',event=>{
    if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(event.key))begin();
  },true);
  window.addEventListener('scroll',scroll,{passive:true});
  for(const name of ['pageshow','hashchange','popstate'])window.addEventListener(name,reset);
  document.addEventListener('click',event=>{
    if(event.target.closest('a[href^="#"], .chapters-nav summary'))reset();
  },true);
  document.addEventListener('focusin',event=>{
    if(event.target.closest('.mast, '+bars)){
      visibility(false);
      pivot=position();
    }
  });
  window.addEventListener('resize',()=>{
    // Collapsing mobile browser controls change height, not reading direction.
    if(root.clientWidth!==width){
      width=root.clientWidth;
      visibility(false);
      pivot=position();
    }
  });
})();
