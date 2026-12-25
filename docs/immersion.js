'use strict';
// A lesson keeps one source available at each stage. The first three
// routes correspond to gist, evidence, and inference.
const scenes = [openingScene, ...scenes1, ...scenes2, ...scenes3];
const readAt = (i, step = 0, line) =>
  'read/' + i + '/' + step + (step === 3 && Number.isInteger(line) ? '/' + line : '');
const comprehension = ['Главная мысль', 'Детали', 'Между строк'];
const readKey = (i, j) => 'readPick' + i + '-' + j;
const savedPhraseKey = (i, n) => 'savedLine' + i + '-' + n;
const stageName = ['Понять', 'Разобрать', 'Сравнить', 'Ответить'];
const stageNum = [0, 3, 4, 5];
const lastReading = (i) => s('textPage' + i, readAt(i));
const readCount = (i) => scenes[i].questions.filter((q, j) => st[readKey(i, j)] === q[2]).length;
const passage = (i) =>
  scenes[i].lines.map(([en, , , , speaker]) => (speaker ? speaker + ' — ' : '') + en).join('\n\n');
const textScore = (i) =>
  `<span class="scoreLabel" id="readingScore">По тексту · ${readCount(i)} / 3</span>`;
let lineNow = 0,
  simpleMode = false,
  invisibleText = false,
  readingToken = 0;
