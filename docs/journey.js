'use strict';
// A chapter number is one-based. The first element of sequence is the stable text ID,
// shared with grammar, pronunciation and the archive from earlier editions.
const periods = [
 [1,'Реплика и простое предложение','Отличить роль человека от его действия, задать вопрос и написать две связанные фразы. Вначале можно опереться на готовую конструкцию.'],
 [7,'Время и рассказ о событии','Восстановить порядок событий по двум свидетельствам. Из отдельных фраз собрать абзац и объяснить, что изменилось к выбранному моменту.'],
 [13,'Объяснение и условие','Связать причину, оговорку и следствие. Сравнить два решения и обсудить их с собеседником, у которого другие интересы.'],
 [19,'Сложная фраза и чужая речь','Проследить, к чему относится каждое уточнение. Пересказать переговоры так, чтобы отделить слова участников от своих выводов.'],
 [25,'Правило и его толкование','Восстановить скрытые условия. Обосновать чтение спорного пункта и выяснить, когда норму можно установить по примерам употребления.'],
 [29,'Повествователь и подтекст','Построить две интерпретации одной реплики, различить голоса автора и героя. Перенести этот навык в обсуждение научных понятий.'],
 [33,'Исследование и научная дискуссия','От вопроса и определения понятий перейти к методу, сопоставить результаты и защитить точную формулировку вывода перед критиком.']
];
const romanPath = ['I','II','III','IV','V','VI','VII'];
const periodAt = n => periods.filter(([start]) => start <= n).length - 1;
const cycleAt = id => sequence.findIndex(([i]) => i === id) + 1;
const seminarAt = n => dialoguesPath[n] || argumentsPath[n] || scholarPath[n];
const pairsAt = n => pairs1[n] || pairs2[n] || pairs3[n];

const scenes = [openingScene, ...scenes1, ...scenes2, ...scenes3];
const structures = [openingSyntax, ...syntax1, ...syntax2, ...syntax3];
const outline = [introduction, ...foundations, ...grammarscope, ...discourse];
const lexis = [...lexis1,...lexis2,...lexis3];
const fields6 = [grammar,spelling,lexis,academic];
const passage = id => scenes[id].lines.map(([en,,,,who])=>(who?who+' — ':'')+en).join('\n\n');
const contextAt = n => context1[n] || context2[n];
const topicSource = code => {
 const [chapter,item]=code.split('.').map(Number);
 return outline[chapter-1].topics[item-1];
};
const topicsIn = n => sequence[n-1][3].split(' ');
const firstAt = code => sequence.findIndex(row=>row[3].split(' ').includes(code))+1;
const bilingual = raw => raw.split(/([A-Za-z][A-Za-z’'’-]*(?:[ \u00a0]+[A-Za-z][A-Za-z’'’-]*)*)/g)
 .map((v,n) => n%2 ? '<i lang="en">'+h(v)+'</i>' : h(v)).join('');
