'use strict';
const $ = (s) => document.querySelector(s),
  main = $('main'),
  modal = $('dialog');
const icons = {
  quote: 'M4 13h6V6H4v7q0 4 5 5M14 13h6V6h-6v7q0 4 5 5',
  seminar: 'M2 8l10-5 10 5-10 5L2 8Zm4 3v6q6 5 12 0v-6m4-3v9',
  book: 'M12 6C8 3 5 3 2 4v15c3-1 6-1 10 2 4-3 7-3 10-2V4c-3-1-6-1-10 2v15M5 8l4 1m6 0 4-1',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  shelf: 'M4 4v16M8 4v16M12 7v13M15 4l5 16M2 20h20',
  chat: 'M4 3h16a2 2 0 012 2v10a2 2 0 01-2 2H9l-6 4v-4a2 2 0 01-1-2V5a2 2 0 012-2M7 8h10M7 12h6',
  note: 'M5 4h9M4 5v15h15v-9M9 15l1-4L19 2l3 3-9 9-4 1Z',
  repeat: 'M3 11a9 9 0 1 1 2 7M3 4v7h7',
  test: 'M3 12l5 5 13-13M3 4h9M13 20h8',
  search: 'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0m-2 6 6 6',
  mic: 'M8 6a4 4 0 018 0v5a4 4 0 01-8 0zM5 11a7 7 0 0014 0M12 18v4M8 22h8',
  sound: 'M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 010 8M19 5a10 10 0 010 14',
  right: 'M4 12h16m-7-7 7 7-7 7',
  close: 'M5 5l14 14M19 5 5 19',
  menu: 'M3 6h18M3 12h18M3 18h18',
  down: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  head: 'M3 14v-2a9 9 0 0 1 18 0v2M3 13h5v8H5a2 2 0 0 1-2-2zM21 13h-5v8h3a2 2 0 0 0 2-2z',
  pages: 'M6 3h8l5 5v13H6zM14 3v6h5M9 13h7m-7 4h5',
  time: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
  copy: 'M9 9h12v12H9zM15 6V3H3v12h3',
  flag: 'M5 22V3h14l-3 5 3 5H5',
};
const ico = (k, n = 19) =>
  `<svg width="${n}" height="${n}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`;
const num = (i) => String(i + 1).padStart(2, '0'),
  h = (s) =>
    String(s ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
const key = 'english-studies-reader6';
let st = {},
  failed = false,
  toastTimer,
  section,
  unit,
  page,
  subId,
  voice,
  rec,
  recordURL;
try {
  st = JSON.parse(localStorage.getItem(key)) || {};
} catch {
  failed = true;
}
const s = (k, v) => (Object.hasOwn(st, k) ? st[k] : v);
function save(k, v) {
  if (v === undefined) delete st[k];
  else st[k] = v;
  try {
    localStorage.setItem(key, JSON.stringify(st));
  } catch {
    if (!failed) toast('Браузер не сохранил место чтения.');
    failed = true;
  }
}
function toast(t) {
  const el = $('#toast');
  el.innerText = t;
  el.style.display = 'block';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (el.style.display = 'none'), 3200);
}
function zoom(d) {
  save('size', Math.max(14, Math.min(22, s('size', 16) + d)));
  document.documentElement.style.fontSize = st.size + 'px';
}
function sound(v, t = '', speed = 1) {
  return `<button type="button" class="${t ? 'btn light' : 'icon'}" aria-label="${t || 'Прослушать пример'}" data-speech="${h(v)}" onclick="speak(this,${speed})">${ico('sound', 18)}${t}</button>`;
}
function stopSpeech() {

  voice = null;
  window.speechSynthesis?.cancel();
  document.querySelectorAll('.playing').forEach((e) => e.classList.remove('playing'));
}
function speak(button, speed) {
  const playing = button.classList.contains('playing');
  stopSpeech();
  if (playing) return;
  if (!('speechSynthesis' in window)) {
    toast('Озвучка недоступна. Текст доступен без озвучки.');
    return;
  }
  const u = new SpeechSynthesisUtterance(button.dataset.speech);
  voice = u;
  u.lang = s('lang', 'en-GB');
  u.rate = speed * s('rate',1);
  const vs = speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith('en'));
  u.voice =
    vs.find((v) => v.lang === u.lang && v.localService) ||
    vs.find((v) => v.lang === u.lang) ||
    vs[0] ||
    null;
  button.classList.add('playing');
  u.onend = () => {
    if (voice === u) stopSpeech();
  };
  u.onerror = () => {
    if (voice === u) {
      stopSpeech();
      toast('Нет английского голоса. Откройте текст или выберите другой голос.');
    }
  };
  speechSynthesis.speak(u);
}
function recorder() {
  return `<div class="actions"><button class="btn light" type="button" id="record" onclick="record()">${ico('mic')} Записать ответ</button><span class="small" id="rstatus" role="status"></span></div><div id="audio"></div><small>Запись можно прослушать до перехода на другую страницу. Микрофон включается только по кнопке.</small>`;
}
function stopRecording(discard) {
  if (rec) {
    const r = rec;
    rec = null;
    if (discard) r.onstop = null;
    if (r.state !== 'inactive') r.stop();
    r.stream.getTracks().forEach((t) => t.stop());
  }
  if (recordURL && discard) {
    URL.revokeObjectURL(recordURL);
    recordURL = null;
  }
}
async function record() {
  const b = $('#record'),
    out = $('#audio'),
    label = $('#rstatus');
  if (rec) {
    stopRecording(false);
    return;
  }
  stopSpeech();
  stopRecording(true);
  out.innerHTML = '';
  b.disabled = true;
  label.textContent = 'Разрешите доступ к микрофону';
  try {
    if (!window.MediaRecorder || !navigator.mediaDevices?.getUserMedia) throw Error();
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (!b.isConnected) {
      stream.getTracks().forEach((t) => t.stop());
      return;
    }
    let r;
    try {
      r = new MediaRecorder(stream);
    } catch (err) {
      stream.getTracks().forEach((t) => t.stop());
      throw err;
    }
    const chunks = [];
    rec = r;
    r.ondataavailable = (e) => {
      if (e.data.size) chunks.push(e.data);
    };
    r.onstop = () => {
      if (!b.isConnected) return;
      recordURL = URL.createObjectURL(new Blob(chunks, { type: r.mimeType }));
      out.innerHTML = '<audio controls src="' + recordURL + '"></audio>';
      b.innerText = 'Записать ещё раз';
      label.textContent = 'Готово';
    };
    r.start();
    label.textContent = 'Идёт запись';
    b.innerText = 'Остановить';
  } catch {
    stopRecording(true);
    label.textContent = 'Микрофон недоступен. Можно произнести фразу вслух.';
  } finally {
    b.disabled = false;
  }
}
window.addEventListener('pagehide', () => {
  stopRecording(true);
  stopSpeech();
});
