// Phonemic spellings use the dictionary convention explained in the chapter.
const names='eɪ biː siː diː iː ef dʒiː eɪtʃ aɪ dʒeɪ keɪ el em en oʊ piː kjuː ɑːr es tiː juː viː ˈdʌbəljuː eks waɪ ziː'.split(' ');
const alternatives={o:'əʊ',r:'ɑː',z:'zed'};
const alphabetRows=names.map((ipa,i)=>{
  const letter=String.fromCharCode(97+i);
  const clip='letter-'+letter;
  return alternatives[letter]?
    [[letter,alternatives[letter],clip+'-gb','gb'],[letter,ipa,clip,'us']]:
    [[letter,ipa,clip,'']];
});
export const letterTracks=alphabetRows.flat().map(row=>row[2]+'.mp3');

export function alphabet(version){
  const button=([letter,ipa,clip,accent])=>{
    const cap=letter.toUpperCase();
    const label=accent==='gb'?'Британия':accent==='us'?'США':'';
    return `<button type="button" class="play" data-sound="./audio/${clip}.mp3?v=${version}" aria-label="Слушать название буквы ${cap}${label?', '+label:''}" aria-pressed="false"${accent?' data-accent="'+accent+'"':''}${accent==='us'?' hidden':''}>
      <span class="play-icon" aria-hidden="true"></span><span class="play-text" hidden>Слушать</span>
      <span lang="en">${cap} ${letter}</span><span class="ipa">/${ipa}/</span>${label?'<span class="region">'+label+'</span>':''}
    </button>`;
  };
  return `<figure class="study alphabet">
    <figcaption>Английский алфавит и названия букв</figcaption>
    <div class="alphabet-controls">
      <div class="variation-line" role="group" aria-label="Варианты названий O, R и Z">
        <button data-voice="gb" aria-pressed="true">Британия</button>
        <button data-voice="us" aria-pressed="false">США</button>
      </div>
      <div class="sound-line"><button class="listen-all">Слушать подряд</button></div>
    </div>
    <ol>${alphabetRows.map(row=>'<li>'+row.map(button).join('')+'</li>').join('')}</ol>
    <span class="audio-status" role="status"></span>
    <small>Для O, R и Z приведены по два варианта произношения. У остальных букв одна запись. Названия произнесены синтезированными голосами.</small>
  </figure>`;
}
// Outlines keep the shape contrast visible even when the device substitutes fonts.
export function glyphs(){
  function sample(double){
    const a=double?'M8 13 C18 4 35 7 35 20 V43 M35 23 C17 22 6 25 6 34 C6 47 28 47 35 34':
      'M36 9 V43 M36 26 A15 17 0 1 1 6 26 A15 17 0 1 1 36 26';
    const g=double?'M32 20 A12 12 0 1 1 8 20 A12 12 0 1 1 32 20 M29 12 Q32 8 39 8 M13 30 C4 35 9 41 16 41 H25 C43 41 40 61 19 61 C3 61 0 48 13 41':
      'M36 9 V44 C36 62 19 65 8 57 M36 26 A15 17 0 1 1 6 26 A15 17 0 1 1 36 26';
    return `<svg viewBox="0 0 130 70" role="img" aria-label="age" lang="en" fill="none" stroke="currentColor" stroke-width="4.8">
      <path d="${a}"/><path transform="translate(44)" d="${g}"/>
      <path d="M94 25 H124 C124 2 94 2 94 26 C94 43 112 49 123 38"/>
    </svg>`;
  }
  return `<figure class="study letterforms">
    <figcaption>Строчные a и g в слове <i lang="en">age</i></figcaption>
    <div><p>${sample(false)}Одноэтажная <i lang="en">a</i> и открытый нижний штрих <i lang="en">g</i></p>
    <p>${sample(true)}Двухэтажная <i lang="en">a</i> и нижняя петля <i lang="en">g</i></p></div>
  </figure>`;
}

// Reuse these recordings next to the specific contrasts described in the text.
const contrasts={
  vowel:['Одинаковое начало и разные гласные','g','j'],
  coda:['Различие в конце названия','m','n','s','x'],
  onset:['Начальный согласный в названии Y','i','y'],
  variants:['Варианты названий O, R и Z','o-gb','o','r-gb','r','z-gb','z']
};
export function letterComparison(id,version){
  const [title,...keys]=contrasts[id];
  const buttons=keys.map(key=>{
    const [letter,ipa,clip,accent]=alphabetRows.flat().find(row=>row[2]==='letter-'+key);
    const cap=letter.toUpperCase();
    const label=accent==='gb'?'Британия':accent==='us'?'США':'';
    return `<button type="button" class="play" data-sound="./audio/${clip}.mp3?v=${version}" aria-label="Слушать название буквы ${cap}${label?', '+label:''}" aria-pressed="false">
      <span class="play-icon" aria-hidden="true"></span><span class="play-text" hidden>Слушать</span>
      <span><b lang="en">${cap}</b> <span class="ipa">/${ipa}/</span>${label?'<small>'+label+'</small>':''}</span>
    </button>`;
  }).join('');
  return `<figure class="study contrast">
    <figcaption>${title}</figcaption>
    <div class="pair-line">${buttons}</div>
    <div class="sound-line"><button class="listen-all">Слушать подряд</button></div>
    <span class="audio-status" role="status"></span>
  </figure>`;
}
