'use strict';
const $ = s => document.querySelector(s);
const app = $('#app'), bar = $('#bar');
let BANK = [], BY_ID = new Map(), STATE = { results: [], practice: [], bookmarks: [], settings: {} };
let LIST = [], timer = null;
let HANDNOTES = [], SUGGESTIONS = [], VIVA = { intro: '', items: [] };
/* STATIC_SITE: the online copy (GitHub Pages) has no server — questions come from data/*.json and
   progress lives in this browser (localStorage) and, after Google sign-in, in the user's own cloud copy. */
const STATIC = !!window.STATIC_SITE;

const GENERAL = ['gk', 'bangla', 'english', 'math'];
const NAMES = {
  'ai-and-ml': 'AI & ML', algorithm: 'Algorithm', bangla: 'বাংলা', 'c-programming': 'C Programming',
  'cloud-computing': 'Cloud Computing', 'compiler-and-toc': 'Compiler & TOC', 'computer-fundamental': 'Computer Fundamentals',
  'computer-network-security': 'Network Security', 'computer-networks': 'Computer Networks', 'data-structure': 'Data Structure',
  database: 'Database', dld: 'Digital Logic Design', 'electrical-and-electronics': 'Electrical & Electronics', english: 'English',
  gk: 'সাধারণ জ্ঞান', math: 'গণিত ও IQ', 'mechanical-engineering': 'Mechanical', 'microprocessor-and-computer-architecture': 'Microprocessor & Architecture',
  'ms-office': 'MS Office', oop: 'OOP', 'operating-system': 'Operating System', 'programming-languages': 'Programming Languages',
  'software-engineering': 'Software Engineering', 'web-technology': 'Web Technology'
};
const tn = t => NAMES[t] || t;
const LETTERS = ['ক', 'খ', 'গ', 'ঘ', 'ঙ'];

const IT_QUOTA = { database: 8, 'computer-networks': 7, 'operating-system': 6, 'data-structure': 6, 'software-engineering': 6,
  algorithm: 5, oop: 5, 'computer-network-security': 5, 'web-technology': 4, 'microprocessor-and-computer-architecture': 4,
  dld: 4, 'c-programming': 3, 'computer-fundamental': 2, 'cloud-computing': 2, 'ai-and-ml': 2, 'electrical-and-electronics': 1 };
const PRESETS = {
  daily: { title: 'আজকের IT Model Test', minutes: 40, quota: scale(IT_QUOTA, 50), daily: true },
  general: { title: 'আজকের General Test', minutes: 25, quota: { gk: 10, bangla: 8, english: 8, math: 4 }, daily: true },
  bbad: { title: 'Full Model Test — BB AD (ICT) pattern', minutes: 100, quota: Object.assign({}, IT_QUOTA, { gk: 10, math: 20 }) },
  mixed: { title: 'Full Model Test — Govt IT mixed', minutes: 90, quota: Object.assign(scale(IT_QUOTA, 60), { bangla: 10, english: 10, gk: 10, math: 10 }) }
};
function scale(quota, total) {
  const sum = Object.values(quota).reduce((a, b) => a + b, 0), out = {};
  const parts = Object.entries(quota).map(([k, v]) => [k, v * total / sum]);
  parts.forEach(([k, v]) => out[k] = Math.floor(v));
  let left = total - Object.values(out).reduce((a, b) => a + b, 0);
  parts.sort((a, b) => (b[1] % 1) - (a[1] % 1)).forEach(([k]) => { if (left > 0) { out[k]++; left--; } });
  return out;
}

/* ---------- helpers ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
marked.use({ gfm: true, renderer: {
  html: h => esc(h),                       // questions about HTML must show their tags
  link: (href, title, text) => /^(https?:|\/?repo\/)/i.test(href) ? `<a href="${esc(href)}" target="_blank" rel="noopener">${text}</a>` : text,
  image: (href, title, text) => /^(\/?repo\/|https?:)/.test(href) ? `<img src="${esc(href)}" alt="${esc(text)}" loading="lazy">` : esc(text)
} });
function md(text) {
  const math = [];
  const safe = String(text).replace(/(```[\s\S]*?```|`[^`\n]*`)|\$\$([\s\S]+?)\$\$|\$((?:\\.|[^$\n\\])+?)\$/g, (m, code, block, one) => {
    if (code) return code;
    math.push(katex.renderToString(block || one, { throwOnError: false, displayMode: !!block }));
    return `@@M${math.length - 1}@@`;
  });
  return '<div class="md">' + marked.parse(safe).replace(/@@M(\d+)@@/g, (m, i) => math[+i]) + '</div>';
}
const ymd = (d = new Date()) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const days = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
const addDays = (d, n) => new Date(Date.parse(d) + n * 86400000).toISOString().slice(0, 10);
const fmtTime = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600); return (h ? h + ':' : '') + String(Math.floor(s % 3600 / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
const r2 = x => Math.round(x * 100) / 100;
const settings = () => {
  const s = Object.assign({ correct: 1, wrong: 0.25, cut: 50, examDate: '', questionSource: 'both', perQSec: 36 }, STATE.settings);
  if (STATE.settings && STATE.settings.questionSource === undefined) {
    if (STATE.settings.removePractice !== undefined) s.questionSource = STATE.settings.removePractice ? 'previous' : 'both';
    else if (STATE.settings.practiceSet !== undefined) s.questionSource = STATE.settings.practiceSet ? 'both' : 'previous';
  }
  return s;
};
/* one global rule for every MCQ exam: duration = question-count × per-question-time.
   user sets only the count anywhere; the time is computed from this. */
const perQSec = () => Math.max(1, +settings().perQSec || 36);
const examMinutes = n => n * perQSec() / 60;         // may be fractional; the timer uses exact seconds
const gradable = q => q.answer !== null && q.options.length > 1;
const isVisible = q => { if (!q) return false; const src = settings().questionSource; return src === 'both' || src === q.source; };
const visibleBank = () => BANK.filter(isVisible);
const examPool = () => visibleBank().filter(q => gradable(q) && !q.conflict);
function rng(seed) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
}
const shuffle = (a, r = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
async function post(url, data) {
  if (STATIC) return Store.save(url, data);
  const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  if (!r.ok) throw new Error(r.status);
  return r.json();
}
const failed = () => alert(STATIC ? 'সেভ করা যায়নি। ব্রাউজারের জায়গা ভরে গেছে কিনা দেখুন (সেটিংস → Progress export করে রাখুন)।'
  : 'সেভ করা যায়নি। start-exam.bat-এর কালো window-টা চালু আছে কিনা দেখুন।');

/* ---------- online (static) storage: localStorage + optional cloud copy ---------- */
const LS_KEY = 'livemcq-state-v1';
const KEEP = ['results', 'practice', 'written', 'writtenResults', 'drafts', 'bookmarks', 'settings', 'course', 'deleted'];
const progressOnly = () => Object.fromEntries(KEEP.map(k => [k, STATE[k]]));
const Store = {
  load() { try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; } catch (e) { return {}; } },
  persist() {
    const data = progressOnly();
    localStorage.setItem(LS_KEY, JSON.stringify(data));
    if (window.CLOUD) window.CLOUD.push(data);
  },
  async save(url, data) {
    let saved = null;
    if (url === '/api/results' || url === '/api/written-results') {
      const head = url === '/api/written-results' ? 'written' : (String(data.exam_id).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 60) || 'exam');
      saved = head + '_' + new Date().toISOString().replace(/[-:.TZ]/g, '') + '.json';
      data.file = saved;
    }
    this.persist();                       // the caller has already put the change into STATE
    return saved ? { saved } : { ok: true };
  }
};
/* merge another copy of the progress (cloud, or an imported file) into STATE */
function mergeProgress(o) {
  o = o || {};
  const byFile = (a, b) => { const m = new Map((a || []).map(x => [x.file, x])); (b || []).forEach(x => x && x.file && !m.has(x.file) && m.set(x.file, x)); return [...m.values()]; };
  const byEvent = (a, b) => { const m = new Map(); [...(a || []), ...(b || [])].forEach(e => e && m.set(e.id + '|' + e.at, e)); return [...m.values()]; };
  STATE.deleted = [...new Set([...(STATE.deleted || []), ...(o.deleted || [])])];
  const gone = new Set(STATE.deleted), alive = list => list.filter(r => !gone.has(r.file));
  STATE.results = alive(byFile(STATE.results, o.results));
  STATE.writtenResults = alive(byFile(STATE.writtenResults, o.writtenResults));
  STATE.practice = byEvent(STATE.practice, o.practice);
  STATE.written = byEvent(STATE.written, o.written);
  STATE.bookmarks = [...new Set([...(STATE.bookmarks || []), ...(o.bookmarks || [])])];
  STATE.drafts = Object.assign({}, o.drafts, STATE.drafts);
  STATE.settings = Object.assign({}, STATE.settings, o.settings);
  STATE.course = mergeCourse(STATE.course, o.course);
}
/* per class: done if either copy says so, and the furthest watched point */
function mergeCourse(a, b) {
  const out = Object.assign({}, a);
  Object.entries(b || {}).forEach(([v, x]) => {
    const y = out[v];
    out[v] = !y ? x : Object.assign({}, y, x, { done: !!(x.done || y.done), t: Math.max(x.t || 0, y.t || 0),
      d: Math.max(x.d || 0, y.d || 0), at: (x.at || '') > (y.at || '') ? x.at : y.at });
  });
  return out;
}
let appReady; const READY = new Promise(r => appReady = r);
window.LIVEMCQ = { ready: READY, progress: progressOnly, merge: o => { mergeProgress(o); if (STATIC) localStorage.setItem(LS_KEY, JSON.stringify(progressOnly())); }, refresh: () => route(), account: { signedIn: false }, toggleSignIn: () => alert('এই সাইটে Google sign-in চালু নেই।') };
function exportProgress() {
  const blob = new Blob([JSON.stringify(progressOnly(), null, 1)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = 'livemcq-progress-' + ymd() + '.json'; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
async function importProgress(file) {
  let data;
  try { data = JSON.parse(await file.text()); } catch (e) { return alert('ফাইলটা পড়া যায়নি।'); }
  mergeProgress(data);
  if (STATIC) Store.persist();
  else {   // local server: write the merged copy back through the normal API
    try {
      const gone = new Set(STATE.deleted);
      for (const r of data.results || []) if (r.file && !gone.has(r.file) && !STATE.results.some(x => x !== r && x.file === r.file)) await post('/api/results', r);
      for (const r of data.writtenResults || []) if (!gone.has(r.file)) await post('/api/written-results', r);
      if ((STATE.deleted || []).length) await post('/api/delete-results', { files: STATE.deleted });
      if ((data.practice || []).length) await post('/api/practice', data.practice);
      if ((data.written || []).length) await post('/api/written-grade', data.written);
      await post('/api/bookmarks', STATE.bookmarks); await post('/api/drafts', STATE.drafts); await post('/api/settings', STATE.settings);
      await post('/api/course', STATE.course);
    } catch (e) { return failed(); }
  }
  alert('Progress যোগ হয়েছে।'); route();
}

/* ---------- audio: read a question aloud (browser TTS) ---------- */
const TTS = window.speechSynthesis || null;
function bnVoice() {
  if (!TTS) return null;
  const v = TTS.getVoices();
  return v.find(x => /^bn/i.test(x.lang)) || v.find(x => /bangla|bengali/i.test(x.name)) || null;
}
function speakOne(text) {
  if (!TTS || !text) return;
  const u = new SpeechSynthesisUtterance(text);
  const v = bnVoice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'bn-BD';
  u.rate = 0.95; TTS.speak(u);
}
function stopSpeak() { if (TTS) TTS.cancel(); }
/* plain text of a rendered question card, for speaking */
function cardText(qEl) {
  const parts = [];
  const q = qEl.querySelector(':scope > .md'); if (q) parts.push(q.textContent.trim());
  qEl.querySelectorAll('.opt').forEach(o => { const t = o.textContent.replace(/\s+/g, ' ').trim(); if (t) parts.push(t); });
  return parts.join('। ');
}
let playingAll = false;
function playAll(scope) {
  if (!TTS) return alert('এই ব্রাউজারে কথা বলার সুবিধা নেই।');
  stopSpeak();
  if (playingAll) { playingAll = false; return; }
  playingAll = true;
  const cards = [...scope.querySelectorAll('.q')];
  (function next(i) {
    if (!playingAll || i >= cards.length) { playingAll = false; return; }
    const u = new SpeechSynthesisUtterance(cardText(cards[i]));
    const v = bnVoice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'bn-BD';
    u.rate = 0.95; u.onend = () => next(i + 1); TTS.speak(u);
  })(0);
}

/* ---------- a question's own history, for the review chip ---------- */
function qStat(id) {
  let seen = 0, correct = 0, last = null, lastAt = '';
  const push = (st, at) => { seen++; if (st === 'correct') correct++; if (!lastAt || at >= lastAt) { lastAt = at; last = st; } };
  STATE.results.forEach(r => r.answers.forEach(a => { if (a.id === id) push(a.status, r.submitted_at); }));
  (STATE.practice || []).forEach(p => { if (p.id === id) push(p.status, p.at); });
  return { seen, correct, last };
}

/* ---------- a reusable modal (explanation, image lightbox) ---------- */
function modal(html, cls) {
  const bg = document.createElement('div');
  bg.className = 'modal-bg';
  bg.innerHTML = `<div class="modal ${cls || ''}"><button class="modal-x" aria-label="বন্ধ">×</button><div class="modal-body">${html}</div></div>`;
  bg.addEventListener('click', e => { if (e.target === bg || e.target.closest('.modal-x')) bg.remove(); });
  document.body.appendChild(bg);
  return bg;
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') { const m = document.querySelector('.modal-bg:last-of-type'); if (m) m.remove(); } });
/* explanation text, kept out of the DOM so it opens in a focused modal on demand. The online copy keeps the
   explanations out of bank.json (q.hasExpl only) and loads one topic's data/explanations/<topic>.json when asked. */
const EXPL = new Map(), EXPL_TOPICS = new Map();
const loadExplanations = topic => EXPL_TOPICS.get(topic) || EXPL_TOPICS.set(topic,
  fetch(`data/explanations/${encodeURIComponent(topic)}.json`).then(r => r.ok ? r.json() : {}).catch(() => ({}))
    .then(all => { Object.entries(all).forEach(([id, text]) => EXPL.set(id, text)); })).get(topic);

/* ---------- history: wrong / skipped questions and spaced revision ---------- */
const GAPS = [1, 3, 7, 21];
function progress() {
  const events = [];
  STATE.results.forEach(r => r.answers.forEach(a => events.push({ id: a.id, status: a.status, at: r.submitted_at })));
  STATE.practice.forEach(p => events.push(p));
  events.sort((a, b) => a.at < b.at ? -1 : 1);
  const map = new Map();
  for (const e of events) {
    const h = map.get(e.id) || { seen: 0, wrong: 0, step: -1, due: null };
    const day = ymd(new Date(e.at));
    h.seen++;
    if (e.status !== 'correct') { h.wrong++; h.step = 0; h.due = addDays(day, GAPS[0]); }
    else if (h.due && day >= h.due) { h.step++; h.due = h.step < GAPS.length ? addDays(day, GAPS[h.step]) : null; }
    map.set(e.id, h);
  }
  return map;
}
const pending = () => [...progress()].filter(([id, h]) => h.due && BY_ID.has(id) && isVisible(BY_ID.get(id)));
const dueToday = () => pending().filter(([, h]) => h.due <= ymd()).map(([id]) => BY_ID.get(id));

/* ---------- question card ---------- */
function card(q, n, extra = {}) {
  const marked = STATE.bookmarks.includes(q.id), view = extra.view;
  const opts = q.options.map((o, i) => {
    let cls = '';
    if (extra.sel === i) cls = 'sel';
    if (view) cls = i === q.answer ? 'right' : i === extra.chosen ? 'wrong' : '';
    return `<div class="opt ${cls}" role="button" tabindex="0" data-i="${i}"><span class="dot">${LETTERS[i]}</span><span>${md(o)}</span></div>`;
  }).join('');
  const sayBtn = (view || extra.audio) && TTS ? '<button class="say" title="প্রশ্নটি শুনুন" aria-label="শুনুন">🔊</button>' : '';
  return `<div class="q" data-id="${q.id}" data-n="${n}">
    <div class="qhead"><div class="row"><b>প্রশ্ন ${n}</b>${q.topic ? `<span class="pill">${esc(tn(q.topic))}</span>` : ''}
      ${q.conflict ? '<span class="pill warn">⚠ দুই জায়গায় দুই রকম উত্তর, যাচাই করুন</span>' : ''}</div>
      <div class="row">${sayBtn}<button class="star ${marked ? 'on' : ''}" title="পছন্দের তালিকা">★</button></div></div>
    ${md(q.q)}${opts}
    <div class="after">${view ? answerBlock(q) : ''}</div></div>`;
}
function answerBlock(q) {
  const right = q.answer !== null && q.answer !== undefined ? `${LETTERS[q.answer]}) ${md(q.options[q.answer])}` : md(q.answerText || '—');
  const tags = (q.exams || []).map(e => `<span class="pill">${esc(e)}</span>`).join(' ');
  const st = qStat(q.id);
  const chip = st.seen ? `<span class="pill ${st.last === 'correct' ? 'ok' : 'warn'}">আপনি: ${st.seen}× দেখেছেন · সঠিক ${st.correct}× · শেষ: ${st.last === 'correct' ? '✓' : '✗'}</span>` : '';
  let explBtn = '';
  if (q.explanation) EXPL.set(q.id, q.explanation);
  if (q.explanation || q.hasExpl) explBtn = `<button class="expl-btn" data-eid="${esc(q.id)}" data-topic="${esc(q.topic || '')}">📖 ব্যাখ্যা দেখুন</button>`;
  return `<div class="expl"><b>সঠিক উত্তর:</b> ${right}<div class="row" style="margin-top:8px">${explBtn}${chip}${tags}</div></div>`;
}
app.addEventListener('click', e => {
  const star = e.target.closest('.star'); if (!star) return;
  const id = star.closest('.q').dataset.id, set = new Set(STATE.bookmarks);
  set.has(id) ? set.delete(id) : set.add(id);
  STATE.bookmarks = [...set]; star.classList.toggle('on');
  post('/api/bookmarks', STATE.bookmarks).catch(failed);
});
app.addEventListener('click', e => {
  const say = e.target.closest('.say'); if (!say) return;
  stopSpeak(); speakOne(cardText(say.closest('.q')));
});
app.addEventListener('click', e => {
  const btn = e.target.closest('.expl-btn'); if (!btn) return;
  const show = () => { const ex = EXPL.get(btn.dataset.eid); modal(`<h2>ব্যাখ্যা</h2>${ex ? md(ex) : '<p class="mut">ব্যাখ্যা নেই।</p>'}`); };
  if (EXPL.has(btn.dataset.eid) || !btn.dataset.topic) return show();
  btn.disabled = true;
  loadExplanations(btn.dataset.topic).then(() => { btn.disabled = false; show(); });
});
app.addEventListener('click', e => {
  const img = e.target.closest('.md img'); if (!img || img.closest('.opt')) return;
  modal(`<img class="light" src="${esc(img.getAttribute('src'))}" alt="">`, 'img');
});
app.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('opt')) { e.preventDefault(); e.target.click(); } });

/* ---------- practice: answer and see the result at once ---------- */
function practice(title, list, page = 0, scope = null) {
  const size = 20, pages = Math.max(1, Math.ceil(list.length / size));
  const part = list.slice(page * size, (page + 1) * size);
  app.innerHTML = `<h1>${esc(title)}</h1><p class="mut">${list.length} টি প্রশ্ন · option-এ click করলেই উত্তর দেখাবে</p>
    <div class="row" style="margin:10px 0">${list.some(gradable) ? '<button class="primary" id="asExam">এগুলো দিয়ে পরীক্ষা দিন</button>' : ''}${TTS ? '<button id="playAll">🔊 সব শুনুন</button>' : ''}</div>
    ${scope ? scopeHistory(scope) : ''}
    <div id="qs">${part.map((q, i) => card(q, page * size + i + 1, { audio: true })).join('') || '<p class="mut">এখানে কোনো প্রশ্ন নেই।</p>'}</div>
    ${part.filter(q => !gradable(q)).length ? '<p class="mut">যেসব প্রশ্নে বাছাই করার option নেই, সেগুলোতে click করে উত্তর দেখুন।</p>' : ''}
    <div class="row between"><button id="prev" ${page ? '' : 'disabled'}>← আগের</button><span>${page + 1} / ${pages}</span><button id="next" ${page + 1 < pages ? '' : 'disabled'}>পরের →</button></div>`;
  window.scrollTo(0, 0);
  $('#prev').onclick = () => practice(title, list, page - 1, scope);
  $('#next').onclick = () => practice(title, list, page + 1, scope);
  if ($('#delScope')) $('#delScope').onclick = () => {
    const files = scopeResults(scope).map(r => r.file);
    if (confirm(`"${title}"-এর ${files.length} টি পরীক্ষা Exam History থেকে মুছে ফেলবেন? এটা ফেরানো যাবে না।`))
      deleteResults(files).then(() => practice(title, list, page, scope));
  };
  if ($('#playAll')) $('#playAll').onclick = e => { const on = !playingAll; playAll($('#qs')); e.target.textContent = on ? '⏹ থামান' : '🔊 সব শুনুন'; };
  if ($('#leftExam')) $('#leftExam').onclick = () =>
    startExam({ id: 'custom', title: leftTitle(title), questions: shuffle(coverage(scope.topic, scope.sub).left), scope });
  if ($('#asExam')) $('#asExam').onclick = () => {
    const chosen = shuffle(list.filter(gradable));   // সব প্রশ্ন, কোনো ক্যাপ নেই — সময় auto = প্রশ্ন × per-question-time
    startExam({ id: 'custom', title, questions: chosen, scope });
  };
  part.forEach((q, k) => {
    const el = $('#qs').children[k];
    if (!gradable(q)) {
      const b = document.createElement('button'); b.textContent = 'উত্তর দেখুন';
      b.onclick = () => { el.querySelector('.after').innerHTML = answerBlock(q); b.remove(); };
      el.appendChild(b); return;
    }
    let done = false;
    el.addEventListener('click', e => {
      const o = e.target.closest('.opt'); if (!o || done) return;
      done = true;
      const i = +o.dataset.i, opts = el.querySelectorAll('.opt');
      opts[q.answer].classList.add('right');
      if (i !== q.answer) o.classList.add('wrong');
      el.querySelector('.after').innerHTML = answerBlock(q);
      const event = { id: q.id, status: i === q.answer ? 'correct' : 'wrong', at: new Date().toISOString() };
      STATE.practice.push(event); post('/api/practice', [event]).catch(failed);
    });
  });
}

/* ---------- build an exam ---------- */
function pick(quota, seed) {
  const r = seed ? rng(seed) : Math.random, hist = seed ? null : progress(), pool = examPool(), out = [];
  for (const [topic, k] of Object.entries(quota)) {
    let list = shuffle(pool.filter(q => q.topic === topic), r);
    if (hist) list.sort((a, b) => (hist.has(a.id) ? 1 : 0) - (hist.has(b.id) ? 1 : 0));   // unseen questions first
    out.push(...list.slice(0, k));
  }
  return out;
}
function presetExam(key) {
  const p = PRESETS[key], id = p.daily ? `${key}-${ymd()}` : key;
  return { id, title: p.daily ? `${p.title} (${ymd()})` : p.title, minutes: p.minutes, questions: pick(p.quota, p.daily ? id : null) };
}

/* ---------- exam ---------- */
const SAVED = 'livemcq-running';
const running = () => { try { return JSON.parse(localStorage.getItem(SAVED)); } catch (e) { return null; } };
const keep = s => { try { localStorage.setItem(SAVED, JSON.stringify(s)); } catch (e) { /* private mode */ } };
const drop = () => { try { localStorage.removeItem(SAVED); } catch (e) { /* ignore */ } };

function startExam(exam) {
  if (!exam.questions.length) return alert('এই বাছাইয়ে কোনো প্রশ্ন নেই।');
  const old = running();
  if (old && !confirm('আরেকটি পরীক্ষা চলছে। সেটা বাতিল করে নতুনটা শুরু করবেন?')) { location.hash = '#/exam'; return; }
  const s = settings();
  const marks = exam.marks || { correct: +s.correct, wrong: -Math.abs(+s.wrong) };
  keep({ id: exam.id, title: exam.title, minutes: examMinutes(exam.questions.length), ids: exam.questions.map(q => q.id),
         marks, startedAt: Date.now(), answers: {}, scope: exam.scope || null });
  if (location.hash === '#/exam') route(); else location.hash = '#/exam';
}
function examScreen() {
  const S = running();
  if (!S) { location.hash = '#/'; return; }
  const qs = S.ids.map(id => BY_ID.get(id)).filter(Boolean);
  app.innerHTML = `<h1>${esc(S.title)}</h1><p class="mut">${qs.length} প্রশ্ন · ${Math.round(S.minutes)} মিনিট (${perQSec()}s × প্রশ্ন) · সঠিক +${S.marks.correct} · ভুল ${S.marks.wrong} · একই option আবার চাপলে উত্তর মুছে যায়</p>
    <div class="exbar"><div class="row" id="exfilter">
        <button data-f="all" class="primary">সব</button><button data-f="answered">উত্তর দেওয়া</button><button data-f="blank">বাকি</button></div>
      <div class="nav" id="nav">${qs.map((q, i) => `<button data-j="${i}" class="${S.answers[q.id] !== undefined ? 'done' : ''}">${i + 1}</button>`).join('')}</div></div>
    <div id="qs" style="margin-top:12px">${qs.map((q, i) => card(q, i + 1, { sel: S.answers[q.id] })).join('')}</div>`;
  bar.innerHTML = `<span id="timer"></span><span id="count"></span><button class="primary" id="submit">Submit</button><button id="cancel">বাতিল</button>`;
  const count = () => $('#count').textContent = `${Object.keys(S.answers).length} / ${qs.length}`;
  const cards = () => $('#qs').children;
  const markNav = idx => $('#nav').children[idx].classList.toggle('done', S.answers[cards()[idx].dataset.id] !== undefined);
  let filterMode = 'all';
  const applyFilter = () => { [...cards()].forEach(el => {
      const ans = S.answers[el.dataset.id] !== undefined;
      el.style.display = (filterMode === 'all' || (filterMode === 'answered') === ans) ? '' : 'none';
    }); };
  $('#exfilter').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return;
    filterMode = b.dataset.f; $('#exfilter').querySelectorAll('button').forEach(x => x.classList.toggle('primary', x === b)); applyFilter(); };
  $('#nav').onclick = e => { const b = e.target.closest('[data-j]'); if (!b) return;
    const el = cards()[+b.dataset.j]; el.style.display = ''; el.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
  $('#qs').onclick = e => {
    const o = e.target.closest('.opt'); if (!o) return;
    const el = o.closest('.q'), id = el.dataset.id, i = +o.dataset.i;
    if (S.answers[id] === i) delete S.answers[id]; else S.answers[id] = i;
    el.querySelectorAll('.opt').forEach((x, k) => x.classList.toggle('sel', S.answers[id] === k));
    keep(S); count(); markNav(+el.dataset.n - 1); applyFilter();
  };
  const tick = () => {
    const left = S.minutes * 60 - (Date.now() - S.startedAt) / 1000;
    $('#timer').textContent = fmtTime(left);
    $('#timer').classList.toggle('low', left < 120);
    if (left <= 0) finish(S, qs, true);
  };
  $('#submit').onclick = () => { if (confirm(`${qs.length - Object.keys(S.answers).length} টি প্রশ্ন বাকি আছে। Submit করবেন?`)) finish(S, qs, false); };
  $('#cancel').onclick = () => { if (confirm('পরীক্ষাটা বাতিল করবেন? কিছুই সেভ হবে না।')) { drop(); location.hash = '#/'; } };
  window.scrollTo(0, 0); count();
  timer = setInterval(tick, 500); tick();
}
async function finish(S, qs, auto) {
  clearInterval(timer); bar.innerHTML = ''; drop();
  const answers = qs.map((q, i) => {
    const chosen = S.answers[q.id] === undefined ? null : S.answers[q.id];
    return { id: q.id, n: i + 1, topic: q.topic, chosen, correct_idx: q.answer,
             status: chosen === null ? 'skipped' : chosen === q.answer ? 'correct' : 'wrong', q: q.q, options: q.options };
  });
  const count = st => answers.filter(a => a.status === st).length;
  const correct = count('correct'), wrong = count('wrong');
  const res = {
    exam_id: S.id, exam_title: S.title, submitted_at: new Date().toISOString(),
    time_used_sec: Math.round(Math.min(S.minutes * 60, (Date.now() - S.startedAt) / 1000)), time_limit_sec: S.minutes * 60,
    auto_submitted: auto, marks: S.marks, score: r2(correct * S.marks.correct + wrong * S.marks.wrong),
    max_score: r2(qs.length * S.marks.correct), correct, wrong, skipped: count('skipped'), answers
  };
  if (S.scope) res.scope = S.scope;
  STATE.results.push(res);
  try { res.file = (await post('/api/results', res)).saved; } catch (e) { keep(S); failed(); STATE.results.pop(); return route(); }
  location.hash = '#/result/' + encodeURIComponent(res.file);
}

/* what "আবার পরীক্ষা দিন" on a result takes: for a subject exam, every question of its scope not yet answered in
   that subject's exams; for any other exam, the questions this exam left unanswered */
function retryOf(res) {
  const scope = scopeOf(res);
  if (scope) return { scope, cover: coverage(scope.topic, scope.sub), list: coverage(scope.topic, scope.sub).left };
  return { scope: null, list: res.answers.filter(a => a.status === 'skipped').map(a => BY_ID.get(a.id)).filter(q => q && gradable(q)) };
}
function retryCard(res) {
  const r = retryOf(res), name = r.scope ? esc(r.scope.sub || 'সব প্রশ্ন') : '';
  if (r.cover && !r.cover.left.length && r.cover.total)
    return `<div class="card scopehist"><b>✓ ${name}-এর সব ${r.cover.total} টি প্রশ্ন পরীক্ষায় দেওয়া হয়েছে — subtopic-এ সবুজ ✓ উঠেছে</b></div>`;
  if (!r.list.length) return '';
  if (r.cover) {
    const pct = Math.round(r.cover.done / r.cover.total * 100);
    return `<div class="card scopehist part"><div class="cover">
        <div class="row between"><b>${name}: পরীক্ষায় উত্তর দিয়েছেন ${r.cover.done}/${r.cover.total} টি প্রশ্নে</b><span>${pct}%</span></div>
        <div class="meter"><i style="width:${pct}%"></i></div>
        <div class="row between"><span>বাকি ${r.list.length} টি প্রশ্নে উত্তর দিলে সবুজ ✓ উঠবে</span>
          <button class="primary" id="retry">বাকি ${r.list.length} টি দিয়ে পরীক্ষা দিন</button></div></div></div>`;
  }
  return `<div class="card scopehist part"><div class="row between"><b>${r.list.length} টি প্রশ্নের উত্তর দেননি</b>
      <button class="primary" id="retry">উত্তর না দেওয়া ${r.list.length} টি দিয়ে আবার পরীক্ষা দিন</button></div></div>`;
}
function resultScreen(file) {
  const res = STATE.results.find(r => r.file === file);
  if (!res) { location.hash = '#/results'; return; }
  const pct = res.max_score ? Math.round(res.score / res.max_score * 100) : 0, cut = +settings().cut;
  const topics = {};
  res.answers.forEach(a => { const t = topics[a.topic] || (topics[a.topic] = { n: 0, ok: 0 }); t.n++; if (a.status === 'correct') t.ok++; });
  const rows = Object.entries(topics).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n).map(([t, v]) =>
    `<tr><td>${esc(tn(t))}</td><td>${v.ok}/${v.n}</td><td><div class="meter"><i style="width:${v.ok / v.n * 100}%"></i></div></td></tr>`).join('');
  app.innerHTML = `<div class="card"><h1>${esc(res.exam_title)}</h1>
      <p class="mut">${new Date(res.submitted_at).toLocaleString()}${res.auto_submitted ? ' · সময় শেষে auto submit' : ''}</p>
      <div class="tiles"><div><b>${esc(res.score)}/${esc(res.max_score)}</b>নম্বর</div><div><b>${esc(res.correct)}</b>সঠিক</div><div><b>${esc(res.wrong)}</b>ভুল</div>
        <div><b>${esc(res.skipped)}</b>বাদ</div><div><b>${fmtTime(res.time_used_sec)}</b>সময়</div></div>
      <p><b>${pct >= cut ? '✅ Target পূরণ হয়েছে' : '❌ Target থেকে পিছিয়ে'}</b> — আপনি ${pct}%, target ${cut}%</p></div>
    ${retryCard(res)}
    <div class="card"><h2>Topic অনুযায়ী (দুর্বলটা আগে)</h2><table class="t">${rows}</table></div>
    <div class="row" style="margin-bottom:10px">${['wrong', 'skipped', 'correct', 'all'].map(f => `<button data-f="${f}">${{ wrong: 'ভুল', skipped: 'বাদ', correct: 'সঠিক', all: 'সব' }[f]}</button>`).join('')}${TTS ? '<button id="playAll">🔊 সব শুনুন</button>' : ''}</div>
    <div id="qs"></div>`;
  if ($('#playAll')) $('#playAll').onclick = e => { const on = !playingAll; playAll($('#qs')); e.target.textContent = on ? '⏹ থামান' : '🔊 সব শুনুন'; };
  if ($('#retry')) $('#retry').onclick = () => { const r = retryOf(res); startExam({ id: 'custom', title: leftTitle(res.exam_title), questions: shuffle(r.list), scope: r.scope }); };
  const draw = f => {
    app.querySelectorAll('[data-f]').forEach(b => b.classList.toggle('primary', b.dataset.f === f));
    $('#qs').innerHTML = res.answers.filter(a => f === 'all' || a.status === f).map(a => {
      const now = BY_ID.get(a.id) || {};
      const q = { id: a.id, topic: a.topic, q: a.q || now.q || '(প্রশ্নটি আর bank-এ নেই)', options: a.options || now.options || [],
                  answer: a.correct_idx, explanation: now.explanation, hasExpl: now.hasExpl, exams: now.exams };
      return card(q, a.n, { view: true, chosen: a.chosen });
    }).join('') || '<p class="mut">কিছু নেই।</p>';
  };
  app.querySelectorAll('[data-f]').forEach(b => b.onclick = () => draw(b.dataset.f));
  draw(res.wrong ? 'wrong' : 'all');
  window.scrollTo(0, 0);
}