function readState(k, v) {
  if (/^readPick([0-9]|[1-3][0-9])-[0-2]$/.test(k)) return [0, 1, 2].includes(v);
  if (/^savedLine([0-9]|[1-3][0-9])-[0-8]$/.test(k)) {
    const [a, b] = k.slice(9).split('-').map(Number);
    return !!scenes[a]?.lines[b] && typeof v === 'boolean';
  }
  if (k === 'readRate') return [0.75, 0.9, 1, 1.1].includes(v);
  if (k === 'edition4') return typeof v === 'boolean';
  if (k === 'reader' || /^textPage([0-9]|[1-3][0-9])$/.test(k)) {
    const m = typeof v === 'string' && v.match(/^read\/([0-9]|[1-3][0-9])\/([0-6])(?:\/([0-8]))?$/);
    return (
      !!m &&
      (k === 'reader' || k === 'textPage' + m[1]) &&
      (m[3] === undefined || (m[2] === '3' && !!scenes[+m[1]].lines[+m[3]]))
    );
  }
  return false;
}
function lineWithMark(line, focus = true) {
  const [en, , quote] = line,
    start = en.indexOf(quote);
  if (!focus || start < 0) return h(en);
  return h(en.slice(0, start)) + '<mark>' + h(quote) + '</mark>' + h(en.slice(start + quote.length));
}
function soundLine(n) {
  return `<button type="button" class="ear" aria-label="Слушать фрагмент ${n + 1}" onclick="playPassage(${n},true)" data-voice="${n}">${ico('sound', 17)}</button>`;
}
function stageLinks(i, p) {
  return `<nav class="stages" aria-label="Работа с текстом">${stageNum.map((n, j) => `<a href="#${readAt(i, n)}" ${(p <= 2 ? 0 : p === 6 ? 3 : p) === n ? 'class="activeStage" aria-current="step"' : ''}>${stageName[j]}</a>`).join('')}</nav>`;
}
function textHeader(i, p) {
  const v = scenes[i];
  return `<div class="lessonHeading"><div class="overline"><a href="#plan/${stageOf(i)}">${levels[stageOf(i)]}</a> <span> / </span> Урок ${num(i)} <span> / </span><span class="unitTitle">${h(allUnits[i].title)}</span></div>${textScore(i)}</div>${learningTabs(i, 5)}
 <div class="readLayout">
 <section class="primary">
 <div class="formatLine">${ico(v.lines[0][4] ? 'chat' : 'book', 17)} ${h(v.genre)}<span>·</span>${words(v.lines.map((a) => a[0]).join(' '))} ${wordLabel(words(v.lines.map((a) => a[0]).join(' ')))}</div>
 <h1 lang="en">${h(v.title)}</h1>
 <p class="brief">${h(v.brief)}</p>
 <div id="audioStrip">
 <button class="listenBtn" id="playAll" onclick="playPassage()" type="button">${playShape()}<span>Слушать</span></button>
 <label><select aria-label="Скорость речи" class="pace" onchange="setReadSpeed(this.value)">${[0.75, 0.9, 1, 1.1].map((n) => `<option value="${n}" ${s('readRate', 1) === n ? 'selected' : ''}>${n}×</option>`).join('')}</select></label>
 <label><select aria-label="Произношение" onchange="stopSpeech();save('lang',this.value)"><option value="en-GB">UK</option><option value="en-US" ${st.lang === 'en-US' ? 'selected' : ''}>US</option></select></label>
 <button type="button" id="hideRead" class="quiet" onclick="switchText()">Скрыть текст</button>
 </div>
 <div class="readOptions"><div class="readTip" id="readTip">Нажмите на ${v.lines[0][4] ? 'реплику' : 'абзац'} для перевода и разбора.</div>
 <button class="quiet roleStart" onclick="rehearse()">${ico('head', 16)} ${partsFor(i).length > 1 ? 'По ролям' : 'Пересказ на слух'}</button>
 <button class="quiet" id="backToTasks" onclick="cleanText()">Вернуть задания</button></div>
 <div id="passageZone">${textLines(i, p)}</div>
 <div class="readerTools"><button class="quiet" onclick="cleanText()" id="cleanText">${ico('book', 16)} Только текст</button><button class="quiet" onclick="passagePrompt()">${ico('prompt', 16)} Препромпт</button></div>
 <div class="moreRead">${readingFoot(i)}</div>
 </section>`;
}
function wordLabel(n) {
  if (n % 100 > 10 && n % 100 < 15) return 'слов';
  return n % 10 === 1 ? 'слово' : n % 10 > 1 && n % 10 < 5 ? 'слова' : 'слов';
}
function playShape() {
  return '<svg fill="currentColor" aria-hidden="true" width="15" height="15" viewBox="0 0 16 16"><path d="M3 1L15 8L3 15Z"/></svg>';
}
function endReadAudio() {
  readingToken++;
  document.querySelectorAll('.isSpeaking').forEach((el) => el.classList.remove('isSpeaking'));
  const again = $('#listenAgain span');
  if (again) again.textContent = 'Слушать';
  const play = $('#playAll');
  if (play) {
    play.innerHTML = playShape() + '<span>Слушать</span>';
    play.removeAttribute('data-playing');
  }
  const offset = $('#hearIndex');
  if (offset) offset.textContent = '';
}
function setReadSpeed(v) {
  stopSpeech();
  save('readRate', Number(v));
}
function playPassage(n = 0, single = false) {
  const play = $('#playAll'),
    was = play.dataset.playing;
  stopSpeech();
  if (was === (single ? String(n) : 'all') || (!single && was)) return;
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
    playbackNotice('На устройстве нет озвучки. Откройте текст и попробуйте повторить фразу.');
    if (invisibleText) switchText();
    return;
  }
  const again = $('#listenAgain span');
  if (again && modal.open) again.textContent = 'Стоп';
  const token = ++readingToken;
  const lines = scenes[unit].lines;
  const locale = s('lang', 'en-GB');
  const choices = window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang.toLowerCase().startsWith('en'))
    .sort((a, b) => Number(b.localService) - Number(a.localService));
  const same = choices.filter((v) => v.lang.replace('_', '-') === locale);
  const voices = same.length ? same : choices;
  const speakers = [...new Set(lines.map((l) => l[4]))];
  play.dataset.playing = single ? String(n) : 'all';
  play.innerHTML = '■ <span>Стоп</span>';
  function speakTurn(j) {
    if (token !== readingToken) return;
    const [en, , , , who] = lines[j],
      u = new SpeechSynthesisUtterance(en);
    voice = u;
    u.lang = locale;
    u.rate = s('readRate', 1);
    if (voices.length) u.voice = voices[speakers.indexOf(who) % voices.length];
    document.querySelectorAll('.isSpeaking').forEach((el) => el.classList.remove('isSpeaking'));
    $('#line' + j)?.classList.add('isSpeaking');
    const caption = $('#hearIndex');
    if (caption) caption.textContent = (who ? who + ' · ' : '') + (j + 1) + ' / ' + lines.length;
    u.onend = () => {
      if (token !== readingToken) return;
      if (!single && j + 1 < lines.length) speakTurn(j + 1);
      else {
        endReadAudio();
        voice = null;
      }
    };
    u.onerror = () => {
      if (token !== readingToken) return;
      endReadAudio();
      voice = null;
      if (invisibleText) switchText();
      playbackNotice('Нет доступного английского голоса. Откройте текст и выберите другое произношение.');
    };
    window.speechSynthesis.speak(u);
  }
  speakTurn(n);
}
function switchText() {
  invisibleText = !invisibleText;
  $('#readTip').hidden = invisibleText;
  $('#readLines').hidden = invisibleText;
  $('#onlyAudio').hidden = !invisibleText;
  $('#hideRead').textContent = invisibleText ? 'Показать текст' : 'Скрыть текст';
  $('#hideRead').setAttribute('aria-pressed', String(invisibleText));
}
function cleanText() {
  simpleMode = !simpleMode;
  if (invisibleText) switchText();
  if (simpleMode) stopSpeech();
  $('.readLayout').classList.toggle('cleanReading', simpleMode);
  $('#readTip').textContent = simpleMode
    ? 'Нажмите на фрагмент, чтобы увидеть перевод.'
    : 'Нажмите на фрагмент для перевода и разбора.';
  $('#cleanText').innerHTML = ico('book', 16) + (simpleMode ? ' Вернуть задания' : ' Только текст');
  if (simpleMode) $('#audioStrip').scrollIntoView({ block: 'start' });
  else scrollToReadTask();
}
function textLines(i, p) {
  const v = scenes[i],
    q = v.questions[p],
    answered = q && st[readKey(i, p)] !== undefined;
  return `<div id="onlyAudio" hidden><div class="listeningOnly">${ico('head', 26)}<span>Попробуйте уловить общий смысл на слух. Вернитесь к тексту, чтобы проверить детали.</span><b id="hearIndex"></b></div></div>
 <div id="readLines" class="${v.lines.some((l) => l[4]) ? 'dialogueLines' : 'proseLines'}">${v.lines
   .map(
     (
       l,
       n,
     ) => `<section class="passageLine ${answered && q[3] === n ? 'proofLine' : ''} ${(p === 3 && n === lineNow) || (p === 6 && sourceOfSyntax(i) === n) ? 'analyseLine' : ''}" id="line${n}">
 <div class="lineTag">${l[4] ? `<b lang="en">${h(l[4])}</b>` : `<span>${num(n)}</span>`}${soundLine(n)}</div>
 <div class="passageCopy"><button type="button" class="phrase" onclick="inspectLine(${n})" lang="en" aria-label="Разобрать фрагмент ${n + 1}. ${h(l[0])}">${p === 6 ? lineWithMark([l[0], null, analysedSentence(i)]) : lineWithMark(l, p === 3 || p === 4 || (answered && q[3] === n))}</button>
 <div class="translateLine" id="translation${n}" hidden>${h(l[1])}</div>
 </div></section>`,
   )
   .join('')}</div>`;
}
function inspectLine(n) {
  if (simpleMode) {
    const tr = $('#translation' + n);
    tr.hidden = !tr.hidden;
    return;
  }
  if (page === 3) {
    pickLine(n);
    return;
  }
  popup(
    'Фрагмент ' + num(n),
    `<div class="popRead">${lineStudy(unit, n, true)}${n === sourceOfSyntax(unit) ? syntaxLink(unit) : ''}<div class="turns"><button class="flat" onclick="modal.close()">Назад к тексту</button>${go(readAt(unit, 3, n), 'Разбор по фразам')}</div></div>`,
  );
}
function togglePhrase(i, n, button) {
  const k = savedPhraseKey(i, n);
  save(k, !st[k]);
  button.setAttribute('aria-pressed', String(st[k]));
  button.textContent = st[k] ? '✓ В повторении' : '+ В повторение';
}
function readQuestion(i, p) {
  const q = scenes[i].questions[p],
    pick = st[readKey(i, p)],
    done = Number.isInteger(pick),
    ok = pick === q[2];
  const line = scenes[i].lines[q[3]];
  return `<div class="questionRail"><span class="readCategory">${comprehension[p]}</span><div class="questionJumps">${comprehension.map((t, j) => `<a aria-label="${t}" ${j === p ? 'aria-current="true"' : ''} class="${st[readKey(i, j)] === scenes[i].questions[j][2] ? 'correct' : ''}" href="#${readAt(i, j)}">${j + 1}</a>`).join('')}</div></div>
 <h2 class="inquiry" lang="en">${h(q[0])}</h2>
 <div class="qAnswers">${q[1].map(([ans], j) => `<button class="responseLine ${pick === j ? (ok ? 'accurate' : 'rethink') : ''}" aria-pressed="${pick === j}" onclick="answerReading(${j})"><span>${'ABC'[j]}</span><span lang="en">${h(ans)}</span></button>`).join('')}</div>
 ${
   done
     ? `<div role="status" class="meaningFeedback ${ok ? 'understood' : ''}"><b>${ok ? 'Верно.' : 'Посмотрите ещё раз.'}</b> ${h(q[1][pick][1])}</div>
 <button type="button" onclick="locateText(${q[3]})" class="evidence">${ico('quote', 16)}<span lang="en">${h(line[0])}</span>${ico('right', 16)}</button>`
     : ''
 }
 <div class="questionNext">${done ? '<button type="button" class="flat" onclick="answerReading()">Ещё раз</button>' : '<button type="button" class="flat" onclick="hintRead()">Нужна опора</button>'}${go(readAt(i, p + 1), p === 2 ? 'К разбору' : !done ? 'Пропустить' : 'Дальше', !done)}</div>
 <div id="readHint" hidden><p>${['Определите, зачем появился этот текст или состоялся разговор. Какой ответ объясняет его целиком?', 'Найдите деталь, которая помогает проверить ответ. Обратите внимание на имена, глаголы и указатели времени.', 'Какой вывод поддержан словами автора? Отделите сказанное от того, что легко додумать.'][p]}</p><button class="flat" onclick="locateText(${q[3]})">Найти место в тексте ↑</button></div>`;
}
function hintRead() {
  const helper = $('#readHint');
  if (helper) helper.hidden = !helper.hidden;
}
function answerReading(j) {
  save(readKey(unit, page), j);
  $('#readingWork').innerHTML = readQuestion(unit, page);
  $('#readingScore').outerHTML = textScore(unit);
  document.querySelectorAll('.passageLine').forEach((x) => x.classList.remove('proofLine'));
  const n = scenes[unit].questions[page][3],
    line = $('#line' + n);
  line.classList.toggle('proofLine', j !== undefined);
  line.querySelector('.phrase').innerHTML = lineWithMark(scenes[unit].lines[n], j !== undefined);
  const answer = $('.meaningFeedback');
  if (answer && answer.getBoundingClientRect().bottom > innerHeight - 65)
    answer.scrollIntoView({ block: 'center' });
  if (!answer) scrollToReadTask();
  sidebar();
}
function locateText(n) {
  if (invisibleText) switchText();
  const el = $('#line' + n);
  el.classList.add('proofLine');
  el.scrollIntoView({ block: 'center' });
  el.querySelector('.phrase').focus({ preventScroll: true });
}

