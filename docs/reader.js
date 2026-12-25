'use strict';
const lexis = [...lexis1, ...lexis2, ...lexis3];
// A single module index links each chapter, its reading and its exercises.
const trackNames = [
  'Грамматика',
  'Правописание',
  'Лексика',
  'Академическое письмо',
  'Речь и чтение',
  'Текст и разбор',
];
const compactNames = ['Грамматика', 'Правописание', 'Лексика', 'Письмо', 'Речь', 'Текст'];
const books = () => [grammar, spelling, lexis, academic];
const at = (i, t = 0) => (t === 5 ? lastReading(i) : 'learn/' + i + '/' + t);
const idFor = (i, t, j) => 'item' + i + '-' + t + '-' + j;
const itemAt = (i, t, j) => books()[t][i].items[j];
const solved = (i, t) => books()[t][i].items.filter((_, j) => st[idFor(i, t, j)]?.ok).length;
const totalSolved = (i) => books().reduce((n, b, t) => n + solved(i, t), 0);
const totalIn = (i) => books().reduce((n, b) => n + b[i].items.length, 0);
const isSaved = (k) => !!s('n:' + k, '').trim();
const storedReader = () => s('reader', 'read/0/0');
const remembered = () => storedReader().split('/').map(Number).slice(1);
const smallNum = (a, m) => (Number.isInteger(+a) && +a >= 0 && +a < m ? +a : 0);
const unitTrack = (i) => s('focus' + i, 5);
function activeModule() {
  if (
    section === 'read' ||
    section === 'edit' ||
    section === 'learn' ||
    section === 'study' ||
    section === 'lesson' ||
    section === 'prompts'
  )
    return unit;
  if (section === 'plan')
    return subId === null
      ? stageOf(remembered()[0]) === unit
        ? remembered()[0]
        : unit * 8
      : unit * 8 + page;
  return remembered()[0];
}
function sidebar() {
  const i = activeModule(),
    l = stageOf(i),
    step = course[l];
  const link = (path, icon, label, on = false, amount = 0) =>
    `<a href="#${path}" class="navrow ${on ? 'on' : ''}" ${on ? 'aria-current="page"' : ''}>${ico(icon, 19)}${label}${amount ? '<span class="bubble">' + amount + '</span>' : ''}</a>`;
  const slate = ['library', 'seminars', 'language', 'cases', 'resources', 'prompts', 'about'];
  const learned = step.units.reduce((n, _, j) => n + totalSolved(l * 8 + j), 0);
  const max = step.units.reduce((n, _, j) => n + totalIn(l * 8 + j), 0);
  const left = side.scrollTop;
  side.innerHTML = `<a class="brand" href="#${storedReader()}">${ico('book', 31)}<span>English Studies</span></a><button class="icon" id="close" onclick="menu(false)" aria-label="Закрыть меню">${ico('close')}</button>
 <nav aria-label="Обучение">${link(storedReader(), 'book', 'Мой урок', ['read', 'learn', 'edit', 'study', 'lesson'].includes(section))}${link('plan/' + l, 'grid', 'Программа', section === 'plan')}${link('review', 'repeat', 'Повторение', section === 'review' || section === 'retry', wrongIds().length + readErrors().length + memoryDue().length + editErrors().length)}${link('notes', 'note', 'Тетрадь', section === 'notes')}</nav>
 <div class="tocBand"><label><span class="group">Ступень</span><select aria-label="Выбрать ступень" onchange="location.hash='plan/'+this.value">${levels.map((a, k) => `<option value="${k}" ${k === l ? 'selected' : ''}>${a} · ${['Основа', 'Связная речь', 'Аргументация', 'Точность', 'Авторский стиль'][k]} </option>`).join('')}</select></label>
 <nav class="chapterNav" aria-label="Модули ступени">${step.units
   .map((x, j) => {
     const a = 8 * l + j;
     return `<a class="${a === i ? 'current' : ''}" href="#${at(a, unitTrack(a))}"><span>${totalSolved(a) === totalIn(a) ? '✓' : num(a)}</span>${h(x.title)}</a>`;
   })
   .join('')}</nav>
 <div class="progressSlab"><div class="flex">Практика · ${levels[l]}<span class="space"></span><b>${learned} / ${max}</b></div><progress aria-label="Решено заданий на ступени" max="${max}" value="${learned}"></progress></div></div>
 <nav class="bottom">${link('resources', 'shelf', 'Материалы', slate.includes(section))}${link('test', 'test', 'Диагностика', section === 'test')}</nav>`;
  side.scrollTop = left;
}
function readerRoute(r, i, j, k) {
  if (!r) [r, i, j, k] = (st.edition4 ? storedReader() : readAt(remembered()[0])).split('/');
  if (r === 'study') {
    r = 'learn';
    j = j === '1' ? '0' : '4';
  }
  if (r === 'plan' && j === 'project') j = undefined;
  section = bookMarks.includes(r) ? r : 'learn';
  unit = smallNum(
    i,
    {
      read: 40,
      edit: 40,
      learn: 40,
      study: 40,
      lesson: 8,
      plan: 5,
      library: 6,
      prompts: 40,
      cases: 6,
      seminars: 6,
      retry: 40,
    }[section] || 1,
  );
  page = smallNum(
    j,
    {
      read: 7,
      learn: 5,
      study: 3,
      language: readingsOfLanguage.length,
      lesson: 5,
      plan: 8,
      seminars: seminars.length,
      prompts: prompts.templates.length,
      retry: 4,
    }[section] || 100,
  );
  subId = j === undefined ? null : page;
  if (section === 'read') {
    lineNow = smallNum(k, scenes[unit].lines.length);
    const link = readAt(unit, page, page === 3 ? lineNow : undefined);
    save('reader', link);
    save('textPage' + unit, link);
    save('focus' + unit, 5);
    save('edition4', true);
  }
  if (section === 'learn') {
    save('reader', at(unit, page));
    save('focus' + unit, page);
  }
  if (section === 'lesson') {
    save('last', 'lesson/' + unit + '/' + page);
    if (page === 1) save('wordset' + unit, true);
  }
  if (section === 'seminars' && subId !== null) save('sawSem' + page, true);

  if (section === 'retry' && subId !== null)
    exerciseCursor = smallNum(k, books()[page][unit].items.length);
  if (section === 'learn' && page !== 4 && st[posKey(unit, page)] === undefined)
    save(posKey(unit, page), firstOpen(unit, page));
  if (section === 'learn' && page !== 4 && /^\d+$/.test(k || ''))
    save('pos' + unit + '-' + page, smallNum(k, books()[page][unit].items.length));
}
function backToBook() {
  const back = storedReader(),
    [i, t] = remembered();
  return `<a href="#${back}" class="returnLink">← К уроку ${num(i)} · ${back.startsWith('read/') ? trackNames[5] : trackNames[t]}</a>`;
}
function learningTabs(i, t) {
  return `<nav class="subjectTabs" aria-label="Части урока">${[5, 0, 1, 2, 3, 4]
    .map((j) => {
      const x = trackNames[j];
      return `<a aria-label="${x}" title="${x}" class="${j === t ? 'on' : ''}" href="#${at(i, j)}" ${j === t ? 'aria-current="page"' : ''}><span>${x}</span><b>${compactNames[j]}</b></a>`;
    })
    .join('')}</nav>`;
}
function navigationEnd(i, t) {
  const [nextId, nextT] = t === 4 ? [i + 1, 5] : [i, t + 1];
  const back = t ? at(i, t - 1) : readAt(i);
  return `<div class="turns"><a class="flat" href="#${back}">← ${t ? trackNames[t - 1] : 'К тексту'}</a>${i === 39 && t === 4 ? go('plan/4', 'К программе') : go(at(nextId, nextT), t === 4 ? 'Урок ' + num(nextId) : trackNames[nextT])}</div>`;
}
// Each reference is chosen for what it lets the learner do in this lesson.
const connections = [
  ['library', 1, 'Определите, кто предлагает решение и кто вправе согласовать дальнейшие действия.'],
  ['cases', 2, 'Переспросите о времени и месте так, чтобы исключить второе толкование.'],
  ['library', 2, 'Разделите обычный распорядок команды и временные изменения.'],
  ['library', 13, 'Отделите рассказ очевидца от событий, о которых он узнал позже.'],
  [
    'seminars',
    1,
    'Когда в двух описаниях музея появляется один и тот же объект? Проследите за артиклями.',
  ],
  ['cases', 1, 'Сколько помощи просит человек? Предложите именно столько, сколько ему сейчас нужно.'],
  ['language', 0, 'Сравните вопрос о возможности и просьбу задержаться.'],
  ['library', 0, 'Отделите объяснение поступка от предположений о его причине.'],
  ['library', 14, 'Восстановите порядок событий и время, когда рассказчик о них узнал.'],
  ['language', 6, 'Передайте планы и условия подтверждения разным адресатам.'],
  ['seminars', 2, 'Сравните стоимость предложений и определите, что входит в каждую цену.'],
  ['seminars', 3, 'Проследите, кому достаётся свободный вечер и кто это решает.'],
  ['cases', 4, 'Добейтесь ясности, какой этап уже пройден и что делать дальше.'],
  ['library', 4, 'Переформулируйте два условия, сохранив, к кому относится каждое из них.'],
  ['cases', 3, 'Предложите запасной вариант на случай, если первоначальный план сорвётся.'],
  ['library', 3, 'Покажите, в чём состоит выбор каждого героя, и назовите его мотив.'],
  ['seminars', 5, 'Проверьте, как способ измерения меняет сопоставимость наблюдений.'],
  ['cases', 7, 'Восстановите последовательность событий по документам.'],
  ['seminars', 4, 'Найдите исполнителя каждого действия в общественном решении.'],
  ['library', 6, 'Перескажите разговор о деньгах, сохраняя различие между согласием и уступкой.'],
  ['library', 15, 'Какие выводы о мотивах можно защитить на материале лекции?'],
  ['cases', 6, 'Сформулируйте два условия, при которых компромисс всё же возможен.'],
  ['library', 7, 'Какие события изменили бы первое суждение персонажей?'],
  ['cases', 8, 'Предложите рекомендацию и назовите довод против неё.'],
  ['seminars', 6, 'Сформулируйте вопрос, на который отвечает исследование памяти.'],
  ['library', 8, 'Перескажите позицию лектора с точным указанием автора аргумента.'],
  ['library', 16, 'Уточните допущения числового примера, прежде чем переносить вывод.'],
  ['library', 9, 'Найдите оборот, обозначающий предел уверенности автора.'],
  ['seminars', 7, 'Разведите статус просьбы, добровольного согласия и обязанности.'],
  ['cases', 11, 'Сократите рекомендацию до трёх тезисов для городского совета.'],
  ['library', 10, 'Восстановите негласную предпосылку аргумента о границах свободы.'],
  ['library', 17, 'Расположите доводы по спорным вопросам и отметьте расхождения.'],
  ['cases', 13, 'Проверьте, насколько заключение шире представленных данных.'],
  ['seminars', 8, 'Какие черты индивидуальной речи исчезают при редактуре?'],
  ['library', 19, 'Сопоставьте профессиональную роль рассказчика и его личную перспективу.'],
  ['library', 18, 'Сравните, что считается достаточным основанием в поэзии и в историческом анализе.'],
  ['language', 3, 'Ответьте на личный вопрос, сохраняя границу между фактом и предпосылкой.'],
  ['library', 11, 'Сравните ритм двух фрагментов и то, как он управляет вниманием.'],
  ['library', 12, 'Какое возражение заставляет вас уточнить собственную формулировку?'],
  ['seminars', 9, 'Сформулируйте собственное толкование и проверьте его по оригиналу.'],
];
function linkedText(i) {
  const [type, n, purpose] = connections[i],
    label = {
      library: 'Из библиотеки',
      seminars: 'Семинар',
      language: 'Язык и смысл',
      cases: 'Разговор',
    }[type];
  const text =
    type === 'library' ? reading[n][3] : { seminars, language: readingsOfLanguage, cases }[type][n].title;
  return `<a class="companion" href="#${type}/0/${n}"><span class="eyebrow">${label}</span><h3>${h(text)} ${ico('right', 18)}</h3><span>${h(purpose)}</span></a>`;
}
function longForm(i, t) {
  const a = books()[t][i],
    k = 'W' + i + '-' + t;
  return disclosure(
    'Попробовать в своём тексте',
    `<p>${h(a.task)}</p>${note(k, 'Ваша версия', 'Write in English…')}${modelBlock(k, a.model, 'Сравните, кто действует, что произошло и как адресат поймёт ваши слова.')}<button class="flat" onclick="coachBook(${i},${t})">${ico('prompt')} Инструкция для разбора текста</button>`,
  );
}
function coachBook(i, t, n) {
  const a = books()[t][i],
    k = 'W' + i + '-' + t;
  const specific =
    n === undefined
      ? [a.task, s('n:' + k, ''), s('n:' + k + 'b', '')].join('\n')
      : [
          a.items[n][0],
          a.items[n][1],
          'Образец для преподавателя — ' + a.items[n][2],
          a.items[n][3],
        ].join('\n');
  popup(
    h(a.title),
    promptBox(
      [
        prompts.master,
        levels[stageOf(i)] + ' · ' + trackNames[t],
        a.title,
        a.theory,
        a.contrast,
        specific,
        'Разбери именно эту трудность. Сначала выясни, как я понял задачу. Если есть мой текст, отредактируй его бережно с обоснованием двух главных правок. Если текста нет, дай новую короткую задачу в профессиональной ситуации. После ответа покажи разницу с близкой формой на естественной паре примеров. Если возможны несколько решений, объясни условия. Дождись моей реплики перед следующим заданием.',
      ].join('\n\n'),
    ),
  );
}