/* ---------- home ---------- */
const tile = (href, title, note) => `<a class="tile" href="${href}"><b>${title}</b><small>${note}</small></a>`;
function home() {
  const today = ymd(), s = settings();
  const done = new Set(STATE.results.map(r => r.exam_id));
  const practised = STATE.practice.filter(p => ymd(new Date(p.at)) === today).length;
  const examsToday = STATE.results.filter(r => ymd(new Date(r.submitted_at)) === today).length;
  const left = s.examDate ? days(today, s.examDate) : null;
  const plan = routine(), now = plan && plan.find(p => p.date === today);
  const due = dueToday().length, wdue = writtenDue().length;
  app.innerHTML = `${wRunning() ? '<div class="card row between"><b>একটি written পরীক্ষা চলছে</b><a class="btn primary" href="#/wrunning">ফিরে যান</a></div>' : ''}
    ${running() ? '<div class="card row between"><b>একটি পরীক্ষা চলছে</b><a class="btn primary" href="#/exam">ফিরে যান</a></div>' : ''}
    <div class="card"><div class="row between"><div><h1>আজকের কাজ</h1>
      <p class="mut">পরীক্ষা দিয়েছেন ${examsToday} টি · practice ${practised} টি · MCQ revision ${due} টি · written revision ${wdue} টি${left !== null && left >= 0 ? ` · পরীক্ষার বাকি <b>${left}</b> দিন` : ''}</p></div>
      ${now ? `<a class="btn primary" href="#/routine">আজ (দিন ${now.day}): ${esc(now.units.length ? now.units.map(u => (u.v ? 'Class ' + u.v + ' · ' : '') + u.it).join(' + ') : 'Revision + Full Model Test')}</a>` : '<a class="btn" href="#/routine">রুটিন বানান</a>'}</div></div>
    <div class="band">Exam Section</div><div class="grid">
      ${tile('#/preset/daily', 'আজকের IT Model Test' + (done.has('daily-' + today) ? ' ✓' : ''), '৫০ প্রশ্ন · ৪০ মিনিট')}
      ${tile('#/preset/general', 'আজকের General Test' + (done.has('general-' + today) ? ' ✓' : ''), 'GK, বাংলা, English, গণিত · ৩০ প্রশ্ন')}
      ${tile('#/preset/bbad', 'Full Model Test (BB AD)', '১০০ প্রশ্ন · ১০০ মিনিট')}
      ${tile('#/preset/mixed', 'Full Model Test (Govt IT)', '১০০ প্রশ্ন · ৯০ মিনিট')}
      ${(STATE.exams || []).map(e => tile('#/saved/' + e.id, esc(e.title) + (done.has(e.id) ? ' ✓' : ''), `যাচাই করে সেভ করা · ${e.ids.length} প্রশ্ন · ${Math.round(examMinutes(e.ids.length))} মিনিট`)).join('')}
      ${tile('#/quiz', 'Quiz Master', 'সাবজেক্ট ও সাবটপিক ধরে নিজের কুইজ')}
      ${tile('#/custom', 'Custom Exam', 'শুধু topic বেছে দ্রুত')}
    </div>
    <div class="band">Study Section</div><div class="grid">
      ${tile('#/subjects', 'সাবজেক্ট কেয়ার', 'topic ও subtopic ধরে practice')}
      ${tile('#/jobs', 'জব সল্যুশন', 'আগের নির্দিষ্ট পরীক্ষার প্রশ্ন')}
      ${tile('#/wrong', 'ভুল ও বাদ দেওয়া', `আজ revision: ${due} টি`)}
      ${tile('#/favorites', 'পছন্দের প্রশ্ন', `${STATE.bookmarks.length} টি`)}
      ${tile('#/routine', 'রুটিন', 'পরীক্ষার তারিখ ধরে পড়ার পরিকল্পনা')}
      ${tile('#/course', 'Video course', `${courseDone()}/${COURSE().length} class সম্পন্ন · যেখানে থেমেছিলেন সেখান থেকে`)}
      ${tile('#/search', 'স্মার্ট সার্চ', `${visibleBank().length} টি প্রশ্নে খুঁজুন`)}
      ${tile('#/results', 'Exam History (রেজাল্ট ও অগ্রগতি)', `${STATE.results.length} টি পরীক্ষা`)}
    </div>
    <div class="band">অগ্রগতি ও তথ্য</div><div class="grid">
      ${tile('#/compass', 'প্রস্তুতি (Compass)', 'topic heat map ও readiness')}
      ${tile('#/awards', 'অর্জন (Awards)', `streak ${streakDays()} দিন · badges`)}
      ${tile('#/info', 'তথ্য প্যানেল', 'কারেন্ট অ্যাফেয়ার্স ও দ্রুত তথ্য')}
    </div>
    <div class="band">Written Section</div><div class="grid">
      ${tile('#/wexam/daily', 'দৈনিক Written পরীক্ষা', '৫টি IT প্রশ্ন · ৪৫ মিনিট · খাতায় লিখে নিজে নম্বর')}
      ${now && now.topic ? tile('#/w/' + now.topic + '/', 'আজকের written practice', esc(tn(now.topic))) : tile('#/wsubjects', 'Written practice', 'topic ধরে')}
      ${tile('#/wdue', 'Written revision', wdue + ' টি আজ')}
      ${tile('#/written', 'সব Written', WRITTEN.length + ' টি প্রশ্ন ও মডেল উত্তর')}
    </div>
    <div class="band">নোট, সাজেশন ও ভাইভা</div><div class="grid">
      ${tile('#/handnotes', 'হ্যান্ড নোট', `${HANDNOTES.reduce((a, g) => a + g.docs.length, 0)} টি টপিক — বিস্তারিত পড়ে বোঝার জন্য`)}
      ${tile('#/suggestions', 'সাজেশন', `${SUGGESTIONS.length} টি চাকরির MCQ ও Written সাজেশন প্যাক`)}
      ${tile('#/viva', 'ভাইভা অভিজ্ঞতা', `${VIVA.items.length} টি প্রশ্নোত্তর`)}
    </div>`;
}