function lineStudy(i, n, pop = false) {
  const l = scenes[i].lines[n],
    k = savedPhraseKey(i, n);
  const miss = l[0].replace(l[2], ' ______ ');
  const [term, context, example] = i === 0 ? openingPhrases[n] : [];
  const glossary = term
    ? `<details class="lineGloss"><summary>Ещё в этой реплике · <span lang="en">${h(term)}</span></summary><p>${bilingual(context)}</p><div class="quoteBlock"><div lang="en">${h(example)}</div>${sound(example)}</div></details>`
    : '';
  return `<div class="quoteBlock"><div lang="en">${lineWithMark(l)}</div>${sound(l[0])}</div>
 <div class="wordTools">${sound(l[2], 'Фраза', 0.78)}<button class="flat pinPhrase" aria-pressed="${!!st[k]}" onclick="togglePhrase(${i},${n},this)">${st[k] ? '✓ В повторении' : '+ В повторение'}</button></div>
 <p class="lineRu">${h(l[1])}</p>
 <div class="lineWhy">${bilingual(l[3])}</div>${glossary}
 ${pop ? '' : `<details class="recallChunk" ontoggle="maskLine(this,${n})"><summary>Восстановить фразу по памяти</summary><p class="small">Восстановите пропуск вслух. Если забыли выражение, прослушайте ещё раз.</p><div class="quoteBlock"><div lang="en">${h(miss)}</div>${sound(l[0])}</div><details><summary>Сверить</summary><p lang="en">${h(l[2])}</p></details></details>`}`;
}
function maskLine(el, n) {
  if (!el.isConnected || page !== 3 || lineNow !== n) return;
  $('.readLayout')?.classList.toggle('recalling', el.open);
  if (el.open) {
    el.querySelector('details').open = false;
    el.scrollIntoView({ block: 'center' });
  }
}
function pickLine(n) {
  if (page !== 3 || n < 0 || n >= scenes[unit].lines.length) return;
  stopSpeech();
  lineNow = n;
  const dest = readAt(unit, page, n);
  if (location.hash !== '#' + dest) history.replaceState(null, '', '#' + dest);
  save('reader', dest);
  save('textPage' + unit, dest);
  $('.readLayout').classList.remove('recalling');
  document
    .querySelectorAll('.passageLine')
    .forEach((el, j) => el.classList.toggle('analyseLine', n === j));
  $('#readingWork').innerHTML = studyWork(unit);
  sidebar();
  if (stackedRead()) scrollToReadTask();
  else {
    let a = $('#line' + n).getBoundingClientRect();
    if (a.top < 20 || a.bottom > innerHeight - 20) $('#line' + n).scrollIntoView({ block: 'center' });
    $('#taskRail').scrollTop = 0;
  }
}
function studyWork(i) {
  const n = lineNow,
    lines = scenes[i].lines;
  return `<div class="questionRail"><h2 class="readCategory">Фрагмент ${n + 1} из ${lines.length}</h2><button class="flat" onclick="locateText(${n})">В тексте ↑</button></div>
 <div class="lineLinks">${lines.map((l, j) => `<button aria-label="Открыть фрагмент ${j + 1}" ${j === n ? 'aria-current="true"' : ''} onclick="pickLine(${j})">${j + 1}</button>`).join('')}</div>
 ${syntaxLink(i)}${lineStudy(i, n)}
 <div class="questionNext">${n ? `<button class="flat" onclick="pickLine(${n - 1})">← Назад</button>` : `<a href="#${readAt(i, 0)}" class="flat">К вопросам</a>`}${n === lines.length - 1 ? go(readAt(i, 6), 'К конструкции') : `<button class="btn" onclick="pickLine(${n + 1})">Дальше ${ico('right', 16)}</button>`}</div>`;
}
function comparePhrases(a, b) {
  const left = a.split(/\s+/),
    right = b.split(/\s+/);
  let x = 0,
    y = 0;
  while (left[x] === right[x] && x < Math.min(left.length, right.length)) x++;
  while (
    y < Math.min(left.length, right.length) - x &&
    left[left.length - 1 - y] === right[right.length - 1 - y]
  )
    y++;
  return [left, right].map((arr) =>
    arr
      .map((word, j) => (j >= x && j < arr.length - y ? '<mark>' + h(word) + '</mark>' : h(word)))
      .join(' '),
  );
}
function compareWork(i) {
  const [a, b, why] = scenes[i].contrast,
    words = comparePhrases(a, b);
  return `<div class="readCategory">Смысл и форма</div>
 <h2 class="inquiry">Что изменилось?</h2>
 <p>Прочитайте оба варианта вслух. Что теперь поймёт собеседник? Попробуйте объяснить разницу до подсказки.</p>
 ${words.map((html, n) => `<div class="pairing"><span>${n ? 'Вариант' : 'В тексте'}</span><div class="quoteBlock"><div lang="en">${html}</div>${sound(n ? b : a)}</div></div>`).join('')}
 ${disclosure('Записать свою версию', note('contrast' + i, 'Моё объяснение'))}
 <details class="explainPair"><summary>Сверить с разбором</summary><div class="lineWhy">${bilingual(why)}</div>
 ${i === 0 ? '<p class="small">Урок 4 возвращается к этой разнице во времени.</p>' + go(at(3), 'Событие и его результат', true) : ''}
 </details><div class="questionNext">${go(at(i), 'Грамматика', true)}${go(readAt(i, 5), 'Ответить')}</div>`;
}
function changedWork(i) {
  const v = scenes[i],
    [news, task, model, how] = v.turn,
    k = 'reply' + i;
  return `<div class="readCategory">Продолжение</div>
 <h2 class="inquiry">Что вы ответите?</h2>
 <div class="quoteBlock updateQuote"><div lang="en">${h(news)}</div>${sound(news)}</div>
 <p>${h(task)}</p>
 ${recorder()}${note(k, 'Ваш ответ', 'Write in English…')}
 <details class="exampleTurn"><summary>Сравнить с примером</summary><div class="quoteBlock"><div lang="en">${h(model)}</div>${sound(model)}</div>
 <div class="lineWhy">${bilingual(how)}</div>
 ${note(k + 'b', 'Вторая версия', 'Try another way to put it…')}
 <button class="flat" onclick="compareDrafts('${k}')">Сравнить две версии →</button></details>
 <button class="quiet" onclick="passagePrompt()">${ico('prompt', 16)} Препромпт для разбора ответа</button>
 <div class="questionNext">${go(at(i), 'К грамматике')}${i < 39 ? go(readAt(i + 1), 'Другой текст', true) : go('plan/4', 'К программе', true)}</div>`;
}
function readingFoot(i) {
  return `<div class="chapterKey"><span class="overline">Язык этого урока</span>
 ${books()
   .map(
     (b, t) =>
       `<a href="#${at(i, t)}"><span>${trackNames[t]}</span><b>${h(b[i].title)}</b>${ico('right', 15)}</a>`,
   )
   .join('')}
 <a href="#${at(i, 4)}"><span>Разговор</span><b>${h(meaning[i].title)}</b>${ico('right', 15)}</a></div>
 ${linkedText(i)}<p class="small">Учебная ситуация вымышленная. Для озвучки используются голоса браузера. Выбор произношения зависит от устройства.</p>`;
}
function sceneView() {
  const i = unit,
    p = page;
  simpleMode = false;
  invisibleText = false;
  const mapped = p < 3 ? 0 : p === 6 ? 1 : p - 2;
  const work =
    p <= 2
      ? readQuestion(i, p)
      : p === 3
        ? studyWork(i)
        : p === 4
          ? compareWork(i)
          : p === 6
            ? syntaxStage(i)
            : changedWork(i);
  return (
    textHeader(i, p) +
    `<div id="taskRail" class="exerciseColumn" tabindex="-1">
 ${stageLinks(i, p)}
 <div id="readingWork">${work}</div>
 ${p < 3 ? syntaxLink(i, 'railStructure') : ''}<div class="navBack"><button class="quiet" onclick="window.scrollTo(0,0)">↑ К тексту</button><button class="quiet" onclick="passagePrompt()">${ico('prompt', 15)} Препромпт</button></div>
 </div>
 <div class="minorFoot">${readingFoot(i)}</div></div>
 <div class="sceneDock"><button type="button" class="flat" id="toText" onclick="window.scrollTo(0,0)">↑ К тексту</button>
 <button class="flat" type="button" onclick="openStageList()">${ico('grid', 16)} Этапы</button><button class="btn" type="button" onclick="scrollToReadTask()">${p <= 2 ? 'Вопрос ' + (p + 1) + '/3' : stageName[mapped]} ↓</button></div>`
  );
}
function stackedRead() {
  return window.matchMedia(
    '(max-width: 1070px), (min-width: 1071px) and (max-width: 1150px) and (min-height: 920px)',
  ).matches;
}
function openStageList() {
  popup(
    'Урок ' + num(unit),
    `<div class="readList">${[...comprehension, 'Разбор по фразам', 'Как меняется смысл', 'Ответ в новой ситуации'].map((title, j) => entry(readAt(unit, j), 'Текст · ' + num(j), title, 'book')).join('')}${syntaxLink(unit)}${readingFoot(unit)}</div>`,
  );
}
function scrollToReadTask() {
  if (simpleMode) {
    cleanText();
    return;
  }
  const rail = $('#taskRail');
  if (!rail) return;
  rail.scrollIntoView({ block: 'start' });
  rail.focus({ preventScroll: true });
}
function passagePrompt() {
  const i = unit,
    v = scenes[i],
    q = v.questions[page],
    l = v.lines[lineNow];
  const detail =
    page === 6
      ? [
          analysedSentence(i),
          structures[i][0],
          structures[i][2],
          s('n:syntax' + i, ''),
          'Дай мне самостоятельно разделить предложение на смысловые группы. Попроси объяснить их роль. Помоги изменить фразу, затем обоснуй правку.',
        ].join('\n')
      : page === 3
        ? [
            l[0],
            l[2],
            'Разбери эту фразу в контексте всего текста. Пусть я сам восстановлю пропуски и укажу, к чему относятся местоимения, где основная мысль и что показывает грамматическая форма. Сначала выслушай моё объяснение.',
          ].join('\n')
        : page === 4
          ? [
              v.contrast[0],
              v.contrast[1],
              'Попроси меня объяснить, что изменилось. Разбери на русском нюансы и сложный синтаксис обеих фраз после моей попытки.',
              s('n:contrast' + i, ''),
            ].join('\n')
          : page === 5
            ? [
                v.turn[0],
                v.turn[1],
                s('n:reply' + i, ''),
                s('n:reply' + i + 'b', ''),
                'Возьми роль собеседника. Если есть мой ответ, кратко отреагируй по смыслу и разбери его. Если нет, начни с одной реплики на английском. Предложи живую формулировку с тем же намерением.',
              ].join('\n')
            : [
                q[0],
                ...q[1].map((a) => a[0]),
                st[readKey(i, page)] === undefined
                  ? 'Пока без ответа.'
                  : 'Мой выбор — ' + q[1][st[readKey(i, page)]][0],
                'Попроси обосновать ответ конкретной фразой. Обсуди сильную, но ошибочную трактовку. Отделяй факт, подтекст и предположение.',
              ].join('\n');
  popup(
    h(v.title),
    promptBox(
      [
        prompts.master,
        levels[stageOf(i)] + ' · ' + v.title,
        passage(i),
        detail,
        'Один вопрос за реплику. Не показывай ключи и перевод до моей попытки. В конце проверь, переношу ли я эту конструкцию в другой контекст.',
      ].join('\n\n'),
    ),
  );
}
function textNotes(add) {
  scenes.forEach((v, i) => {
    add('syntax' + i, v.title + ' · конструкция', readAt(i, 6));
    add('contrast' + i, v.title + ' · оттенки смысла', readAt(i, 4));
    add('reply' + i, v.title + ' · ответ', readAt(i, 5));
    add('reply' + i + 'b', v.title + ' · редакция', readAt(i, 5));
  });
}
function savedReadings() {
  const out = [];
  scenes.forEach((v, i) =>
    v.lines.forEach((l, n) => {
      if (st[savedPhraseKey(i, n)]) out.push([i, n]);
    }),
  );
  return out;
}
function readErrors() {
  return scenes.flatMap((v, i) =>
    v.questions
      .map((q, j) => (Number.isInteger(st[readKey(i, j)]) && st[readKey(i, j)] !== q[2] ? [i, j] : null))
      .filter(Boolean),
  );
}
function readReview() {
  const pending = readErrors(),
    bank = savedReadings();
  return (
    (pending.length
      ? `<section class="panel"><h2>Понимание текста</h2>${pending.map(([i, j]) => entry(readAt(i, j), num(i) + ' · ' + comprehension[j], scenes[i].title, 'book')).join('')}</section>`
      : '') +
    (bank.length
      ? `<section class="panel"><h2>Выражения из текстов · ${bank.length}</h2><p class="small">Вспомните пропущенную фразу вслух, затем проверьте себя.</p>
 ${bank
   .map(([i, n]) => {
     const [en, ru, phrase, why] = scenes[i].lines[n];
     return `<div class="savedExpr"><a href="#${readAt(i, 3, n)}">${num(i)} · ${h(scenes[i].title)} ↗</a><p class="en" lang="en">${h(en.replace(phrase, ' ______ '))}</p>
 ${disclosure('Открыть фразу', `<div class="quoteBlock"><div lang="en">${lineWithMark(scenes[i].lines[n])}</div>${sound(en)}</div><p>${h(ru)}</p><p>${h(why)}</p><button class="flat" onclick="save('${savedPhraseKey(i, n)}',false);route()">Убрать из повторения</button>`)}</div>`;
   })
   .join('')}</section>`
      : '')
  );
}
function searchScenes(add) {
  scenes.forEach((v, i) => {
    add(structures[i][0], 'Грамматика в тексте · ' + num(i), readAt(i, 6), analysedSentence(i));
    add(v.title, 'Текст и разбор · ' + num(i) + ' · ' + v.genre, readAt(i), v.brief + ' ' + passage(i));
    v.lines.forEach(([en, ru, quote, why], n) =>
      add(quote, 'Фраза · ' + v.title, readAt(i, 3, n), [en, ru, why].join(' ')),
    );
  });
}
function fromReading(i, t) {
  const v = scenes[i];
  return `<details class="fromScene"><summary>${ico('book', 16)} В тексте урока · <span lang="en">${h(v.title)}</span></summary>
 <p class="en" lang="en">${h(v.contrast[0])}</p>
 <p class="en" lang="en">${h(v.contrast[1])}</p>
 <p>${bilingual(v.contrast[2])}</p>
 <div class="actions">${go(readAt(i, 3), 'Разбор по фразам', true)}${go(readAt(i, 5), 'Свой ответ', true)}</div></details>`;
}

