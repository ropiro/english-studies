'use strict';
// A route keeps the original module indexes, including the first eight detailed lessons.
const stageOf = (i) => Math.floor(i / 8),
  modulePath = (i) => 'plan/' + stageOf(i) + '/' + (i % 8);
const nav = [
  ['read', 'book', 'Текст и разбор'],
  ['learn', 'book', 'Мой урок'],
  ['resources', 'shelf', 'Материалы'],
  ['basics', 'pages', 'Основы B1'],
  ['edit', 'note', 'Редактура'],
  ['retry', 'repeat', 'Работа над ошибками'],
  ['plan', 'grid', 'Программа'],
  ['lesson', 'pages', 'Основы B1'],
  ['test', 'test', 'Диагностика'],
  ['language', 'quote', 'Язык и смысл'],
  ['seminars', 'seminar', 'Семинары'],
  ['library', 'shelf', 'Книги и лекции'],
  ['cases', 'chat', 'Разговоры и кейсы'],
  ['review', 'repeat', 'Повторение'],
  ['notes', 'note', 'Тетрадь'],
  ['prompts', 'prompt', 'Препромпты'],
  ['about', 'flag', 'Как заниматься'],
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
  const current = activeModule();
  $('#crumb').innerHTML =
    `<a href="#${storedReader()}" class="mobileLogo">English Studies</a><a href="#plan/${stageOf(current)}" class="trail">Программа</a><span class="trail">/</span><b>${['read', 'learn'].includes(section) ? levels[stageOf(unit)] + ' · ' + course[stageOf(unit)].title : here}</b>`;
  const views = {
    read: sceneView,
    learn: reader,
    edit: editView,
    retry: retryView,
    resources,
    basics: fundamentals,
    language: languageView,
    lesson,
    plan,
    library,
    seminars: seminarView,
    cases: casePage,
    review: reviewPage,
    notes,
    test: diagnosis,
    prompts: promptPage,
    about: guide,
  };
  main.dataset.section = section;
  const secondary = [
    'lesson',
    'cases',
    'library',
    'seminars',
    'language',
    'about',
    'prompts',
    'basics',
    'test',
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
  if (subId === null) return courseIndex() + recommend();
  const l = course[unit],
    id = unit * 8 + page,
    u = allUnits[id];
  const p = paths[id];
  return (
    `<a class="flat" href="#plan/${unit}">← Программа ${l.level}</a>` +
    title(l.level + ' · Модуль ' + num(id), h(u.title), h(u.goal)) +
    `<div class="focus"><div class="panel"><div class="eyebrow">Ситуация</div><p>${h(p.problem)}</p><h3>${h(p.result)}</h3>${disclosure('Проверьте, что уже знакомо', list(p.prerequisites))}<div class="actions">${go(readAt(id), 'Открыть урок')}${id < 8 ? go('lesson/' + id + '/0', 'Основы B1', true) : ''}</div></div>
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
    levels[stageOf(id)] +
    ' · ' +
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
        'Две позиции об одном событии. Сначала прочитайте их и найдите доказательства в тексте. Затем сопоставьте выводы с первоисточником и защитите собственную позицию.',
      ) +
      filterLevels('seminars') +
      `<div class="grid seminars">${seminars.map((v, i) => (!unit || v.level === unit - 1 ? `<a href="#seminars/${unit}/${i}" class="box seminarCard"><span class="eyebrow">${levels[v.level]} · ${h(v.field)}</span><h2>${h(v.title)}</h2><p class="small">${h(v.author)}</p><div class="flex"><span>${st['semDone' + i] ? '✓ Разобрано' : 'Открыть семинар'}</span>${ico('right', 18)}</div></a>` : '')).join('')}</div>`
    );
  const i = page,
    m = seminars[i],
    k = 'S' + i;
  return (
    `<a class="flat" href="#seminars/${unit}">← Все семинары</a>` +
    title(levels[m.level] + ' · ' + h(m.field), h(m.title), h(m.lead)) +
    `<div class="seminarLayout"><article class="focus">
 ${[m.text, m.contrast].map((v, j) => `<section class="passage"><div class="bar"><span class="eyebrow">Текст ${'AB'[j]} · ${words(v)} сл.</span>${sound(v, 'Слушать')}</div><div class="en" lang="en">${h(v)}</div></section>`).join('')}
 <small>Авторские учебные тексты. Кнопки воспроизводят их голосом браузера.</small>
 ${disclosure('Выражения в контексте', '<div class="example">' + m.phrases.map(pair).join('') + '</div>')}
 <section><h2>Что можно утверждать?</h2>${m.questions.map((q, j) => `<p>${j + 1}. ${h(q)}</p>`).join('')}${note('Q' + i, 'Наблюдения и опорные слова', 'Какие слова в A или B подтверждают ваш вывод?')}${disclosure('Проверить ход рассуждения', '<div class="pre">' + h(m.analysis) + '</div>')}</section>
 <div class="panel"><span class="eyebrow">Первоисточник · ${h(m.author)}</span><h3>${h(m.source)}</h3><p>${h(m.fragment)}</p>${ext(m.url, 'Открыть источник')}</div>
 <section><h2>Сформулируйте позицию</h2><p>${h(m.task)}</p>${note(k, 'Ваша версия', 'My reading of the evidence is…')}${modelBlock(k, m.model, 'Сопоставьте выбор слов с собственным. Какие оговорки повлияли на вывод?')}
 <div class="actions"><button class="flat" onclick="openCoach(${m.level * 8},14,'S${i}')">${ico('prompt')} Препромпт для разбора</button></div></section>
 <section><h2>Вопрос из аудитории</h2><p>${h(m.discussion)}</p>${recorder()}<div class="bar"><h3>Самопроверка</h3></div>${m.criteria.map((c, j) => tick('semCheck' + i + '-' + j, c)).join('')}${tick('semDone' + i, 'Семинар пройден')}</section>
 <div class="next">${go('seminars/' + unit, 'К списку', true)}${go('seminars/0/' + ((i + 1) % seminars.length), 'Следующий семинар')}</div></article>
 <aside class="guideCard"><div class="eyebrow">Вопросы к текстам</div>${m.questions.map((q, j) => `<p>${j + 1}. ${h(q)}</p>`).join('')}<button class="flat" onclick="document.querySelector('[data-note=Q${i}]').focus()">К записям ${ico('right', 16)}</button></aside></div>`
  );
}
function memoryDue() {
  return allUnits
    .map((_, i) => i)
    .filter((i) => st['memory' + i]?.at <= Date.now())
    .sort((a, b) => st['memory' + a].at - st['memory' + b].at);
}
function formatReview(d) {
  return new Date(d).toLocaleString('ru-RU', {
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  });
}
function revisit(i) {
  const rec = st['memory' + i],
    r = recall[i],
    n = rec.step;
  return `<section class="box"><span class="eyebrow">Модуль ${num(i)} · Повторение ${n + 1} из 3</span><h3>${h(allUnits[i].title)}</h3>
 <p>${h(r[0])}</p>${n === 1 ? `<p><b>Новое условие.</b> ${h(r[2])}</p>` : n === 2 ? `<p>Объясните собеседнику, какое недоразумение возможно в этой ситуации. Дайте два варианта сообщения, для близкого человека и для официального адресата. Назовите языковой приём, которым вы сохранили смысл.</p>` : ''}
 ${note('rep' + i + '-' + n, 'Ваш ответ')}${disclosure('Сверить и назначить повторение', `<div class="eyebrow">Опора к исходной ситуации</div><div class="en" lang="en">${h(r[1])}</div>${n ? '<p>Это исходная версия. Проверьте, что вы изменили именно то, чего требует новый адресат или условие.</p>' : ''}<p>Сохранились ли факты, намерение и степень уверенности? Получилось без подсказки?</p><div class="actions"><button class="btn" onclick="recallRate(${i},true)">Получилось</button><button class="btn light" onclick="recallRate(${i},false)">Вернуться через 10 мин</button></div>`)}
 </section>`;
}
function recallRate(i, yes) {
  const n = st['memory' + i].step + (yes ? 1 : 0);
  if (n >= 3) save('memory' + i);
  else save('memory' + i, { at: Date.now() + (yes ? [1, 3, 7][n] * 86400000 : 600000), step: n });
  route();
}
function memoryPanel() {
  const now = memoryDue(),
    planned = allUnits
      .map((u, i) => [u, i, st['memory' + i]])
      .filter((x) => x[2]?.at > Date.now())
      .sort((a, b) => a[2].at - b[2].at);
  return `<h2>Применить ещё раз</h2>${now.map(revisit).join('') || '<p class="small">Сейчас нет заданий на повторение. После первого верного ответа в уроке здесь появится новая ситуация. Первый возврат через сутки, дальше через 3 и 7 дней после удачных попыток.</p>'}
 ${planned.length ? disclosure('Запланировано · ' + planned.length, planned.map(([u, i, t]) => `<div class="row"><a class="space" href="#learn/${i}/4">${h(u.title)}</a><small>${formatReview(t.at)}</small></div>`).join('')) : ''}`;
}
function baseEntries(add) {
  listening.forEach((v, i) => add('B' + i, v.title + ' · аудирование', 'lesson/' + i + '/2'));
  readingsOfLanguage.forEach((v, i) => add('J' + i, v.title, 'language/0/' + i));
  for (let i = 0; i < allUnits.length; i++) {
    const name = allUnits[i].title;
    for (const [k, t, p] of [
      ['A', 'практика', 2],
      ['O', 'тезисы', 2],
    ])
      add(k + i, name + ' · ' + t, at(i, 4));
    add('A' + i + 'b', name + ' · редакция', at(i, 4));
    for (let n = 0; n < 3; n++) add('rep' + i + '-' + n, name + ' · повторение ' + (n + 1), 'review');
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
      [m.title, m.lead, m.text, m.contrast, m.task, ...m.criteria, m.url].join('\n\n');
  }
  if (k && (k[0] === 'S' || k[0] === 'A') && st['n:' + k + 'b'])
    text += '\nВторая версия для сопоставления\n' + st['n:' + k + 'b'];
  return text;
}

function pastAttempts() {
  const saved = [];
  recall.forEach((v, i) => {
    for (let n = 0; n < 3; n++) {
      const k = 'rep' + i + '-' + n;
      if (!s('n:' + k, '').trim() || (st['memory' + i]?.step === n && st['memory' + i]?.at <= Date.now()))
        continue;
      const added =
        n === 1
          ? v[2]
          : n === 2
            ? 'Дайте два варианта для близкого человека и официального адресата. Объясните возможное недоразумение.'
            : '';
      saved.push(
        `<section><h3>${h(allUnits[i].title)} · ${n + 1}</h3><p>${h(v[0])} ${h(added)}</p>${note(k, 'Ваша запись')}</section>`,
      );
    }
  });
  return saved.length ? disclosure('Предыдущие ответы · ' + saved.length, saved.join('')) : '';
}
function reviewPage() {
  const bad = mistakes(),
    active = due(),
    x = active[0];
  const registered = vocab.filter(
    (v) =>
      st[v.k] || v.i === 0 || (v.seminar === undefined ? st['wordset' + v.i] : st['sawSem' + v.seminar]),
  );
  const later = registered.filter((v) => st[v.k]?.at > Date.now());
  return (
    title(
      'Память и применение',
      'Повторение',
      'Сначала вернитесь к пропускам и ошибкам. Слова и ситуации повторяйте с перерывами.',
    ) +
    `<div class="focus">${readReview()}${retryBlock()}${editQueue()}${memoryPanel()}${pastAttempts()}<div class="bar"><h2>Слова из занятий</h2></div>
 <div class="panel"><div class="eyebrow">Доступно сейчас · ${active.length}</div>${x ? `<div class="word">${h(x.b)}</div><button class="btn" id="reveal" onclick="this.hidden=true;$('#flip').hidden=false">Показать ответ</button><div id="flip" hidden><div class="pair">${sound(x.a)}<div class="en" lang="en">${h(x.a)}</div></div><a class="flat" href="#${x.seminar === undefined ? 'lesson/' + x.i + '/1' : 'seminars/0/' + x.seminar}">Вернуться к тексту →</a><div class="actions"><button class="btn light" onclick="rate('${x.k}',false)">Ещё раз</button><button class="btn" onclick="rate('${x.k}',true)">Получилось</button></div></div>` : `<h3>На сегодня всё</h3>${later.length ? 'Следующее повторение — ' + formatReview(Math.min(...later.map((v) => st[v.k].at))) : ''}`}</div>
 <p class="small">Новые слова появляются после чтения урока или семинара. Интервалы после удачных попыток — 1, 3, 7, 14 и 30 дней. Сложные выражения вернутся через 10 минут.</p>
 ${disclosure('Словарь всех занятий', lessons.map((l, i) => '<h3 style="margin-top:24px">' + num(i) + ' · ' + h(l.title) + '</h3><div class="example">' + l.glossary.map(pair).join('') + '</div>').join('') + seminars.map((v, i) => '<h3 style="margin-top:24px">Семинар ' + num(i) + ' · ' + h(v.title) + '</h3><div class="example">' + v.phrases.map(pair).join('') + '</div>').join(''))}
 <div class="bar"><h2>Основы B1 · ошибки · ${bad.length}</h2></div>${bad.length ? bad.map(([type, i, j]) => `<div class="bar"><a class="flat" href="#lesson/${i}/${type === 'd' ? 3 : j === 0 ? 1 : j === 4 ? 2 : 3}">Урок ${num(i)} · ${areas[i]} →</a><button class="flat" onclick="save('err${type}${i}-${j}',false);route()">Убрать из повторения</button></div>${type === 'q' ? quiz(i, j) : drill(i, j)}`).join('') : '<p>Здесь появятся задания из основ B1, в которых вы ошиблись.</p>'}
 ${disclosure('Что вызвало трудности с первого раза', meaning.map((m, i) => (st['first' + i] !== undefined && st['first' + i] !== m.key ? entry(at(i, 4), 'Модуль ' + num(i), m.title, 'repeat') : '')).join('') || 'Пока таких ситуаций нет. Вы увидите их здесь после первой попытки.')}</div>`
  );
}
const references = [
  [
    'Понимание и письмо',
    'Cambridge · Empower B1, Unit 1',
    'https://assets.cambridge.org/97811089/61462/excerpt/9781108961462_excerpt.pdf',
    'В занятии 1D письмо сначала читают для понимания ситуации, затем проверяют детали и готовят собственный ответ. Вернитесь к тексту, прежде чем писать.',
  ],
  [
    'Академическое чтение',
    'Cambridge · Unlock 3, Unit 1',
    'https://assets.cambridge.org/97810097/97528/excerpt/9781009797528_excerpt.pdf',
    'Посмотрите задания после первого эссе в открытом фрагменте. Выделите основную мысль каждого абзаца, проверьте выводы и найдите иные выражения того же смысла.',
  ],
  [
    'Грамматика в ситуации',
    'Raymond Murphy · English Grammar in Use, Unit 1',
    'https://assets.cambridge.org/97811085/86627/excerpt/9781108586627_excerpt.pdf',
    'Сначала разберитесь, что происходит в сцене. Затем сравните две близкие формы и решите, какое прочтение допускает каждая.',
  ],

  [
    'Письмо и орфография',
    'Council of Europe · CEFR Companion Volume',
    'https://rm.coe.int/16809ea0d4#page=136',
    'При редактировании проверяйте отдельно грамматическую точность, правописание, пунктуацию и оформление.',
  ],
  [
    'Орфографические закономерности',
    'Cambridge English Grammar Today · Spelling',
    'https://dictionary.cambridge.org/grammar/british-grammar/spelling-and-verb-forms',
    'Для удвоения согласной проверьте не только последнюю букву, но и ударение.',
  ],
  [
    'Цель и практика',
    'Carnegie Mellon · Eberly Center',
    'https://www.cmu.edu/teaching/assessment/basics/alignment.html',
    'Сопоставляйте то, что хотите уметь делать, с тем, что тренируете. Проверяйте, можете ли применить правило внутри реального сообщения.',
  ],
  [
    'Работа с источниками',
    'OpenStax · Writing Guide',
    'https://openstax.org/books/writing-guide/pages/13-5-research-process-making-notes-synthesizing-information-and-keeping-a-research-log',
    'Ведите записи с указанием места в источнике. Храните свой вывод отдельно от пересказа автора.',
  ],
  [
    'Синтез исследований',
    'George Mason University · Writing Center',
    'https://writingcenter.gmu.edu/writing-resources/research-based-writing/organizing-literature-reviews-the-basics',
    'Для обзора сгруппируйте свидетельства по вопросам, отметьте согласие и расхождения.',
  ],
  [
    'Язык как действие',
    'Council of Europe · The user/learner as a social agent',
    'https://www.coe.int/en/web/common-european-framework-reference-languages/the-user/learners-as-a-social-agent',
    'Здесь можно проверить, получилось ли достичь цели разговора, договориться и передать смысл.',
  ],
  [
    'Значение и подтекст',
    'Stanford Encyclopedia of Philosophy · Pragmatics',
    'https://plato.stanford.edu/entries/pragmatics/',
    'В двух репликах ищите различие между тем, что сказано прямо, и тем, что слушатель достроил из контекста.',
  ],
  [
    'Речевые действия',
    'University of Minnesota · CARLA',
    'https://clac.carla.umn.edu/speechacts/definition.html',
    'Просьба, отказ или извинение зависят от отношений собеседников и ситуации. Сравните допустимые формулировки.',
  ],
  [
    'Передача смысла',
    'Council of Europe · Mediation',
    'https://www.coe.int/en/web/common-european-framework-reference-languages/mediation',
    'Объясните один вывод коллеге, партнёру и близкому человеку, сохраняя границы вывода.',
  ],
  [
    'Баланс занятий',
    'Paul Nation · The Four Strands',
    'https://www.wgtn.ac.nz/lals/resources/paul-nations-resources/paul-nations-publications/publications/documents/2007-Four-strands.pdf',
    'Чередуйте понимание речи, самостоятельное высказывание, работу над формой и свободное использование уже знакомого материала.',
  ],
  [
    'Повторение',
    'Kim & Webb · The Effects of Spaced Practice on Second Language Learning',
    'https://onlinelibrary.wiley.com/doi/abs/10.1111/lang.12479',
    'Вернитесь к знакомому навыку после паузы и попробуйте использовать его в другом контексте. Интервалы сайта — авторский выбор.',
  ],
  [
    'Чтение в объёме',
    'Educational Psychology Review · Learning a Language Through Reading',
    'https://link.springer.com/article/10.1007/s10648-025-10068-6',
    'Для длинного чтения выберите доступную по языку книгу. В следующий раз перескажите то, что запомнили без словаря.',
  ],
  [
    'Обоснованность вывода',
    'University of Manchester · Academic Phrasebank',
    'https://www.phrasebank.manchester.ac.uk/using-cautious-language/',
    'Различайте наблюдение, интерпретацию и причинный вывод.',
  ],
  [
    'Аргумент и возражение',
    'Harvard College Writing Center · Strategies for Essay Writing',
    'https://writingcenter.fas.harvard.edu/sites/g/files/omnuum451/files/2026-04/Strategies%20for%20Essay%20Writing--Complete.pdf#page=27',
    'Сформулируйте сильное возражение и перепроверьте границы собственного тезиса.',
  ],
  [
    'Цель C2',
    'Cambridge English · C2 Proficiency',
    'https://www.cambridgeenglish.org/exams-and-tests/qualifications/proficiency/format/',
    'Регулярно проверяйте чтение разных жанров, речь, письмо и аудирование. Курс не выдаёт сертификаты.',
  ],
];
function guide() {
  return (
    title(
      'English Studies',
      'Как заниматься',
      'Учебник можно проходить по порядку или открыть ровно тот вопрос, который возник в работе.',
    ) +
    `<div class="focus"><section><h2>Начните с текста</h2><p>Если сомневаетесь, с чего начать, пройдите короткую диагностику. В её результатах есть ссылки на конкретные темы. Если уже знаете, что вызывает вопросы, откройте программу и выберите нужный предмет.</p>
 <div class="actions">${go('read/0/0', 'Первый урок')}${go('test', 'Диагностика', true)}</div></section>
 <section><h2>Как устроен урок</h2>
<p>Если хотите начать на слух, скройте текст. В диалогах нажмите «По ролям», выберите собеседника и произнесите свою реплику до сверки. Для монологов и статей есть «Пересказ на слух». Слушайте по абзацу, чтобы удержать мысль и основания для неё. Скорость речи можно изменить. Доступные голоса зависят от устройства.</p>
<p>Прочитайте или послушайте текст целиком. Сформулируйте общую мысль, потом проверьте детали и вывод, который собеседник оставил за кадром. Нажмите на реплику, чтобы получить её перевод и разбор. Можно сохранить выражение для повторения. Знакомые английские слова часто складываются в неожиданный смысл.</p>
<p>В «Сравнить» меняется формулировка. Сначала решите, как это повлияет на смысл. В «Ответить» появляется новая реплика или другой источник. Отреагируйте устно или письменно, сравните с образцом и вернитесь к языку, которого не хватило. На телефоне переключайтесь между частями через «Этапы».</p>
<p>Подход опирается на открытые фрагменты Cambridge University Press &amp; Assessment. Тексты и упражнения написаны специально для English Studies. Ссылки на образцы учебников есть в разделе методики ниже.</p>
 <p>Прочитайте правило и пару примеров. Попробуйте несколько заданий. Нажмите на нужный ответ или введите пропущенную часть самостоятельно. В правописании важен регистр. В лексике можно включить «На слух» и восстановить выражение по записи синтезатора речи. По ссылке «Найти ошибку» в каждом уроке доступен небольшой текст. Нажмите на предложение, которое требует правки. Кнопка «Отложить» переносит пример в повторение. Если ответ отличается от ключа, это повод сравнить варианты. Все возможные формулировки английского языка в ключ не входят.</p>
 <p>Переключайтесь между грамматикой, правописанием, лексикой и академическим письмом. В разделе «Речь и чтение» попробуйте выразить мысль самостоятельно. Дальше можно открыть связанный текст. Все переходы свободны, черновики сохраняются по мере ввода. Проверка открытых текстов и разговорной речи остаётся за вами или преподавателем.</p></section>
 <section><h2>Что даёт второй язык</h2><p>Попробуйте объяснить одну идею по-русски и по-английски. Где пришлось назвать действующее лицо, точнее указать время или отделить просьбу от требования? Сравнивайте версии по тому, что в них узнаёт адресат. Можно начать со знакомого языка, чтобы сохранить сложность мысли, и постепенно сокращать эту опору.</p><div class="actions">${go('language', 'Язык и смысл', true)}${ext('https://www.coe.int/en/web/common-european-framework-reference-languages/plurilingualism-and-pluriculturalism', 'Council of Europe · Plurilingualism')}</div></section>
 <section><h2>Как развивать кругозор</h2><p>Раз в несколько занятий берите семинар. Сопоставьте два текста, обоснуйте ответ, затем проверьте его по первоисточнику. Для длительного чтения выберите книгу, с которой удаётся следить за мыслью без постоянного перевода. Читайте главами. После каждой запишите вопрос, который хочется обсудить.</p>
 <div class="actions">${go('seminars', 'Семинары', true)}${go('library', 'Книги и лекции', true)}</div></section>
 <section><h2>Как углубить тему</h2><p>В программе выберите «Подробнее о темах», затем раскройте одну из пяти тем. В каждой четыре конкретных шага. Кнопка рядом с шагом собирает инструкцию для занятия в чате. Её можно отредактировать и скопировать. При необходимости уберите личные сведения. Отправка вручную.</p></section>
 <section><h2>Методика и источники</h2>${references.map(([t, a, url, v]) => disclosure(h(t), '<p>' + h(v) + '</p>' + ext(url, a))).join('')}</section>
 <section><h2>Что хранится в браузере</h2><p>Черновики, отметки и даты повторения сохраняются в браузере на этом устройстве. В «Тетради» доступна резервная копия. Голосовую запись можно прослушать до смены страницы. Озвучка примеров выполняется голосовым сервисом браузера, исходные лекции доступны по ссылкам в библиотеке.</p></section></div>`
  );
}