/* ---------- subjects, jobs, custom ---------- */
const topics = () => {
  const m = new Map();
  visibleBank().forEach(q => m.set(q.topic, (m.get(q.topic) || 0) + 1));
  return [...m].sort((a, b) => b[1] - a[1]);
};
/* ---------- which subject pages are finished: a subtopic is ticked once every question of it that can be examined
   has been answered (not skipped) in one of this subject's exams; a subject (and its "সব প্রশ্ন") is ticked when
   every subtopic that can be examined is ticked ---------- */
const TITLE_SEP = ' — ';
function scopeOf(r) {
  if (r.scope) return r.scope;
  if (r.exam_id !== 'custom') return null;            // exams saved before scopes were recorded: read the title
  const t = Object.keys(NAMES).find(k => (r.exam_title || '').startsWith(tn(k) + TITLE_SEP));
  if (!t) return null;
  const s = r.exam_title.slice(tn(t).length + TITLE_SEP.length);
  return { topic: t, sub: s === 'সব প্রশ্ন' ? '' : s };
}
const scopeResults = sc => STATE.results.filter(r => { const x = scopeOf(r); return x && x.topic === sc.topic && x.sub === sc.sub; });
function examinedSubs() {
  const m = new Map();
  STATE.results.forEach(r => { const x = scopeOf(r); if (x && x.sub) m.set(x.topic + SEP + x.sub, (m.get(x.topic + SEP + x.sub) || 0) + 1); });
  return m;
}
const examSubs = topic => [...new Set(visibleBank().filter(q => q.topic === topic && gradable(q) && !q.conflict).map(q => q.sub))];
function answeredByTopic() {             // topic -> ids answered (not skipped) in that subject's exams
  const m = new Map();
  STATE.results.forEach(r => {
    const x = scopeOf(r); if (!x) return;
    if (!m.has(x.topic)) m.set(x.topic, new Set());
    (r.answers || []).forEach(a => { if (a.chosen !== null && a.chosen !== undefined) m.get(x.topic).add(a.id); });
  });
  return m;
}
function poolBySub() {                   // topic + SEP + sub -> its gradable questions, in bank order
  const m = new Map();
  visibleBank().forEach(q => { if (!gradable(q)) return; const k = q.topic + SEP + q.sub; if (!m.has(k)) m.set(k, []); m.get(k).push(q); });
  return m;
}
function coverage(topic, sub, seen = answeredByTopic(), pool = poolBySub()) {
  const got = seen.get(topic) || new Set();
  const all = sub ? pool.get(topic + SEP + sub) || [] : [...pool].filter(([k]) => k.startsWith(topic + SEP)).flatMap(([, v]) => v);
  const left = all.filter(q => !got.has(q.id));
  return { total: all.length, done: all.length - left.length, left };
}
const subDone = (topic, sub, seen, pool) => { const c = coverage(topic, sub, seen, pool); return c.total > 0 && !c.left.length; };
const topicDone = (topic, seen = answeredByTopic(), pool = poolBySub()) => { const subs = examSubs(topic); return subs.length > 0 && subs.every(s => subDone(topic, s, seen, pool)); };
const withTick = (html, on) => on ? html.replace('<a class="tile"', '<a class="tile done" title="সব প্রশ্ন পরীক্ষায় দেওয়া হয়েছে"') : html;
const coverNote = c => c.done && c.left.length ? ` · পরীক্ষায় ${c.done}/${c.total}` : '';
const LEFT_TAG = ' (বাকি প্রশ্ন)';
const leftTitle = title => title.replace(LEFT_TAG, '') + LEFT_TAG;
function scopeHistory(sc) {
  const n = scopeResults(sc).length, c = coverage(sc.topic, sc.sub);
  if (!n && !c.done) return '';
  const pct = c.total ? Math.round(c.done / c.total * 100) : 0;
  return `<div class="card scopehist${c.left.length ? ' part' : ''}"><div class="cover">
      <div class="row between"><b>${c.left.length ? `পরীক্ষায় উত্তর দিয়েছেন ${c.done}/${c.total} টি প্রশ্নে` : `✓ সব ${c.total} টি প্রশ্ন পরীক্ষায় দেওয়া হয়েছে`}</b><span>${pct}%</span></div>
      <div class="meter"><i style="width:${pct}%"></i></div>
      ${c.left.length ? `<div class="row between"><span>বাকি ${c.left.length} টি প্রশ্নে উত্তর দিলে এখানে সবুজ ✓ উঠবে</span>
        <button class="primary" id="leftExam">বাকি ${c.left.length} টি দিয়ে পরীক্ষা দিন</button></div>` : ''}</div>
    ${n ? `<div class="row between"><span>এখানে ${n} বার পরীক্ষা দিয়েছেন</span>
      <button class="danger" id="delScope">এখানকার exam history মুছুন</button></div>` : ''}</div>`;
}
async function deleteResults(files, written = []) {
  const gone = new Set([...files, ...written]);
  if (!gone.size) return;
  const before = [STATE.results, STATE.writtenResults, STATE.deleted];
  STATE.results = STATE.results.filter(r => !gone.has(r.file));
  STATE.writtenResults = (STATE.writtenResults || []).filter(r => !gone.has(r.file));
  STATE.deleted = [...new Set([...(STATE.deleted || []), ...gone])];
  try { await post('/api/delete-results', { files: [...gone] }); }
  catch (e) { [STATE.results, STATE.writtenResults, STATE.deleted] = before; failed(); }
}
function subjects() {
  const seen = answeredByTopic(), pool = poolBySub();
  const group = (title, list) => `<div class="band">${title}</div><div class="grid">${list.map(([t, n]) => withTick(tile('#/topic/' + t, esc(tn(t)), n + ' টি প্রশ্ন'), topicDone(t, seen, pool))).join('')}</div>`;
  app.innerHTML = group('IT বিষয়', topics().filter(([t]) => !GENERAL.includes(t))) + group('General', topics().filter(([t]) => GENERAL.includes(t)));
}
function topicScreen(topic, sub) {
  const list = visibleBank().filter(q => q.topic === topic);
  if (sub !== undefined) return practice(`${tn(topic)}${TITLE_SEP}${sub || 'সব প্রশ্ন'}`, sub ? list.filter(q => q.sub === sub) : list, 0, { topic, sub: sub || '' });
  const subs = new Map(), seen = answeredByTopic(), pool = poolBySub(), need = examSubs(topic);
  list.forEach(q => subs.set(q.sub, (subs.get(q.sub) || 0) + 1));
  const done = need.filter(s => subDone(topic, s, seen, pool)).length;
  app.innerHTML = `<h1>${esc(tn(topic))}</h1>
    ${need.length ? `<p class="mut">${done}/${need.length} subtopic-এর সব প্রশ্ন পরীক্ষায় দেওয়া হয়েছে${done === need.length ? ' — পুরো chapter শেষ ✓' : ''}</p>` : ''}
    <div class="grid" style="margin-top:12px">${withTick(tile(`#/topic/${topic}/`, 'সব প্রশ্ন', list.length + ' টি' + coverNote(coverage(topic, '', seen, pool))), topicDone(topic, seen, pool))}
    ${[...subs].sort((a, b) => b[1] - a[1]).map(([s, n]) => withTick(tile(`#/topic/${topic}/${encodeURIComponent(s)}`, esc(s), n + ' টি' + coverNote(coverage(topic, s, seen, pool))), subDone(topic, s, seen, pool))).join('')}</div>`;
}
function examList() {
  const m = new Map();
  visibleBank().forEach(q => q.exams.forEach(e => { if (!m.has(e)) m.set(e, []); m.get(e).push(q); }));
  const date = name => {
    let x = name.match(/(\d{1,2})[.\-/](\d{1,2})[.\-/](\d{4}|\d{2})\b/);
    if (x) return `${x[3].length === 2 ? '20' + x[3] : x[3]}-${x[2].padStart(2, '0')}-${x[1].padStart(2, '0')}`;
    x = name.match(/\b20\d\d\b/g);
    return x ? x[x.length - 1] + '-00-00' : '';
  };
  return [...m].sort((a, b) => date(b[0]).localeCompare(date(a[0])) || a[0].localeCompare(b[0]));
}
function jobs(name) {
  const all = examList();
  if (name !== undefined) return practice(name, (all.find(([n]) => n === name) || [0, []])[1]);
  app.innerHTML = `<h1>জব সল্যুশন</h1><p class="mut">${all.length} টি পরীক্ষা, নতুনটা আগে। bank-এ যতগুলো MCQ আছে ততগুলোই দেখাবে।</p>
    <input id="find" placeholder="যেমন: Bangladesh Bank, BPSC, 2025" style="width:100%;margin:10px 0"><div class="card"><table class="t" id="list"></table></div>`;
  const draw = () => {
    const words = $('#find').value.toLowerCase().split(/\s+/);
    $('#list').innerHTML = all.filter(([n]) => words.every(w => n.toLowerCase().includes(w)))
      .map(([n, qs]) => `<tr><td><a href="#/job/${encodeURIComponent(n)}">${esc(n)}</a></td><td>${qs.length}</td></tr>`).join('');
  };
  $('#find').oninput = draw; draw();
}
function custom() {
  const list = topics();
  app.innerHTML = `<h1>Custom Exam</h1><div class="card"><div class="row" style="margin-bottom:10px;align-items:center">
      <label>প্রশ্ন <input type="number" id="n" value="25" min="1" max="200"></label>
      <span class="mut" id="thint"></span></div>
    <div class="grid">${list.map(([t, c]) => `<label><input type="checkbox" value="${t}"> ${esc(tn(t))} <span class="mut">(${c})</span></label>`).join('')}</div>
    <p style="margin-top:12px"><button class="primary" id="go">শুরু করুন</button></p></div>`;
  const upd = () => $('#thint').textContent = `⏱ সময়: ~${Math.round(examMinutes(Math.max(1, +$('#n').value || 25)))} মিনিট (${perQSec()}s × প্রশ্ন)`;
  $('#n').oninput = upd; upd();
  $('#go').onclick = () => {
    const chosen = [...app.querySelectorAll('input[type=checkbox]:checked')].map(x => x.value);
    if (!chosen.length) return alert('অন্তত একটি topic বাছুন।');
    const n = Math.max(1, +$('#n').value || 25);
    const pool = examPool().filter(q => chosen.includes(q.topic)), hist = progress();
    const qs = shuffle(pool).sort((a, b) => (hist.has(a.id) ? 1 : 0) - (hist.has(b.id) ? 1 : 0)).slice(0, n);
    startExam({ id: 'custom', title: 'Custom: ' + chosen.map(tn).join(', '), questions: shuffle(qs) });
  };
}

/* ---------- Quiz Master: pick subjects/subtopics, live count, instant quiz ---------- */
function quizMaster() {
  const sel = new Set();
  const subKey = q => q.topic + '|' + (q.sub || 'অন্যান্য');
  app.innerHTML = `<h1>Quiz Master</h1>
    <p class="mut">নিজের মতো সাবজেক্ট ও সাবটপিক বেছে কুইজ বানান — LiveMCQ-র মতো, কিন্তু সাবটপিক ধরে, আর পুরোটা অফলাইন।</p>
    <div class="card">
      <div class="row wrap" style="gap:14px;margin-bottom:6px">
        <label>প্রশ্নের ধরন <select id="qtype">
          <option value="all">সব প্রশ্ন</option>
          <option value="unseen">যেগুলো আগে দেখিনি</option>
          <option value="wrongskip">ভুল ও বাদ দেওয়া</option>
          <option value="fav">পছন্দের</option></select></label>
        <label>উৎস <select id="src">
          <option value="all">সব (বিগত + practice)</option>
          <option value="previous">শুধু বিগত বছরের</option></select></label>
        <label>প্রশ্ন <input type="number" id="n" value="25" min="1" max="200"></label>
        <label>ভুলে কাটা <input type="number" id="neg" step="0.25" value="0.25" min="0"></label>
      </div>
      <div class="row between" style="margin:8px 0;font-size:15px"><span>বাছাই করা সাবটপিক: <b id="selcount">0</b> · পাওয়া যাবে: <b id="avail">0</b> টি</span><span class="mut" id="thint"></span></div>
      <div id="tree"></div>
      <div class="row" style="margin-top:12px"><button class="primary" id="go">কুইজ শুরু</button><button id="reset">রিসেট</button></div>
    </div>`;
  const base = () => {
    let p = examPool();
    if ($('#src').value === 'previous') p = p.filter(q => q.source === 'previous');
    const h = progress();
    const type = $('#qtype').value;
    if (type === 'unseen') p = p.filter(q => !h.has(q.id));
    else if (type === 'wrongskip') p = p.filter(q => h.has(q.id) && h.get(q.id).wrong > 0);
    else if (type === 'fav') { const b = new Set(STATE.bookmarks); p = p.filter(q => b.has(q.id)); }
    return p;
  };
  const treeHtml = pool => {
    const byTopic = new Map();
    pool.forEach(q => { const s = q.sub || 'অন্যান্য'; if (!byTopic.has(q.topic)) byTopic.set(q.topic, new Map()); const m = byTopic.get(q.topic); m.set(s, (m.get(s) || 0) + 1); });
    const sum = m => [...m.values()].reduce((a, b) => a + b, 0);
    const topics = [...byTopic].sort((a, b) => sum(b[1]) - sum(a[1]));
    return topics.map(([t, subs]) => {
      const rows = [...subs].sort((a, b) => b[1] - a[1]).map(([s, c]) =>
        `<label class="subrow"><input type="checkbox" data-key="${esc(t + '|' + s)}" ${sel.has(t + '|' + s) ? 'checked' : ''}><span>${esc(s)}</span><span class="mut">${c}</span></label>`).join('');
      return `<details class="subj"><summary><b>${esc(tn(t))}</b> <span class="mut">${sum(subs)} টি</span> <button class="selall" type="button">সব বাছুন</button></summary>${rows}</details>`;
    }).join('') || '<p class="mut">এই বাছাইয়ে কোনো প্রশ্ন নেই।</p>';
  };
  const renderTree = () => { $('#tree').innerHTML = treeHtml(base()); };
  const avail = () => base().filter(q => sel.has(subKey(q))).length;
  const refresh = () => {
    const av = avail(); $('#selcount').textContent = sel.size; $('#avail').textContent = av;
    const n = Math.min(Math.max(1, +$('#n').value || 25), av || 1);
    $('#thint').textContent = `⏱ ~${Math.round(examMinutes(n))} মিনিট (${perQSec()}s × প্রশ্ন)`;
  };
  $('#qtype').onchange = $('#src').onchange = () => { renderTree(); refresh(); };
  $('#n').oninput = refresh;
  $('#tree').addEventListener('change', e => {
    const cb = e.target.closest('input[type=checkbox]'); if (!cb) return;
    cb.checked ? sel.add(cb.dataset.key) : sel.delete(cb.dataset.key); refresh();
  });
  $('#tree').addEventListener('click', e => {
    const b = e.target.closest('.selall'); if (!b) return;
    e.preventDefault();
    b.closest('details').querySelectorAll('input[type=checkbox]').forEach(cb => { cb.checked = true; sel.add(cb.dataset.key); });
    refresh();
  });
  $('#reset').onclick = () => { sel.clear(); $('#qtype').value = 'all'; $('#src').value = 'all'; renderTree(); refresh(); };
  $('#go').onclick = () => {
    if (!sel.size) return alert('অন্তত একটি সাবটপিক বাছুন।');
    let qs = base().filter(q => sel.has(subKey(q)));
    if (!qs.length) return alert('এই বাছাইয়ে কোনো প্রশ্ন নেই।');
    qs = shuffle(qs);
    if ($('#qtype').value === 'unseen') { const h = progress(); qs = qs.sort((a, b) => (h.has(a.id) ? 1 : 0) - (h.has(b.id) ? 1 : 0)); }
    qs = qs.slice(0, Math.max(1, +$('#n').value || 25));
    startExam({ id: 'quiz', title: 'Quiz Master',
                questions: shuffle(qs), marks: { correct: +settings().correct, wrong: -Math.abs(+$('#neg').value || 0) } });
  };
  renderTree(); refresh();
}

/* ---------- wrong, favourites, search ---------- */
function wrongScreen(kind) {
  const all = pending().map(([id]) => BY_ID.get(id)), due = dueToday();
  if (kind === 'due') return practice('আজকের revision', due);
  if (kind === 'all') return practice('সব ভুল ও বাদ দেওয়া প্রশ্ন', all);
  app.innerHTML = `<h1>ভুল ও বাদ দেওয়া প্রশ্ন</h1><p class="mut">ভুল বা বাদ দেওয়া প্রশ্ন ১ দিন পর ফিরে আসে। ঠিক উত্তর দিলে ৩, ৭, ২১ দিন পর আবার, তারপর তালিকা থেকে বাদ।</p>
    <div class="grid" style="margin-top:12px">${tile('#/wrong/due', 'আজকের revision', due.length + ' টি')}${tile('#/wrong/all', 'সব মিলিয়ে', all.length + ' টি')}</div>`;
}
function search() {
  app.innerHTML = `<h1>স্মার্ট সার্চ</h1><input id="find" placeholder="যেমন: subnet mask, normalization, মুক্তিযুদ্ধ" style="width:100%;margin:10px 0"><select id="kind"><option value="mcq">MCQ</option><option value="written">Written</option></select>
    <button class="primary" id="go">খুঁজুন</button><p class="mut" style="margin-top:8px">${visibleBank().length} টি MCQ ও ${WRITTEN.length} টি written প্রশ্নে খোঁজা হবে।</p>`;
  const run = () => {
    const words = $('#find').value.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return;
    const hits = visibleBank().filter(q => { const t = (q.q + ' ' + q.options.join(' ')).toLowerCase(); return words.every(w => t.includes(w)); });
    const wHits = WRITTEN.filter(q => { const t = q.q.toLowerCase(); return words.every(w => t.includes(w)); });
    if ($('#kind').value === 'written') return writtenPractice('Written সার্চ: ' + words.join(' '), wHits, 0);
    practice(`সার্চ: ${words.join(' ')} — MCQ ${hits.length} টি, written ${wHits.length} টি`, hits);
  };
  $('#go').onclick = run;
  $('#find').onkeydown = e => { if (e.key === 'Enter') run(); };
  $('#find').focus();
}

function favorites() {
  const mcq = STATE.bookmarks.map(id => BY_ID.get(id)).filter(isVisible);
  const written = STATE.bookmarks.map(id => W_BY_ID.get(id)).filter(Boolean);
  const which = location.hash.split('/')[2];
  if (which === 'mcq' || !written.length) return practice('পছন্দের MCQ', mcq);
  if (which === 'written') return writtenPractice('পছন্দের written প্রশ্ন', written, 0);
  app.innerHTML = `<h1>পছন্দের প্রশ্ন</h1><div class="grid" style="margin-top:12px">
    ${tile('#/favorites/mcq', 'MCQ', mcq.length + ' টি')}${tile('#/favorites/written', 'Written', written.length + ' টি')}</div>`;
}

/* ---------- routine: the course's class videos in order, each day with its MCQ / written subtopics and a general subtopic ---------- */
const LESSONS = [   /* one row per class video of the course folder, in its order; then topics no video covers */
  { v: 1, video: "Introduction", id: "1ytUaW5U98VThMCOEYJgY--A0f8ucbbnw", it: "Introduction + Computer Fundamentals", mcq: {"computer-fundamental": ["Computer Fundamentals & Generations", "Hardware Components & Peripherals"]}, w: {"computer-fundamental": ["Hardware Components & BIOS (CMOS Battery)", "User Interfaces (CLI vs GUI)"]} },
  { v: 2, video: "BB AD(ICT) - long suggestion", id: "1X_LgegtyB8DZippVOBrCa-18TlCUyPnB", it: "BB AD (ICT) suggestion + Computer Fundamentals", mcq: {"computer-fundamental": ["Software Types & Classification", "Acronyms & Abbreviations", "Keyboard Shortcuts"]}, w: {"computer-fundamental": ["Computer Fundamentals & Acronyms", "Software Types & Classification"]} },
  { v: 3, video: "C Programming-1", id: "1VmlGHQnjEYxqnvae0W9RFdxovvKye4tG", it: "C Programming", mcq: {"c-programming": ["Programming Concepts", "Data Types & Variables", "Operators & Expressions", "Flowcharts & Algorithms"]}, w: {"c-programming": ["Operators, Data Types & Language Concepts", "Flowcharts & Algorithms", "Formula-Based Series (Practice)"]} },
  { v: 4, video: "C Programming-2", id: "1shKLm0vRwU865sVttboLaHnPcWfywr70", it: "C Programming", mcq: {"c-programming": ["Control Statements & Loops", "Arrays & Functions", "Recursion"]}, w: {"c-programming": ["Basic Programs & Control Statements", "Recursion & Functions", "String Manipulation & Algorithms"]} },
  { v: 5, video: "C-programming 3", id: "1GNZa9csF1ggWFCGuMt3z1Ysup8bJMYS2", it: "C Programming", mcq: {"c-programming": ["Pointers & Memory Allocation", "Storage Classes & Scope", "Output Tracing"]}, w: {"c-programming": ["Pointers", "File Handling", "Command Line Arguments & Basic Programs", "Output Tracing & Control Flow"]} },
  { v: 6, video: "Data Structure-1", id: "1FqS-Pmy-qJtG7PX7fNXdeOuCB9PHhK4N", it: "Data Structure", mcq: {"data-structure": ["Data Structure Basics", "Data Structures & Algorithms"]}, w: {"data-structure": ["Data Structure Fundamentals", "Linear Data Structures (Arrays, Stacks, Queues, Linked Lists)"]} },
  { v: 7, video: "Data Structure-2", id: "1ZuVLC9Mei5CjL54RMfRCRgoE54Aa_UIW", it: "Data Structure", mcq: {"data-structure": ["Stack & Queue"]}, w: {"data-structure": ["Stack", "Queue"]} },
  { v: 8, video: "Data Structure 3", id: "1tVssnuPH9Lk0Z6r-Fg_ROoCxThCJR5MU", it: "Data Structure", mcq: {"data-structure": ["Linked List"]}, w: {"data-structure": ["Linked List"]} },
  { v: 9, video: "Data Structure-4", id: "1mkVDhk3p3S120_5und5CNsaOup6KyfF6", it: "Data Structure", mcq: {"data-structure": ["Tree & Binary Search Tree"]}, w: {"data-structure": ["Tree", "Binary Search Tree (BST)", "Tree Data Structures (BST, AVL, B-Tree, Heaps)"]} },
  { v: 10, video: "Data structure 5", id: "1PjR0V8QEHl9ymtYQZlgp1vm3S6lQmGLi", it: "Data Structure", mcq: {"data-structure": ["Priority Queue & Heap", "Hashing & Hash Tables"]}, w: {"data-structure": ["Priority Queues & Heaps (Min/Max Heap)", "Hashing & Hash Tables"], "algorithm": ["Heap & Priority Queue"]} },
  { v: 11, video: "Data Structure-6", id: "1pF08Pge__tabwLqUlZx3iT_cQ_ggcNnb", it: "Data Structure", mcq: {"data-structure": ["Graphs & Graph Theory"]}, w: {"algorithm": ["Graph Representation (Adjacency Matrix vs List)", "Graph Theory & Isomorphism"]} },
  { v: 12, video: "Linux-1", id: "1QoPOE0oC7CYOwjrJ6YXoYf1h33Z78T_1", it: "Linux", mcq: {"operating-system": ["Linux Commands & Administration"]}, w: {"operating-system": ["Linux / Unix Commands & Administration"]} },
  { v: 13, video: "Linux-2", id: "1My2HogE1-JFC4IhAfARozeEgrqU0VJZt", it: "Linux", mcq: {"operating-system": ["Linux Commands & Administration"]}, w: {"operating-system": ["Linux / Unix Commands & Administration", "Linux, Shell & System Commands", "Windows & System Administration"]} },
  { v: 14, video: "Algorithm 1", id: "187mMBwMtpis5oXJbwJwqo6_M85kBD3Wn", it: "Algorithm", mcq: {"algorithm": ["Complexity & Analysis", "Algorithm Design Paradigms", "Searching Algorithms"]}, w: {"algorithm": ["Algorithm Analysis & Asymptotic Complexity", "Searching Algorithms", "NP-Completeness & Complexity Reduction"]} },
  { v: 15, video: "algorithm 2", id: "1baOes9-2mT49-Fus2WmL7Q3-ojCiqcKW", it: "Algorithm", mcq: {"algorithm": ["Sorting Algorithms"]}, w: {"algorithm": ["Sorting Algorithms & Complexity", "Divide and Conquer & Matrix Multiplication"]} },
  { v: 16, video: "Algorithm-3", id: "1fKAwrTnpBYkaGGJLcTQFfPd4oT5wY1fK", it: "Algorithm", mcq: {"algorithm": ["Graph Algorithms", "Dynamic Programming & Greedy"]}, w: {"algorithm": ["Graph Traversal Algorithms (BFS & DFS)", "Graph Algorithms (Shortest Path & Minimum Spanning Tree)", "Searching & Graph Algorithms", "Dynamic Programming & Greedy Algorithms", "Dynamic Programming", "Greedy Algorithms (Fractional Knapsack)", "Huffman Coding & Data Compression"]} },
  { v: 17, video: "SQL-1", id: "1nzultWCMnNKvHoqRHOZnnS4RzSQdMw8o", it: "Database (SQL)", mcq: {"database": ["Database Fundamentals & SQL", "SQL Commands & Queries"]}, w: {"database": ["SQL Commands (DDL, DML, DCL, TCL)", "SQL Queries"]} },
  { v: 18, video: "SQL-2", id: "1shQ5YeNaTd-9_mIyN4L8DSVlZ9I_PPeM", it: "Database (SQL)", mcq: {"database": ["SQL Joins", "SQL Commands & Queries"]}, w: {"database": ["SQL Joins & Operations", "SQL Queries"]} },
  { v: 19, video: "Database-3", id: "1n4aJJG57OxgNvw8QIkfHF_M_j4p9fuAJ", it: "Database", mcq: {"database": ["DBMS Concepts & Architecture", "Relational Model & Terminology"]}, w: {"database": ["DBMS Architecture & Features", "Relational Data Model & ER Relationships", "Database Design & Data Types"]} },
  { v: 20, video: "Database-4", id: "1tAL3wYDpJ3xaCavMz51D7EFOfj73GE5A", it: "Database", mcq: {"database": ["Keys in DBMS", "ER Diagram & Data Modeling"]}, w: {"database": ["Keys in DBMS", "Relational Keys (Candidate, Super, Primary, Foreign Key)", "Keys, Constraints & Database Objects", "ER Diagram & Database Design"]} },
  { v: 21, video: "Database-5", id: "1Ba6Aow4ublwz93j7OUL8V_2KELbKTGuO", it: "Database", mcq: {"database": ["Normalization"]}, w: {"database": ["Normalization & Database Design"]} },
  { v: 22, video: "Database-6", id: "1aLotZs1JWco26yU64BXz8tlIlK33dL5v", it: "Database", mcq: {"database": ["Transaction Management & ACID", "Concurrency Control & Locking"]}, w: {"database": ["Transaction Management & ACID Properties", "Database Backup & Disaster Recovery"]} },
  { v: 23, video: "UML design 1", id: "1_3cQ5O0yECvqFDgwCwBVAhgEHNYEAWkG", it: "Software Engineering (UML)", mcq: {"software-engineering": ["Software Design & Metrics"]}, w: {"software-engineering": ["UML Diagrams (Class, Use Case, Sequence)"], "oop": ["Class Design & Object-Oriented Modeling"]} },
  { v: 24, video: "UML Design-2", id: "1mI7v_Fpky0b8u-HIKXTMvm53CQzMHhsn", it: "Software Engineering (UML)", w: {"software-engineering": ["UML Diagrams (Class, Use Case, Sequence)", "Data Flow Diagrams (DFD)"]} },
  { v: 25, video: "Database-7", id: "1Kqjw8IP6iR9PHImI7833jIfxuh93sFmg", it: "Database", mcq: {"database": ["Indexing & Query Optimization", "PL/SQL & Triggers", "Data Warehousing & Data Mining", "Database Connectivity (JDBC/ODBC)"]}, w: {"database": ["Indexing & Query Optimization (B-Tree, B+ Tree)", "Indexing in DBMS", "PL/SQL & Database Triggers", "Data Warehousing, Data Mining & Business Intelligence", "Distributed & Parallel Databases", "NoSQL, NewSQL & Modern Databases", "Database Connectivity (JDBC)"]} },
  { v: 26, video: "Discrete Math", id: "16XWHRSbSJxqk7_kwxEiXDLE92vmQ7OPv", it: "Discrete Math", mcq: {"math": ["Set Theory", "Mathematical Logic", "Permutation & Combination", "Probability & Statistics"]}, w: {"math": ["Set Theory & Discrete Math", "Propositional Logic & Logical Equivalence", "Discrete Mathematics & Recurrence Relations"]} },
  { v: 27, video: "Network-1", id: "1dJK-iFckFkiadCPVzlfLoRoHWjDr89kc", it: "Computer Networks", mcq: {"computer-networks": ["Networking Fundamentals & Terminology"]}, w: {"computer-networks": ["Networking Fundamentals & Terminology", "Network Topologies"]} },
  { v: 28, video: "Network 2", id: "1SIlftZFKB0HT6-Q0VanOaU17H3ppyVyp", it: "Computer Networks", mcq: {"computer-networks": ["OSI & TCP-IP Model"]}, w: {"computer-networks": ["OSI & TCP/IP Reference Model"]} },
  { v: 29, video: "Networking-3", id: "1uMYzKeT7NxfB-bfdlTcEQwE66sFNMe4x", it: "Computer Networks", mcq: {"computer-networks": ["Network Devices & Configuration"]}, w: {"computer-networks": ["Networking Devices", "VLANs & Subnetting Comparison", "High Availability & Redundancy Protocols (VRRP, HSRP)"]} },
  { v: 30, video: "Networking 4", id: "1kFCVXS-mcQNf-JZ2QH6mpnAN3dlKjZ_1", it: "Computer Networks", mcq: {"computer-networks": ["Application Layer Protocols"]}, w: {"computer-networks": ["Application Layer Protocols & Troubleshooting (DNS, DHCP, HTTPS)", "Application Layer & Well-Known Port Numbers", "Email Architecture & Protocols (SMTP, POP3, IMAP)", "Network Services (DHCP, NAT)"]} },
  { v: 31, video: "Networking -5", id: "1B4E8SmKDIkAK72h3-Ukkb-UJCT-6rB9P", it: "Computer Networks", mcq: {"computer-networks": ["Routing Protocols"]}, w: {"computer-networks": ["Transport Layer (TCP & UDP)", "Routing Protocols & Route Configuration", "Address Resolution (ARP & RARP)"]} },
  { v: 32, video: "Networking-6", id: "12TpS2z3vBzXErvAVkbSTSmumCeXaO-f7", it: "Computer Networks", mcq: {"computer-networks": ["Switching Techniques"]}, w: {"computer-networks": ["Network Address Translation (NAT)", "Network Layer (Packet Fragmentation & Tunneling)", "Switching Techniques (Circuit vs Packet Switching)"]} },
  { v: 33, video: "Data communication 1", id: "11wPHbDaHZ1_wBl4lhZaSQ44dK8INEl08", it: "Data Communication", mcq: {"computer-networks": ["Data Transmission & Modes"]}, w: {"computer-networks": ["Communication System & Transmission Modes", "Line Coding & Digital Encoding"]} },
  { v: 34, video: "Data Communication - 2", id: "18xhDDWrUHlIyKHC9WgCqUjeWrmtgxFu7", it: "Data Communication", mcq: {"computer-networks": ["Physical Layer & Transmission Media"]}, w: {"computer-networks": ["Physical Layer & Transmission Media (Cables & Wiring)"]} },
  { v: 35, video: "Data Communication - 3", id: "1dTFWYzV1L3qpoZo3pxkXAxJ8kEyQ21oK", it: "Data Communication", mcq: {"computer-networks": ["Physical Layer & Transmission Media"]}, w: {"computer-networks": ["Physical Layer & Optical Fiber (Attenuation & Power Budget)"]} },
  { v: 36, video: "Data Communication - 4", id: "1n9VeFbPBB28SXj7yoGxoPm6xqa85bHEd", it: "Data Communication", mcq: {"computer-networks": ["Multiplexing & Data Rate"]}, w: {"computer-networks": ["Data Rate & Channel Capacity (Nyquist, Shannon)"]} },
  { v: 37, video: "Data Communication - 5", id: "1qZEJ3H_ZiJLFas7X3fYsZnnVZurWZZAy", it: "Data Communication", mcq: {"computer-networks": ["Multiplexing & Data Rate"]}, w: {"computer-networks": ["Multiplexing & Bandwidth", "WAN Technologies (SONET/SDH, ATM, WDM)"]} },
  { v: 38, video: "Data Communication - 6", id: "10qA_9GK58-2jGVUKpyLtpELuFZ3vmaPE", it: "Data Communication", mcq: {"electrical-and-electronics": ["Signals & Systems"]}, w: {"computer-networks": ["Analog Modulation & Radio Receivers", "Digital Modulation & Signal Processing (BPSK, QPSK)", "Pulse Code Modulation (PCM) & Signal Processing"]} },
  { v: 39, video: "Data Communication - 7", id: "1J-huNWesGHMSbaw6gPnJAunDG2eVzprd", it: "Data Communication", mcq: {"computer-networks": ["Error Detection & Correction"]}, w: {"computer-networks": ["Error Detection & Data Communication (CRC, Throughput)", "Flow Control & Data Link Layer (Stop-and-Wait)"]} },
  { v: 40, video: "Data Communication - 8", id: "1wDumHHbQXezltleD-XoHu0V1b6Icob0k", it: "Data Communication", mcq: {"computer-networks": ["Wireless & Mobile Communication"]}, w: {"computer-networks": ["Wireless Networks & IoT (mmWave)", "Spread Spectrum & Multiple Access (CDMA, FHSS, DSSS)", "Satellite Communication"]} },
  { v: 41, video: "Questions Solve", id: "11Mqj1PVeiQnUsEG0t9Tsjjw8sWzBjESg", it: "Question solve", kind: "practice" },
  { v: 42, video: "Security-1", id: "1DCJrmIKV1p45l4bIu-3_FXc0B0xus7Jz", it: "Network Security", mcq: {"computer-network-security": ["Security Principles (CIA Triad)", "Malware & Security Threats", "Cyber Ethics & Cyber Law"]}, w: {"computer-network-security": ["Security Principles (CIA Triad)", "Computer Network Security", "Malware & Security Threats", "Cyber Crime & Security", "Critical Information Infrastructure (CII) & Cyber Governance"]} },
  { v: 43, video: "Security-2- Cryptography", id: "1hvizkTJe4TBfuhpDdX7UGYNKE7jeQTZR", it: "Network Security (Cryptography)", mcq: {"computer-network-security": ["Cryptography"]}, w: {"computer-network-security": ["Cryptography", "Cryptography & Network Security", "Cryptography & Network Security Scenarios"]} },
  { v: 44, video: "Security-3", id: "1heRLZunAKZPHKElCD0-qIVHLbphSSPqz", it: "Network Security", mcq: {"computer-network-security": ["Cyber Attacks & Threats", "Security Protocols", "Web Security Vulnerabilities", "Email Security & Spam"]}, w: {"computer-network-security": ["Social Engineering & Cyber Attacks", "Firewalls & Network Defense", "Authentication & Access Control", "Security Protocols (SSL/TLS, HTTPS)", "VPN & Tunneling Protocols (IPsec, SSL VPN)", "Web Security Vulnerabilities", "Email & Messaging Security (Spam, Phishing)", "Buffer Overflow & Software Vulnerabilities"]} },
  { v: 45, video: "Server, Storage, Data Center-1", id: "1HJiIKB2yUulXF6a0qYA0wGxQ9erxRaqP", it: "Server, Storage, Data Center", mcq: {"microprocessor-and-computer-architecture": ["RAID & Storage Architecture", "Secondary Storage (HDD & Disk Organization)"]}, w: {"microprocessor-and-computer-architecture": ["RAID Architecture & Storage", "Secondary Storage (HDD vs SSD)"], "computer-fundamental": ["Server Hardware & Enterprise Systems"]} },
  { v: 46, video: "Server- Data center-2", id: "1LbIyVCUHTKzCL3wJh1QnGUohr5zQeeWg", it: "Server, Data Center + Cloud", mcq: {"cloud-computing": ["Cloud Computing Fundamentals"]}, w: {"computer-fundamental": ["Data Center Infrastructure & Power Management"], "cloud-computing": ["Cloud Storage & Fundamentals", "High Availability & System Redundancy"]} },
  { v: 47, video: "OS-1", id: "14n_PV0UoSP0-zHTqxG62V4zIg5EPO47B", it: "Operating System", mcq: {"operating-system": ["OS Concepts & Multiprogramming"]}, w: {"operating-system": ["OS Concepts & System Software", "OS Concepts & Process Management", "Process Management & Process States"]} },
  { v: 48, video: "OS-2", id: "1ogMcPIfnz-iD872yIlM3EEJn-e_Npf14", it: "Operating System", mcq: {"operating-system": ["Process Management & Scheduling"]}, w: {"operating-system": ["CPU Scheduling Algorithms", "CPU Scheduling"]} },
  { v: 49, video: "OS-3", id: "1yREmhuYiInt8biGUXvjsKaP0BljcNnTA", it: "Operating System", mcq: {"operating-system": ["Process Synchronization", "Deadlock"]}, w: {"operating-system": ["Concurrency, Threads & Synchronization", "Process Synchronization & Concurrency", "Deadlock & Resource Allocation", "Deadlock & Concurrency Control"]} },
  { v: 50, video: "subnetting-1", id: "1Y7CH3NWHK6Aeay76oep8fzmouCMRZcWf", it: "Subnetting", mcq: {"computer-networks": ["Subnetting & IP Addressing"]}, w: {"computer-networks": ["Subnetting & IP Addressing"]} },
  { v: 51, video: "Subnetting-2", id: "1tgZzX2UzPXNFP6ILBhnAYEc-0tc-6-Wd", it: "Subnetting + IPv6", mcq: {"computer-networks": ["Subnetting & IP Addressing", "IPv6 Addressing"]}, w: {"computer-networks": ["Subnetting & IP Addressing", "IPv6 Addressing"]} },
  { v: 52, video: "OS-4", id: "1p8iQ86iK-2VrE4Z6H_Bh_vOB5UUJrTzn", it: "Operating System", mcq: {"operating-system": ["Virtual Memory & Paging", "File Systems & Disk Management"]}, w: {"operating-system": ["Memory Management & Paging", "Virtual Memory & Page Replacement (Thrashing)", "File Systems & Disk Management"]} },
  { v: 53, video: "Computer Architecture-1", id: "1wh0UesoUyP5jhoaHFs6iy15w57oO7Dr1", it: "Computer Architecture", mcq: {"microprocessor-and-computer-architecture": ["CPU & Registers", "Intel 8085 & 8086 Microprocessors"]}, w: {"microprocessor-and-computer-architecture": ["Microprocessor Architecture & Functions", "CPU Performance & Instruction Cycle", "8085 Microprocessor & Edge Computing"]} },
  { v: 54, video: "Computer Architecture-2", id: "1JJcFy2amVGTDwoiKhfQxwGHL6r-VUUtd", it: "Computer Architecture", mcq: {"microprocessor-and-computer-architecture": ["Memory Hierarchy"]}, w: {"microprocessor-and-computer-architecture": ["Memory Hierarchy & Storage", "Cache Memory"]} },
  { v: 55, video: "Computer Architecture-3,4", id: "1VLvh2vpUP-dSC5XRh3mS6Zc6Qkcyoa0R", it: "Computer Architecture", mcq: {"microprocessor-and-computer-architecture": ["Addressing Modes & Instruction Formats", "Assembly Language & Machine Code", "Interrupts & I/O", "Parallel Processing & Pipelining"]}, w: {"microprocessor-and-computer-architecture": ["Assembly Language & Addressing Modes", "Instruction Pipelining & Hazards", "RISC vs CISC Architecture", "Multi-Core & Multi-Threading"]} },
  { v: 56, video: "Software Engineering-1", id: "18mrMm1nc5hO6hlVMa3c1BzqhC1nvXFlm", it: "Software Engineering", mcq: {"software-engineering": ["Software Engineering Fundamentals", "SDLC Models"]}, w: {"software-engineering": ["SDLC Phases & Models", "Software Project Management & Organization", "CI/CD & DevOps Methodologies", "Open Source Software & Licensing"]} },
  { v: 57, video: "Software Engineering-2", id: "11NpUDe5oi50PImlzcjURS6qElZ98k8gn", it: "Software Engineering", mcq: {"software-engineering": ["Software Requirements Engineering", "Design Patterns", "Cost Estimation & COCOMO"]}, w: {"software-engineering": ["Software Requirements Engineering", "Software Architecture & Design Patterns (MVC)", "Software Design Principles (Coupling & Cohesion)", "Software Design, Architecture & Patterns", "Software Cost Estimation & Build vs Buy Decisions", "UI/UX Design"]} },
  { v: 58, video: "Software Engineering-3", id: "1RydEL-poByPgSulxRutR43wxXoLGmAl6", it: "Software Engineering", mcq: {"software-engineering": ["Software Testing", "Software Quality & Reliability"]}, w: {"software-engineering": ["Software Testing & Evaluation", "Code Smells & Refactoring", "IT Governance, Audit & Risk Management"]} },
  { v: 59, video: "Marathon-1", id: "1CurdyiJgynOE4iwIZwxJgIgeF44gz1Xr", it: "Marathon", kind: "practice" },
  { v: 60, video: "Exam-6 Solve", id: "1ee09VTZaL8ra4FvcDeJSBrpmbg918GH0", it: "Exam solve", kind: "practice" },
  { v: 61, video: "Marathon-2", id: "1bVI55YXY0ZOUGCsUTYxXW1HyRpHOAmoF", it: "Marathon", kind: "practice" },
  { v: 62, video: "MCQ AD-1", id: "1uuyFPFsYudS1-3izoEaJXWYVggMpH974", it: "MCQ (AD)", kind: "practice" },
  { v: 63, video: "AD Preli -Algorithm", id: "1iQkzNZUxtAkUZccpO1l7KIL0IC1Y0Yj4", it: "Algorithm (Preli revision)", mcq: {"algorithm": "*"}, kind: "revise" },
  { v: 64, video: "AD Preliminary-DBMS", id: "16IDbnxKlfHljVpdFm8nDbcYz5WQ2LChw", it: "Database (Preli revision)", mcq: {"database": "*"}, kind: "revise" },
  { v: 65, video: "AD Preli -Database -2", id: "16qzG7EK0Q2hBPPGeyEwbB5obWocjmuNv", it: "Database (Preli revision)", mcq: {"database": "*"}, kind: "revise" },
  { v: 66, video: "AD Preli- Network Security, Security", id: "1gRI0glGvC1cdzwDYdnYV-Uc8Iyfhg5fr", it: "Network Security (Preli revision)", mcq: {"computer-network-security": "*"}, kind: "revise" },
  { v: 67, video: "AD Preli-Network-1", id: "108DIvrhmWScw8kSF5cDIubFpV1Sfmqtj", it: "Computer Networks (Preli revision)", mcq: {"computer-networks": "*"}, kind: "revise" },
  { v: 68, video: "AD Preli-AI", id: "1NbW7uAA3jIkC-Zr9a2ZgOtUrUgxBccmC", it: "AI & ML", mcq: {"ai-and-ml": "*"}, w: {"ai-and-ml": "*"} },
  { v: 69, video: "Preli-Server, Virtualization", id: "1mxDEWWHHncnR-Hs2JFAKrAG1jdMps-vB", it: "Cloud: Server & Virtualization", mcq: {"cloud-computing": ["Cloud Service Models", "Containers & Virtualization"]}, w: {"cloud-computing": ["Cloud Service Models", "Virtualization & Containers (VM vs Container)", "Virtualization & Resource Allocation", "Cluster, Grid & Distributed Computing", "Scalability (Horizontal & Vertical Scaling)", "Edge Computing & Fog Computing", "Cloud Security & Compliance"]} },
  { v: 70, video: "general - Translation Live Demonstration - Class 1", id: "1g-_zF8aOjVzNmqlygjuRcbGK6Dm-YBUm", it: "Translation (English & Bangla)", w: {"english": ["Translation"], "bangla": ["Translation"]} },
  { it: "Digital Logic Design", mcq: {"dld": ["Number Systems & Binary Arithmetic", "Digital Logic & Number Systems", "Binary Codes (BCD, Gray, Excess-3)"], "computer-fundamental": ["Number Systems & Data Representation"]}, w: {"dld": ["Number Systems & Base Conversions", "2's Complement & Binary Arithmetic", "Number Systems & Codes"]}, kind: "self" },
  { it: "Digital Logic Design", mcq: {"dld": ["Logic Gates & Universal Gates", "Boolean Algebra & Simplification"]}, w: {"dld": ["Logic Gates & Universal Gates", "Boolean Algebra & De Morgan’s Theorem", "Karnaugh Map (K-Map)", "Logic Families (TTL vs CMOS)"]}, kind: "self" },
  { it: "Digital Logic Design", mcq: {"dld": ["Combinational Circuits (MUX, Decoder)", "Adders & Arithmetic Circuits", "Sequential Circuits (Flip-Flops)"]}, w: {"dld": ["Combinational Circuits (Adders, Encoders, MUX)", "Sequential Circuits (Latches & Flip-Flops)", "Finite State Machines (FSM)"]}, kind: "self" },
  { it: "OOP", mcq: {"oop": ["OOP Concepts & Principles", "Encapsulation & Access Modifiers", "Constructors & Destructors"]}, w: {"oop": ["OOP Concepts (Inheritance, Polymorphism, Encapsulation)", "Encapsulation & Access Modifiers", "Constructors & Destructors", "C++ OOP Concepts & Friend Functions"]}, kind: "self" },
  { it: "OOP", mcq: {"oop": ["Inheritance", "Polymorphism & Overloading"]}, w: {"oop": ["OOP Concepts (Inheritance & Polymorphism)", "Interfaces & Abstract Classes"]}, kind: "self" },
  { it: "OOP (Java)", mcq: {"oop": ["Java Programming", "Exception Handling"]}, w: {"oop": ["Java Programming & Methods", "Exception Handling", "Output Tracing & Recursion"]}, kind: "self" },
  { it: "Web Technology", mcq: {"web-technology": ["HTML, XML & Web Fundamentals", "CSS & Styling", "Scripting & JavaScript"]}, w: {"web-technology": ["HTML & Web Fundamentals", "CSS & Styling (Inline, Internal, External)", "JavaScript & jQuery (DOM & Validation)"]}, kind: "self" },
  { it: "Web Technology", mcq: {"web-technology": ["HTTP & Status Codes", "PHP & Server-Side", "Web Services & APIs", "Full Stack & Web Servers"]}, w: {"web-technology": ["HTTP Protocol", "Full Stack & Backend Web Development", "Web Services & APIs (SOAP vs REST)", "Web Security & Browser Same-Origin Policy (Iframe)"]}, kind: "self" },
  { it: "Computer Fundamentals: ICT & Emerging Tech", mcq: {"computer-fundamental": ["ICT & Emerging Technology"]}, w: {"computer-fundamental": ["ICT in Society & Governance", "Blockchain & Emerging Technologies", "Quantum Computing & Emerging Technologies", "Digital Banking & Financial Inclusion"]}, kind: "self" },
  { it: "Electrical & Electronics", mcq: {"electrical-and-electronics": ["Circuits & Components", "Power Systems & Generation", "Diodes & Rectifiers"]}, w: {"electrical-and-electronics": "*"}, kind: "self" },
  { it: "Compiler & TOC", mcq: {"compiler-and-toc": "*"}, w: {"compiler-and-toc": "*"}, kind: "self" },
  { it: "Programming Languages + MS Office + Image Processing", mcq: {"programming-languages": "*", "ms-office": "*"}, w: {"programming-languages": "*", "ms-office": "*", "image-processing": "*"}, kind: "self" }
];
const SEP = '\u0000';
function subCounts(list) {
  const m = new Map();
  list.forEach(q => m.set(q.topic + SEP + q.sub, (m.get(q.topic + SEP + q.sub) || 0) + 1));
  return m;
}
const subsOf = (counts, t) => [...counts].filter(([k]) => k.startsWith(t + SEP)).sort((a, b) => b[1] - a[1]).map(([k]) => k.slice(t.length + 1));
const IT_TOPIC = t => !GENERAL.includes(t) && t !== 'mechanical-engineering';
/* LESSONS with the subtopic names checked against the bank; any IT subtopic no lesson names is added to its topic's last lesson */
function lessonUnits() {
  const mc = subCounts(visibleBank()), wc = subCounts(WRITTEN), covered = { m: new Set(), w: new Set() };
  const pick = (spec, counts, kind, whole) => Object.entries(spec || {}).flatMap(([t, ss]) => {
    if (whole) return counts.size && subsOf(counts, t).length ? [{ t, s: '', n: subsOf(counts, t).reduce((a, s) => a + counts.get(t + SEP + s), 0) }] : [];
    return (ss === '*' ? subsOf(counts, t) : ss.filter(s => counts.has(t + SEP + s))).map(s => {
      covered[kind].add(t + SEP + s);
      return { t, s, n: counts.get(t + SEP + s) };
    });
  });
  const units = LESSONS.map(l => Object.assign({}, l, { m: pick(l.mcq, mc, 'm', l.kind === 'revise'), wr: pick(l.w, wc, 'w', false) }));
  [['m', mc, 'mcq'], ['w', wc, 'w']].forEach(([kind, counts, key]) => {
    for (const [k, n] of counts) {
      const t = k.slice(0, k.indexOf(SEP)), s = k.slice(t.length + 1);
      if (!IT_TOPIC(t) || covered[kind].has(k)) continue;
      const has = u => u.kind !== 'revise' && ((u.mcq && u.mcq[t]) || (u.w && u.w[t]));
      let u = [...units].reverse().find(x => has(x) && x[key] && x[key][t]) || [...units].reverse().find(has);
      if (!u) { u = { it: tn(t), kind: 'self', mcq: { [t]: [] }, w: { [t]: [] }, m: [], wr: [] }; units.push(u); }
      (kind === 'm' ? u.m : u.wr).push({ t, s, n });
    }
  });
  units.forEach(u => u.topic = (u.m.concat(u.wr).find(x => IT_TOPIC(x.t)) || u.m[0] || u.wr[0] || {}).t || null);
  return units;
}
/* gk, bangla, english, math subtopics (MCQ and written) in turns; big ones split into parts, small ones put together */
function generalItems() {
  const mc = subCounts(visibleBank()), wc = subCounts(WRITTEN), inLesson = new Set();
  LESSONS.forEach(l => [['m', l.mcq], ['w', l.w]].forEach(([k, spec]) => Object.entries(spec || {})
    .forEach(([t, ss]) => GENERAL.includes(t) && ss !== '*' && ss.forEach(s => inLesson.add(k + t + SEP + s)))));
  const queues = GENERAL.map(t => {
    const items = [];
    [['m', mc, 60], ['w', wc, 40]].forEach(([k, counts, cap]) => {
      let group = null;
      subsOf(counts, t).filter(s => !inLesson.has(k + t + SEP + s)).forEach(s => {
        const n = counts.get(t + SEP + s), parts = Math.ceil(n / cap);
        if (parts > 1) { for (let p = 1; p <= parts; p++) items.push([{ k, t, s, n, part: `${p}/${parts}` }]); return; }
        if (!group || group.reduce((a, x) => a + x.n, 0) >= 20) items.push(group = []);
        group.push({ k, t, s, n });
      });
    });
    return items;
  });
  const out = [];
  for (let i = 0; queues.some(q => i < q.length); i++) queues.forEach(q => { if (i < q.length) out.push(q[i]); });
  return out;
}
function routine() {
  const s = settings();
  if (!s.examDate) return null;
  const start = s.planStart || ymd(), total = days(start, s.examDate);
  if (total < 1) return null;
  const units = lessonUnits(), gen = generalItems(), U = units.length, G = gen.length;
  let rev = Math.floor(total * 0.15);                                          // last days: revision and full tests
  if (total - rev < U) rev = Math.max(Math.floor(total * 0.07), total - U);  // short on days: give the classes some of them
  if (total - rev > U && total - rev - U < U / 4) rev = total - U;            // a few spare days: more revision, not stretched classes
  const study = Math.max(1, total - rev), at = d => Math.floor(d * U / study);
  const slice = (list, n, d) => list.slice(Math.floor(d * list.length / n), Math.floor((d + 1) * list.length / n));
  const plan = [];
  for (let d = 0; d < total; d++) {
    const day = { date: addDays(start, d), day: d + 1, units: d >= study ? [] : study <= U ? slice(units, study, d) : [units[at(d)]] };
    day.again = d > 0 && d < study && study > U && at(d - 1) === at(d);       // many days: a class takes more than one day
    day.general = !G ? [] : d < study && G > study ? slice(gen, study, d).flat() : gen[d % G];
    day.topic = (day.units.find(u => u.topic) || {}).topic || null;
    plan.push(day);
  }
  plan.packed = study < U;
  plan.study = study;
  return plan;
}
function routineScreen() {
  const s = settings(), plan = routine(), today = ymd();
  const chip = (href, text, n, cls = '') => `<a class="chip ${cls}" href="${href}">${esc(text)}${n ? ` <small>${n}</small>` : ''}</a>`;
  const subChip = (x, w) => chip(`#/${w ? 'w' : 'topic'}/${x.t}/${x.s ? encodeURIComponent(x.s) : ''}`,
    x.s ? x.s : tn(x.t) + ' — সব প্রশ্ন', x.n, w ? 'w' : '');
  const cells = p => {
    if (!p.units.length) return ['<b>Revision + Full Model Test</b>', chip('#/wrong', 'ভুলগুলো revision') + chip('#/preset/bbad', 'Full Model Test'),
      chip('#/wdue', 'Written revision', 0, 'w') + chip('#/wexam/full', 'Full Written', 0, 'w')];
    const video = p.again ? '<span class="pill">আগের দিনের class চলবে</span>' : p.units.map(u => u.v
      ? `<a class="vid" href="#/course/${u.v}">${cstat(u.v).done ? '✓' : '▶'} Class ${u.v} <small>${esc(u.video)}</small></a>`
      : '<span class="pill warn">ভিডিও নেই — নিজে পড়ুন</span>').join('');
    const it = p.units.map(u => `<b>${esc(u.it)}</b>`).join('');
    const mcq = p.units.map(u => u.kind === 'practice' ? chip('#/wrong', 'ভুলগুলো revision') + chip('#/preset/bbad', 'Full Model Test')
      : u.m.map(x => subChip(x, false)).join('')).join('') || '<span class="mut">—</span>';
    const wr = p.units.map(u => u.kind === 'practice' || u.kind === 'revise' ? chip('#/wdue', 'Written revision', 0, 'w')
      : u.wr.map(x => subChip(x, true)).join('')).join('') || '<span class="mut">—</span>';
    return [`${it}${video}`, mcq, wr];
  };
  const general = p => (p.general || []).map(x => chip(`#/${x.k === 'w' ? 'w' : 'topic'}/${x.t}/${encodeURIComponent(x.s)}`,
    `${tn(x.t)}: ${x.s}${x.part ? ` (${x.part})` : ''}`, 0, x.k === 'w' ? 'w' : '')).join('');
  const row = p => {
    const [it, mcq, wr] = cells(p);
    return `<div id="day-${p.date}" class="rrow ${p.date === today ? 'today' : p.date < today ? 'past' : ''}">
      <div class="rdate"><b>দিন ${p.day}</b><small>${p.date}</small>${p.date === today ? '<span class="pill ok">আজ</span>' : ''}</div>
      <div class="rit"><i>IT topic</i>${it}</div><div><i>MCQ subtopic</i>${mcq}</div><div><i>Written subtopic</i>${wr}</div><div><i>General</i>${general(p)}</div></div>`;
  };
  const classes = plan ? new Set(plan.flatMap(p => p.units.filter(u => u.v).map(u => u.v))).size : 0;
  app.innerHTML = `<h1>রুটিন</h1><div class="card row"><label>পরীক্ষার তারিখ <input type="date" id="date" value="${esc(s.examDate)}"></label><button class="primary" id="make">${plan ? 'আজ থেকে নতুন রুটিন বানান' : 'আজ থেকে রুটিন বানান'}</button>
      ${s.examDate ? '<button class="danger" id="drop">রুটিন মুছে ফেলুন</button>' : ''}
      <a class="btn" href="#/course">▶ Video course (${courseDone()}/${COURSE().length} সম্পন্ন)</a></div>
    ${plan ? `<div class="card"><p class="mut">প্রতিদিন: আগে সেদিনের class video দেখুন → তারপর MCQ subtopic practice → written subtopic → একটু general → শেষে আজকের test। Video-র ক্রম (Class 1, 2, 3 …) ধরে চললে ${classes} টি class-এর সাথে IT-র সব subtopic শেষ হবে; যে topic-এর video নেই সেগুলো শেষে "নিজে পড়ুন" দিনে আছে। শেষের ${plan.length - plan.study} দিন revision ও full model test।${plan.packed ? ' <b>দিন কম, তাই কিছু দিনে একাধিক class রাখা হয়েছে।</b>' : ''}</p>
      <p class="row legend"><span class="chip">MCQ subtopic <small>প্রশ্ন সংখ্যা</small></span><span class="chip w">Written subtopic <small>প্রশ্ন সংখ্যা</small></span>
        ${plan.some(p => p.date === today) ? '<button id="jump">আজকের দিনে যান ↓</button>' : ''}</p>
      <div class="rtable"><div class="rrow rh"><div>তারিখ</div><div>IT topic ও video</div><div>MCQ subtopic</div><div>Written subtopic</div><div>General</div></div>
      ${plan.map(row).join('')}</div></div>`
      : '<p class="mut">পরীক্ষার তারিখ দিন (আজকের পরের কোনো দিন)।</p>'}`;
  $('#make').onclick = () => {
    const d = $('#date').value;
    if (!d || d <= ymd()) return alert('আজকের পরের একটা তারিখ দিন।');
    saveSettings({ examDate: d, planStart: ymd() }).then(routineScreen);
  };
  if ($('#drop')) $('#drop').onclick = () => {
    if (!confirm('এই রুটিনটা মুছে ফেলবেন? পরে নতুন পরীক্ষার তারিখ দিয়ে আবার বানাতে পারবেন।')) return;
    saveSettings({ examDate: '', planStart: '' }).then(routineScreen);
  };
  const jump = $('#jump');
  if (jump) jump.onclick = () => document.getElementById('day-' + today).scrollIntoView({ behavior: 'smooth', block: 'center' });
}
/* ---------- video course: the class videos in order, with per-class progress ---------- */
const VIDEO_BASE = '';   // public folder of the hosted videos (class-01.mp4 …); empty: YouTube, else Google Drive
const YT_IDS = { 1: 'N2sw4fj-ALE', 2: 'a6P5WuT8e80', 3: '74S3Z4pgPvY', 4: 'PFFstCTAWuI', 5: 'gSKbc5Gc0to', 6: 'ym4KNIkLVQE', 7: '28lYraq7xYU', 8: 'e_nbOayV2KY', 9: 'NcKNdSk6o9M', 10: 'bjVhsZ-4ji4', 11: '5A5ldpZAUwE', 12: 'hebrSBcjHdM', 13: 'UbQLqK2IGe8', 14: 'buzuaM9UYyc', 15: 'VboVWu3DrVw', 16: 'Jp84qB2PAWc', 17: '_ScegtYEkoQ', 18: 'bsb6ZpKcRcw', 19: 'uTUQEsJ4o9M', 20: 'BxU9EXI5-wU' };       // class number -> id of its unlisted YouTube video; a class without one plays from Google Drive
let ytApi = null, ytRecord = null;   // ytRecord: saves the playing YouTube class's position right away
window.addEventListener('pagehide', () => ytRecord && ytRecord(true));
document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && ytRecord && ytRecord(true));
const loadYtApi = () => ytApi || (ytApi = new Promise(ok => {
  window.onYouTubeIframeAPIReady = () => ok(window.YT);
  const s = document.createElement('script');
  s.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(s);
}));
const COURSE = () => LESSONS.filter(l => l.v);
const videoFile = l => `${VIDEO_BASE}class-${String(l.v).padStart(2, '0')}.mp4`;
const cstat = v => (STATE.course || {})[v] || {};
const courseDone = () => COURSE().filter(l => cstat(l.v).done).length;
function courseSections() {
  const out = [];
  COURSE().forEach(l => {
    const last = out[out.length - 1];
    if (last && last.name === l.it) last.list.push(l); else out.push({ name: l.it, list: [l] });
  });
  return out;
}
function markClass(v, change) {
  STATE.course = Object.assign({}, STATE.course, { [v]: Object.assign({}, cstat(v), change, { at: new Date().toISOString() }) });
}
let courseTimer = null;
function saveCourse(now) {
  clearTimeout(courseTimer);
  const go = () => post('/api/course', STATE.course).catch(failed);
  if (now) return go();
  courseTimer = setTimeout(go, 4000);
}
function courseScreen(n) {
  const list = COURSE(), total = list.length;
  let cur = list.find(l => l.v === +n);
  if (!cur) {                       // resume: the unfinished class opened last, else the first unfinished one
    const open = list.filter(l => cstat(l.v).at && !cstat(l.v).done).sort((a, b) => cstat(b.v).at.localeCompare(cstat(a.v).at));
    cur = open[0] || list.find(l => !cstat(l.v).done) || list[0];
    replaceHash('#/course/' + cur.v);
  }
  const i = list.indexOf(cur), prev = list[i - 1], next = list[i + 1], st = cstat(cur.v);
  const done = courseDone(), pct = Math.round(done / total * 100);
  const unit = lessonUnits().find(u => u.v === cur.v) || { m: [], wr: [] };
  const chips = (xs, w) => xs.map(x => `<a class="chip ${w ? 'w' : ''}" href="#/${w ? 'w' : 'topic'}/${x.t}/${x.s ? encodeURIComponent(x.s) : ''}">${esc(x.s || tn(x.t) + ' — সব প্রশ্ন')} <small>${x.n}</small></a>`).join('');
  const yt = !VIDEO_BASE && YT_IDS[cur.v];
  const player = VIDEO_BASE
    ? `<video id="cvid" controls preload="metadata" playsinline src="${esc(videoFile(cur))}"></video>`
    : yt ? `<div id="ytp-${cur.v}"></div>`
    : `<iframe src="https://drive.google.com/file/d/${cur.id}/preview" allow="autoplay; fullscreen" allowfullscreen title="${esc(cur.video)}"></iframe>`;
  const side = courseSections().map(sec => {
    const d = sec.list.filter(l => cstat(l.v).done).length;
    return `<details ${sec.list.includes(cur) ? 'open' : ''}><summary><b>${esc(sec.name)}</b><small>${d}/${sec.list.length}</small></summary>${sec.list.map(l => {
      const s = cstat(l.v), p = s.d ? Math.min(99, Math.round((s.t || 0) / s.d * 100)) : 0;   // an unfinished class never reads 100%
      return `<a class="citem ${l === cur ? 'on' : ''} ${s.done ? 'done' : ''}" href="#/course/${l.v}"><span class="ctick">${s.done ? '✓' : ''}</span>
        <span><b>Class ${l.v}</b> · ${esc(l.video)}${!s.done && p ? `<small>${p}% দেখা হয়েছে</small>` : ''}</span></a>`;
    }).join('')}</details>`;
  }).join('');
  app.innerHTML = `<div class="course"><div class="cmain">
      <div class="player">${player}</div>
      <div class="chead"><div><small class="mut">Class ${cur.v} / ${total} · ${esc(cur.it)}</small><h1>${esc(cur.video)}</h1></div>
        <div class="row">${prev ? `<a class="btn" href="#/course/${prev.v}">← আগের</a>` : ''}
          <button id="cdone" class="${st.done ? 'on-ok' : ''}">${st.done ? '✓ সম্পন্ন' : 'সম্পন্ন হিসেবে চিহ্নিত করুন'}</button>
          ${next ? `<a class="btn primary" href="#/course/${next.v}">পরের class →</a>` : ''}</div></div>
      ${VIDEO_BASE || yt ? '' : '<p class="mut">ভিডিও এখন Google Drive থেকে চলছে, তাই দেখা শেষ হলে নিজে "সম্পন্ন" চাপুন।</p>'}
      ${unit.m.length || unit.wr.length ? `<div class="card"><h2>এই class-এর পর practice</h2>
        ${unit.m.length ? `<p><b>MCQ</b></p><p>${chips(unit.m, false)}</p>` : ''}${unit.wr.length ? `<p><b>Written</b></p><p>${chips(unit.wr, true)}</p>` : ''}</div>` : ''}
    </div><aside class="cside"><div class="cprog"><b>Course progress</b><div class="meter"><i style="width:${pct}%"></i></div>
      <small class="mut">${done}/${total} class সম্পন্ন · ${pct}%</small></div>${side}</aside></div>`;
  markClass(cur.v, {}); saveCourse();
  $('#cdone').onclick = () => {
    const now = !cstat(cur.v).done;
    markClass(cur.v, { done: now }); saveCourse(true);
    if (now && next) location.hash = '#/course/' + next.v; else courseScreen(cur.v);
  };
  if (yt) return youtubeProgress(cur);
  const vid = $('#cvid');
  if (!vid) return;
  vid.addEventListener('loadedmetadata', () => { const s = cstat(cur.v); if (s.t && !s.done && s.t < vid.duration - 15) vid.currentTime = s.t; });
  let saved = 0;
  vid.addEventListener('timeupdate', () => {
    if (Math.abs(vid.currentTime - saved) < 10) return;
    saved = vid.currentTime;
    const d = vid.duration || 0;
    markClass(cur.v, { t: Math.round(saved), d: Math.round(d), done: !!(cstat(cur.v).done || (d && saved >= d * 0.9)) });
    saveCourse();
  });
  vid.addEventListener('ended', () => { markClass(cur.v, { done: true, t: 0 }); saveCourse(true); courseScreen(cur.v); });
}
function youtubeProgress(cur) {
  const el = document.getElementById(`ytp-${cur.v}`);   // this render's box: a later render of the page replaces it
  loadYtApi().then(YT => {
    if (!el || !el.isConnected) return;
    const s = cstat(cur.v);
    let timer = null, yp = null;   // the player's methods exist only once it is ready
    const record = now => {
      if (!yp || !yp.getIframe().isConnected) { if (ytRecord === record) ytRecord = null; return clearInterval(timer); }
      const t = yp.getCurrentTime() || 0, d = yp.getDuration() || 0;
      if (!d) return;
      markClass(cur.v, { t: Math.round(t), d: Math.round(d), done: !!(cstat(cur.v).done || t >= d * 0.9) });
      saveCourse(now);
    };
    ytRecord = record;
    new YT.Player(el, {
      videoId: YT_IDS[cur.v],
      playerVars: { rel: 0, modestbranding: 1, playsinline: 1, start: s.t && !s.done ? Math.max(0, s.t - 5) : 0 },
      events: {
        onReady: e => { yp = e.target; },
        onStateChange: e => {
          if (!yp) return;
          if (e.data === YT.PlayerState.PLAYING && !timer) timer = setInterval(record, 30000);
          if (e.data === YT.PlayerState.PAUSED) record(true);
          if (e.data === YT.PlayerState.ENDED) {
            clearInterval(timer); ytRecord = null;
            markClass(cur.v, { done: true, t: 0 }); saveCourse(true); courseScreen(cur.v);
          }
        },
      },
    });
  });
}
async function saveSettings(change) {
  STATE.settings = Object.assign({}, STATE.settings, change);
  await post('/api/settings', STATE.settings).catch(failed);
}
let prevHash = '#/';
function openSettingsDrawer() {
  if (app.querySelector('.loading')) home();
  const s = settings();
  $('#settingsBody').innerHTML = `<div class="card"><p><label>সঠিক উত্তরে <input type="number" step="0.25" id="correct" value="${s.correct}"></label></p>
    <p><label>ভুল উত্তরে কাটা <input type="number" step="0.25" id="wrong" value="${s.wrong}"></label></p>
    <p><label>Target (%) <input type="number" id="cut" value="${s.cut}"></label></p>
    <p><label>প্রতি প্রশ্নে সময় (সেকেন্ড) <input type="number" id="pqs" min="1" max="600" value="${s.perQSec}"></label><br>
      <span class="mut">পুরো সাইটে সময় = প্রশ্ন সংখ্যা × এই সেকেন্ড। যেমন ১০০ প্রশ্ন × ৩৬s = ৬০ মিনিট। সেভ করলে পেজ রিফ্রেশ হয়ে সব জায়গায় লাগবে।</span></p>
    <p><b>প্রশ্নের উৎস</b> <span class="mut">(পুরো ওয়েবসাইটে যা দেখাবে ও যা দিয়ে পরীক্ষা হবে)</span></p>
    <p>
      <label><input type="radio" name="qsrc" value="previous" ${s.questionSource === 'previous' ? 'checked' : ''}> শুধু বিগত বছরের প্রশ্ন</label><br>
      <label><input type="radio" name="qsrc" value="practice" ${s.questionSource === 'practice' ? 'checked' : ''}> শুধু practice প্রশ্ন</label><br>
      <label><input type="radio" name="qsrc" value="both" ${s.questionSource === 'both' ? 'checked' : ''}> বিগত বছর + practice উভয়ই</label>
    </p>
    <p style="margin-top:10px"><button class="primary" id="save">সেভ</button></p></div>
    <div class="card"><h2>Progress ব্যাকআপ</h2>
    <p class="mut">রেজাল্ট, practice, written grade, favourite আর সেটিংস একটা ফাইলে নামিয়ে রাখুন, বা অন্য জায়গা (local app / অন্য ব্রাউজার) থেকে আনা ফাইল যোগ করুন।${STATIC ? ' Google দিয়ে sign in করলে এগুলো নিজে থেকেই আপনার account-এ সেভ হয়।' : ''}</p>
    <p><button id="exp">Progress export</button> <label class="btn"><input type="file" id="imp" accept="application/json" hidden>Progress import</label></p></div>`;
  $('#exp').onclick = exportProgress;
  $('#imp').onchange = e => e.target.files[0] && importProgress(e.target.files[0]);
  $('#save').onclick = () => saveSettings({ correct: +$('#correct').value || 1, wrong: Math.abs(+$('#wrong').value || 0), cut: +$('#cut').value || 0, perQSec: Math.max(1, +$('#pqs').value || 36), questionSource: (document.querySelector('input[name=qsrc]:checked') || {}).value || 'both' })
    .then(() => location.reload());
  document.body.classList.add('drawer-open');
  $('#settingsDrawer').classList.add('open');
  $('#settingsDrawer').setAttribute('aria-hidden', 'false');
  $('#settingsBackdrop').classList.add('open');
}
function closeSettingsDrawer() {
  const d = $('#settingsDrawer');
  if (!d || !d.classList.contains('open')) return;
  d.classList.remove('open'); d.setAttribute('aria-hidden', 'true');
  $('#settingsBackdrop').classList.remove('open');
  document.body.classList.remove('drawer-open');
  if (location.hash.replace(/^#\/?/, '').split('/')[0] === 'settings') replaceHash(prevHash);
}
function results() {
  const list = STATE.results.slice().sort((a, b) => a.submitted_at < b.submitted_at ? 1 : -1);
  const h = progress(), by = new Map();
  for (const [id, v] of h) {
    const q = BY_ID.get(id); if (!q) continue;
    const t = by.get(q.topic) || { seen: 0, wrong: 0 }; t.seen += v.seen; t.wrong += v.wrong; by.set(q.topic, t);
  }
  const weak = [...by].map(([t, v]) => [t, Math.round((1 - v.wrong / v.seen) * 100), v.seen]).sort((a, b) => a[1] - b[1]);
  app.innerHTML = `<h1>Exam History — রেজাল্ট ও অগ্রগতি</h1>
    <div class="card"><h2>MCQ পরীক্ষা</h2><table class="t" id="mcqHist">${list.map(r => `<tr><td><a href="#/result/${encodeURIComponent(r.file)}">${esc(r.exam_title)}</a></td>
      <td>${ymd(new Date(r.submitted_at))}</td><td><b>${esc(r.score)}</b>/${esc(r.max_score)}</td>
      <td class="del"><button class="danger" data-del="${esc(r.file)}" title="এই পরীক্ষাটা মুছুন">মুছুন</button></td></tr>`).join('') || '<tr><td class="mut">এখনো কোনো পরীক্ষা দেননি।</td></tr>'}</table></div>
    <div class="card"><h2>Written পরীক্ষা</h2><table class="t">${(STATE.writtenResults || []).slice().sort((x, y) => x.submitted_at < y.submitted_at ? 1 : -1)
      .map(r => `<tr><td><a href="#/wresult/${encodeURIComponent(r.file)}">${esc(r.exam_title)}</a></td><td>${ymd(new Date(r.submitted_at))}</td>
        <td><b>${esc(r.score)}</b>/${esc(r.max_score)}</td>
        <td class="del"><button class="danger" data-wdel="${esc(r.file)}" title="এই পরীক্ষাটা মুছুন">মুছুন</button></td></tr>`).join('') || '<tr><td class="mut">এখনো কোনো written পরীক্ষা দেননি।</td></tr>'}</table></div>
    <div class="card"><h2>MCQ topic অনুযায়ী সঠিকের হার (দুর্বলটা আগে)</h2><table class="t">${weak.map(([t, p, n]) =>
      `<tr><td><a href="#/topic/${t}">${esc(tn(t))}</a></td><td>${p}%</td><td class="mut">${n} বার</td><td><div class="meter"><i style="width:${p}%"></i></div></td></tr>`).join('') || '<tr><td class="mut">তথ্য নেই।</td></tr>'}</table></div>`;
  app.querySelectorAll('[data-del],[data-wdel]').forEach(b => b.onclick = () => {
    const file = b.dataset.del || b.dataset.wdel, row = b.closest('tr'), name = row.querySelector('a').textContent;
    if (!confirm(`"${name}" (${row.cells[1].textContent}) পরীক্ষাটা মুছে ফেলবেন? এটা ফেরানো যাবে না।`)) return;
    deleteResults(b.dataset.del ? [file] : [], b.dataset.wdel ? [file] : []).then(results);
  });
}

/* ================= Profile: name + all stats in one place ================= */
function profile() {
  const acc = window.LIVEMCQ.account || { signedIn: false };
  const displayName = settings().profileName || acc.name || (STATIC ? 'অতিথি ইউজার' : 'লোকাল ইউজার');
  const examsMcq = STATE.results.length, examsWritten = (STATE.writtenResults || []).length;
  const answered = STATE.results.reduce((a, r) => a + r.answers.length, 0) + (STATE.practice || []).length;
  const wgraded = (STATE.written || []).length;
  const h = progress(); let seen = 0, wrong = 0;
  for (const [id, v] of h) { if (!BY_ID.has(id)) continue; seen += v.seen; wrong += v.wrong; }
  const accPct = seen ? Math.round((seen - wrong) / seen * 100) : 0;
  const m = topicMastery();
  const totalQ = m.reduce((a, t) => a + t.total, 0), attempted = m.reduce((a, t) => a + t.attempted, 0);
  const cover = totalQ ? Math.round(attempted / totalQ * 100) : 0;
  const mastered = m.filter(t => t.seen >= 20 && t.acc !== null && t.acc >= 0.8).length;
  const best = STATE.results.reduce((a, r) => Math.max(a, r.max_score ? r.score / r.max_score : 0), 0);
  const st = streakDays(), activeDays = activityDays().size;
  const activeList = [...activityDays()].sort();
  const since = activeList.length ? activeList[0] : null;

  const avatar = acc.signedIn && acc.photo ? `<img class="avatar" src="${esc(acc.photo)}" alt="">`
    : `<div class="avatar ph">${esc((displayName || '?').trim().charAt(0).toUpperCase() || '?')}</div>`;

  const accountCard = !STATIC ? '' : `<div class="card row" style="align-items:flex-start;gap:16px">
    ${avatar}
    <div style="flex:1;min-width:200px">
      <p><label>নাম <input id="pname" value="${esc(displayName)}" style="max-width:260px"></label>
        <button id="psave" class="btn">সেভ</button></p>
      ${acc.signedIn
        ? `<p class="mut">${esc(acc.email || '')}${acc.syncing ? ' · cloud-এ sync হচ্ছে…' : acc.ok === false ? ' · ⚠️ cloud sync-এ সমস্যা হয়েছে' : ' · progress cloud-এ সেভ হচ্ছে'}</p>
           <p><button id="ptoggle" class="btn">Sign out</button></p>`
        : `<p class="mut">Google দিয়ে sign in করলে progress আপনার account-এ cloud-এ সেভ থাকবে, অন্য ডিভাইস থেকেও দেখা যাবে।</p>
           <p><button id="ptoggle" class="btn primary">Google দিয়ে Sign in</button></p>`}
    </div></div>`;

  app.innerHTML = `<h1>প্রোফাইল</h1>
    ${accountCard}
    ${!STATIC ? `<div class="card"><p><label>নাম <input id="pname" value="${esc(displayName)}" style="max-width:260px"></label>
      <button id="psave" class="btn">সেভ</button></p><p class="mut">এটা এই কম্পিউটারেই সেভ থাকবে।</p></div>` : ''}
    <div class="card"><h2>পরিসংখ্যান</h2>
      <div class="tiles">
        <div><b>${examsMcq + examsWritten}</b>মোট পরীক্ষা</div>
        <div><b>${examsMcq}</b>MCQ পরীক্ষা</div>
        <div><b>${examsWritten}</b>Written পরীক্ষা</div>
        <div><b>${answered}</b>প্রশ্ন অনুশীলন</div>
        <div><b>${accPct}%</b>সঠিকের হার</div>
        <div><b>${cover}%</b>bank কভার</div>
        <div><b>${st}</b>দিন streak 🔥</div>
        <div><b>${activeDays}</b>দিন active</div>
        <div><b>${STATE.bookmarks.length}</b>পছন্দের প্রশ্ন</div>
        <div><b>${mastered}</b>topic mastered</div>
        <div><b>${Math.round(best * 100)}%</b>সেরা স্কোর</div>
        <div><b>${wgraded}</b>written গ্রেড করা</div>
      </div>
      ${since ? `<p class="mut">যোগ দিয়েছেন: ${since}</p>` : ''}
    </div>
    <div class="grid">
      ${tile('#/results', 'Exam History', 'সব রেজাল্ট বিস্তারিত')}
      ${tile('#/compass', 'প্রস্তুতি (Compass)', 'topic heat map ও readiness')}
      ${tile('#/awards', 'অর্জন (Awards)', 'streak ও badge')}
      ${tile('#/favorites', 'পছন্দের প্রশ্ন', STATE.bookmarks.length + ' টি')}
    </div>`;

  $('#pname') && ($('#psave').onclick = () => saveSettings({ profileName: $('#pname').value.trim() }).then(profile));
  $('#ptoggle') && ($('#ptoggle').onclick = () => window.LIVEMCQ.toggleSignIn());
}

/* ================================ written ================================ */
let WRITTEN = [], W_BY_ID = new Map();
const WGAPS = [1, 3, 7, 21];
const GRADES = { no: 'পারিনি', part: 'আংশিক', ok: 'ভালো পেরেছি' };
const answerCache = new Map();

async function writtenAnswer(id) {
  if (!answerCache.has(id)) {
    if (STATIC) {
      const q = W_BY_ID.get(id), topic = q ? q.topic : '';
      try {
        const r = await fetch('data/answers/' + encodeURIComponent(topic) + '.json');
        if (r.ok) Object.entries(await r.json()).forEach(([k, v]) => answerCache.set(k, v));
      } catch (e) { /* offline */ }
      if (!answerCache.has(id)) answerCache.set(id, '(উত্তরটি পাওয়া যায়নি)');
      return answerCache.get(id);
    }
    const r = await fetch('/api/written/' + encodeURIComponent(id));
    answerCache.set(id, r.ok ? (await r.json()).answer : '(উত্তরটি পাওয়া যায়নি)');
  }
  return answerCache.get(id);
}
/* self-grade drives the revision date: পারিনি 1 দিন, আংশিক 3, ভালো 7 তারপর 21, তারপর শেষ */
function writtenProgress() {
  const map = new Map();
  for (const e of (STATE.written || []).slice().sort((a, b) => a.at < b.at ? -1 : 1)) {
    const h = map.get(e.id) || { step: -1, seen: 0, bad: 0, due: null, grade: null };
    h.seen++; h.grade = e.grade; h.at = e.at;
    if (e.grade !== 'ok') h.bad++;
    h.step = e.grade === 'no' ? 0 : e.grade === 'part' ? 1 : Math.max(2, h.step + 1);
    h.due = h.step < WGAPS.length ? addDays(ymd(new Date(e.at)), WGAPS[h.step]) : null;
    map.set(e.id, h);
  }
  return map;
}
const writtenDue = () => [...writtenProgress()].filter(([id, h]) => h.due && h.due <= ymd() && W_BY_ID.has(id)).map(([id]) => W_BY_ID.get(id));
const wTopics = () => {
  const m = new Map();
  WRITTEN.forEach(q => m.set(q.topic, (m.get(q.topic) || 0) + 1));
  return [...m].sort((a, b) => b[1] - a[1]);
};
function gradeWritten(q, grade, examId) {
  const e = { id: q.id, grade, at: new Date().toISOString() };
  if (examId) e.exam = examId;
  STATE.written.push(e);
  post('/api/written-grade', [e]).catch(failed);
}

let draftTimer = null;
function saveDraft(id, text) {
  STATE.drafts = STATE.drafts || {};
  if (text.trim()) STATE.drafts[id] = text; else delete STATE.drafts[id];
  clearTimeout(draftTimer);
  draftTimer = setTimeout(() => post('/api/drafts', STATE.drafts).catch(failed), 600);
}
const askedPill = q => q.asked > 1 ? `<span class="pill ok">${q.asked} টি পরীক্ষায় এসেছে</span>` : '';

/* ---------- written practice: one question, attempt first, then self-grade ---------- */
function writtenPractice(title, list, i) {
  i = Math.max(0, Math.min(+i || 0, list.length - 1));
  if (!list.length) { app.innerHTML = `<h1>${esc(title)}</h1><p class="mut">এখানে কোনো প্রশ্ন নেই।</p>`; return; }
  const q = list[i], h = writtenProgress().get(q.id), draft = (STATE.drafts || {})[q.id] || '';
  app.innerHTML = `<div class="row between"><h1>${esc(title)}</h1><span class="mut">${i + 1} / ${list.length}</span></div>
    <div class="meter" style="margin:8px 0"><i style="width:${(i + 1) / list.length * 100}%"></i></div>
    <div class="q" data-id="${q.id}">
      <div class="qhead"><div class="row"><span class="pill">${esc(tn(q.topic))}</span>${q.sub ? `<span class="pill">${esc(q.sub)}</span>` : ''}
        ${askedPill(q)}${h ? `<span class="pill ${h.grade === 'ok' ? 'ok' : 'warn'}">গতবার: ${GRADES[h.grade]}</span>` : ''}</div>
        <button class="star ${STATE.bookmarks.includes(q.id) ? 'on' : ''}" title="পছন্দের তালিকা">★</button></div>
      ${md(q.q)}
      <p class="mut" style="margin-top:10px">আগে নিজে উত্তরটা লেখার চেষ্টা করুন — খাতায়, অথবা মূল পয়েন্টগুলো এখানে টুকে রাখুন।</p>
      <textarea id="draft" rows="5" placeholder="আপনার উত্তর বা মূল পয়েন্ট (না লিখলেও চলবে)">${esc(draft)}</textarea>
      <div class="row" style="margin-top:10px"><button class="primary" id="show">উত্তর দেখুন</button>
        <button id="skip">এটা বাদ, পরেরটা →</button></div>
      <div id="model"></div>
    </div>
    <div class="row between"><button id="prev" ${i ? '' : 'disabled'}>← আগের</button>
      <button id="next" ${i + 1 < list.length ? '' : 'disabled'}>পরের →</button></div>`;
  window.scrollTo(0, 0);
  const goTo = k => writtenPractice(title, list, k);
  $('#prev').onclick = () => goTo(i - 1);
  $('#next').onclick = () => goTo(i + 1);
  $('#skip').onclick = () => goTo(i + 1);
  $('#draft').oninput = e => saveDraft(q.id, e.target.value);
  $('#show').onclick = async () => {
    $('#show').disabled = true; $('#show').textContent = 'আসছে…';
    const answer = await writtenAnswer(q.id);
    $('#model').innerHTML = `<div class="expl"><b>মডেল উত্তর</b>${md(answer)}
      <div class="row">${(q.exams || []).map(e => `<span class="pill">${esc(e)}</span>`).join(' ')}</div></div>
      <div class="card" style="margin-top:10px"><b>নিজেকে সৎভাবে নম্বর দিন</b>
        <p class="mut">এটাই ঠিক করে প্রশ্নটা কবে আবার ফিরে আসবে।</p>
        <div class="row" id="gbtns">${Object.entries(GRADES).map(([k, n]) => `<button data-g="${k}">${n}</button>`).join('')}</div></div>`;
    $('#show').remove();
    $('#model').querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
      gradeWritten(q, b.dataset.g);
      if (i + 1 < list.length) goTo(i + 1);
      else { app.innerHTML = '<div class="card"><h1>এই তালিকা শেষ 🎉</h1><p>যেগুলো পারেননি সেগুলো নির্দিষ্ট দিনে revision-এ ফিরে আসবে।</p><a class="btn primary" href="#/written">Written হোম</a></div>'; }
    });
  };
}