// Practise one conversational turn or one paragraph at a time.
// The speaker's own line stays silent until the learner requests it.
function partsFor(i) {
  return [...new Set(scenes[i].lines.map((l) => l[4]).filter(Boolean))];
}
function rehearse(n = 0, role = 1) {
  stopSpeech();
  const cast = partsFor(unit),
    dialogue = cast.length > 1;
  const lines = scenes[unit].lines,
    [, ru, , why, who] = lines[n];
  const mine = dialogue && who === cast[role];
  const last = n === lines.length - 1;
  const choice = dialogue
    ? `<div class="chooseCast"><span>Ваша роль</span>${cast.map((name, j) => `<button aria-pressed="${role === j}" class="cast" onclick="rehearse(0,${j})" lang="en">${h(name)}</button>`).join('')}</div>`
    : '';
  const clue = mine
    ? `<p>Передайте эту мысль по-английски своими словами.</p><div class="cue">${h(ru)}</div>`
    : `<p>${dialogue ? 'Послушайте собеседника. Что он хочет сказать?' : 'Прослушайте отрывок. Перескажите его по-английски, сохранив главную мысль и важные детали.'}</p>`;
  const soundControl = `<button class="btn light" type="button" id="listenAgain" onclick="playPassage(${n},true)">${ico('sound', 17)}<span>Слушать</span></button>`;
  popup(
    dialogue ? 'Разговор по ролям' : 'Пересказ на слух',
    `<article class="rehearsal">
 ${choice}<div class="readCategory">${dialogue ? h(who) : 'Фрагмент'} · ${n + 1} из ${lines.length}</div>
 ${clue}${!mine ? soundControl : ''}
 <p class="small" id="playStatus" role="status"></p>
 <details id="seeTurn"><summary>${mine ? 'Сравнить с репликой' : dialogue ? 'Прочитать реплику' : 'Сверить с текстом'}</summary>
 <p class="en" lang="en">${lineWithMark(lines[n])}</p>
 ${mine ? soundControl : `<p>${h(ru)}</p>`}
 <details><summary>Почему так сказано</summary><div class="lineWhy">${bilingual(why)}</div></details>
 </details>
 <div class="questionNext">
 ${n ? `<button class="flat" onclick="rehearse(${n - 1},${role})">← Назад</button>` : '<span></span>'}
 ${last ? go(readAt(unit, 5), 'Свой ответ') : `<button class="btn stepForward" onclick="rehearse(${n + 1},${role})">${dialogue && lines[n + 1][4] === cast[role] ? 'Моя очередь' : 'Дальше'} →</button>`}
 </div>
 <div class="small">Можно пройти ещё раз ${dialogue ? 'в другой роли' : 'без подсказок'}. Голос и скорость меняются в настройках над текстом.</div>
 ${last ? `<button class="quiet" onclick="rehearse(0,${role})">С начала</button>` : ''}
 </article>`,
  );
  if (!modal.dataset.rehearsing) {
    modal.dataset.rehearsing = '1';
    modal.addEventListener(
      'close',
      () => {
        delete modal.dataset.rehearsing;
        stopSpeech();
      },
      { once: true },
    );
  }
  if (!mine) playPassage(n, true);
}
function playbackNotice(msg) {
  const notice = $('#playStatus');
  if (modal.open && notice) notice.textContent = msg;
  else toast(msg);
}