// Render English spans in the Russian explanation without interpreting HTML.
function bilingual(raw) {
  return raw
    .split(/([A-Za-z][A-Za-z’'’-]*(?:[ \u00a0]+[A-Za-z][A-Za-z’'’-]*)*)/g)
    .map((v, n) => (n % 2 ? `<i lang="en">${h(v)}</i>` : h(v)))
    .join('');
}
function summaryOf(i, t) {
  const a = books()[t][i];
  return a.items
    .map(([topic], j) => {
      const state = st[idFor(i, t, j)] || {};
      return `<button type="button" class="indexRow ${j === placeIn(i, t) ? 'readingNow' : ''}" onclick="selectQuestion(${j})"><span>${state.ok ? '✓' : num(j)}</span>${h(topic)}${state.retry ? ico('repeat', 14) : ''}</button>`;
    })
    .join('');
}
function updateItems() {
  document.querySelectorAll('.questionList').forEach((el) => (el.innerHTML = summaryOf(unit, page)));
}
function selectQuestion(n) {
  switchItem(n);
  document.querySelector('.compactTopics')?.removeAttribute('open');
  jumpToPractice();
}
function jumpToPractice() {
  $('#practice')?.scrollIntoView({ block: 'start' });
  $('#practice')?.focus({ preventScroll: true });
}
function panelAside(i, t) {
  return `<aside class="outline"><div class="outlineTitle">В этой теме <span id="trackCount">${solved(i, t)} / ${books()[t][i].items.length}</span></div><div class="questionList">${summaryOf(i, t)}</div>
 <button class="returnTop" onclick="window.scrollTo(0,0)">↑ Вернуться к правилу</button></aside>`;
}
function guidance(i, t) {
  const match = t === 0 ? [0] : t === 1 ? [4] : t === 2 ? [1] : [2, 4];
  const basics =
    i < 8 && t !== 3
      ? entry(
          'lesson/' + i + '/' + [0, 3, 1][t],
          'Основы B1 · ' + ['Подробный урок', 'Дополнительные задания', 'Чтение и словарь'][t],
          lessons[i].title,
          'book',
        )
      : '';
  return `<div class="footLinks">${basics}${match.map((j) => entry(modulePath(i) + '/' + j, 'План · ' + strands[j], allUnits[i].topics[j][0], 'pages')).join('')}</div>`;
}
function lessonHeading(i, t) {
  return `<div class="lessonHeading"><div class="overline"><a href="#plan/${stageOf(i)}">${levels[stageOf(i)]}</a> <span> / </span> Урок ${num(i)} <span> / </span><span class="unitTitle">${h(allUnits[i].title)}</span></div>
 <div class="scoreLabel">${ico('test', 16)} <span id="unitCount">${totalSolved(i)} / ${totalIn(i)}</span></div></div>${learningTabs(i, t)}`;
}
function reader() {
  const i = unit,
    t = page;
  if (t === 4) return conversation(i);
  const a = books()[t][i];
  return (
    lessonHeading(i, t) +
    `<div class="readingGrid"><article class="chapterText">
 <h1>${h(a.title)}</h1>
 <div class="quickActions"><button type="button" onclick="jumpToPractice()" class="jump">К практике <span>↓</span></button><a class="quickSub findError" href="#edit/${i}">Найти ошибку</a><button type="button" class="quickSub" onclick="readerList()">${ico('grid', 15)} Все темы</button></div>
 ${t === 0 ? syntaxLink(i, 'ruleStructure') : ''}
 <div class="exposition">${a.theory
   .split('\n')
   .map((s) => '<p>' + bilingual(s) + '</p>')
   .join('')}</div>
 <div class="contrast"><span class="overline">Сравните</span><p>${bilingual(a.contrast)}</p></div>
 ${t === 0 ? fromReading(i, t) : ''}
 ${i < 8 && t === 0 ? disclosure('Подробнее с переводом и озвучкой', lessons[i].theory.map((x) => `<h3>${h(x.title)}</h3><p>${bilingual(x.body)}</p>${x.examples.map(pair).join('')}`).join('')) : ''}
 <section id="practice"  tabindex="-1" aria-label="Практика по теме">${exercise()}</section>
 <div class="belowPractice"><button class="flat" onclick="window.scrollTo(0,0)">↑ К правилу</button><button type="button" class="flat" onclick="coachBook(${i},${t},placeIn(${i},${t}))">${ico('prompt', 16)} Разобрать в чате</button></div>
 ${longForm(i, t)}
 ${navigationEnd(i, t)}
 <details class="additions"><summary>Углубить тему</summary>${guidance(i, t)}${linkedText(i)}<p class="small">Тексты и данные в упражнениях учебные. Ссылки на реальные источники отмечены отдельно.</p></details>
 </article>${panelAside(i, t)}</div>`
  );
}
function readerList() {
  popup(
    h(trackNames[page]) + ' · ' + num(unit),
    `<div class="questionList">${summaryOf(unit, page).replaceAll('onclick="selectQuestion', 'onclick="modal.close();selectQuestion')}</div>`,
  );
}
function conversation(i) {
  const m = meaning[i],
    p = paths[i],
    k = 'A' + i;
  return (
    lessonHeading(i, 4) +
    `<div class="readingGrid dialogue"><article class="chapterText">
 <h1>${h(m.title)}</h1><p>${h(m.scene)}</p>${comparison(m)}${interpret(i)}${support(i)}
 ${disclosure('Почему меняется смысл', '<p>' + bilingual(m.explain) + '</p>')}
 <section class="speechTurn"><div class="overline">Ответ собеседнику</div><h2>Скажите своими словами</h2>
 <p>${h(m.transfer)}</p>${recorder()}${note(k, 'Записать свой вариант', 'Write your reply…')}${modelBlock(k, m.model, m.criterion)}
 <button class="flat" onclick="openCoach(${i},14,'${k}')">${ico('prompt', 16)} Препромпт для разбора</button>
 ${disclosure('Ещё одна ситуация', `<p>${h(p.problem)}</p><b>${h(p.result)}</b>${note('O' + i, 'План разговора')}`)}</section>
 <div class="extension">${linkedText(i)}
 ${i < 8 ? entry('lesson/' + i + '/2', 'Аудирование · British Council', listening[i].title, 'head') : entry(modulePath(i) + '/3', 'Речь и слух', allUnits[i].topics[3][0], 'head')}
 </div>${navigationEnd(i, 4)}</article><aside class="outline"><div class="outlineTitle">Из этого урока</div>${books()
   .map((b, t) => `<a class="indexRow" href="#${at(i, t)}"><span>${num(t)}</span>${h(b[i].title)}</a>`)
   .join(
     '',
   )}<div class="outlineTitle spaced">Задача</div><p class="small">${h(p.result)}</p></aside></div>`
  );
}
function courseIndex() {
  const l = course[unit];

  return `<div class="syllabusHead"><div><div class="overline">English Studies · B1–C2</div><h1>Программа</h1><p class="lead">В каждом уроке есть текст для чтения и аудирования, разбор, четыре языковые темы и разговор. Можно начать с любого места.</p></div><img src="college.svg" width="270" height="120" alt=""></div>
 <nav class="tabs levelTabs" aria-label="Ступень">${levels.map((a, i) => `<a href="#plan/${i}" class="${i === unit ? 'on' : ''}">${a}</a>`).join('')}</nav>
 <div class="programTop"><h2>${h(l.title)}</h2><label><select aria-label="Показать темы по предмету" onchange="save('trackView',Number(this.value));route()">${['Все предметы', ...trackNames.slice(0, 4)].map((s, k) => `<option value="${k}" ${k === (st.trackView || 0) ? 'selected' : ''}>${s}</option>`).join('')}</select></label></div>
 <p class="lead">${h(l.goal)}</p>
 <div class="newIndex">${l.units
   .map((x, j) => {
     const i = unit * 8 + j,
       t = st.trackView ? st.trackView - 1 : 0;
     const partial = !!st.trackView,
       name = partial ? books()[t][i].title : x.title;
     return `<article class="moduleIndex"><div class="idNumber">${num(i)}</div><div class="indexInfo">
 <div class="indexLine"><h3><a href="#${partial ? at(i, t) : readAt(i)}">${h(name)} ${ico('right', 19)}</a></h3><small>${partial ? solved(i, t) + ' / ' + books()[t][i].items.length : totalSolved(i) + ' / ' + totalIn(i)}</small></div>
 ${
   partial
     ? `<div class="inlineTopics">${books()
         [t][i].items.map((v, n) => `<a href="#${at(i, t)}/${n}">${h(v[0])}</a>`)
         .join('')}</div>`
     : `<a href="#${readAt(i)}" class="sceneIndex">${ico('book', 16)}<span lang="en">${h(scenes[i].title)}</span><small>${h(scenes[i].genre)}</small></a><div class="indexChapters">${books()
         .map((b, q) => `<a href="#${at(i, q)}"><span>${trackNames[q]}</span>${h(b[i].title)}</a>`)
         .join(
           '',
         )}</div><div class="actionLinks"><a href="#${at(i, 4)}">Речь и чтение →</a><a href="#edit/${i}">Найти ошибку →</a><a href="#${modulePath(i)}">Подробнее о темах →</a></div>`
 }</div></article>`;
   })
   .join(
     '',
   )}</div>${unit < 4 ? go('plan/' + (unit + 1), 'Следующая ступень · ' + levels[unit + 1]) : go('review', 'Повторение', true)}`;
}
function resources() {
  return (
    title(
      'English Studies',
      'Материалы',
      'Книги, семинары и разговоры можно открывать прямо в уроках. Здесь они собраны для самостоятельного выбора.',
    ) +
    `<div class="readingGrid"><div class="extension">
 ${linkedText(activeModule())}
 ${entry('library', '20 произведений и выступлений', 'Книги и лекции', 'shelf')}
 ${entry('seminars', '10 разборов источников', 'Семинары', 'seminar')}
 ${entry('cases', '15 ситуаций с продолжением', 'Разговоры', 'chat')}
 ${entry('language', '8 наблюдений о контексте', 'Язык и смысл', 'quote')}
 ${entry('basics', '8 подробных уроков с аудированием', 'Основы B1', 'pages')}
 ${entry('prompts/' + activeModule(), '23 шаблона и экспорт в Markdown', 'Препромпты', 'prompt')}
 ${entry('about', 'Методика и источники', 'Как заниматься', 'flag')}
 </div><aside class="outline">${backToBook()}<img width="220" height="170" src="desk.svg" alt=""></aside></div>`
  );
}
function fundamentals() {
  return (
    title(
      'B1',
      'Основы',
      'Дополнительные объяснения, тексты и аудирование. После каждого занятия можно сразу вернуться к соответствующему уроку учебника.',
    ) + lessons.map((a, i) => entry('lesson/' + i + '/0', 'Урок ' + num(i), a.title, 'book')).join('')
  );
}
function recommend() {
  const a = s('test', []);
  if (a.length !== 16) return '';
  const list = areas
    .map((x, i) => [i, [i, i + 8].filter((n) => a[n] !== tests[n].correct).length])
    .filter(([i, n]) => n)
    .sort((a, b) => b[1] - a[1]);
  return list.length
    ? `<div class="recommend"><h2>По вашей диагностике</h2>${list.map(([i, n]) => entry(at(i), 'Вернуться к правилу · ' + n + ' из 2 требуют внимания', grammar[i].title, 'book')).join('')}</div>`
    : '';
}
function bookNotes(add) {
  textNotes(add);
  books().forEach((b, t) =>
    b.forEach((v, i) => {
      for (const suff of ['', 'b'])
        add('W' + i + '-' + t + suff, v.title + (suff ? ' · редакция' : ''), at(i, t));
    }),
  );
}
function archivedNotes() {
  const keys = Object.keys(st).filter((k) => /^n:[FP]\d+$/.test(k) && isSaved(k.slice(2)));
  if (!keys.length) return '';
  return disclosure(
    'Записи из прежней версии · ' + keys.length,
    keys
      .map((k) => note(k.slice(2), (k[2] === 'F' ? 'Урок ' : 'Ступень ') + num(Number(k.slice(3)))))
      .join(''),
  );
}
function validTrainingState(k, v) {
  if (readState(k, v)) return true;
  if (/^extra[0-7]$/.test(k)) return Number.isInteger(v) && v >= 0 && v < 9;
  if (/^edited([0-9]|[1-3][0-9])$/.test(k)) return [0, 1, 2].includes(v);
  if (/^fix([0-9]|[1-3][0-9])$/.test(k)) return typeof v === 'boolean';
  if (k === 'reader') return typeof v === 'string' && /^learn\/([0-9]|[1-3][0-9])\/[0-4]$/.test(v);
  if (k === 'listenMode' || k === 'typeMode' || /^cycle\d+$/.test(k)) return typeof v === 'boolean';
  if (/^focus\d+$/.test(k)) return Number.isInteger(v) && v >= 0 && v <= 5;
  if (k === 'trackView') return Number.isInteger(v) && v >= 0 && v < 5;
  if (/^pos([0-9]|[1-3][0-9])-[0-3]$/.test(k))
    return Number.isInteger(v) && v >= 0 && v < (k.endsWith('-2') ? 14 : 12);
  if (/^item([0-9]|[1-3][0-9])-[0-3]-(\d|1[0-3])$/.test(k)) {
    const [i, t, j] = k.slice(4).split('-').map(Number);
    return (
      !!itemAt(i, t, j) &&
      v &&
      typeof v === 'object' &&
      !Array.isArray(v) &&
      Object.entries(v).every(([a, b]) =>
        a === 'value'
          ? typeof b === 'string' && b.length < 400
          : ['ok', 'retry', 'checked', 'shown', 'picked'].includes(a) && typeof b === 'boolean',
      )
    );
  }
  return false;
}
function bookSearch(add) {
  searchScenes(add);
  editing.forEach(([name, task, phrases], i) =>
    add(name, 'Редактура · Урок ' + num(i), 'edit/' + i, task + ' ' + phrases.join(' ')),
  );
  books().forEach((b, t) =>
    b.forEach((a, i) => {
      add(
        a.title,
        trackNames[t] + ' · ' + levels[stageOf(i)] + ' · Урок ' + num(i),
        at(i, t),
        a.theory + ' ' + a.contrast,
      );
      a.items.forEach(([topic, q, key, why], n) =>
        add(topic, trackNames[t] + ' · ' + a.title, at(i, t) + '/' + n, q + ' ' + why + ' ' + key),
      );
    }),
  );
}