/* ---------- reading mode: question and answer together, like a book ---------- */
async function writtenRead(title, list, page) {
  page = Math.max(0, +page || 0);
  const size = 5, pages = Math.max(1, Math.ceil(list.length / size)), part = list.slice(page * size, page * size + size);
  app.innerHTML = `<h1>${esc(title)}</h1><p class="mut">পড়ার মোড — প্রশ্ন ও উত্তর একসাথে। অনুশীলনের জন্য "প্র্যাকটিস" ব্যবহার করুন।</p>
    <div id="qs"><p class="loading">আসছে…</p></div>
    <div class="row between"><button id="prev" ${page ? '' : 'disabled'}>← আগের</button><span>${page + 1} / ${pages}</span>
      <button id="next" ${page + 1 < pages ? '' : 'disabled'}>পরের →</button></div>`;
  window.scrollTo(0, 0);
  $('#prev').onclick = () => writtenRead(title, list, page - 1);
  $('#next').onclick = () => writtenRead(title, list, page + 1);
  const answers = await Promise.all(part.map(q => writtenAnswer(q.id)));
  $('#qs').innerHTML = part.map((q, k) => `<div class="q" data-id="${q.id}">
      <div class="qhead"><div class="row"><b>${page * size + k + 1}</b><span class="pill">${esc(q.sub || tn(q.topic))}</span>${askedPill(q)}</div>
      <button class="star ${STATE.bookmarks.includes(q.id) ? 'on' : ''}">★</button></div>
      ${md(q.q)}<div class="expl">${md(answers[k])}</div></div>`).join('');
}

