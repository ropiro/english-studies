'use strict';
// Chapter and topic numbers are one-based. Examples retain their original storage keys.
const introduction = {
  title: 'Английский язык как система',
  aim: 'Рассмотрим, как из звуков, слов и грамматических связей складывается высказывание и что в его смысл добавляет собеседник.',
  topics: [
    [
      'Что такое английский язык?',
      'Чем различаются язык, речь и письмо? Как английский выражает отношения между людьми и событиями?',
      'The editor called the writer.',
      'Редактор позвонил автору. В английской фразе понять, кто кому позвонил, помогает расположение двух именных групп.',
      'read/0/0',
    ],
    [
      'Единицы языка и их связи',
      'Что изучают фонетика, морфология, синтаксис и семантика? Разберём одно сообщение от звучания до смысла.',
      'Rob approves the whole catalogue.',
      'На конце approves слышен звук /z/. Так вопрос ставит фонетика. Почему появляется окончание -s? Это вопрос морфологии. Оно указывает на третье лицо единственного числа в настоящем времени. Синтаксис показывает, как по порядку слов опознать подлежащее Rob и дополнение the whole catalogue. Семантика объясняет вклад whole — Роб утверждает каталог целиком. Прагматика связывает всё это с просьбой Тома. Ответ Анны даёт ему причину повременить с печатью.',
      'read/0/6',
    ],
    [
      'Значение слова и значение высказывания',
      'Как одна и та же последовательность слов выполняет разные действия в разговоре?',
      'Can you hear me?',
      'Во время звонка собеседник может уточнять качество связи. После долгого молчания та же фраза может требовать реакции.',
      'language/0/0',
    ],
    [
      'Грамматика английского и русского языков',
      'Какие отношения можно выразить окончаниями, а какие требуют порядка слов, предлогов и вспомогательных глаголов?',
      'Did the writer call the editor?',
      'Прошедшее время выражено формой did. Следующий смысловой глагол стоит в начальной форме call.',
      'lesson/1/0',
    ],
    [
      'Устная и письменная речь',
      'Что слушатель узнаёт по ударению, а читатель восстанавливает из формулировки и контекста?',
      'I said Friday.',
      'Ударение на Friday исправляет названный день, а выделение I может уточнять, кто именно это сказал.',
      'language/0/4',
    ],
    [
      'Описание языка и языковая норма',
      'Что можно узнать из реального употребления, словаря и рекомендаций редактора? Почему важно понимать жанр?',
      'Who did you speak to? / To whom did you speak?',
      'Оба вопроса грамматически возможны. Второй типичнее для подчёркнуто официальной речи.',
      'learn/33/3',
    ],
  ],
  bridge:
    'Современные формы сохраняют следы прежних правил и контактов с другими языками. В следующей главе проследим эти изменения во времени.',
};
const outline = [introduction, ...foundations, ...grammarscope, ...discourse];
const volumes = [
  ['I', 'Введение в английский язык', 'Язык как система, его история и современные варианты', 1, 3],
  ['II', 'Устная речь и письменность', 'Звуки, интонация, чтение и орфография', 4, 7],
  ['III', 'Слово и словосочетание', 'Строение слова, части речи и их функции в предложении', 8, 13],
  ['IV', 'Глагол и предложение', 'Время, модальность, управление и сложные конструкции', 14, 20],
  ['V', 'Значение и текст', 'Пунктуация, лексика, семантика и прагматика', 21, 24],
  ['VI', 'Владение языком', 'Аудирование, разговор, чтение, письмо и перевод', 25, 28],
  [
    'VII',
    'Личное и профессиональное общение',
    'Близкие отношения, переговоры, право и публичная сфера',
    29,
    30,
  ],
  ['VIII', 'Академический английский', 'Критическое чтение, научное письмо и дискуссия', 31, 32],
];
function volumeOf(ch) {
  return volumes.findIndex((v) => ch >= v[3] && ch <= v[4]) + 1;
}
const topicPath = (ch, n) => 'topic/' + ch + '/' + n;
const topicKey = (ch, n) => 'lecture' + ch + '-' + n;
const topicAt = (ch, n) => outline[ch - 1].topics[n - 1];
function isTopic(path) {
  return typeof path === 'string' && /^topic\/([1-9]|[12]\d|3[0-2])\/[1-6]$/.test(path);
}
const bookmark = () => (isTopic(st.topicSpot) ? st.topicSpot : 'topic/1/1');
function linkedTitle(path) {
  const [type, a, b] = path.split('/'),
    i = +a,
    j = +b;
  if (type === 'learn') return j < 4 ? books()[j]?.[i]?.title : meaning[i]?.title;
  if (type === 'read') return scenes[i]?.title;
  if (type === 'lesson') return lessons[i]?.title;
  if (type === 'edit') return editing[i]?.[0];
  return { cases, language: readingsOfLanguage, seminars }[type]?.[j]?.title;
}
function topicResources(path) {
  if (!path) return '';
  const [type, a, b] = path.split('/');
  const label = {
    learn: trackNames[+b],
    read: +b === 6 ? 'Разбор фразы' : 'Чтение и аудирование',
    lesson: 'Подробный разбор',
    edit: 'Редактура',
    language: 'Значение в контексте',
    seminars: 'Семинар',
    cases: 'Диалог',
  }[type];
  return entry(path, label, linkedTitle(path), type === 'read' ? 'pages' : 'book');
}
function promptForTopic(ch, n) {
  const [name, scope, sample, comment] = topicAt(ch, n),
    chapter = outline[ch - 1],
    prev = n > 1 ? topicAt(ch, n - 1)[0] : outline[ch - 2]?.title;
  return [
    'Вы преподаватель английского языка для русскоязычного взрослого. Проведите индивидуальное занятие по одной теме университетской программы. Объясняйте термины на русском, примеры и исходный материал давайте на естественном английском. Помогайте восстановить основы грамматики по ходу занятия.',
    'Глава ' + ch + '. ' + chapter.title + '\nТема ' + ch + '.' + n + '. ' + name,
    scope,
    prev
      ? 'Связь с пройденным материалом — ' + prev
      : 'Начните с определения языка и различия между языком, речью и письмом.',
    'Пример для разбора\n' + sample + '\n' + comment,
    'Сначала дайте короткое наблюдение в контексте. Затем определите понятие, обозначьте границы правила, сопоставьте два близких случая и разберите, что изменилось. Объясните отличия от русского языка на конкретном примере. Для истории языка покажите изменение формы или значения в разные периоды. Для произношения используйте транскрипцию с указанием варианта английского.',
    'Предложите одну задачу на понимание, дождитесь моей реплики и вместе со мной разберите её. После этого предложите передать ту же мысль другому адресату. Не придумывайте цитат и атрибуций, не выставляйте баллов.',
    s('n:' + topicKey(ch, n), '').trim()
      ? 'Мои заметки к этой теме\n' + s('n:' + topicKey(ch, n), '')
      : '',
  ]
    .filter(Boolean)
    .join('\n\n');
}
function openTopicPrompt(ch, n) {
  popup('Препромпт к теме ' + ch + '.' + n, promptBox(promptForTopic(ch, n)));
}
function partNav() {
  const ch =
    section === 'chapter' || section === 'topic' ? unit : section === 'part' ? volumes[unit - 1][3] : 0;
  const index = volumeOf(ch);
  return volumes
    .map(
      ([number, name], j) =>
        `<a href="#part/${j + 1}" ${j + 1 === index ? 'class="partActive"' : ''}><span>${number}</span><b>${name}</b></a>`,
    )
    .join('');
}
function sidebar() {
  const link = (path, icon, label, active) =>
    `<a href="#${path}" class="navrow${active ? ' on' : ''}" ${active ? 'aria-current="page"' : ''}>${ico(icon, 19)}${label}</a>`;
  const scroll = side.scrollTop;
  side.innerHTML = `<a class="brand" href="#course">${ico('book', 31)}<span>English Studies</span></a><button class="icon" id="close" onclick="menu(false)" aria-label="Закрыть меню">${ico('close')}</button>
 <nav aria-label="Курс">${link('course', 'grid', 'Оглавление', section === 'course')}${link(bookmark(), 'book', st.topicSpot ? 'Продолжить чтение' : 'Первая тема', section === 'topic')}${link('notes', 'note', 'Тетрадь', section === 'notes')}</nav>
 <div class="tocBand"><span class="group">Части курса</span><nav class="partNav" aria-label="Части курса">${partNav()}</nav></div>
 <nav class="bottom">${link('texts', 'pages', 'Тексты и разборы', ['texts', 'read', 'learn', 'lesson', 'cases', 'seminars', 'library', 'language', 'edit', 'plan'].includes(section))}${link('prompts', 'prompt', 'Препромпты', section === 'prompts')}</nav>`;
  side.scrollTop = scroll;
}
function setCrumb(here) {
  const parts = [['course', 'Оглавление']];
  if (['chapter', 'topic', 'part'].includes(section)) {
    const id = section === 'part' ? unit : volumeOf(unit);
    parts.push(['part/' + id, 'Часть ' + volumes[id - 1][0]]);
    if (section !== 'part') parts.push(['chapter/' + unit, 'Глава ' + unit]);
    if (section === 'topic') parts.push(['', 'Тема ' + unit + '.' + page]);
  } else if (section !== 'course') {
    if (!['notes', 'texts', 'prompts'].includes(section)) parts.push(['texts', 'Материалы курса']);
    parts.push(['', here]);
  }
  $('#crumb').innerHTML =
    `<a href="#course" class="mobileLogo">English Studies</a>${parts.map(([path, label], n) => (n === parts.length - 1 ? '<b>' + h(label) + '</b>' : '<a class="trail" href="#' + path + '">' + h(label) + '</a><span class="trail">/</span>')).join('')}`;
}
function courseView() {
  const [, ch, n] = bookmark().split('/').map(Number);
  return `<div class="contents"><div class="headingIntro">
 <div class="overline">Программа курса · 8 частей · 32 главы</div><h1>Английский язык</h1>
 <p class="courseLead">От устройства английского языка до чтения научных работ, профессиональной переписки и академической дискуссии.</p>
 <div class="studyStart"><a href="#${bookmark()}"><span><small>${st.topicSpot ? 'Продолжить' : 'Первая тема'} · ${ch}.${n}</small><strong>${h(topicAt(ch, n)[0])}</strong></span>${ico('right', 22)}</a>
 <button type="button" class="flat" onclick="toggleAll(this)" aria-expanded="false">Развернуть все главы ${ico('right', 16)}</button></div></div>
 <div class="contentsRows">${volumes
   .map(
     (
       [number, name, summary, start, end],
       i,
     ) => `<details class="volumeRow" id="part${i + 1}" ${i === 0 ? 'open' : ''}>
 <summary><span class="roman">${number}</span><span class="volumeTitle"><span>${name}</span><small>${summary}</small></span><span class="range">${start}–${end}</span><span class="plus">+</span></summary>
 <div class="chapterRows">${chapterRows(i + 1)}<a class="partLink" href="#part/${i + 1}">Все темы части ${number} ${ico('right', 15)}</a></div>
 </details>`,
   )
   .join('')}</div></div>`;
}
function toggleAll(button) {
  const open = button.getAttribute('aria-expanded') !== 'true';
  document.querySelectorAll('.volumeRow').forEach((row) => (row.open = open));
  button.setAttribute('aria-expanded', String(open));
  button.innerHTML = (open ? 'Свернуть главы ' : 'Развернуть все главы ') + ico('right', 16);
}
function chapterRows(id) {
  const [, , , start, end] = volumes[id - 1];
  return outline
    .slice(start - 1, end)
    .map(
      (ch, i) =>
        `<a class="chapterLink" href="#chapter/${i + start}"><small>${num(start + i - 1)}</small><span>${h(ch.title)}</span>${ico('right', 16)}</a>`,
    )
    .join('');
}
function navigationLink(path, description, text) {
  return `<a href="#${path}"><small>${description}</small><span>${h(text)}</span></a>`;
}
function partView() {
  const [number, name, summary, start, end] = volumes[unit - 1];
  return `<section class="contents"><a href="#course" class="backCourse">← Оглавление</a>
 <div class="overline">Часть ${number} · Главы ${start}–${end}</div><h1>${name}</h1>
 ${outline
   .slice(start - 1, end)
   .map(
     (
       ch,
       i,
     ) => `<div class="compactCh"><a class="chapterTitle" href="#chapter/${start + i}"><small>${num(start + i - 1)}</small><h2>${h(ch.title)}</h2>${ico('right', 19)}</a>
 <div class="compactList">${ch.topics.map(([t], j) => `<a href="#${topicPath(i + start, j + 1)}"><small>${i + start}.${j + 1}</small><span>${h(t)}</span></a>`).join('')}</div></div>`,
   )
   .join('')}
 <nav class="direction">${unit > 1 ? navigationLink('part/' + (unit - 1), '← Часть ' + volumes[unit - 2][0], volumes[unit - 2][1]) : navigationLink('course', '← К программе', 'Оглавление')}${unit < volumes.length ? navigationLink('part/' + (unit + 1), 'Часть ' + volumes[unit][0] + ' →', volumes[unit][1]) : navigationLink('texts', 'Далее →', 'Тексты и разборы')}</nav></section>`;
}
function chapterView() {
  const id = volumeOf(unit),
    ch = outline[unit - 1];
  return `<section class="contents"><a class="backCourse" href="#part/${id}">← Часть ${volumes[id - 1][0]} · ${volumes[id - 1][1]}</a>
 <div class="overline">Глава ${unit}</div><h1>${h(ch.title)}</h1><p class="courseLead">${h(ch.aim)}</p>
 <div class="subTopics">${ch.topics.map(([title, scope], j) => `<a href="#${topicPath(unit, j + 1)}"><small>${unit}.${j + 1}</small><div><h2>${h(title)}</h2><p>${h(scope)}</p>${unit === 1 && j === 0 ? '<span class="materialKind">Введение и разбор диалога</span>' : ch.topics[j][4] ? '<span class="materialKind">Краткий разбор и практика</span>' : '<span class="materialKind">Сравнение примеров</span>'}</div>${ico('right', 18)}</a>`).join('')}</div>
 <p class="transitionText">${h(ch.bridge)}</p>
 <nav class="direction">${unit > 1 ? navigationLink('chapter/' + (unit - 1), '← Глава ' + (unit - 1), outline[unit - 2].title) : navigationLink('course', '← К программе', 'Оглавление')}${unit < outline.length ? navigationLink('chapter/' + (unit + 1), 'Глава ' + (unit + 1), outline[unit].title) : navigationLink('texts', 'Далее →', 'Тексты и разборы')}</nav></section>`;
}
const openingContrast = [
  [
    'The editor called the writer.',
    'Редактор позвонил автору.',
    'Подлежащее the editor называет того, кто звонил. После глагола стоит дополнение the writer. По-русски адресата звонка выражает дательный падеж, по-английски у call здесь прямое дополнение.',
  ],
  [
    'The writer called the editor.',
    'Автор позвонил редактору.',
    'Две именные группы поменялись местами. Участники те же, но теперь звонок сделал автор. В русском «Автору позвонил редактор» перестановка сохраняет роли благодаря окончаниям.',
  ],
  [
    'The writer was called by the editor.',
    'Автору позвонил редактор.',
    'В начале снова автор, хотя звонил редактор. Конструкция was called меняет залог. Подлежащее называет того, кому звонили, а by вводит того, кто звонил. Участники распределены как в первой фразе, но внимание перенесено на автора.',
  ],
];
function renderComparison(j) {
  const [en, ru, why] = openingContrast[j];
  return `<div class="phraseModes" role="group" aria-label="Сравнить конструкции">${['Исходная фраза', 'Перестановка', 'Пассив'].map((name, k) => `<button aria-pressed="${k === j}" onclick="chooseConstruction(${k})">${name}</button>`).join('')}</div>
 <div aria-live="polite"><div class="courseQuote"><div lang="en">${en}</div>${sound(en)}</div><p class="courseTranslation">${ru}</p><p>${bilingual(why)}</p></div>`;
}
function chooseConstruction(j) {
  const box = $('#contrastIntro');
  stopSpeech();
  box.innerHTML = renderComparison(j);
  box.querySelector('[aria-pressed=true]').focus({ preventScroll: true });
}
function firstLecture() {
  return `<p class="thesis">Английский — живой язык западногерманской группы индоевропейской семьи. Для одних людей английский родной, другие осваивают его позже. Нередко собеседники выбирают английский для разговора, хотя у каждого из них другой родной язык.</p>
 <p>Родство языков определяют по их общей истории. Английское <i lang="en">house</i>, немецкое <i lang="de">Haus</i> и нидерландское <i lang="nl">huis</i> восходят к общему предку. В английский также вошло много французских слов, например <i lang="en">court</i> и <i lang="en">judge</i>. Заимствования рассказывают о контактах между людьми, а родство — о происхождении языков.</p>
 <h2>Язык, речь и письмо</h2>
 <p><b>Язык</b> — система общих для сообщества знаков и правил их сочетания. Владение этой системой позволяет понять предложение, которого вы никогда раньше не слышали.</p>
 <p><b>Речь</b> — использование языка в конкретной ситуации. Фраза <i lang="en">It’s late</i> может быть ответом на вопрос о времени, предложением закончить встречу или объяснением, почему человек не хочет звонить другу.</p>
 <p><b>Письмо</b> позволяет зафиксировать высказывание с помощью графических знаков. В записке <i lang="en">It’s late.</i> и <i lang="en">It’s late?</i> знак в конце помогает восстановить часть того, что в устной речи передаётся интонацией.</p>
 <h2>Как понять, кто кому позвонил</h2>
 <p>Сравните три сообщения об одном звонке. Меняйте конструкцию и следите за тем, кому принадлежит действие.</p>
 <div class="courseExample" id="contrastIntro">${renderComparison(0)}</div>
 <h2>Где заканчивается буквальный смысл</h2>
 <p>На редакционной планёрке спрашивают, можно ли выпускать номер. В ответ звучит <i lang="en">The editor called the writer.</i> Мы знаем, что редактор звонил. Ответил ли автор? Согласовал ли публикацию? Сама фраза этого не сообщает.</p>
 <p>Здесь расходятся три вопроса. <b>Синтаксис</b> описывает, как устроена фраза. <b>Семантика</b> разбирает, что она означает. <b>Прагматика</b> объясняет, зачем собеседник мог произнести её именно сейчас и какие выводы допустимы в этом разговоре.</p>
 <p>В диалоге о печати каталога попробуйте услышать, какие слова описывают чужие полномочия и какие могли бы подтвердить, что разрешение уже получено.</p>`;
}
function topicView() {
  const ch = outline[unit - 1],
    [t, scope, en, why, path] = topicAt(unit, page);
  const prev = page > 1 ? [unit, page - 1] : [unit - 1, 6],
    next = page < 6 ? [unit, page + 1] : [unit + 1, 1];
  const first = unit === 1 && page === 1;
  return `<div class="focusTopic"><article>
 <a class="backCourse" href="#chapter/${unit}">← Глава ${unit} · ${h(ch.title)}</a>
 <div class="overline">Тема ${unit}.${page} · ${first ? 'Введение' : 'Краткий разбор'}</div><h1>${h(t)}</h1>
 ${
   first
     ? firstLecture()
     : `<p class="thesis">${bilingual(scope)}</p>
 <section class="courseExample"><div class="courseQuote"><div lang="en">${h(en)}</div>${/[a-zA-Z]{2}/.test(en) && !en.includes('/') && !en.includes('→') ? sound(en) : ''}</div><p>${bilingual(why)}</p></section>`
 }
 ${path ? `<div class="applyBox">${topicResources(path)}</div>` : secondLook(unit, page)}
 <div class="topicTools">${disclosure('Заметки к теме', note(topicKey(unit, page), 'Запись в тетради', 'Свой пример или вопрос…'))}<button class="flat" onclick="openTopicPrompt(${unit},${page})">${ico('prompt', 16)} Препромпт к теме</button></div>
 ${page === 6 ? `<p class="transitionText">${h(ch.bridge)}</p>` : ''}
 <nav aria-label="Переход между темами" class="direction">${prev[0] ? navigationLink(topicPath(...prev), '← ' + prev.join('.'), topicAt(...prev)[0]) : navigationLink('course', '← К программе', 'Оглавление')}${next[0] <= outline.length ? navigationLink(topicPath(...next), next.join('.') + ' →', topicAt(...next)[0]) : navigationLink('texts', 'Далее →', 'Тексты и разборы')}</nav>
 </article>
 <aside class="topicSide"><div class="overline">В этой главе</div>${ch.topics.map(([title], j) => `<a href="#${topicPath(unit, j + 1)}" ${j + 1 === page ? 'aria-current="page"' : ''}><small>${unit}.${j + 1}</small><span>${h(title)}</span></a>`).join('')}</aside></div>`;
}
function relatedTopic() {
  const saved = bookmark(),
    [, ch, n] = saved.split('/').map(Number);
  const target = location.hash.slice(1).split('/').slice(0, 3).join('/');
  const test = (p) =>
    p === target ||
    (['read', 'learn', 'lesson'].includes(section) &&
      ['read', 'learn', 'lesson'].includes(p.split('/')[0]) &&
      Number(p.split('/')[1]) === unit);
  if (test(topicAt(ch, n)[4])) return [ch, n];
  for (let i = 0; i < outline.length; i++) {
    const ix = outline[i].topics.findIndex((t) => t[4] === target);
    if (ix >= 0) return [i + 1, ix + 1];
  }
  return null;
}
function backToBook() {
  const related = relatedTopic();
  if (!related)
    return [
      'read',
      'learn',
      'lesson',
      'language',
      'library',
      'seminars',
      'edit',
      'cases',
      'plan',
    ].includes(section)
      ? '<a class="backCourse" href="#texts">← Тексты и разборы</a>'
      : '<a class="backCourse" href="#course">← Оглавление</a>';
  const [ch, n] = related;
  return `<a class="backCourse" href="#${topicPath(ch, n)}">← К теме ${ch}.${n} · ${h(topicAt(ch, n)[0])}</a>`;
}
function textCollection() {
  return `<section class="contents"><div class="overline">Чтение и практика</div><h1>Тексты и разборы</h1>
 <p class="courseLead">В каждом тексте можно разобрать отдельную фразу, перейти к связанным правилам и ответить собеседнику.</p>
 <div class="otherWays">${[
   ['language', 'Язык и смысл'],
   ['cases', 'Диалоги'],
   ['seminars', 'Семинары'],
   ['library', 'Чтение'],
 ]
   .map(([href, name]) => `<a href="#${href}">${name} ${ico('right', 15)}</a>`)
   .join('')}</div>
 <div class="textList">${scenes.map((v, i) => `<a href="#${readAt(i)}"><small>${num(i)}</small><span><b lang="en">${h(v.title)}</b><span>${h(v.genre)} · ${h(grammar[i].title)}</span></span>${ico('right', 18)}</a>`).join('')}</div></section>`;
}
function subjectSearch(add) {
  outline.forEach((v, i) => {
    const vol = volumes[volumeOf(i + 1) - 1];
    add(v.title, 'Глава ' + (i + 1) + ' · ' + vol[1], 'chapter/' + (i + 1), v.aim);
    v.topics.forEach(([t, scope, sample, comment], j) =>
      add(
        t,
        'Тема ' + (i + 1) + '.' + (j + 1) + ' · ' + v.title,
        topicPath(i + 1, j + 1),
        [scope, sample, comment].join(' '),
      ),
    );
  });
}
function addTopicNotes(add) {
  outline.forEach((v, i) =>
    v.topics.forEach(([t], j) => add(topicKey(i + 1, j + 1), t, topicPath(i + 1, j + 1))),
  );
}

