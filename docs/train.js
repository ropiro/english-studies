'use strict';
// A single practice surface. Retries run against a snapshot, so a correct
// answer can leave the queue without skipping the following question.
let exerciseCursor = 0,
  reviewList = [],
  reviewIndex = 0,
  reviewing = false,
  retryResult = null;
function wrongIds() {
  return Object.keys(st)
    .filter((k) => /^item\d+-\d-\d+$/.test(k) && st[k].retry)
    .map((k) => k.slice(4).split('-').map(Number));
}
function firstOpen(i, t) {
  const a = books()[t][i].items;
  const j = a.findIndex((v, n) => !st[idFor(i, t, n)]?.ok);
  return j < 0 ? 0 : j;
}
const posKey = (i, t) => 'pos' + i + '-' + t;
function placeIn(i, t) {
  return smallNum(s(posKey(i, t), firstOpen(i, t)), books()[t][i].items.length);
}
function standard(v, t) {
  let a = v
    .normalize('NFC')
    .trim()
    .replace(/[\u2018\u2019\u02bc]/g, "'")
    .replace(/[\u2010\u2011]/g, '-')
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/\s+/g, ' ');
  if (t !== 1) a = a.toLowerCase();
  if (['ø', '∅', '-', 'нет', 'zero', '0'].includes(a.toLowerCase()) && t === 0) a = 'ø';
  return a;
}
function matchKey(value, key, t) {
  return key.split('|').some((w) => standard(w, t) === standard(value, t));
}
function parseItem(i, t, j) {
  const [name, raw, key, why] = itemAt(i, t, j);
  let opts = [],
    q = raw,
    clue = '';
  const m = raw.match(/\[([^\[\]]+\/[^\[\]]+)\]/) || raw.match(/\(([^()]+\/[^()]+)\)/);
  if (m) {
    const parts = t < 2 ? m[1].split(/,\s*/) : [m[1]];
    const choices = parts.find((x) => x.includes('/'));
    const a = choices.split('/').map((x) => x.trim());
    if (
      a.some((x) => matchKey(x, key, t)) &&
      a.length >= 2 &&
      a.filter((x) => matchKey(x, key, t)).length === 1
    ) {
      clue = parts.filter((x) => x !== choices).join(', ');
      opts = a;
      q = raw
        .replace(m[0], '')
        .replace(/ +([.,?!])/g, '$1')
        .replace(/  +/g, ' ')
        .trim();
    }
  }
  const hint = q.match(/\s*\(([^()]+)\)\s*$/);
  if (hint && !hint[1].includes('___')) {
    clue = hint[1];
    q = q.slice(0, hint.index).trim();
  }
  // Only offer multiple choice for controlled contrasts with one applicable key.
  if (!opts.length && t === 0) {
    const correct = key.split('|')[0];
    const forms = [
      ['am', 'is', 'are'],
      ['has', 'have'],
      ['was', 'were'],
      ['a', 'an', 'the', 'Ø'],
      ['do', 'does', 'did'],
      ['had been', 'has been', 'have been'],
      ['is not', 'am not', 'are not'],
    ];
    const g = forms.find(
      (b) => b.some((x) => matchKey(x, key, t)) && b.filter((x) => matchKey(x, key, t)).length === 1,
    );
    if (g && (/^(be|have|do|артикл|article|a\/an|the|is\/are)/i.test(clue) || i === 4))
      opts = g.map((x) =>
        /^[A-Z]/.test(correct) && correct !== 'Ø' ? x[0].toUpperCase() + x.slice(1) : x,
      );
    if (i === 0 && ['review', 'checks', 'publishes', 'approves'].includes(correct))
      opts = {
        review: ['reviews', 'review'],
        checks: ['check', 'checks'],
        publishes: ['publishes', 'publish', 'publishs'],
        approves: ['approve', 'approves'],
      }[correct];
  }
  if (!opts.length && t === 1 && i === 0) {
    const a = key.split('|')[0];
    if (a.includes("'") || a.includes('’')) opts = [a, a.replace(/['’]/g, '')];
    if (a === 'I') opts = ['i', 'I'];
    if (j % 2) opts.reverse();
  }
  // Keep the order stable within a question without a recurring answer position.
  if (t === 1 && i === 7 && !opts.length) opts = [clue, clue + ','];
  if (t === 1 && i === 6 && j === 10) opts = ['Whose', 'Who’s'];
  if (opts.length > 1 && !(t === 0 && i === 0 && j < 3)) {
    let seed = Array.from(q).reduce((a, c) => Math.imul(a ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
    for (let p = opts.length - 1; p > 0; p--) {
      let x = (seed >>> 8) % (p + 1);
      [opts[p], opts[x]] = [opts[x], opts[p]];
      seed = Math.imul(seed, 48271) >>> 0;
    }
  }
  if (t === 0 && q.startsWith('___')) opts = opts.map((x) => x[0].toUpperCase() + x.slice(1));
  if (i < 8) {
    const hints = {
      'spaced with full stops': 'через пробел, с точками',
      'list + punctuation': 'list и нужный знак препинания',
      'every day': 'каждый день',
      usually: 'обычно',
      past: 'прошедшее время',
      'ordinary plural': 'обычная форма множественного числа',
      'full negative of can, one word': 'полное отрицание can, одно слово',
      'expand mustn’t': 'напишите mustn’t полностью',
      'in progress': 'сейчас в процессе',
      'temporary arrangement': 'временный порядок',
      'ongoing discussion': 'обсуждаем сейчас',
      'ongoing trend': 'продолжающееся изменение',
      routine: 'привычка',
      opinion: 'мнение',
      negative: 'отрицание',
      now: 'сейчас',
    };
    clue = clue
      .split(', ')
      .map((v) => hints[v] || v)
      .join(', ');
  }
  if (t === 1 && clue.startsWith('shorten ')) clue = 'Сократите ' + clue.slice(8);
  return { name, q, opts, clue, key, why };
}
function completedLine(q, x) {
  return q
    .replace(/\s*___/, (m) => (x === 'Ø' || x === '∅' ? '' : (/^['’]/.test(x) ? '' : m.slice(0, -3)) + x))
    .replace(/ {2,}/g, ' ')
    .trim()
    .replace(/^[a-z]/, (c) => (x === 'Ø' ? c.toUpperCase() : c));
}
const activeSet = () => (reviewing ? reviewList[reviewIndex] : [unit, page, placeIn(unit, page)]);
function trackDots(i, t, j) {
  const a = books()[t][i].items;
  return `<nav class="stepDots" aria-label="Задания">${a
    .map(([name], n) => {
      let old = st[idFor(i, t, n)];
      const label = old?.ok ? 'решено' : old?.retry ? 'к повторению' : '';
      return `<button type="button" class="${n === j ? 'here ' : ''}${old?.ok ? 'solved' : old?.retry ? 'missed' : ''}" ${n === j ? 'aria-current="true"' : ''} aria-label="${n + 1}. ${h(name)} ${label}" title="${h(name)}" onclick="switchItem(${n})">${n + 1}</button>`;
    })
    .join('')}</nav>`;
}
function exercise() {
  const [i, t, j] = activeSet(),
    a = books()[t][i],
    k = idFor(i, t, j);
  const { name, q, opts, clue, key, why } = parseItem(i, t, j);
  const res = reviewing ? retryResult || {} : s(k, {});
  const val = res.value || '',
    canChoose = opts.length > 0,
    dictating = t === 2 && !!st.listenMode,
    typing = dictating || !canChoose || s('typeMode', false);
  const used = !!res.checked || res.shown,
    right = res.checked && matchKey(val, key, t),
    reveal = res.shown || right || (res.picked && res.checked);
  const answer = key.split('|').find((x) => right && matchKey(val, x, t)) || key.split('|')[0],
    sentence = completedLine(q, answer);
  const [left, rest] = q.split('___');
  const [counter, len] = reviewing ? [reviewIndex, reviewList.length] : [j, a.items.length];
  const end = counter === len - 1;
  const nextLabel = end ? (reviewing ? 'К повторению' : trackNames[t + 1]) : 'Дальше';
  const answerOptions = opts
    .map(
      (op, n) =>
        `<button type="button" class="pick ${reveal && matchKey(op, key, t) ? 'yes' : used && !right && val === op ? 'no' : ''}" onclick="evaluatePick(${n})" ${reveal ? 'disabled' : ''}><span>${n + 1}</span>${h(op)}</button>`,
    )
    .join('');
  return `<div class="exerciseHead"><span class="overline">${reviewing ? 'Повторение' : 'Практика'} · ${counter + 1} из ${len}</span>
 <span class="modes">${canChoose && !dictating ? `<button type="button" class="mode" onclick="toggleMode()">${typing ? 'Выбрать вариант' : 'Ввести самому'}</button>` : ''}
 ${t === 2 ? `<button type="button" class="mode" onclick="toggleListening()">${dictating ? 'Обычный режим' : 'На слух'}</button>` : ''}</span></div>
 <div class="exerciseBody"><h3>${reveal ? h(name) : dictating ? 'Послушайте и впишите пропуск' : t === 1 ? ([7, 37].includes(i) ? 'Проверьте регистр и знаки препинания' : 'Восстановите написание') : t === 3 ? 'Какая формулировка точнее?' : t === 2 ? 'Дополните фразу' : typing ? 'Впишите пропущенную часть' : 'Выберите подходящую форму'}</h3>
 ${dictating && !reveal ? `<div class="audioOptions">${sound(sentence, 'Слушать')}${sound(sentence, 'Медленно', 0.74)}</div>` : ''}
 <div class="stem" lang="en">${reveal ? `<span>${h(sentence)}</span>${sound(sentence)}` : `<span>${h(left)}<span class="gapWord" aria-label="пропуск">___</span>${h(rest)}</span>`}</div>
 ${clue && !reveal ? `<div class="clue">${h(clue)}</div>` : ''}
 ${
   !typing
     ? `<div class="picks">${answerOptions}</div>`
     : !reveal
       ? `<form id="typeAnswer" onsubmit="event.preventDefault();evaluateItem(this.elements.answer.value)"><div class="inputLine"><input name="answer" aria-label="Ответ на английском" lang="en" autocomplete="off" spellcheck="false" autocorrect="off" autocapitalize="off" enterkeyhint="done" value="${h(val)}" oninput="draftItem(this.value)" required maxlength="320" placeholder="${t === 1 ? 'С учётом регистра' : 'Ваш вариант'}"><button class="btn" type="submit">Проверить</button></div>${
           t === 1 && keypad(i)
             ? `<div class="marks">${keypad(i)
                 .map(
                   (mark, j) => `<button type="button" onclick="insertMark(${i},${j})">${mark}</button>`,
                 )
                 .join('')}</div>`
             : ''
         }</form>
 ${key.includes('Ø') || opts.includes('Ø') ? '<button class="flat" onclick="evaluateItem(\'Ø\')">Ø · оставить пустым</button>' : ''}`
       : ''
 }
 <div id="response" aria-live="polite">${
   used
     ? `<div class="feedback ${right ? 'good' : res.shown ? '' : 'bad'}">
 <b>${right ? 'Верно.' : res.shown ? 'Вариант ответа — ' + h(key.split('|').join(' / ')) + '.' : res.picked ? 'Подходит «' + h(answer) + '».' : 'Пока не совпало.'}</b>
 ${reveal ? h(why) : !typing ? 'Попробуйте другой вариант или откройте разбор.' : t === 1 && norm(val) === norm(answer) ? 'Проверьте заглавные и строчные буквы.' : t === 1 && val.replace(/[^A-Za-z0-9]/g, '') === answer.replace(/[^A-Za-z0-9]/g, '') ? 'Проверьте пробел, апостроф или знак препинания.' : 'Проверьте форму и вводите только пропущенную часть.'}
 ${res.picked && !right && !res.shown ? '<div class="variants">Ваш выбор — ' + h(val) + '. Пример сохранён для повторения.</div>' : ''}
 ${right && key.includes('|') ? `<div class="variants">Засчитываются · ${h(key.split('|').join(' / '))}</div>` : ''}</div>`
     : ''
 }</div>
 <div class="trainingActions">
 ${!reveal ? `<button type="button" class="flat" onclick="revealItem()">Ответ и разбор</button>` : `<button class="flat" onclick="againItem()">${ico('repeat', 16)} Ещё раз</button>`}
 ${!reveal ? '<button class="flat" type="button" onclick="skipItem()">Отложить</button>' : `<button type="button" id="advance" class="btn" onclick="nextItem()">${nextLabel} ${ico('right', 17)}</button>`}
 </div></div>
 ${reviewing ? `<a class="flat retryBack" href="#${at(i, t)}">Открыть правило · ${h(a.title)}</a>` : trackDots(i, t, j)}`;
}
function drawExercise(align = false, keyboard = false) {
  const el = $('#practice');
  if (!el) return;
  el.innerHTML = exercise();
  const b = $('#advance');
  if (b) b.focus({ preventScroll: true });
  else if (keyboard) $('#typeAnswer input')?.focus({ preventScroll: true });
  if (align) {
    const r = el.getBoundingClientRect();
    if (r.top < (innerWidth <= 900 ? 70 : 12) || r.bottom > innerHeight - 12)
      el.scrollIntoView({ block: 'start' });
  }
  const total = $('#trackCount');
  if (total) total.innerText = solved(unit, page) + ' / ' + books()[page][unit].items.length;
  const full = $('#unitCount');
  if (full) full.innerText = totalSolved(unit) + ' / ' + totalIn(unit);
  if (!reviewing) updateItems();
  sidebar();
}
function keypad(i) {
  if (
    [
      0, 1, 6, 8, 11, 14, 18, 19, 21, 23, 24, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39,
    ].includes(i)
  )
    return ["'", ',', '-', '–', ':', ';', '“', '”'];
}
function insertMark(i, j) {
  const input = $('#typeAnswer input');
  input.setRangeText(keypad(i)[j], input.selectionStart, input.selectionEnd, 'end');
  draftItem(input.value);
  input.focus({ preventScroll: true });
}
function draftItem(val) {
  const k = idFor(...activeSet());
  if (reviewing) retryResult = { value: val };
  else save(k, { ...s(k, {}), value: val, checked: false });
  const q = $('#response');
  if (q) q.innerHTML = '';
}
function evaluatePick(n) {
  const [i, t, j] = activeSet();
  evaluateItem(parseItem(i, t, j).opts[n], true);
}
function evaluateItem(v, picked = false) {
  if (!v?.trim()) {
    toast('Введите ответ или откройте разбор.');
    return;
  }
  const [i, t, j] = activeSet(),
    k = idFor(i, t, j),
    old = s(k, {});
  const ok = matchKey(v, itemAt(i, t, j)[2], t);
  const state = { value: v.trim(), ok, picked, checked: true, retry: !ok || (!reviewing && !!old.retry) };
  if (reviewing) retryResult = state;
  save(k, state);
  if (ok && !st['cycle' + i] && !st['memory' + i]) {
    save('cycle' + i, true);
    save('memory' + i, { at: Date.now() + 86400000, step: 0 });
  }
  drawExercise(true, !ok);
  if (!ok) $('#typeAnswer input')?.select();
}
function revealItem() {
  const k = idFor(...activeSet()),
    state = { ...(reviewing ? retryResult : s(k, {})), shown: true, retry: true };
  if (reviewing) {
    retryResult = state;
    save(k, { ...s(k, {}), retry: true });
  } else save(k, state);
  drawExercise(true);
}
function againItem() {
  const k = idFor(...activeSet());
  if (reviewing) retryResult = null;
  else save(k, { ok: !!st[k]?.ok, retry: !!st[k]?.retry });
  drawExercise(true, true);
}
function skipItem() {
  const k = idFor(...activeSet());
  save(k, { ...s(k, {}), retry: true });
  nextItem();
}
function switchItem(n) {
  stopSpeech();
  if (!reviewing) {
    save(posKey(unit, page), n);
    if (/^#learn\/\d+\/\d+\/\d+$/.test(location.hash))
      history.replaceState(null, '', '#' + at(unit, page) + '/' + n);
  }
  retryResult = null;
  drawExercise(true);
}
function nextItem() {
  if (reviewing) {
    retryResult = null;
    if (++reviewIndex >= reviewList.length) {
      location.hash = 'review';
      return;
    }
    drawExercise(true);
    return;
  }
  const next = placeIn(unit, page) + 1;
  if (next >= books()[page][unit].items.length) {
    location.hash = at(unit, page + 1);
    return;
  }
  switchItem(next);
}
function toggleListening() {
  stopSpeech();
  save('listenMode', !st.listenMode);
  drawExercise(true);
}
function toggleMode() {
  save('typeMode', !st.typeMode);
  drawExercise(true, true);
}
function retryView() {
  reviewList = wrongIds();
  reviewIndex = 0;
  if (subId !== null) {
    const n = reviewList.findIndex(([i, t, j]) => i === unit && t === page && j === exerciseCursor);
    if (n > 0) reviewList.unshift(reviewList.splice(n, 1)[0]);
  }
  if (!reviewList.length)
    return title('Практика', 'Отложенных заданий нет') + go(storedReader(), 'К уроку');
  reviewing = true;
  retryResult = null;
  return (
    backToBook() +
    title(
      'Повторение',
      'Работа над ошибками',
      'Здесь только те примеры, где были ошибки, подсказки или пропуски. Верный ответ убирает пример из очереди.',
    ) +
    `<div class="focus"><section id="practice">${exercise()}</section>${go('review', 'Все повторения', true)}</div>`
  );
}
function retryBlock() {
  const ids = wrongIds();
  if (!ids.length) return '<p class="small">Ошибки и отложенные примеры попадут сюда автоматически.</p>';
  return `<div class="panel"><h2>Вернуться к трудным местам</h2>${go('retry', 'Повторить · ' + ids.length)}
 ${disclosure('Выбрать пример', ids.map(([i, t, j]) => entry('retry/' + i + '/' + t + '/' + j, trackNames[t] + ' · ' + num(i), itemAt(i, t, j)[0], 'repeat')).join(''))}</div>`;
}
if (typeof document !== 'undefined')
  document.addEventListener('keydown', (e) => {
    if (
      e.ctrlKey ||
      e.altKey ||
      e.metaKey ||
      e.repeat ||
      modal.open ||
      document.body.classList.contains('open') ||
      /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)
    )
      return;
    const box = $('#practice');
    if (!box) return;
    const r = box.getBoundingClientRect();
    if (r.bottom < 80 || r.top > innerHeight * 0.87) return;
    if (/^[1-5]$/.test(e.key)) {
      const b = box.querySelectorAll('.pick')[+e.key - 1];
      if (b && !b.disabled) {
        e.preventDefault();
        b.click();
      }
    }
  });

// Sentence editing is optional and independent of the gap exercises.
function editErrors() {
  return editing.map((_, i) => i).filter((i) => st['fix' + i]);
}
function editQueue() {
  const ids = editErrors();
  return ids.length
    ? '<div class="panel"><h2>Правка текста</h2>' +
        ids.map((i) => entry('edit/' + i + '/1', 'Урок ' + num(i), editing[i][0], 'note')).join('') +
        '</div>'
    : '';
}
function editView() {
  const i = unit,
    [name, brief, phrases, idx, correction, why] = editing[i];
  const path = at(i, unitTrack(i)),
    review = page === 1;
  return (
    `<a class="returnLink" href="#${review ? 'review' : path}">← ${review ? 'К повторению' : 'К уроку ' + num(i) + ' · ' + h(allUnits[i].title)}</a>` +
    title('Редактура · ' + levels[stageOf(i)] + ' · Урок ' + num(i), h(name)) +
    `<div class="focus editingTask"><p>${h(brief)}</p><p class="small">Выберите предложение, которое нужно изменить.</p><div id="editing">${editOptions(i, review ? undefined : st['edited' + i])}</div>
 <div class="turns">${go(path, 'К уроку ' + num(i), true)}${review ? go('review', 'К повторению') : i < 39 ? go('edit/' + (i + 1), 'Следующий текст') : go('plan/4', 'К программе')}</div>
 ${disclosure('Другие тексты для правки', editing.map(([title], n) => entry('edit/' + n, levels[stageOf(n)] + ' · ' + num(n), title, 'note')).join(''))}</div>`
  );
}
function editOptions(i, selected) {
  const [name, brief, phrases, idx, correction, why] = editing[i];
  const shown = Number.isInteger(selected),
    right = selected === idx;
  return (
    phrases
      .map(
        (text, j) =>
          `<button type="button" class="editLine ${shown && j === idx ? 'repair' : j === selected ? 'offTarget' : ''}" onclick="chooseEdit(${i},${j})" ${shown ? 'disabled' : ''}><span>${num(j)}</span><span lang="en">${h(text)}</span></button>`,
      )
      .join('') +
    `<div role="status">${
      shown
        ? `<div class="feedback ${right ? 'good' : 'bad'}"><b>${right ? 'Верно.' : 'Правка нужна в предложении ' + (idx + 1) + '.'}</b> ${h(why)}</div>
 <div class="contrast"><span class="overline">После правки</span><p lang="en">${phrases.map((v, j) => (j === idx ? '<strong>' + h(correction) + '</strong>' : h(v))).join(' ')}</p>
 <div class="actions">${sound(phrases.map((v, j) => (j === idx ? correction : v)).join(' '), 'Слушать текст')}<button class="flat" onclick="chooseEdit(${i})">Ещё раз</button></div></div>`
        : ''
    }</div>`
  );
}
function chooseEdit(i, j) {
  stopSpeech();
  save('edited' + i, j);
  if (Number.isInteger(j)) save('fix' + i, j !== editing[i][3]);
  const box = $('#editing');
  box.innerHTML = editOptions(i, j);
  sidebar();
  const out = box.querySelector('.feedback');
  if (out && out.getBoundingClientRect().bottom > innerHeight - 60)
    out.scrollIntoView({ block: 'center' });
  if (!out) box.querySelector('button').focus();
}