/* ---------- written exam: write on paper, then grade yourself ---------- */
const WSAVED = 'livemcq-written-running';
const wRunning = () => { try { return JSON.parse(localStorage.getItem(WSAVED)); } catch (e) { return null; } };
const wKeep = s => { try { localStorage.setItem(WSAVED, JSON.stringify(s)); } catch (e) { /* ignore */ } };
const wDrop = () => { try { localStorage.removeItem(WSAVED); } catch (e) { /* ignore */ } };

const WPRESETS = {
  daily: { title: 'দৈনিক Written', count: 5, minutes: 45, marks: 10, general: 0 },
  half: { title: 'Half Written Test', count: 8, minutes: 90, marks: 10, general: 1 },
  full: { title: 'Full Written Test', count: 10, minutes: 180, marks: 10, general: 2 }
};
const itTopics = () => wTopics().map(t => t[0]).filter(t => !GENERAL.includes(t));
function presetWritten(key) {
  const p = WPRESETS[key];
  return shuffle(pickWritten(p.count - p.general, itTopics()).concat(p.general ? pickWritten(p.general, GENERAL) : []));
}
/* One question per subject per round, so a paper covers several subjects rather than
   the biggest one. A subject with more past questions comes up more often; inside a
   subject, questions not seen yet come first, then the ones asked in several exams. */