const para6 = t => t.split(/\n+/).filter(Boolean).map(p=>'<p>'+bilingual(p)+'</p>').join('');
const quote6 = t => `<blockquote><span lang="en">${h(t)}</span>${sound(t)}</blockquote>`;
const label6 = t => '<div class="label">'+h(t)+'</div>';
const cap6 = (title,eyebrow) => label6(eyebrow)+'<h2>'+bilingual(title)+'</h2>';
const more6 = (label,html) => `<details class="more"><summary>${h(label)}</summary><div>${html}</div></details>`;
const topicBand = k=>{
 const group=Number(k.split('.')[0]);
 return [2,3,4,5,6,7,8,25,28].includes(group)?'language':group<22?'grammar':'reading';
};
function terms6(n,band){
 const keys=topicsIn(n).filter(key=>topicBand(key)===band && firstAt(key)===n && key!=='1.1');
 if(!keys.length) return '';
 return `<aside class="theory">${keys.map(key=>{
 const [title,scope,en,why]=topicSource(key);
 const add=observations[key];
 return `<div data-term="${key}"><h4>${bilingual(title)}</h4><p>${bilingual(scope)}</p>
 <p class="sample">${h(en)}</p><p>${bilingual(why)}</p>
 ${add?`<p class="sample">${h(add[0])}</p><p>${bilingual(add[1])}</p>`:''}</div>`;
 }).join('')}</aside>`;
}
// A few examples need context that used to be supplied by an exercise instruction.
const editedExamples = new Map([
 ['Инициалы с точками',['My initials are J. K.','Каждый инициал заканчивается точкой. В конце предложения вторая точка после K не нужна.']],
 ['Собственное имя на s',['It’s James’s task.','Даже если имя заканчивается на s, к нему можно добавить ’s. Встречается и написание James’ без второго s.']],
 ['Миллилитр с L',['Each cup held 250 mL.','Строчная m означает «милли», а прописная L обозначает литр. Так легче отличить букву от цифры один.']],
 ['Закрытие пояснения',['Mia, who teaches history, will join us.','Вторая запятая завершает пояснение. Если его убрать, останется целая фраза Mia will join us.']],
 ['Конец приложения',['We asked Lee, our legal adviser, to call.','Запятая после adviser закрывает пояснение к имени. Инфинитив to call относится к asked Lee.']],
 ['Продолжение одной реплики',['“We could,” Mo said, “meet at the station.”','Слова автора прерывают одно предложение. Поэтому meet начинается со строчной буквы.']],
 ['Парное however справа',['The costs, however, rose sharply.','Запятая после however закрывает вводное слово. В основе фразы остаётся The costs rose sharply.']],
 ['Значащий ноль',['The mean was 3.40 hours.','Конечный ноль показывает, что среднее приведено до сотых долей часа.']],
 ['Год как элемент',['Bell, M. (2023). City life.','Год публикации заключён в скобки. Точка после закрывающей скобки отделяет год от названия.']],
 ['Конец ссылки DOI',['DOI · 10.0000/demo','Это вымышленный идентификатор. В библиографической записи APA адрес с DOI завершает запись. После него дополнительная точка не нужна.']],
 ['Приложения к статье',['Read the appendices.','В форме appendices окончание -ix слова appendix меняется на -ices. Встречается и форма appendixes.']],
 ['Научный синтез',['Both syntheses cover the same field.','В паре synthesis и syntheses меняется последняя гласная буква. Она же различает число в паре thesis и theses.']],
 ['Научный корпус',['We searched three corpora.','В лингвистике собранные для анализа тексты называют корпусом. У corpus латинская форма множественного числа corpora. Сравните a spoken corpus и three spoken corpora.']],
 ['Сопоставимое время',['To match a count made at 9 a.m., repeat the count at nine a.m.','Сопоставляем утренние наблюдения. Последняя точка в a.m. заодно завершает предложение.']],
 ['Нулевая база',['From zero to six, conventional relative growth is not defined.','Абсолютная прибавка равна шести. Для расчёта относительного роста пришлось бы делить шесть на ноль.']],
]);
function exampleSentence([title,question,key,why]){
 const answer=key.split('|')[0];
 const text=question.replace(/\s*\[[^\]]+\]/g,'').replace(/\s+\([^()]*\)\s*$/,'')
  .replace('___',answer==='Ø'?'':answer).replace(/ +([.,!?:])/g,'$1')
  .replace(/ {2,}/g,' ').trim().replace(/^[a-z]/,c=>c.toUpperCase())
  .replace(/([a-z])— /ig,'$1—').replace(/([a-z])\.\.$/i,'$1.');
 const [clean,comment]=editedExamples.get(title) || [text,why];
 return `<div class="ex"><h4>${h(title)}</h4><div class="sample" lang="en">${h(clean)}</div>${para6(comment)}</div>`;
}
function examples6(a){
 return more6('Больше примеров с объяснением · '+a.items.length,a.items.map(exampleSentence).join(''));
}
function cleanTheory(t){
 return t.replace('В этих упражнениях ориентиром служит британская норма.','Здесь принята британская норма.')
 .replace('В заданиях с часами','При записи времени').replace('Все примеры источников в заданиях вымышлены.','Примеры вымышлены.')
 .replace(/ ?В (?:заданиях|упражнениях) [^.]*\./g,'').trim();
}
function lessonCore(book){
 return para6(cleanTheory(book.theory))+`<div class="contrast">${para6(cleanTheory(book.contrast))}</div>`;
}
function readerIntro(){
 return `<div data-term="1.1">
 <p class="lead">Английский принадлежит к западногерманской группе индоевропейских языков. Что объединяет людей, которые говорят на нём с разными акцентами, выбирают разные слова и иногда впервые встречаются в телефонном разговоре?</p>
 <p>Они умеют узнавать в потоке звуков слова, связывать их по правилам и понимать фразы, которых прежде никогда не слышали. Эту общую систему называют <strong>языком</strong>. Когда человек пользуется ею в конкретной ситуации, мы имеем дело с <strong>речью</strong>.</p>
 <p>Представьте, что за ужином кто-то посмотрел на часы и сказал <i lang="en">It’s late.</i> Буквально «Уже поздно». Один гость встанет из-за стола, другой возразит, что метро ещё открыто. Оба поняли слова. Они по-разному истолковали намерение говорящего.</p>
 <p>В переписке можно встретить <i lang="en">It’s late?</i> Слова те же, но теперь перед нами переспрос. В устной речи его мог бы выразить подъём голоса. <strong>Письмо</strong> передаёт часть таких различий знаками препинания. Жест, паузу и взгляд на часы читателю приходится восстанавливать по контексту.</p>
 <p>Эти три вопроса понадобятся нам и при чтении романа, и в споре о научных данных. Как построено высказывание? Что означают слова? Что вправе понять из них собеседник? Начнём со звонка, от которого зависит выпуск каталога.</p></div>`;
}
function sourceText(n,id){
 const {lines,title,brief,genre}=scenes[id];
 return `${cap6(title,genre)}<p>${h(brief)}</p>
 <div class="listen">${sound(lines.map(r=>r[0]).join('\n\n'),'Слушать текст')}<select id="rate" aria-label="Скорость речи" onchange="stopSpeech();save('rate',+this.value)">${[0.75,0.9,1,1.1].map(r=>`<option ${r===s('rate',1)?'selected':''} value="${r}">${r}×</option>`).join('')}</select>
 <select aria-label="Вариант произношения" onchange="stopSpeech();save('lang',this.value)"><option value="en-GB">UK</option><option value="en-US" ${st.lang==='en-US'?'selected':''}>US</option></select></div>
 <div class="source" lang="en">${lines.map(([en,,,,who])=>`<div class="turn">${who?`<b>${h(who)}</b>`:''}<p>${h(en)}</p>${sound(en)}</div>`).join('')}</div>
 <small>Учебный текст · Озвучка голосом браузера</small>
 ${more6('Построчный перевод и комментарий',lines.map(([en,ru,term,why])=>`<div class="ex">${quote6(en)}<p>${h(ru)}</p><p><strong lang="en">${h(term)}</strong></p>${para6(why)}</div>`).join(''))}
 <h3>${['Смысл разговора','Что следует из текста'][Number(!lines[0][4])]}</h3>
 ${scenes[id].questions.map(([question,alts,j])=>`<div class="interpret"><h4 lang="en">${h(question)}</h4><p lang="en" class="answer">${h(alts[j][0])}</p>${para6(alts[j][1])}</div>`).join('')}`;
}
function sentenceWalk(id){
 const [question,bits,task,answer,noteText]=structures[id];
 return `<h3>${bilingual(question)}</h3>
 <div class="sentence">${quote6(bits.map(v=>v[0]).join(' '))}
 <dl>${bits.map(([bit,role,explanation])=>`<dt lang="en">${h(bit)}</dt><dd><b>${h(role)}</b>${para6(explanation)}</dd>`).join('')}</dl></div>
 <p>${bilingual(task)}</p>${quote6(answer)}${para6(noteText)}`;
}
function grammarCh(n,id){
 const [,,phrase,comment]=seminarAt(n);
 const lecture=grammar[id];
 return `${cap6(lecture.title,'Устройство фразы')}${quote6(phrase)}
 ${para6(comment)}${sentenceWalk(id)}
 <h3>От примера к правилу</h3>${lessonCore(lecture)}
 ${terms6(n,'grammar')}
 ${id<8?more6('Грамматика с русским переводом',lessons[id].theory.map(({title,body,examples})=>`<h4>${bilingual(title)}</h4>${para6(body)}${examples.map(([en,ru])=>quote6(en)+'<p>'+h(ru)+'</p>').join('')}`).join('')):''}
 ${examples6(lecture)}`;
}
function articlePair(n){
 const [before,t,quote,first,line,second,rewrite,third]=pairsAt(n);
 const [source]=sequence[before-1], [current]=sequence[n-1];
 return `${cap6(t,before===n?'Две реплики одного разговора':'Повторное чтение · Главы '+before+' и '+n)}
 ${label6(scenes[source].title)}${quote6(quote)}${para6(first)}
 ${before!==n?label6(scenes[current].title):''}${quote6(line)}${para6(second)}
 <h3>Если изменить фразу</h3>${quote6(rewrite)}${para6(third)}`;
}
function widerMeaning(n,id){
 const [question,line,why]=contextAt(n);
 const [a,b,explain]=scenes[id].contrast;
 return `${cap6(question,'Второе прочтение')}${quote6(line)}${para6(why)}
 ${terms6(n,'reading')}
 ${more6('Ещё одно различие в этом тексте',quote6(a)+quote6(b)+para6(explain))}`;
}
function languageCh(n,id){
 const [line,ear]=earPath[id], [original,version,comment]=transferPath[id],ru=/[а-яё]/i.test(original);
 return `${cap6(lexis[id].title,'Слово и его окружение')}${lessonCore(lexis[id])}${examples6(lexis[id])}
 <h3>Как это звучит</h3>${quote6(line)}${para6(ear)}
 <h3>${bilingual(spelling[id].title)}</h3>${lessonCore(spelling[id])}${terms6(n,'language')}${examples6(spelling[id])}
 <h3>${ru?'С русского на английский':'С английского на русский'}</h3>
 ${ru?'<p>'+h(original)+'</p>':quote6(original)}
 ${ru?quote6(version):'<p>'+h(version)+'</p>'}${para6(comment)}`;
}
function fictionCh(id){
 const [book,line,task,example]=litPath[id], [author,name,...where]=book.split(' · ');
 return `${cap6(name,author)}<p class="byline">${h(where.join(' · '))}</p>${quote6(line)}${para6(task)}${para6(example)}`;
}
function practiceCh(n,id){
 const [,,,,task,model,how,move]=seminarAt(n);
 const a=academic[id];
 return `${cap6(a.title,'Письмо и устная речь')}${lessonCore(a)}
 ${examples6(a)}
 <h3>${h(scenes[id].genre)}</h3>
 ${para6(task)}
 ${more6('Один из вариантов и его разбор',quote6(model)+para6(how))}
 ${extendCh(n)}
 <h3>В другой ситуации</h3>${para6(move)}${recorder()}`;
}
function connectionCh(n){
 const [title,intro,...body]=synthesis[n], close=body.pop();
 return `${cap6(title,'Сопоставительное чтение · Часть '+romanPath[periodAt(n)])}
 ${para6(intro)}${body.map(([from,quote,comment])=>`${label6('Глава '+from+' · '+scenes[sequence[from-1][0]].title)}${quote6(quote)}${para6(comment)}`).join('')}${para6(close)}`;
}
function sequenceView(n){
 const [id,t,bridge]=sequence[n-1], j=periodAt(n);
 const section6=(key,content)=>`<section id="${key}">${content}</section>`;
 return `<article>
 <div class="opening"><div class="folio"><span>Часть ${romanPath[j]} · ${periods[j][1]}</span><span>Глава ${num(n-1)}</span></div>
 <h1>${h(t)}</h1>${n===1?readerIntro():`<p class="lead">${bilingual(bridge)}</p>`}</div>
 ${section6('source',sourceText(n,id))}
 ${section6('syntax',grammarCh(n,id))}
 ${section6('meaning',widerMeaning(n,id))}
 ${section6('compare',articlePair(n))}
 ${section6('words',languageCh(n,id))}
 ${litPath[id]?section6('fiction',fictionCh(id)):''}
 ${section6('practice',practiceCh(n,id))}
 ${synthesis[n]?section6('synthesis',connectionCh(n)):''}
 <nav class="chapterNav">${n>1?`<a href="#unit/${n-1}"><small>← Глава ${num(n-2)}</small><span>${h(sequence[n-2][1])}</span></a>`:'<span></span>'}
 ${n<40?`<a href="#unit/${n+1}"><small>Глава ${num(n)} →</small><span>${h(sequence[n][1])}</span></a>`:'<button class="btn" onclick="showIndex()">Содержание</button>'}</nav></article>`;
}