// Short contrasts for subjects that have no matching extended text yet.
const observations = {
  2.2: [
    'they · them · their',
    'Обратите внимание на сходное начало трёх форм. Все они испытали скандинавское влияние. Языковые контакты могут менять даже частотные местоимения.',
  ],
  2.3: [
    'cow · beef / calf · veal',
    'Сравните обозначения животных с названиями мяса. У названий мяса французское происхождение. Распространять эту закономерность на все английские названия продуктов нельзя.',
  ],
  2.5: [
    'meet /miːt/ · meat /miːt/',
    'Исторически разные гласные в этих словах в большинстве современных вариантов совпали, а написания продолжают различать слова.',
  ],
  2.6: [
    'football pitch · soccer field',
    'Одно поле можно назвать по-разному в зависимости от спортивной традиции собеседника. Если вы обсуждаете аренду площадки, уточните, о какой игре идёт речь.',
  ],
  3.1: [
    'car · car alarm',
    'В ряде британских акцентов в конце отдельно произнесённого car звук /r/ не слышен, но появляется перед начальным гласным следующего слова.',
  ],
  4.1: [
    'top · stop',
    'Произнесите слова, поднеся ладонь ко рту. В начале top обычно ощущается более заметный выдох после /t/, чем после /t/ в stop.',
  ],
  4.2: [
    'wine · vine',
    'Произнесите wine с округлёнными губами. В начале vine нижняя губа касается верхних зубов, а воздух проходит с трением.',
  ],
  4.3: [
    'We need a seat. / We need a sheet.',
    'Поменялся только первый звук существительного. В одном случае нужно место, во втором контекст должен подсказать, нужен ли лист бумаги, простыня или другой предмет.',
  ],
  4.4: [
    'The ship is here. / The sheep are here.',
    'Сопоставьте ship и sheep. Обратите внимание на положение языка. Во второй фразе именно форма are показывает, что овец несколько.',
  ],
  4.5: [
    'name · now · near',
    'Сравните, как меняется положение языка внутри гласного в name и now. В near характер гласного зависит от акцента, поэтому сверяйте транскрипции внутри одного варианта.',
  ],
  5.2: [
    'They produce fresh produce.',
    'В глаголе produce ударение падает на второй слог, а в существительном со значением «сельскохозяйственная продукция» — на первый.',
  ],
  5.4: [
    'Would you mind?',
    'В естественном темпе соседние /d/ и /j/ могут прозвучать как /dʒ/. Восстановите границу слов и произнесите фразу медленно, затем в разговорном темпе.',
  ],
  6.2: [
    'thin · six',
    'В thin две буквы th передают один согласный. В six одна буква x соответствует двум согласным /k/ и /s/.',
  ],
  6.4: [
    'church · chorus · machine',
    'Сопоставьте чтение ch в этих словах. В church это /tʃ/, в chorus — /k/, в machine — /ʃ/.',
  ],
  8.6: [
    'an MP · a NATO official',
    'Артикль выбирают по первому звуку. Название M начинается с гласного, а NATO обычно читается слитно и начинается с /n/.',
  ],
  9.2: [
    'A note from the editor. / A note for the editor.',
    'В первой группе редактор отправил записку, во второй ему предстоит её получить. Направление связи передаёт предлог.',
  ],
  9.5: [
    'The meeting was brief. / She spoke briefly.',
    'В первой фразе краткой была сама встреча. Во второй briefly описывает, как выступала участница.',
  ],
  10.3: [
    'She sent the editor a copy. / She sent a copy to the editor.',
    'В обеих версиях найдите предмет и получателя. Вторая версия ставит получателя в конец, что удобно при уточнении адресата.',
  ],
  10.4: [
    'We found the room empty. / We found an empty room.',
    'Во втором случае мы нашли свободную комнату, в первом обнаружили, что конкретная комната пуста.',
  ],
  13.1: [
    'The users present agreed. / The present users agreed.',
    'После существительного present выделяет присутствовавших. Перед ним речь о тех, кто пользуется услугой сейчас.',
  ],
  13.4: [
    'She answered honestly. / Honestly, I was surprised.',
    'В первом предложении речь о манере отвечать. В начале второго говорящий подчёркивает собственную откровенность.',
  ],
  18.1: [
    'They walked in the park. / They walked into the park.',
    'Сравните место прогулки и направление движения. Из первой фразы нельзя установить, когда люди вошли в парк.',
  ],
  18.3: [
    'We agreed on a price. / We agreed to the price.',
    'В первом случае стороны определили цену вместе. Во втором они приняли названную цену.',
  ],
  18.5: [
    'Send me the draft. / Explain the changes to me.',
    'В обеих просьбах адресат один. Модель send me не переносится на explain, где получателя выражает сочетание с to.',
  ],
  20.2: [
    'That the date had changed was obvious. / It was obvious that the date had changed.',
    'Во второй версии оценка стоит перед длинным сообщением. В первой сам факт изменения даты стоит на первом плане.',
  ],
  22.1: [
    'a better outcome · a good outcome',
    'Чтобы найти значение better в сочетании с outcome, полезно обратиться к словарной статье good. Сравнительная форма здесь образована от другой основы.',
  ],
  22.2: [
    'a bank loan · a river bank',
    'Одно написание приводит к разным словарным значениям. Определите, какое соседнее слово позволяет выбрать перевод в каждом случае.',
  ],
  23.1: [
    'The director has changed. / The director signed twice.',
    'Должность может сохраниться при смене человека. Чтобы установить, кто подписал документ в две разные даты, одного названия должности недостаточно.',
  ],
  25.4: [
    'So far, we have described the decline. Now let us consider its causes.',
    'В конспекте проведите границу между наблюдением и объяснением. Перед границей поместите данные о снижении, после неё оставьте место для возможных причин.',
  ],
  26.4: [
    'I waited by the water for a word that never came.',
    'Произнесите стих с долгой паузой на границе строк, затем без неё. В первом чтении ожидание длится до того, как слушатель узнаёт, чего ждали.',
  ],
  26.5: [
    'RUTH [sitting back down]. Take all the time you need.',
    'Произнесите ту же реплику с новой ремаркой. Если Рут садится обратно, готовность ждать выглядит убедительнее. Возможность иронии всё ещё зависит от интонации.',
  ],
  28.2: [
    'The current cost is an estimate. / The actual cost will be known in June.',
    'Здесь current указывает на текущую оценку, а actual — на фактическую стоимость. Буквальный перевод «актуальная» разрушит это различие.',
  ],
  29.1: [
    'Would you like to meet again? / How about Thursday?',
    'В первом вопросе уместно выразить интерес или отказ. Во втором обсуждение переходит к дате. Решите, достаточно ли ясно собеседник выразил желание встретиться.',
  ],
};
function secondLook(ch, n) {
  const pair = observations[ch + '.' + n];
  if (!pair) return '';
  return `<section class="followConcept"><h2>Сравнение примеров</h2><p class="courseQuote" lang="en">${h(pair[0])}</p><p>${bilingual(pair[1])}</p></section>`;
}