function pickWritten(count, topics) {
  const prog = writtenProgress();
  const names = topics && topics.length ? topics : wTopics().map(t => t[0]);
  const buckets = new Map();
  for (const t of names) {
    const list = shuffle(WRITTEN.filter(q => q.topic === t))
      .sort((x, y) => (prog.has(x.id) ? 1 : 0) - (prog.has(y.id) ? 1 : 0) || y.asked - x.asked);
    if (list.length) buckets.set(t, list);
  }
  const draw = [];
  buckets.forEach((list, t) => { for (let i = Math.ceil(Math.sqrt(list.length)); i > 0; i--) draw.push(t); });
  const order = [];
  for (const t of shuffle(draw)) if (!order.includes(t)) order.push(t);
  const out = [];
  for (let round = 0; out.length < count; round++) {
    const before = out.length;
    for (const t of order) {
      const q = buckets.get(t)[round];
      if (q && out.length < count) out.push(q);
    }
    if (out.length === before) break;
  }
  return out;
}
function startWritten(exam) {
  if (!exam.questions.length) return alert('এই বাছাইয়ে কোনো প্রশ্ন নেই।');
  if (wRunning() && !confirm('আরেকটি written পরীক্ষা চলছে। সেটা বাতিল করে নতুনটা শুরু করবেন?')) { location.hash = '#/wrunning'; return; }
  wKeep({ id: exam.id, title: exam.title, minutes: exam.minutes, marks: exam.marks,
          ids: exam.questions.map(q => q.id), startedAt: Date.now() });
  if (location.hash === '#/wrunning') route(); else location.hash = '#/wrunning';
}
function writtenPaper() {
  const S = wRunning();
  if (!S) { location.hash = '#/written'; return; }
  const qs = S.ids.map(id => W_BY_ID.get(id)).filter(Boolean);
  app.innerHTML = `<div class="paper"><div class="center">
      <h1>${esc(S.title)}</h1>
      <p class="mut">পূর্ণমান ${qs.length * S.marks} · সময় ${S.minutes} মিনিট · প্রতিটি প্রশ্ন ${S.marks} নম্বর</p>
      <p class="mut noprint">খাতায় উত্তর লিখুন। সময় শেষে নিজের খাতা দেখে নম্বর দেবেন।</p></div>
    ${qs.map((q, i) => `<div class="q" data-id="${q.id}"><div class="qhead"><b>${i + 1}.</b><span class="pill">${S.marks}</span></div>${md(q.q)}</div>`).join('')}</div>`;
  bar.innerHTML = `<span id="timer"></span><span class="mut">${qs.length} প্রশ্ন</span>
    <button class="primary" id="submit">খাতা জমা ও নিজে নম্বর দিন</button>
    <button id="print">প্রিন্ট</button><button id="cancel">বাতিল</button>`;
  const tick = () => {
    const left = S.minutes * 60 - (Date.now() - S.startedAt) / 1000;
    $('#timer').textContent = fmtTime(left);
    $('#timer').classList.toggle('low', left < 300);
    if (left <= 0) { clearInterval(timer); location.hash = '#/wgrade'; }
  };
  $('#print').onclick = () => window.print();
  $('#submit').onclick = () => { location.hash = '#/wgrade'; };
  $('#cancel').onclick = () => { if (confirm('পরীক্ষাটা বাতিল করবেন? কিছুই সেভ হবে না।')) { wDrop(); location.hash = '#/written'; } };
  window.scrollTo(0, 0);
  timer = setInterval(tick, 500); tick();
}
async function writtenGrade() {
  const S = wRunning();
  if (!S) { location.hash = '#/written'; return; }
  const qs = S.ids.map(id => W_BY_ID.get(id)).filter(Boolean);
  const used = Math.round(Math.min(S.minutes * 60, (Date.now() - S.startedAt) / 1000));
  app.innerHTML = `<h1>নিজের খাতা দেখুন</h1>
    <p class="mut">প্রতিটি প্রশ্নে মডেল উত্তরের সাথে নিজের লেখা মিলিয়ে সৎভাবে নম্বর দিন। সময় লেগেছে ${fmtTime(used)}।</p>
    <div id="qs"><p class="loading">মডেল উত্তর আসছে…</p></div>
    <div class="card"><div class="row between"><b id="tot"></b><button class="primary" id="done">শেষ করে রেজাল্ট দেখুন</button></div></div>`;
  const answers = await Promise.all(qs.map(q => writtenAnswer(q.id)));
  const got = qs.map(() => null);
  $('#qs').innerHTML = qs.map((q, i) => `<div class="q"><div class="qhead"><div class="row"><b>${i + 1}.</b>
      <span class="pill">${esc(tn(q.topic))}</span><span class="pill">${S.marks} নম্বর</span></div></div>
      ${md(q.q)}
      ${(STATE.drafts || {})[q.id] ? `<details><summary>আপনার লেখা পয়েন্ট</summary><pre class="draft">${esc(STATE.drafts[q.id])}</pre></details>` : ''}
      <details open><summary>মডেল উত্তর</summary><div class="expl">${md(answers[i])}</div></details>
      <div class="row" style="margin-top:10px">নম্বর:
        ${Object.entries(GRADES).map(([k, n], j) => `<button data-i="${i}" data-g="${k}" data-m="${[0, S.marks / 2, S.marks][j]}">${n} (${[0, S.marks / 2, S.marks][j]})</button>`).join('')}
        <input type="number" min="0" max="${S.marks}" step="0.5" data-n="${i}" placeholder="নিজে"></div></div>`).join('');
  const grades = qs.map(() => null);
  const total = () => {
    const done = got.filter(x => x !== null).length;
    $('#tot').textContent = `মোট ${r2(got.reduce((a, b) => a + (b || 0), 0))} / ${qs.length * S.marks} · নম্বর দেওয়া হয়েছে ${done} / ${qs.length}`;
  };
  $('#qs').onclick = e => {
    const b = e.target.closest('[data-g]'); if (!b) return;
    const i = +b.dataset.i;
    got[i] = +b.dataset.m; grades[i] = b.dataset.g;
    b.parentElement.querySelectorAll('[data-g]').forEach(x => x.classList.toggle('primary', x === b));
    b.parentElement.querySelector('input').value = '';
    total();
  };
  $('#qs').addEventListener('input', e => {
    if (!e.target.matches('[data-n]')) return;
    const i = +e.target.dataset.n, v = Math.max(0, Math.min(S.marks, +e.target.value || 0));
    got[i] = v; grades[i] = v >= S.marks * 0.8 ? 'ok' : v > 0 ? 'part' : 'no';
    e.target.parentElement.querySelectorAll('[data-g]').forEach(x => x.classList.remove('primary'));
    total();
  });
  total();
  $('#done').onclick = async () => {
    if (got.some(x => x === null) && !confirm('কিছু প্রশ্নে নম্বর দেওয়া হয়নি। সেগুলো ০ ধরা হবে। শেষ করবেন?')) return;
    const res = {
      exam_id: S.id, exam_title: S.title, submitted_at: new Date().toISOString(),
      time_used_sec: used, time_limit_sec: S.minutes * 60, per_question: S.marks,
      max_score: qs.length * S.marks, score: r2(got.reduce((a, b) => a + (b || 0), 0)),
      answers: qs.map((q, i) => ({ id: q.id, n: i + 1, topic: q.topic, q: q.q, marks: S.marks,
                                   got: got[i] || 0, grade: grades[i] || 'no' }))
    };
    qs.forEach((q, i) => gradeWritten(q, grades[i] || 'no', S.id));
    STATE.writtenResults.push(res);
    try { res.file = (await post('/api/written-results', res)).saved; }
    catch (e) { failed(); STATE.writtenResults.pop(); return; }
    wDrop();
    location.hash = '#/wresult/' + encodeURIComponent(res.file);
  };
  window.scrollTo(0, 0);
}
function writtenResult(file) {
  const res = (STATE.writtenResults || []).find(r => r.file === file);
  if (!res) { location.hash = '#/written'; return; }
  const pct = res.max_score ? Math.round(res.score / res.max_score * 100) : 0, cut = +settings().cut;
  const topics = {};
  res.answers.forEach(a => { const t = topics[a.topic] || (topics[a.topic] = { got: 0, max: 0 }); t.got += a.got; t.max += a.marks; });
  app.innerHTML = `<div class="card"><h1>${esc(res.exam_title)}</h1>
      <p class="mut">${new Date(res.submitted_at).toLocaleString()}</p>
      <div class="tiles"><div><b>${esc(res.score)}/${esc(res.max_score)}</b>নম্বর</div><div><b>${pct}%</b>হার</div>
        <div><b>${res.answers.filter(a => a.grade === 'ok').length}</b>ভালো</div>
        <div><b>${res.answers.filter(a => a.grade === 'part').length}</b>আংশিক</div>
        <div><b>${res.answers.filter(a => a.grade === 'no').length}</b>পারিনি</div>
        <div><b>${fmtTime(res.time_used_sec)}</b>সময়</div></div>
      <p><b>${pct >= cut ? '✅ Target পূরণ হয়েছে' : '❌ Target থেকে পিছিয়ে'}</b> — target ${cut}%</p></div>
    <div class="card"><h2>Topic অনুযায়ী</h2><table class="t">${Object.entries(topics).sort((a, b) => a[1].got / a[1].max - b[1].got / b[1].max)
      .map(([t, v]) => `<tr><td><a href="#/w/${t}">${esc(tn(t))}</a></td><td>${v.got}/${v.max}</td>
        <td><div class="meter"><i style="width:${v.got / v.max * 100}%"></i></div></td></tr>`).join('')}</table></div>
    <div class="card"><h2>প্রশ্নভিত্তিক</h2><table class="t">${res.answers.map(a =>
      `<tr><td>${a.n}. ${esc((a.q || '').split('\n')[0].slice(0, 70))}</td><td>${esc(GRADES[a.grade])}</td><td>${a.got}/${a.marks}</td></tr>`).join('')}</table></div>
    <p><a class="btn" href="#/written">Written হোম</a></p>`;
  window.scrollTo(0, 0);
}

