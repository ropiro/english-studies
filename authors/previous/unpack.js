'use strict';
const openingSyntax = [
  'Почему в I’m the editor есть am, а в I choose the photographs его нет?',
  [
    [
      'I’m',
      'Кто говорит и кем является',
      'Вслух слышим один слог. В письме апостроф выдаёт сокращение I am. I называет человека, am связывает его с ролью. В русском «Я редактор» связка обычно никак не звучит.',
    ],
    [
      'the editor.',
      'Какую роль занимает',
      'Editor называет профессию. Здесь the указывает на конкретную должность в команде каталога. Сравните I’m an editor — так можно представиться на вечеринке, когда речь о профессии вообще.',
    ],
    [
      'I',
      'Кто действует',
      'Анна начинает следующее предложение. Снова нужно назвать действующее лицо. При пересказе от третьего лица местоимение I станет she.',
    ],
    [
      'choose',
      'Что делает',
      'Выбор снимков — одна из обязанностей Анны. Choose сам выражает действие, поэтому am перед ним не нужно. Если отбор идёт сейчас, меняется вся конструкция — I’m choosing.',
    ],
    [
      'the photographs',
      'Что выбирает',
      'Артикль the относится к снимкам для этого каталога. Слушатель понимает, о каких фотографиях речь, даже если он видел только обложку.',
    ],
    [
      'and write the captions.',
      'Второе действие',
      'У двух действий общий исполнитель. После and можно сразу назвать второй глагол. При замене I на she окончание появится у обоих — she chooses and writes.',
    ],
  ],
  'Том объясняет коллеге, чем занимается Анна. Начните с Anna и сохраните обе её обязанности.',
  'Anna is the editor. She chooses the photographs and writes the captions.',
  'У is и у окончаний в chooses и writes одна причина. Теперь речь об одном человеке со стороны. В разговоре начало сожмётся до Anna’s the editor. Если вы услышите Anna’s photographs, после ’s будет название предмета, который ей принадлежит.',
];
const structures = [openingSyntax, ...syntax1, ...syntax2, ...syntax3];
const analysedSentence = (i) => structures[i][1].map((x) => x[0]).join(' ');
const sourceOfSyntax = (i) => scenes[i].lines.findIndex(([en]) => en.includes(analysedSentence(i)));
function syntaxLink(i, style = '') {
  return `<a class="toStructure ${style}" href="#${readAt(i, 6)}"><span>${ico('grid', 15)} Как устроена фраза</span>${ico('right', 16)}</a>`;
}
function revealSegment(n) {
  const node = $('#syntaxBlock');
  node.querySelectorAll('.piece').forEach((el, j) => el.setAttribute('aria-pressed', String(n === j)));
  node.querySelector('.pieceNote').innerHTML = partMeaning(unit, n);
}
function partMeaning(i, n) {
  const [piece, role, explanation] = structures[i][1][n];
  return `<div class="roleTitle"><b>${h(role)}</b>${sound(piece)}</div><p>${bilingual(explanation)}</p>`;
}
function syntaxBlock(i) {
  const [question, bits, task, answer, noteText] = structures[i];
  return `<div id="syntaxBlock">
 <div class="readCategory">Грамматика в тексте</div>
 <h2 class="inquiry">${bilingual(question)}</h2>
 <p class="small">Нажмите на любую часть предложения, чтобы понять её роль.</p>
 <div class="pieces">${bits.map(([bit], j) => `<button class="piece" lang="en" aria-pressed="${j === 0}" onclick="revealSegment(${j})">${h(bit)}</button>`).join('')}</div>
 <div class="pieceNote" aria-live="polite">${partMeaning(i, 0)}</div>
 <div class="wordTools">${sound(analysedSentence(i), 'Вся фраза')}<a class="flat" href="#${readAt(i, 3, sourceOfSyntax(i))}">В контексте →</a></div>
 <div class="smallHead">Измените фразу</div>
 <p>${bilingual(task)}</p>
 ${disclosure('Записать ответ', note('syntax' + i, 'Мой вариант', 'Write in English…'))}
 ${disclosure('Сверить и понять правку', `<div class="quoteBlock"><div lang="en">${h(answer)}</div>${sound(answer)}</div><div class="lineWhy">${bilingual(noteText)}</div>`)}
 </div>`;
}
function syntaxStage(i) {
  return (
    syntaxBlock(i) +
    `<div class="questionNext">${go(at(i), 'К правилу', true)}${go(readAt(i, 4), 'Сравнить')}</div>`
  );
}
