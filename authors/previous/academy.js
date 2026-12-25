'use strict';
// A route keeps the original module indexes, including the first eight detailed lessons.
const stageOf = (i) => Math.floor(i / 8),
  modulePath = (i) => 'plan/' + stageOf(i) + '/' + (i % 8);
const nav = [
  ['course', 'grid', 'Оглавление'],
  ['part', 'grid', 'Часть курса'],
  ['chapter', 'grid', 'Глава'],
  ['topic', 'book', 'Тема'],
  ['texts', 'pages', 'Тексты и разборы'],
  ['read', 'book', 'Текст и разбор'],
  ['learn', 'book', 'Разбор'],
  ['edit', 'note', 'Редактура'],
  ['plan', 'grid', 'Углубление темы'],
  ['lesson', 'pages', 'Подробный разбор'],
  ['language', 'quote', 'Язык и смысл'],
  ['seminars', 'seminar', 'Семинары'],
  ['library', 'shelf', 'Книги и лекции'],
  ['cases', 'chat', 'Разговоры и кейсы'],
  ['notes', 'note', 'Тетрадь'],
  ['prompts', 'prompt', 'Препромпты'],
];
const bookMarks = nav.map((x) => x[0]);
function route() {
  clearTimeout(toastTimer);
  $('#toast').style.display = 'none';
  menu(false);
  modal.close();
  stopSpeech();
  stopRecording(true);
  const [r, i, j, k] = location.hash.slice(1).split('/');
  reviewing = false;
  readerRoute(r, i, j, k);
  sidebar();
  const here = nav.find((x) => x[0] === section)[2];
  setCrumb(here);
  const views = {
    course: courseView,
    part: partView,
    chapter: chapterView,
    topic: topicView,
    texts: textCollection,
    read: sceneView,
    learn: reader,
    edit: editView,
    language: languageView,
    lesson,
    plan,
    library,
    seminars: seminarView,
    cases: casePage,
    notes,
    prompts: promptPage,
  };
  main.dataset.section = section;
  const secondary = [
    'read',
    'learn',
    'edit',
    'lesson',
    'cases',
    'library',
    'seminars',
    'language',
    'plan',
    'prompts',
  ].includes(section);
  main.innerHTML = (secondary ? backToBook() : '') + views[section]();
  document.title = (main.querySelector('h1')?.innerText || here) + ' · English Studies';
  window.scrollTo(0, 0);
  main.focus({ preventScroll: true });
  const tab = $('.tabs .on');
  if (tab) tab.parentElement.scrollLeft = Math.max(0, tab.offsetLeft - tab.parentElement.offsetLeft - 30);
  if (section === 'plan' && subId !== null && k !== undefined) {
    const t = document.getElementById('topic' + smallNum(k, 5));
    if (t) {
      t.open = true;
      t.scrollIntoView({ block: 'start' });
    }
  }
  if (section === 'learn' && page !== 4 && /^\d+$/.test(k || '')) jumpToPractice();
  if (section === 'read' && stackedRead() && page > 0) scrollToReadTask();
  const target = location.hash.split('/').find((v) => /^note-[A-Za-z0-9-]+$/.test(v));
  if (target) {
    const field = document.querySelector('[data-note="' + target.slice(5) + '"]');
    if (field) {
      for (let el = field.parentElement; el; el = el.parentElement)
        if (el.matches('details')) el.open = true;
      field.scrollIntoView({ block: 'center' });
    }
  }
}
function comparison(m) {
  return `<div class="quotes">${[m.a, m.b].map((v, j) => `<div><div class="letter">${'AB'[j]}</div><span class="en" lang="en">${h(v)}</span>${sound(v)}</div>`).join('')}</div>`;
}
function interpret(i) {
  const m = meaning[i],
    pick = st['choice' + i],
    attempted = Number.isInteger(pick),
    ok = m.key === pick;
  return `<div id="choose"><h3>${h(m.ask)}</h3><div class="options">${m.options.map((op, j) => `<button class="opt ${j === pick ? (ok ? 'good' : 'bad') : ''}" aria-pressed="${j === pick}" onclick="choose(${i},${j})"><span>${j + 1}</span>${h(op)}</button>`).join('')}</div>
 ${attempted ? `<div class="feedback ${ok ? 'good' : 'bad'}" role="status"><b>${ok ? 'Верно.' : 'Обратите внимание.'}</b> ${h(m.feedback[pick])}</div><div class="actions"><button class="flat" onclick="choose(${i})">${ico('repeat', 16)} Ответить заново</button>${ok ? '<p>' + bilingual(m.explain) + '</p>' : ''}</div>` : ''}</div>`;
}
function choose(i, j) {
  if (Number.isInteger(j) && st['first' + i] === undefined) save('first' + i, j);
  save('choice' + i, j);
  $('#choose').outerHTML = interpret(i);
  $('#choose .options').children[j ?? 0].focus({ preventScroll: true });
  const f = $('#choose .feedback');
  if (f && f.getBoundingClientRect().bottom > innerHeight - 35) f.scrollIntoView({ block: 'center' });
}
function modelBlock(k, v, c, modelLabel = 'Возможный ответ') {
  return `<details class="solution"><summary>${modelLabel}</summary><div class="pair">${sound(v)}<div class="en" lang="en">${h(v)}</div></div><p>${h(c)}</p><p class="small">Закройте образец и сформулируйте ответ заново. Сохраните важные условия, даже если измените формулировку.</p></details>${disclosure('Записать вторую версию', note(k + 'b', 'После разбора', 'Rewrite in your own words…') + '<button class="flat" onclick="compareDrafts(\'' + k + '\')">Сравнить две версии →</button>')}`;
}
function compareDrafts(k) {
  const a = s('n:' + k, '').trim(),
    b = s('n:' + k + 'b', '').trim();
  if (!a || !b) {
    toast('Для сравнения заполните оба поля.');
    return;
  }
  popup(
    'Две версии',
    `<div class="drafts"><div><span class="eyebrow">Сначала · ${words(a)} сл.</span><p class="pre">${h(a)}</p></div><div><span class="eyebrow">После разбора · ${words(b)} сл.</span><p class="pre">${h(b)}</p></div></div><p>Какая фраза стала точнее? Проверьте, остались ли прежними действующее лицо, срок и степень уверенности. Что теперь поймёт собеседник?</p>`,
  );
}
function entry(path, caption, label, icon) {
  return `<a class="row related" href="#${path}">${ico(icon, 21)}<div class="space"><div class="small">${h(caption)}</div><strong>${h(label)}</strong></div>${ico('right')}</a>`;
}
function plan() {
  const id = unit * 8 + page,
    u = allUnits[id];
  const p = paths[id];
  return (
    `<a class="flat" href="#${readAt(id)}">← К тексту</a>` +
    title('Разбор текста ' + num(id), h(u.title), h(u.goal)) +
    `<div class="focus"><div class="panel"><div class="eyebrow">Ситуация</div><p>${h(p.problem)}</p><h3>${h(p.result)}</h3>${disclosure('Основные понятия', list(p.prerequisites))}<div class="actions">${go(readAt(id), 'Открыть текст')}${id < 8 ? go('lesson/' + id + '/0', 'Подробный разбор', true) : ''}</div></div>
 <div class="bar"><h2>Пять тем · 20 шагов</h2></div>
 <p class="small">Это план углублённой работы. Разберите пример, попробуйте выполнить каждый шаг и отметьте то, что получается самостоятельно. По кнопке рядом с шагом можно собрать подробное занятие для чата.</p>
 ${u.topics
   .map(
     (
       [t, th, en, q],
       i,
     ) => `<details class="topicBox" id="topic${i}" ${!i ? 'open' : ''}><summary><span class="category">${strands[i]}</span>${h(t)}</summary>
 <p>${h(th)}</p><div class="example">${pair([en, ''])}</div>
 <div class="stepsList">${p.branches[i].map((v, n) => `<div>${tick('micro' + id + '-' + i + '-' + n, v)}<button class="icon expandStep" onclick="micro(${id},${i},${n})" aria-label="Подробный препромпт для шага ${n + 1}" title="Подробный препромпт">${ico('prompt')}<span>Разобрать</span></button></div>`).join('')}</div>
 <p>${h(q)}</p>${note('M' + id + '-' + i, 'Ваш вариант')}${tick('topic' + id + '-' + i, 'Могу применить самостоятельно')}<button class="flat" onclick="openCoach(${id},${[5, 6, 11, 8, 14][i]},'M${id}-${i}',${i})">${ico('prompt')} Углубить тему</button></details>`,
   )
   .join('')}
 <div class="next">${go(at(id), 'Грамматика', true)}${go(at(id, 4), 'Речь и чтение')}</div></div>`
  );
}
function micro(id, i, n) {
  const v = paths[id].branches[i][n];
  const prep =
    prompts.master +
    '\n\n' +
    allUnits[id].title +
    ' · ' +
    allUnits[id].topics[i][0] +
    '\n' +
    paths[id].problem +
    '\n\nЦель именно этого занятия — ' +
    v +
    '\nОпорный пример по теме — ' +
    allUnits[id].topics[i][2] +
    '\n\nПроведи индивидуальное занятие по этому шагу. Сначала предложи короткое сообщение или разговор, где ошибка меняет вполне конкретное решение. Спроси, что я понял и на какие слова опирался. Дождись ответа. Сохраняй сложность мысли, помогай с английской формой. Если у меня трудность, сначала проверь ближайшую предпосылку. Сопоставь два естественных варианта и покажи разницу в значении и тоне. Разбери типичную русскую кальку, если она уместна. После первой попытки дай пример с ходом рассуждения, затем задание с меньшей опорой и новый случай без подсказки. В конце попроси объяснить решение другому адресату, оцени точность по тексту моего ответа и предложи повторение на другой день. Давай по одному заданию за реплику. Не раскрывай ответы заранее.';
  popup('Шаг ' + (n + 1) + ' · ' + h(strands[i]), promptBox(prep));
}
function seminarView() {
  if (subId === null)
    return (
      title(
        'Чтение и дискуссия',
        'Семинары',
        'Две позиции об одном событии. Сначала прочитайте их и найдите доказательства в тексте. Объясните, в чём расходятся авторы, и обоснуйте свою позицию.',
      ) +
      `<div class="grid seminars">${seminars.map((v, i) => (!unit || v.level === unit - 1 ? `<a href="#seminars/${unit}/${i}" class="box seminarCard"><span class="eyebrow">${h(v.field)}</span><h2>${h(v.title)}</h2><p class="small">${h(v.lead)}</p><div class="flex"><span>${st['semDone' + i] ? '✓ Разобрано' : 'Открыть семинар'}</span>${ico('right', 18)}</div></a>` : '')).join('')}</div>`
    );
  const i = page,
    m = seminars[i],
    k = 'S' + i;
  return (
    `<a class="flat" href="#seminars/${unit}">← Все семинары</a>` +
    title(h(m.field), h(m.title), h(m.lead)) +
    `<div class="seminarLayout"><article class="focus">
 ${[m.text, m.contrast].map((v, j) => `<section class="passage"><div class="bar"><span class="eyebrow">Текст ${'AB'[j]} · ${words(v)} сл.</span>${sound(v, 'Слушать')}</div><div class="en" lang="en">${h(v)}</div></section>`).join('')}
 <small>Авторские учебные тексты. Кнопки воспроизводят их голосом браузера.</small>
 ${disclosure('Выражения в контексте', '<div class="example">' + m.phrases.map(pair).join('') + '</div>')}
 <section><h2>Что можно утверждать?</h2>${m.questions.map((q, j) => `<p>${j + 1}. ${h(q)}</p>`).join('')}${note('Q' + i, 'Наблюдения и опорные слова', 'Какие слова в A или B подтверждают ваш вывод?')}${disclosure('Разобрать аргументы', '<div class="pre">' + h(m.analysis) + '</div>')}</section>
 <section><h2>Сформулируйте позицию</h2><p>${h(m.task)}</p>${note(k, 'Ваша версия', 'My reading of the evidence is…')}${modelBlock(k, m.model, 'Сопоставьте выбор слов с собственным. Какие оговорки повлияли на вывод?')}
 <div class="actions"><button class="flat" onclick="openCoach(${m.level * 8},14,'S${i}')">${ico('prompt')} Препромпт для разбора</button></div></section>
 <section><h2>Вопрос из аудитории</h2><p>${h(m.discussion)}</p>${recorder()}</section>
 <div class="next">${go('seminars/' + unit, 'К списку', true)}${go('seminars/0/' + ((i + 1) % seminars.length), 'Следующий семинар')}</div></article>
 <aside class="guideCard"><div class="eyebrow">Вопросы к текстам</div>${m.questions.map((q, j) => `<p>${j + 1}. ${h(q)}</p>`).join('')}<button class="flat" onclick="document.querySelector('[data-note=Q${i}]').focus()">К записям ${ico('right', 16)}</button></aside></div>`
  );
}
function baseEntries(add) {
  readingsOfLanguage.forEach((v, i) => add('J' + i, v.title, 'language/0/' + i));
  for (let i = 0; i < allUnits.length; i++) {
    const name = allUnits[i].title;
    for (const [k, t, p] of [
      ['A', 'практика', 2],
      ['O', 'тезисы', 2],
    ])
      add(k + i, name + ' · ' + t, at(i, 4));
    add('A' + i + 'b', name + ' · редакция', at(i, 4));
  }
  seminars.forEach((v, i) => {
    for (const [k, label] of [
      ['Q' + i, 'наблюдения'],
      ['S' + i, 'ответ'],
      ['S' + i + 'b', 'редакция'],
    ])
      add(k, v.title + ' · ' + label, 'seminars/0/' + i);
  });
}
function topicContext(id, k, focus) {
  const p = paths[id];
  let text = '\nРеальная задача модуля\n' + p.problem + '\nРезультат — ' + p.result;
  if (focus >= 0) text += '\nПоследовательность микротем\n' + p.branches[focus].join('\n');
  if (k.startsWith('A'))
    text +=
      '\nОцени ответ именно на это задание — ' +
      meaning[id].transfer +
      '\nКритерий — ' +
      meaning[id].criterion;
  if (k.startsWith('S')) {
    const m = seminars[+k.slice(1)];
    text =
      '\nВместо содержания модуля оцени только эту работу семинара.\n' +
      [m.title, m.lead, m.text, m.contrast, m.task, ...m.criteria].join('\n\n');
  }
  if (k && (k[0] === 'S' || k[0] === 'A') && st['n:' + k + 'b'])
    text += '\nВторая версия для сопоставления\n' + st['n:' + k + 'b'];
  return text;
}