/* ---------- written home and topic screens ---------- */
function writtenHome() {
  const due = writtenDue(), prog = writtenProgress();
  const seen = [...prog].filter(([id]) => W_BY_ID.has(id)).length;
  const weak = [...prog].filter(([id, h]) => h.grade !== 'ok' && W_BY_ID.has(id)).length;
  app.innerHTML = `${wRunning() ? '<div class="card row between"><b>একটি written পরীক্ষা চলছে</b><a class="btn primary" href="#/wrunning">ফিরে যান</a></div>' : ''}
    <div class="card"><h1>Written</h1><p class="mut">${WRITTEN.length} টি বিগত বছরের written প্রশ্ন, প্রতিটিতে মডেল উত্তর।
      দেখেছেন ${seen} টি · এখনো দুর্বল ${weak} টি · আজ revision ${due.length} টি</p></div>
    <div class="band">Written Exam</div><div class="grid">
      ${tile('#/wexam/daily', 'দৈনিক Written', '৫টি IT প্রশ্ন · ৪৫ মিনিট · ৫০ নম্বর')}
      ${tile('#/wexam/half', 'Half Written Test', '৮ প্রশ্ন · ৯০ মিনিট · ৮০ নম্বর')}
      ${tile('#/wexam/full', 'Full Written Test', '১০ প্রশ্ন · ৩ ঘণ্টা · ১০০ নম্বর · ২টি general')}
      ${tile('#/wcustom', 'Custom Written Exam', 'নিজের topic, প্রশ্ন সংখ্যা ও সময়')}
    </div>
    <div class="band">Written Study</div><div class="grid">
      ${tile('#/wsubjects', 'সাবজেক্ট কেয়ার', 'topic ধরে practice ও পড়া')}
      ${tile('#/wdue', 'আজকের revision', due.length + ' টি প্রশ্ন')}
      ${tile('#/wweak', 'দুর্বল প্রশ্ন', weak + ' টি, যেগুলো এখনো পারেননি')}
      ${tile('#/wrepeat', 'বারবার আসা প্রশ্ন', WRITTEN.filter(q => q.asked > 1).length + ' টি একাধিক পরীক্ষায় এসেছে')}
      ${tile('#/wnew', 'এখনো দেখিনি', (WRITTEN.length - seen) + ' টি')}
    </div>`;
}
function writtenSubjects() {
  const it = wTopics().filter(([t]) => !GENERAL.includes(t)), gen = wTopics().filter(([t]) => GENERAL.includes(t));
  const block = (title, list) => `<div class="band">${title}</div><div class="grid">${list.map(([t, n]) => tile('#/w/' + t, esc(tn(t)), n + ' টি প্রশ্ন')).join('')}</div>`;
  app.innerHTML = block('IT বিষয়', it) + block('General', gen);
}
function writtenTopic(topic, sub) {
  const list = WRITTEN.filter(q => q.topic === topic);
  if (sub !== undefined) {
    const chosen = sub ? list.filter(q => q.sub === sub) : list;
    return writtenPractice(`${tn(topic)} — ${sub || 'সব প্রশ্ন'}`, chosen, 0);
  }
  const subs = new Map();
  list.forEach(q => subs.set(q.sub, (subs.get(q.sub) || 0) + 1));
  const prog = writtenProgress();
  const rows = [...subs].sort((a, b) => b[1] - a[1]).map(([s, n], i) => {
    const ids = list.filter(q => q.sub === s), done = ids.filter(q => prog.has(q.id)).length;
    return `<tr><td>${i < 3 ? '<span class="pill ok">বেশি আসে</span> ' : ''}<a href="#/w/${topic}/${encodeURIComponent(s)}">${esc(s || 'অন্যান্য')}</a></td>
      <td>${n}</td><td><div class="meter"><i style="width:${done / n * 100}%"></i></div></td>
      <td class="mut">${done}/${n}</td><td><a href="#/wread/${topic}/${encodeURIComponent(s)}">পড়ুন</a></td></tr>`;
  }).join('');
  app.innerHTML = `<h1>${esc(tn(topic))} — Written</h1>
    <p class="mut">${list.length} টি প্রশ্ন। যে subtopic-এ প্রশ্ন বেশি, পরীক্ষায় সেখান থেকেই বেশি আসে — উপরেরগুলো আগে করুন।</p>
    <div class="row" style="margin:10px 0"><a class="btn primary" href="#/w/${topic}/">সব প্রশ্ন practice</a>
      <a class="btn" href="#/wread/${topic}/">বই-এর মতো পড়ুন</a>
      <a class="btn" href="#/wcustom/${topic}">এই topic-এ পরীক্ষা</a></div>
    <div class="card"><table class="t"><tr><th>Subtopic</th><th>প্রশ্ন</th><th>অগ্রগতি</th><th></th><th></th></tr>${rows}</table></div>`;
}
function writtenCustom(topic) {
  const list = wTopics();
  app.innerHTML = `<h1>Custom Written Exam</h1><div class="card">
    <div class="row" style="margin-bottom:10px">
      <label>প্রশ্ন <input type="number" id="n" value="5" min="1" max="30"></label>
      <label>মিনিট <input type="number" id="min" value="45" min="5" max="300"></label>
      <label>প্রতি প্রশ্নে নম্বর <input type="number" id="mk" value="10" min="1" max="50"></label></div>
    <div class="grid">${list.map(([t, c]) => `<label><input type="checkbox" value="${t}" ${t === topic ? 'checked' : ''}> ${esc(tn(t))} <span class="mut">(${c})</span></label>`).join('')}</div>
    <p style="margin-top:12px"><button class="primary" id="go">শুরু করুন</button></p></div>`;
  $('#go').onclick = () => {
    const chosen = [...app.querySelectorAll('input[type=checkbox]:checked')].map(x => x.value);
    if (!chosen.length) return alert('অন্তত একটি topic বাছুন।');
    const n = Math.max(1, +$('#n').value || 5);
    startWritten({ id: 'w-custom', title: 'Written: ' + chosen.map(tn).join(', '),
                   minutes: Math.max(5, +$('#min').value || 45), marks: Math.max(1, +$('#mk').value || 10),
                   questions: pickWritten(n, chosen) });
  };
}

