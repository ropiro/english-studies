'use strict';
// A route keeps the original module indexes, including the first eight detailed lessons.
const stages = ['Ситуация', 'Разбор', 'Практика', 'Итог'];
const stageOf = (i) => Math.floor(i / 8),
  modulePath = (i) => 'plan/' + stageOf(i) + '/' + (i % 8);
const bookMarks = [
  'study',
  'lesson',
  'plan',
  'language',
  'seminars',
  'library',
  'cases',
  'review',
  'notes',
  'test',
  'prompts',
  'about',
];
const nav = [
  ['study', 'book', 'Моё занятие'],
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
function activeModule() {
  if (section === 'study') return unit;
  if (section === 'plan' && subId !== null) return unit * 8 + page;
  if (section === 'lesson') return unit;
  return Number(s('studyPath', 'study/0/0').split('/')[1]) || 0;
}
function sidebar() {
  const current = activeModule(),
    n = allUnits.filter((_, i) => st['pass' + i]).length;
  const link = ([id, icon, label]) => {
    const path =
      id === 'study'
        ? s('studyPath', 'study/0/0')
        : id === 'lesson'
          ? s('last', 'lesson/0/0')
          : id === 'plan'
            ? 'plan/' + stageOf(current)
            : id === 'prompts'
              ? 'prompts/' + current
              : id;
    const count = id === 'review' ? memoryDue().length : 0;
    return `<a href="#${path}" class="navrow ${id === section ? 'on' : ''}" ${id === section ? 'aria-current="page"' : ''}>${ico(icon, 20)}${label}${count ? '<span class="bubble">' + count + '</span>' : ''}</a>`;
  };
  const group = (t, from, to) =>
    `<nav aria-label="${t}"><div class="group">${t}</div>${nav.slice(from, to).map(link).join('')}</nav>`;
  side.innerHTML = `<a class="brand" href="#${s('studyPath', 'study/0/0')}">${ico('book', 32)} <span>English Studies</span></a><button class="icon" id="close" onclick="menu(false)" aria-label="Закрыть меню">${ico('close')}</button>
 ${group('Курс', 0, 5)}${group('Практика', 5, 10)}
 <div class="progressSlab"><a href="#plan/${stageOf(current)}"><div class="flex"><span>Пройдено модулей</span><span class="space"></span><b>${n} / 40</b></div><progress value="${n}" max="40" aria-label="Завершённые модули"></progress><span class="muted">${levels[stageOf(current)]} · ${h(course[stageOf(current)].title)}</span></a></div>
 <nav class="bottom">${nav.slice(10).map(link).join('')}</nav>`;
}
function route() {
  clearTimeout(toastTimer);
  $('#toast').style.display = 'none';
  menu(false);
  modal.close();
  stopSpeech();
  stopRecording(true);
  const [r, i, j, k] = (location.hash.slice(1) || s('studyPath', 'study/0/0')).split('/');
  section = bookMarks.includes(r) ? r : 'study';
  const idx = (v, m) => (Number.isInteger(+v) && +v >= 0 && +v < m ? +v : 0);
  unit = idx(
    i,
    { study: 40, lesson: 8, plan: 5, library: 6, prompts: 40, cases: 6, seminars: 6 }[section] || 1,
  );
  page = idx(
    j,
    {
      study: 4,
      language: readingsOfLanguage.length,
      lesson: 5,
      plan: 8,
      seminars: seminars.length,
      prompts: prompts.templates.length,
    }[section] || 100,
  );
  subId = j === undefined || (section === 'plan' && j === 'project') ? null : page;
  if (section === 'study') {
    save('studyPath', 'study/' + unit + '/' + page);
    save('seen' + unit + '-' + page, true);
  }
  if (section === 'lesson') {
    save('last', 'lesson/' + unit + '/' + page);
    if (page === 1) save('wordset' + unit, true);
  }
  if (section === 'seminars' && subId !== null) save('sawSem' + page, true);
  sidebar();
  const here = nav.find((x) => x[0] === section)[2];
  const parent =
    section === 'study'
      ? ['plan/' + stageOf(unit), 'Программа']
      : section === 'plan' && subId !== null
        ? ['plan/' + unit, 'Программа']
        : ['study/' + activeModule() + '/0', 'English Studies'];
  $('#crumb').innerHTML =
    `<a class="trail" href="#${parent[0]}">${parent[1]}</a><span class="trail">/</span><b>${section === 'study' ? '<span class="courseName">' + h(course[stageOf(unit)].title) + '</span><span class="mobileName">English Studies</span>' : here}</b>`;
  const views = {
    study: workshop,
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
  main.innerHTML = views[section]();
  document.title = (main.querySelector('h1')?.innerText || here) + ' · English Studies';
  window.scrollTo(0, 0);
  main.focus({ preventScroll: true });
  const tab = $('.tabs .on');
  if (tab) tab.parentElement.scrollLeft = Math.max(0, tab.offsetLeft - tab.parentElement.offsetLeft - 30);
  if (section === 'plan' && subId !== null && k !== undefined) {
    const t = document.getElementById('topic' + idx(k, 5));
    if (t) {
      t.open = true;
      t.scrollIntoView({ block: 'start' });
    }
  }
  if (section === 'plan' && j === 'project') $('#project')?.scrollIntoView();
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
function ribbon(i, p) {
  const group = stageOf(i),
    u = allUnits[i];
  return `<div class="mast"><div><div class="eyebrow"><a class="stepTag" href="#${modulePath(i)}">${levels[group]} &nbsp;·&nbsp; Модуль ${num(i)} ${ico('right', 14)}</a>${st['pass' + i] ? '<span class="complete">✓ Пройден</span>' : ''}</div>
 <h1>${h(u.title)}</h1><p>${h(u.goal)}</p></div><img src="college.svg" width="442" height="200" alt=""></div>
 <nav class="journey" aria-label="Разделы модуля">${stages.map((t, j) => `<a href="#study/${i}/${j}" class="${j === p ? 'on' : ''}" ${j === p ? 'aria-current="step"' : ''}><span>${j + 1}</span>${t}</a>`).join('')}</nav>`;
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
 ${attempted ? `<div class="feedback ${ok ? 'good' : 'bad'}" role="status"><b>${ok ? 'Верно.' : 'Обратите внимание.'}</b> ${h(m.feedback[pick])}</div><div class="actions"><button class="flat" onclick="choose(${i})">${ico('repeat', 16)} Ответить заново</button>${ok ? go('study/' + i + '/1', 'К разбору') : ''}</div>` : ''}</div>`;
}
function choose(i, j) {
  if (Number.isInteger(j) && st['first' + i] === undefined) save('first' + i, j);
  save('choice' + i, j);
  $('#choose').outerHTML = interpret(i);
  $('#choose .options').children[j ?? 0].focus({ preventScroll: true });
  const f = $('#choose .feedback');
  if (f && f.getBoundingClientRect().bottom > innerHeight - 35) f.scrollIntoView({ block: 'center' });
  if (st['choice' + i] === meaning[i].key) $('#nextStep')?.setAttribute('hidden', '');
  else $('#nextStep')?.removeAttribute('hidden');
}
function intro(i) {
  const m = meaning[i];
  return `<article class="focus"><h2>${h(m.title)}</h2><p>${h(m.scene)}</p>${comparison(m)}${interpret(i)}${support(i)}</article>`;
}
function analysisView(i) {
  const m = meaning[i],
    u = allUnits[i],
    p = paths[i];
  return `<article class="focus"><h2>Как меняется смысл</h2>${comparison(m)}
 <p>${h(m.explain)}</p>${support(i)}
 ${disclosure('Почему другие варианты не подходят', m.options.map((op, j) => `<p><b>${j === m.key ? '✓ ' : ''}${h(op)}</b><br>${h(m.feedback[j])}</p>`).join(''))}
 ${i === 0 ? entry('language/0/0', 'Язык и смысл', 'Что меняет контекст разговора', 'quote') : ''}<div class="panel"><div class="eyebrow">Задача модуля</div><h3>${h(p.result)}</h3><p>${h(p.problem)}</p>${disclosure('Что пригодится для начала', list(p.prerequisites))}</div>
 <div class="bar"><h2>Пять тем для практики</h2></div>
 <p class="small">В каждом разделе есть объяснение, пример и задание. Откройте нужную тему, чтобы разобрать её по шагам.</p>
 ${u.topics.map(([t, th, en, q], j) => `<details class="topicBox" ${j === 0 ? 'open' : ''}><summary><span class="category">${strands[j]}</span>${h(t)}</summary><p>${h(th)}</p><div class="example">${pair([en, ''])}</div><p>${h(q)}</p>${note('M' + i + '-' + j, 'Ваш вариант')}${tick('topic' + i + '-' + j, 'Получилось без подсказки')}<div class="actions">${go(modulePath(i) + '/' + j, 'Четыре шага по теме', true)}${i < 8 ? go('lesson/' + i + '/' + [0, 1, 1, 2, 4][j], 'Подробный урок B1', true) : ''}</div></details>`).join('')}</article>`;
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
function practiceView(i) {
  const m = meaning[i],
    p = paths[i],
    k = 'A' + i;
  const seminar = stageOf(i) * 2 + (i % 8 >= 4 ? 1 : 0);
  return `<article class="focus"><h2>Сформулируйте ответ</h2><p>${h(m.transfer)}</p>
 ${note(k, 'Первая версия', 'Write your reply…')}
 ${modelBlock(k, m.model, m.criterion)}
 <div class="actions"><button class="flat" onclick="openCoach(${i},14,'${k}')">${ico('prompt')} Препромпт для разбора текста</button></div>
 <div class="bar"><h2>Скажите это вслух</h2></div><div class="panel"><p>${h(p.problem)}</p><b>${h(p.result)}</b></div>
 <p>Первый раз говорите в удобном темпе. Прослушайте себя. Во второй попытке уберите повторения и сохраните все важные условия.</p>
 ${recorder()}${disclosure('Сохранить тезисы для разговора', note('O' + i, 'План ответа'))}
 <div class="bar"><h3>Поработать ещё</h3></div>${i < 8 ? entry('lesson/' + i + '/3', 'Тренировка B1', lessons[i].title, 'note') : ''}
 ${entry('seminars/0/' + seminar, 'Семинар · ' + levels[stageOf(i)], seminars[seminar].title, 'seminar')}
 ${entry('cases/' + (stageOf(i) + 1), 'Разговоры · ' + levels[stageOf(i)], 'Сменить ситуацию и собеседника', 'chat')}</article>`;
}
function entry(path, caption, label, icon) {
  return `<a class="row related" href="#${path}">${ico(icon, 21)}<div class="space"><div class="small">${h(caption)}</div><strong>${h(label)}</strong></div>${ico('right')}</a>`;
}
function ready(i) {
  return (
    paths[i].checks.every((_, j) => st['check' + i + '-' + j]) &&
    !!(s('n:F' + i, '').trim() || st['oral' + i])
  );
}
function finish(i) {
  if (!ready(i)) {
    toast('Сохраните ответ или отметьте устную попытку, затем проверьте три критерия.');
    return;
  }
  save('pass' + i, true);
  save('memory' + i, { at: Date.now() + 86400000, step: 0 });
  sidebar();
  $('#finish').innerHTML = success(i);
  $('#finish').scrollIntoView({ block: 'center' });
}
function success(i) {
  return `<div class="panel" role="status"><h3>Модуль пройден</h3><p>${st['memory' + i] ? 'Следующее повторение — ' + formatReview(st['memory' + i].at) + '.' : 'Все повторения пройдены.'} Для проверки будет новая задача без образца.</p><div class="actions">${i % 8 === 7 ? go('plan/' + stageOf(i) + '/project', 'К проекту ступени') : go('study/' + (i + 1) + '/0', 'Следующий модуль')}<button class="flat" onclick="save('pass${i}',false);save('memory${i}');route()">Снять отметку</button></div></div>`;
}
function finalView(i) {
  const p = paths[i];
  return `<article class="focus"><h2>Новая ситуация</h2><p>${h(p.test)}</p>${note('F' + i, 'Самостоятельный ответ', 'Write without looking back…')}
 ${tick('oral' + i, 'Ответ прозвучал вслух')}${recorder()}
 <div class="bar"><h3>Проверьте результат</h3></div><p class="small">Сверьте свой ответ с каждым условием. Если не хватает детали, вернитесь к тексту и исправьте её. Проверка открытого ответа — ваша самооценка.</p>
 ${p.checks.map((v, j) => tick('check' + i + '-' + j, v)).join('')}
 <div class="actions"><button class="flat" onclick="openCoach(${i},14,'F${i}')">${ico('prompt')} Препромпт для обратной связи</button></div>
 <div id="finish" class="bar">${st['pass' + i] ? success(i) : `<button class="btn" onclick="finish(${i})">Завершить модуль ${ico('test')}</button>`}</div></article>`;
}
function workshop() {
  const i = unit,
    x = page;
  return (
    ribbon(i, x) +
    [intro, analysisView, practiceView, finalView][x](i) +
    `<div class="next focus" id="nextStep" ${x === 0 && st['choice' + i] === meaning[i].key ? 'hidden' : ''}>${x === 0 ? go(modulePath(i), 'План модуля', true) : go('study/' + i + '/' + (x - 1), 'Назад', true)}${x < 3 ? go('study/' + i + '/' + (x + 1), x === 0 ? 'К разбору' : stages[x + 1]) : go('plan/' + stageOf(i), 'К программе', true)}</div>`
  );
}

function plan() {
  const l = course[unit],
    id = unit * 8 + page,
    u = allUnits[id];
  if (subId === null)
    return (
      title(
        'B1 → C2',
        'Программа',
        'Начните с нужной ступени. Каждый модуль связывает пять тем с одной задачей, у каждой темы есть четыре шага для отработки.',
      ) +
      `<nav class="tabs levelTabs" aria-label="Ступень">${levels.map((a, i) => `<a href="#plan/${i}" class="${i === unit ? 'on' : ''}">${a}</a>`).join('')}</nav>
 <div class="bar"><h2>${h(l.title)}</h2><a class="flat" href="#plan/${unit}/project">К проекту ${ico('down', 16)}</a></div><p class="lead">${h(l.goal)}</p>
 <div class="syllabus">${l.units
   .map((x, j) => {
     let ix = unit * 8 + j;
     return `<div class="row"><a class="space flex" href="#plan/${unit}/${j}"><span class="indexNum">${st['pass' + ix] ? '✓' : num(ix)}</span><div><h3>${h(x.title)}</h3><div class="small">${h(x.goal)}</div></div></a><a href="#study/${ix}/0" class="inlineLink">${st['pass' + ix] ? 'Повторить' : 'Занятие'} ${ico('right', 17)}</a></div>`;
   })
   .join('')}</div>
 <div class="bar" id="project"><h2>Итоговый проект · ${l.level}</h2></div><article class="focus"><div class="panel">${h(l.project)}${list(l.criteria)}</div><div class="box"><span class="eyebrow">${projectInputs[unit][0]}</span><div class="en" lang="en">${h(projectInputs[unit][1])}</div><p>${h(projectInputs[unit][2])}</p>${recorder()}</div>${note('P' + unit, 'Работа над проектом')}
 <div class="actions"><button class="flat" onclick="openCoach(${unit * 8 + 7},3,'P${unit}')">${ico('prompt')} Препромпт проекта</button></div><div class="next">${go('seminars/' + (unit + 1), 'Семинары ' + l.level, true)}${unit < 4 ? go('plan/' + (unit + 1), 'Дальше · ' + levels[unit + 1]) : go('notes', 'К своим работам')}</div></article>`
    );
  const p = paths[id];
  return (
    `<a class="flat" href="#plan/${unit}">← Программа ${l.level}</a>` +
    title(l.level + ' · Модуль ' + num(id), h(u.title), h(u.goal)) +
    `<div class="focus"><div class="panel"><div class="eyebrow">Ситуация</div><p>${h(p.problem)}</p><h3>${h(p.result)}</h3>${disclosure('Проверьте, что уже знакомо', list(p.prerequisites))}<div class="actions">${go('study/' + id + '/0', 'Перейти к занятию')}${id < 8 ? go('lesson/' + id + '/0', 'Основы B1', true) : ''}</div></div>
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
 <div class="next">${go('study/' + id + '/1', 'К разбору', true)}${go('study/' + id + '/2', 'Практика')}</div></div>`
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
  return `<h2>Ситуации из пройденных модулей</h2>${now.map(revisit).join('') || '<p class="small">Сейчас нет заданий на повторение. После завершения модуля здесь появится новая ситуация. Первый возврат через сутки, дальше через 3 и 7 дней после удачных попыток.</p>'}
 ${planned.length ? disclosure('Запланировано · ' + planned.length, planned.map(([u, i, t]) => `<div class="row"><a class="space" href="#study/${i}/0">${h(u.title)}</a><small>${formatReview(t.at)}</small></div>`).join('')) : ''}`;
}
function baseEntries(add) {
  listening.forEach((v, i) => add('B' + i, v.title + ' · аудирование', 'lesson/' + i + '/2'));
  readingsOfLanguage.forEach((v, i) => add('J' + i, v.title, 'language/0/' + i));
  for (let i = 0; i < allUnits.length; i++) {
    const name = allUnits[i].title;
    for (const [k, t, p] of [
      ['A', 'практика', 2],
      ['O', 'тезисы', 2],
      ['F', 'итог', 3],
    ])
      add(k + i, name + ' · ' + t, 'study/' + i + '/' + p);
    add('A' + i + 'b', name + ' · редакция', 'study/' + i + '/2');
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
  if (k.startsWith('F'))
    text += '\nИтоговое задание — ' + p.test + '\nПроверь по пунктам\n' + p.checks.join('\n');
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
      'Восстановите фразу по смыслу. Используйте её в своей ситуации, прежде чем открывать подсказку.',
    ) +
    `<div class="focus">${memoryPanel()}${pastAttempts()}<div class="bar"><h2>Слова из занятий</h2></div>
 <div class="panel"><div class="eyebrow">Доступно сейчас · ${active.length}</div>${x ? `<div class="word">${h(x.b)}</div><button class="btn" id="reveal" onclick="this.hidden=true;$('#flip').hidden=false">Показать ответ</button><div id="flip" hidden><div class="pair">${sound(x.a)}<div class="en" lang="en">${h(x.a)}</div></div><a class="flat" href="#${x.seminar === undefined ? 'lesson/' + x.i + '/1' : 'seminars/0/' + x.seminar}">Вернуться к тексту →</a><div class="actions"><button class="btn light" onclick="rate('${x.k}',false)">Ещё раз</button><button class="btn" onclick="rate('${x.k}',true)">Получилось</button></div></div>` : `<h3>На сегодня всё</h3>${later.length ? 'Следующее повторение — ' + formatReview(Math.min(...later.map((v) => st[v.k].at))) : ''}`}</div>
 <p class="small">Новые слова появляются после чтения урока или семинара. Интервалы после удачных попыток — 1, 3, 7, 14 и 30 дней. Сложные выражения вернутся через 10 минут.</p>
 ${disclosure('Словарь всех занятий', lessons.map((l, i) => '<h3 style="margin-top:24px">' + num(i) + ' · ' + h(l.title) + '</h3><div class="example">' + l.glossary.map(pair).join('') + '</div>').join('') + seminars.map((v, i) => '<h3 style="margin-top:24px">Семинар ' + num(i) + ' · ' + h(v.title) + '</h3><div class="example">' + v.phrases.map(pair).join('') + '</div>').join(''))}
 <div class="bar"><h2>Работа над ошибками · ${bad.length}</h2></div>${bad.length ? bad.map(([type, i, j]) => `<div class="bar"><a class="flat" href="#lesson/${i}/${type === 'd' ? 3 : j === 0 ? 1 : j === 4 ? 2 : 3}">Урок ${num(i)} · ${areas[i]} →</a><button class="flat" onclick="save('err${type}${i}-${j}',false);route()">Убрать из повторения</button></div>${type === 'q' ? quiz(i, j) : drill(i, j)}`).join('') : '<p>Здесь появятся задания из основ B1, в которых вы ошиблись.</p>'}
 ${disclosure('Что вызвало трудности с первого раза', meaning.map((m, i) => (st['first' + i] !== undefined && st['first' + i] !== m.key ? entry('study/' + i + '/0', 'Модуль ' + num(i), m.title, 'repeat') : '')).join('') || 'Пока таких ситуаций нет. Вы увидите их здесь после первой попытки.')}</div>`
  );
}
const references = [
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
      'Цель — свободно говорить и писать в знакомых и незнакомых обстоятельствах. Для академического английского добавляются работа с доказательствами, жанрами, чужим голосом и собственной позицией.',
    ) +
    `<div class="focus"><section><h2>Первый шаг</h2><p>Если трудно строить фразы, начните с одной ситуации. Прочитайте обе реплики, прослушайте их и решите, какое действие можно предпринять на основании каждой из них. После попытки прочитайте разбор.</p>
 <div class="actions">${go('study/0/0', 'Первый модуль')}${go('test', 'Диагностика', true)}</div></section>
 <section><h2>Один модуль за несколько подходов</h2><ol>
 <li><b>Определите смысл.</b> Когда собеседник говорит <i lang="en">I check the prices</i>, что теперь известно? Получили ли вы подтверждение, что он вправе утвердить цены?</li>
 <li><b>Найдите языковую опору.</b> В разборе пять тем. Можно отдельно изучить форму глагола, роль ударения или выбор слов. Если трудно, вернитесь к восьми подробным урокам в «Основах B1».</li>
 <li><b>Проверьте себя в речи.</b> Напишите ответ, сравните с образцом, отредактируйте. Повторите вслух без текста. Тренируйте беглость на уже понятном материале.</li>
 <li><b>Смените условия.</b> В разделе «Итог» решите новую задачу и сверьтесь с критериями. Через день проверьте себя в «Повторении». Если уверенности нет, дайте себе ещё одну попытку.</li>
 </ol></section>
 <section><h2>Что даёт второй язык</h2><p>Попробуйте объяснить одну идею по-русски и по-английски. Где пришлось назвать действующее лицо, точнее указать время или отделить просьбу от требования? Сравнивайте версии по тому, что в них узнаёт адресат. Можно начать со знакомого языка, чтобы сохранить сложность мысли, и постепенно сокращать эту опору.</p><div class="actions">${go('language', 'Язык и смысл', true)}${ext('https://www.coe.int/en/web/common-european-framework-reference-languages/plurilingualism-and-pluriculturalism', 'Council of Europe · Plurilingualism')}</div></section>
 <section><h2>Как развивать кругозор</h2><p>Раз в несколько занятий берите семинар. Сопоставьте два текста, обоснуйте ответ, затем проверьте его по первоисточнику. Для длительного чтения выберите книгу, с которой удаётся следить за мыслью без постоянного перевода. Читайте главами. После каждой запишите вопрос, который хочется обсудить.</p>
 <div class="actions">${go('seminars', 'Семинары', true)}${go('library', 'Книги и лекции', true)}</div></section>
 <section><h2>Когда переходить дальше</h2><p>В конце каждой ступени выполните проект. Покажите работу человеку, который не знает условия задачи. Может ли он точно сказать, что вы предлагаете, чем это обосновываете и где кончается уверенность? Если нет, вернитесь к соответствующей теме и повторите её с другим материалом.</p>
 <p>B1+ — промежуточная ступень курса. Самопроверка подсказывает следующий шаг. Для независимой оценки разговорной речи, произношения и академических работ нужен внешний разбор.</p></section>
 <section><h2>Как углубить тему</h2><p>В программе откройте модуль и одну из пяти тем. В каждой четыре конкретных шага. Кнопка рядом с шагом собирает инструкцию для занятия в чате. Её можно отредактировать и скопировать. При необходимости уберите личные сведения. Отправка вручную.</p></section>
 <section><h2>Методика и источники</h2>${references.map(([t, a, url, v]) => disclosure(h(t), '<p>' + h(v) + '</p>' + ext(url, a))).join('')}</section>
 <section><h2>Что хранится в браузере</h2><p>Черновики, отметки и даты повторения сохраняются в браузере на этом устройстве. В «Тетради» доступна резервная копия. Голосовую запись можно прослушать до смены страницы. Озвучка примеров выполняется голосовым сервисом браузера, исходные лекции доступны по ссылкам в библиотеке.</p></section></div>`
  );
}