// Further readings are part of the same chapter, and never require a separate page.
const caseAt=[3,6,5,17,8,30,16,10,35,20,29,26,25,36,40];
const parallelAt=[4,15,23,13,28,33,37,18,21,31];
const situationAt=[1,11,27,24,7,22,14,39];
function extendCh(n){
 const c=cases[caseAt.indexOf(n)], v=seminars[parallelAt.indexOf(n)], a=readingsOfLanguage[situationAt.indexOf(n)];
 if(c) return more6(c.field+' · '+c.title,para6(c.scene)+quote6(c.input)+'<h4>Возможный ответ</h4>'+quote6(c.model)+para6(c.why));
 if(v){
  const parts=v.analysis.split(/\n\n/);
  return more6('Семинар · '+v.title,para6(v.lead)+quote6(v.text)+quote6(v.contrast)+
   v.questions.map((q,j)=>`<h4>${bilingual(q)}</h4>${para6(parts[j].replace(/^\d+\.\s*/,''))}`).join('')+
   '<h4>Как это сформулировать</h4>'+quote6(v.model));
 }
 if(a) return more6(a.title,quote6(a.line)+a.contexts.map(([where,detail,why,model])=>`<h4>${h(where)}</h4>${para6(detail)}${para6(why)}${quote6(model)}`).join('')+para6(a.idea));
 return '';
}