/* ================= Compass: readiness + topic heat map ================= */
function topicMastery() {
  const h = progress();
  const total = new Map();
  visibleBank().forEach(q => { if (gradable(q)) total.set(q.topic, (total.get(q.topic) || 0) + 1); });
  const agg = new Map();
  for (const [id, v] of h) {
    const q = BY_ID.get(id); if (!q) continue;
    const a = agg.get(q.topic) || { attempted: 0, seen: 0, correct: 0 };
    a.attempted++; a.seen += v.seen; a.correct += Math.max(0, v.seen - v.wrong); agg.set(q.topic, a);
  }
  return [...total].map(([t, tot]) => {
    const a = agg.get(t) || { attempted: 0, seen: 0, correct: 0 };
    return { topic: t, total: tot, attempted: a.attempted, seen: a.seen,
             acc: a.seen ? a.correct / a.seen : null };
  }).sort((x, y) => y.total - x.total);
}
function heatCls(acc) { return acc === null ? 'h0' : acc >= 0.75 ? 'h3' : acc >= 0.5 ? 'h2' : 'h1'; }
function compass() {
  const m = topicMastery();
  const seen = m.reduce((a, t) => a + t.seen, 0), correct = m.reduce((a, t) => a + t.correct, 0);
  const totalQ = m.reduce((a, t) => a + t.total, 0), attempted = m.reduce((a, t) => a + t.attempted, 0);
  const acc = seen ? Math.round(correct / seen * 100) : 0;
  const cover = totalQ ? Math.round(attempted / totalQ * 100) : 0;
  const due = dueToday().length;
  const itm = m.filter(t => !GENERAL.includes(t.topic)), gen = m.filter(t => GENERAL.includes(t.topic));
  const cell = t => `<a class="hcell ${heatCls(t.acc)}" href="#/topic/${t.topic}"><b>${esc(tn(t.topic))}</b>
    <span>${t.acc === null ? 'এখনো দেখা হয়নি' : Math.round(t.acc * 100) + '% সঠিক'}</span>
    <span class="mut">${t.attempted}/${t.total} প্রশ্ন ছোঁয়া</span></a>`;
  const weak = m.filter(t => t.acc !== null).sort((a, b) => a.acc - b.acc).slice(0, 5);
  app.innerHTML = `<h1>প্রস্তুতি (Compass)</h1>
    <p class="mut">তোমার নিজের উত্তরের হিসাব থেকে — কোন topic শক্ত, কোনটা দুর্বল। রঙ যত সবুজ, তত ভালো।</p>
    <div class="card"><div class="tiles">
      <div><b>${acc}%</b>সঠিকের হার</div><div><b>${cover}%</b>bank কভার</div>
      <div><b>${attempted}</b>প্রশ্ন ছোঁয়া</div><div><b>${due}</b>আজ revision</div></div>
      <p class="mut">readiness = কতটা শুদ্ধভাবে পারো (সঠিকের হার) × কতখানি দেখেছ (কভার)। দুটোই বাড়াও।</p></div>
    ${weak.length ? `<div class="card"><h2>সবচেয়ে দুর্বল ৫টি</h2><div class="row wrap">${weak.map(t => `<a class="pill warn" href="#/topic/${t.topic}">${esc(tn(t.topic))} · ${Math.round(t.acc * 100)}%</a>`).join('')}</div></div>` : ''}
    <h2>IT বিষয় — heat map</h2><div class="heat">${itm.map(cell).join('')}</div>
    <h2 style="margin-top:14px">General — heat map</h2><div class="heat">${gen.map(cell).join('')}</div>
    <p class="mut" style="margin-top:10px">কোনো cell-এ click করলে সেই topic-এ practice শুরু হবে।</p>`;
}

/* ================= Awards: streaks and badges from local history ================= */
function activityDays() {
  const d = new Set();
  STATE.results.forEach(r => d.add(ymd(new Date(r.submitted_at))));
  (STATE.practice || []).forEach(p => d.add(ymd(new Date(p.at))));
  (STATE.written || []).forEach(w => d.add(ymd(new Date(w.at))));
  (STATE.writtenResults || []).forEach(r => d.add(ymd(new Date(r.submitted_at))));
  return d;
}
function streakDays() {
  const d = activityDays(); let s = 0, day = ymd();
  if (!d.has(day)) day = addDays(day, -1);      // today not done yet: count from yesterday
  while (d.has(day)) { s++; day = addDays(day, -1); }
  return s;
}
function awards() {
  const answered = STATE.results.reduce((a, r) => a + r.answers.length, 0) + (STATE.practice || []).length;
  const exams = STATE.results.length;
  const wgraded = (STATE.written || []).length;
  const best = STATE.results.reduce((a, r) => Math.max(a, r.max_score ? r.score / r.max_score : 0), 0);
  const mastered = topicMastery().filter(t => t.seen >= 20 && t.acc >= 0.8).length;
  const st = streakDays(), activeDays = activityDays().size;
  const badges = [
    { ic: '🔥', name: 'ধারাবাহিকতা', need: 3, val: st, unit: 'দিন streak' },
    { ic: '🗓️', name: 'নিয়মিত', need: 10, val: activeDays, unit: 'দিন active' },
    { ic: '📝', name: 'পরীক্ষার্থী', need: 10, val: exams, unit: 'পরীক্ষা' },
    { ic: '🎯', name: 'হাজারী', need: 1000, val: answered, unit: 'প্রশ্ন' },
    { ic: '🏆', name: 'তুখোড়', need: 90, val: Math.round(best * 100), unit: '% সেরা স্কোর' },
    { ic: '📚', name: 'টপিক মাস্টার', need: 5, val: mastered, unit: 'topic ৮০%+' },
    { ic: '✍️', name: 'লেখক', need: 50, val: wgraded, unit: 'written' }
  ];
  const card = b => { const done = b.val >= b.need, pct = Math.min(100, Math.round(b.val / b.need * 100));
    return `<div class="badge ${done ? 'got' : ''}"><div class="bic">${b.ic}</div><b>${b.name}</b>
      <span class="mut">${b.val} / ${b.need} ${b.unit}</span><div class="meter"><i style="width:${pct}%"></i></div>
      ${done ? '<span class="pill ok">অর্জিত ✓</span>' : ''}</div>`; };
  app.innerHTML = `<h1>অর্জন (Awards)</h1>
    <div class="card"><div class="tiles"><div><b>${st}</b>দিন streak 🔥</div><div><b>${activeDays}</b>দিন active</div>
      <div><b>${answered}</b>প্রশ্ন</div><div><b>${exams}</b>পরীক্ষা</div></div>
      <p class="mut">প্রতিদিন অন্তত একটু পড়লে streak বাড়ে। badge গুলো তোমার লোকাল হিসাব থেকেই।</p></div>
    <div class="grid">${badges.map(card).join('')}</div>`;
}

/* ================= Dynamic Info Panel ================= */
function parseInfo(text) {
  if (!text || !text.trim()) return '';
  return text.split(/\n(?=##\s)/).map(p => {
    const m = p.match(/^##\s+(.+)/);
    if (!m) return p.trim() ? md(p) : '';
    return `<details class="subj"><summary><b>${esc(m[1].trim())}</b></summary>${md(p.slice(m[0].length))}</details>`;
  }).join('');
}
async function infoPanel() {
  app.innerHTML = `<h1>তথ্য প্যানেল</h1><p class="loading">আসছে…</p>`;
  let text = '';
  try { const r = await fetch(STATIC ? 'info-panel.md' : '/info-panel.md'); if (r.ok) text = await r.text(); } catch (e) { /* offline file */ }
  const recent = examList().slice(0, 12);
  const recentHtml = recent.map(([n, qs]) => `<li><a href="#/job/${encodeURIComponent(n)}">${esc(n)}</a> <span class="mut">${qs.length} টি</span></li>`).join('');
  const sections = parseInfo(text);
  app.innerHTML = `<h1>তথ্য প্যানেল <span class="mut" style="font-size:.78rem">(Dynamic Info)</span></h1>
    <p class="mut">LiveMCQ-র Dynamic Info Panel-এর মতো — কারেন্ট অ্যাফেয়ার্স ও দ্রুত বদলানো তথ্য এক জায়গায়। নিচের অংশ তুমি নিজে <code>live-it-mcq-website/info-panel.md</code> এডিট করে রাখবে (Rule 2 মেনে — নেট থেকে যাচাই করা তথ্য)।</p>
    <details class="subj" open><summary><b>🆕 সম্প্রতি bank-এ আসা পরীক্ষা</b></summary><ul style="margin-left:18px">${recentHtml || '<li class="mut">নেই</li>'}</ul></details>
    ${sections || '<div class="card mut">info-panel.md এখনো খালি। ওটা এডিট করে Bangladesh / International / সম্প্রতি পরিবর্তিত তথ্য যোগ করো — এখানে collapsible সেকশন হয়ে দেখাবে।</div>'}`;
}

/* ---------- hand-note, suggestion, viva experience (read-only reference pages) ---------- */
const docPage = (title, sub, body) => { app.innerHTML = `<h1>${esc(title)}</h1>${sub ? `<p class="mut">${esc(sub)}</p>` : ''}<div class="card">${md(body)}</div>`; };

function handNotes() {
  app.innerHTML = `<h1>হ্যান্ড নোট</h1><p class="mut">টপিক ধরে বিস্তারিত পড়ার জন্য নোট — এখানে practice হয় না, শুধু পড়া যায়।</p>
    ${HANDNOTES.map(g => `<div class="band">${esc(g.title)}</div>${g.intro ? `<div class="card">${md(g.intro)}</div>` : ''}<div class="grid">
      ${g.docs.map(d => tile(`#/hn/${g.id}/${d.id}`, esc(d.title), g.id === 'topic' ? esc(tn(d.topic)) : '')).join('')}
    </div>`).join('')}`;
}
function handNoteDoc(gid, id) {
  const g = HANDNOTES.find(x => x.id === gid), d = g && g.docs.find(x => x.id === id);
  if (!d) return handNotes();
  docPage(d.title, g.title, d.body);
}

function suggestionJobs() {
  app.innerHTML = `<h1>সাজেশন</h1><p class="mut">চাকরি/পরীক্ষা ধরে MCQ ও Written সাজেশন — এখানেও শুধু পড়া যায়, practice নয়।</p>
    <div class="grid">${SUGGESTIONS.map(j => tile(`#/sg/${j.id}`, esc(j.title), `${j.docs.length} টি ডকুমেন্ট${j.images.length ? ' · ' + j.images.length + ' টি ছবি' : ''}`)).join('')}</div>`;
}
function suggestionJob(id) {
  const j = SUGGESTIONS.find(x => x.id === id);
  if (!j) return suggestionJobs();
  const gallery = j.images.length ? `<div class="row" style="flex-wrap:wrap;gap:10px;margin-bottom:12px">
      ${j.images.map(src => `<a href="${esc(src)}" target="_blank" rel="noopener"><img src="${esc(src)}" alt="" style="max-height:160px;border:1px solid var(--line);border-radius:8px" loading="lazy"></a>`).join('')}
    </div>` : '';
  app.innerHTML = `<h1>${esc(j.title)}</h1>${gallery}${j.docs.map(d => `<div class="card">${md(d.body)}</div>`).join('')}`;
}

function vivaList() {
  app.innerHTML = `<h1>ভাইভা অভিজ্ঞতা</h1>${VIVA.intro ? `<div class="card">${md(VIVA.intro)}</div>` : ''}
    <div class="grid">${VIVA.items.map(v => tile(`#/vv/${v.id}`, esc(v.title), '')).join('')}</div>`;
}
function vivaDoc(id) {
  const v = VIVA.items.find(x => x.id === id);
  if (!v) return vivaList();
  docPage(v.title, 'ভাইভা অভিজ্ঞতা', v.body);
}

/* ---------- router ---------- */
function route() {
  const [page = '', a, b, c] = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  if (page === 'settings') { openSettingsDrawer(); return; }
  clearInterval(timer); bar.innerHTML = ''; playingAll = false; stopSpeak();
  window.scrollTo(0, 0);
  if (page === 'preset' && PRESETS[a]) {
    const exam = presetExam(a);
    replaceHash('#/');
    return startExam(exam);
  }
  if (page === 'wexam' && WPRESETS[a]) {
    const p = WPRESETS[a];
    replaceHash('#/written');
    return startWritten({ id: 'w-' + a, title: p.title, minutes: p.minutes, marks: p.marks, questions: presetWritten(a) });
  }
  if (page === 'saved') {
    const e = (STATE.exams || []).find(x => x.id === a);
    replaceHash('#/');
    if (e) return startExam({ id: e.id, title: e.title, minutes: e.minutes, questions: e.ids.map(id => BY_ID.get(id)).filter(Boolean) });
  }
  closeSettingsDrawer();
  document.body.classList.toggle('wide', page === 'course');
  prevHash = location.hash || '#/';
  const screens = {
    '': home, subjects, custom, quiz: quizMaster, search, results, compass, awards, profile, info: infoPanel, exam: examScreen, routine: routineScreen, course: () => courseScreen(a),
    topic: () => topicScreen(a, b), jobs: () => jobs(), job: () => jobs(a), wrong: () => wrongScreen(a),
    favorites: favorites,
    result: () => resultScreen(a),
    written: writtenHome, wsubjects: writtenSubjects, wrunning: writtenPaper, wgrade: writtenGrade,
    w: () => writtenTopic(a, b), wread: () => writtenRead(`${tn(a)} — ${b || 'সব প্রশ্ন'} (পড়ার মোড)`,
      WRITTEN.filter(q => q.topic === a && (!b || q.sub === b)), c),
    wcustom: () => writtenCustom(a), wresult: () => writtenResult(a),
    wdue: () => writtenPractice('আজকের written revision', writtenDue(), 0),
    wweak: () => writtenPractice('দুর্বল written প্রশ্ন', [...writtenProgress()].filter(([id, h]) => h.grade !== 'ok' && W_BY_ID.has(id)).map(([id]) => W_BY_ID.get(id)), 0),
    wrepeat: () => writtenPractice('বারবার আসা written প্রশ্ন', WRITTEN.filter(q => q.asked > 1), 0),
    wnew: () => { const p = writtenProgress(); return writtenPractice('এখনো দেখিনি', WRITTEN.filter(q => !p.has(q.id)), 0); },
    handnotes: handNotes, hn: () => handNoteDoc(a, b),
    suggestions: suggestionJobs, sg: () => suggestionJob(a),
    viva: vivaList, vv: () => vivaDoc(a)
  };
  (screens[page] || home)();
}
const replaceHash = hash => window.history.replaceState(null, '', hash);

$('#theme').onclick = () => {
  const dark = document.body.classList.toggle('dark');
  try { localStorage.setItem('livemcq-dark', dark ? '1' : ''); } catch (e) { /* ignore */ }
};
try { if (localStorage.getItem('livemcq-dark')) document.body.classList.add('dark'); } catch (e) { /* ignore */ }

$('#settingsClose').onclick = closeSettingsDrawer;
$('#settingsBackdrop').onclick = closeSettingsDrawer;
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSettingsDrawer(); });

(async function init() {
  const get = u => fetch(u).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
  try {
    if (STATIC) {
      let exams;
      [BANK, WRITTEN, exams] = await Promise.all(['data/bank.json', 'data/written.json', 'data/exams.json'].map(get));
      STATE = Object.assign({ results: [], practice: [], bookmarks: [], settings: {} }, Store.load(), { exams });
    } else {
      [BANK, WRITTEN, STATE] = await Promise.all(['/api/bank', '/api/written', '/api/state'].map(get));
    }
  } catch (e) {
    app.innerHTML = STATIC ? '<div class="card"><h2>প্রশ্ন লোড হয়নি</h2><p>ইন্টারনেট সংযোগ দেখে পেজটা আবার খুলুন।</p></div>'
      : '<div class="card"><h2>Server চালু নেই</h2><p>EXAM ফোল্ডারের <code>start-exam.bat</code> double-click করুন।</p></div>';
    return;
  }
  BY_ID = new Map(BANK.map(q => [q.id, q]));
  W_BY_ID = new Map(WRITTEN.map(q => [q.id, q]));
  STATE.written = STATE.written || []; STATE.writtenResults = STATE.writtenResults || []; STATE.drafts = STATE.drafts || {}; STATE.course = STATE.course || {};
  try {
    [HANDNOTES, SUGGESTIONS, VIVA] = await Promise.all(
      (STATIC ? ['data/handnotes.json', 'data/suggestions.json', 'data/viva.json']
              : ['/api/handnotes', '/api/suggestions', '/api/viva']).map(get));
  } catch (e) { /* hand-note/suggestion/viva are extra reading material; a load failure here shouldn't break the app */ }
  window.addEventListener('hashchange', route);
  route();
  appReady();
})();
