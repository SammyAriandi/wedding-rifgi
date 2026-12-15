/* Undangan Rifgi & Idni — konsep profil · script.js */

/* =================== PENGATURAN =================== */
const CONFIG = {
  USERNAME: 'rifgi.idni',
  COUPLE: 'Rifgi & Idni',
  WEDDING_DATE: '2027-04-05T16:00:00+07:00',   // hitung mundur
  DATE_LABEL: 'Senin, 5 April 2027',
  DATE_SHORT: '05 · 04 · 2027',

  AKAD:    { time: '16.00 – 17.00 WIB', venue: 'The Crystal Horizon Villa', address: 'Jl. Contoh Raya No. 12, Bogor, Jawa Barat', maps: 'https://maps.google.com/?q=The+Crystal+Horizon+Villa',
             calStart: '20270405T090000Z', calEnd: '20270405T100000Z' },   // jam UTC = WIB − 7
  RESEPSI: { time: '18.00 – 21.00 WIB', venue: 'The Crystal Horizon Villa', address: 'Jl. Contoh Raya No. 12, Bogor, Jawa Barat', maps: 'https://maps.google.com/?q=The+Crystal+Horizon+Villa',
             calStart: '20270405T110000Z', calEnd: '20270405T140000Z' },

  BANKS: [
    { bank: 'BCA',     no: '1234 5678 90',   name: 'Idni' },
    { bank: 'Mandiri', no: '1230 0045 6789', name: 'Rifgi' }
  ],
  WA_NUMBER: '6281234567890',                  // konfirmasi hadiah via WhatsApp (format 62…)
  RSVP_DEADLINE: '29 Maret 2027',

  GROOM: { name: 'Rifgi', full: 'Rifgi', parents: 'Putra dari Bapak … & Ibu …', ig: '', photo: 'assets/groom.jpg' },
  BRIDE: { name: 'Idni',  full: 'Idni',  parents: 'Putri dari Bapak … & Ibu …', ig: '', photo: 'assets/bride.jpg' },

  // kisah cinta (highlight "Kisah") — ganti dengan cerita kalian
  LOVE_STORY: [
    { year: '2019', title: 'Pertama bertemu', text: 'Tulis di sini bagaimana kalian pertama kali bertemu.' },
    { year: '2023', title: 'Menjalin cerita', text: 'Tulis di sini perjalanan kalian bersama.' },
    { year: '2026', title: 'Lamaran',         text: 'Tulis di sini momen lamaran kalian.' }
  ],

  AVATAR: 'assets/avatar.jpg',
  MUSIC: 'assets/music.mp3',
  // foto story pembuka (opsional, urut per slide)
  STORY_PHOTOS: ['assets/story/1.jpg', 'assets/story/2.jpg', 'assets/story/3.jpg', 'assets/story/4.jpg', 'assets/story/5.jpg'],
  // galeri: tiap postingan berisi 1 foto + keterangan
  POSTS: [
    { img: 'assets/gallery/1.jpg', cap: 'Di sinilah selamanya kami dimulai.' },
    { img: 'assets/gallery/2.jpg', cap: 'Dua hati, satu cerita.' },
    { img: 'assets/gallery/3.jpg', cap: 'Bersamamu, setiap hari terasa seperti rumah.' },
    { img: 'assets/gallery/4.jpg', cap: 'Langkah kecil menuju hari besar.' },
    { img: 'assets/gallery/5.jpg', cap: 'Terima kasih sudah memilihku.' },
    { img: 'assets/gallery/6.jpg', cap: 'Senyum yang ingin kulihat seumur hidup.' },
    { img: 'assets/gallery/7.jpg', cap: 'Sampai jumpa di hari bahagia kami.' },
    { img: 'assets/gallery/8.jpg', cap: 'Saling menggenggam, saling menguatkan.' },
    { img: 'assets/gallery/9.jpg', cap: '05 · 04 · 2027' }
  ],
  // video prewedding (tab video)
  REELS: [
    { video: 'assets/reels/1.mp4', poster: 'assets/reels/1.jpg', cap: 'Prewedding film' },
    { video: 'assets/reels/2.mp4', poster: 'assets/reels/2.jpg', cap: 'Behind the scene' },
    { video: 'assets/reels/3.mp4', poster: 'assets/reels/3.jpg', cap: 'Our little moments' }
  ]
};

(() => {
'use strict';
const $ = id => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic = (n, c = 'ic') => `<svg class="${c}"><use href="#i-${n}"/></svg>`;
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
function toast(t) { const el = $('toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2200); }
function tryImg(src, ok) { if (!src) return; const im = new Image(); im.onload = () => ok(im); im.src = src; }
const calUrl = (title, s, e, place) => 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(title) + '&dates=' + s + '/' + e + '&location=' + encodeURIComponent(place);

/* ---------- rangkaian mawar (dibuat dari elemen SVG, acak tetap) ---------- */
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const ROSES = ['#f1cfc6', '#e8b4a8', '#f6ddd3', '#dfa79b', '#f3e2d6'];
const LEAVES = ['#b7bd9c', '#a3aa86', '#c7cbb0', '#9aa17e'];
function cluster(seed, w, h) {
  const r = rng(seed); let s = '';
  for (let i = 0; i < 26; i++) {
    const x = w * (.1 + r() * .8), y = h * (.15 + r() * .7);
    s += `<use href="#leaf" x="0" y="0" width="30" height="16" color="${LEAVES[i % 4]}" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${(r() * 360).toFixed(0)}) scale(${(1 + r() * .9).toFixed(2)})"/>`;
  }
  for (let i = 0; i < 6; i++) {
    const x = w * (.15 + r() * .7), y = h * (.2 + r() * .6);
    s += `<use href="#bud" width="16" height="24" color="${ROSES[i % 5]}" transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${(r() * 60 - 30).toFixed(0)})"/>`;
  }
  for (let i = 0; i < 7; i++) {
    const x = w * (.18 + r() * .64), y = h * (.22 + r() * .56), sc = .9 + r() * 1.1;
    s += `<use href="#rose" width="40" height="40" color="${ROSES[i % 5]}" transform="translate(${(x - 20 * sc).toFixed(0)} ${(y - 20 * sc).toFixed(0)}) scale(${sc.toFixed(2)}) rotate(${(r() * 70).toFixed(0)} 20 20)"/>`;
  }
  return `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${s}</svg>`;
}
function paintClusters(root = document) {
  root.querySelectorAll('[data-cluster]:not(.done)').forEach(el => {
    el.innerHTML = cluster(+el.dataset.cluster, +el.dataset.w || 300, +el.dataset.h || 200);
    el.classList.add('done');
  });
}
paintClusters();

/* ilustrasi sementara untuk foto yang belum ada */
function placeholder(i, ratio = 1.25, label = '') {
  const r = rng(200 + i), w = 400, h = Math.round(w * ratio);
  const g = [['#f6ebe6', '#ead2c7'], ['#f3e6dc', '#e2c8b6'], ['#f7ece6', '#e9c9c0'], ['#efe6dd', '#d9c2ad']][i % 4];
  let s = `<svg class="ph" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="pg${i}${label.length}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g[0]}"/><stop offset="1" stop-color="${g[1]}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#pg${i}${label.length})"/>`;
  for (let k = 0; k < 14; k++) s += `<use href="#leaf" width="30" height="16" color="${LEAVES[k % 4]}" transform="translate(${(r() * w).toFixed(0)} ${(h - 40 - r() * 120).toFixed(0)}) rotate(${(r() * 360).toFixed(0)}) scale(${(1.4 + r()).toFixed(2)})"/>`;
  for (let k = 0; k < 5; k++) { const sc = 1.4 + r() * 1.4; s += `<use href="#rose" width="40" height="40" color="${ROSES[k % 5]}" transform="translate(${(r() * (w - 60)).toFixed(0)} ${(h - 70 - r() * 110).toFixed(0)}) scale(${sc.toFixed(2)})"/>`; }
  s += `<text x="${w / 2}" y="${h * .42}" text-anchor="middle" font-family="Pinyon Script, cursive" font-size="${label ? 44 : 54}" fill="#A38966">${label || 'Rifgi &amp; Idni'}</text>`;
  return s + '</svg>';
}

/* ---------- kelopak jatuh (berlapis: dekat besar & cepat, jauh kecil & lambat) ---------- */
if (!reduce) {
  $('petals').innerHTML = Array.from({length: 12}, (_, i) => {
    const near = i % 3 === 0, sz = near ? 14 : 8 + (i % 3) * 2;
    return `<svg style="left:${(i * 8.3 + Math.random() * 6).toFixed(1)}%;width:${sz}px;height:${sz + 2}px;--dx:${(Math.random() * 160 - 80).toFixed(0)}px;--r:${(240 + Math.random() * 300).toFixed(0)}deg;animation-duration:${(near ? 9 : 14) + Math.random() * 8}s;animation-delay:-${(Math.random() * 20).toFixed(1)}s;opacity:${near ? .9 : .55}"><use href="#petal"/></svg>`;
  }).join('');
}

/* ---------- nama tamu ---------- */
let guest = 'Tamu Undangan';
try { const g = new URLSearchParams(location.search).get('to'); if (g && g.trim()) guest = g.trim().slice(0, 60); } catch (e) {}
$('guest').textContent = guest;

/* ---------- avatar & foto ---------- */
tryImg(CONFIG.AVATAR, im => {
  $('avImg').textContent = ''; $('avImg').style.backgroundImage = `url("${im.src}")`;
  document.querySelectorAll('.nav-av,.st-av').forEach(e => { e.textContent = ''; e.style.backgroundImage = `url("${im.src}")`; });
});

/* ---------- musik: mp3, cadangan melodi kotak musik ---------- */
const audio = new Audio(); audio.loop = true; audio.preload = 'auto'; audio.src = CONFIG.MUSIC;
let ac = null, timer = null, step = 0, musicOn = false, pausedFor = false;
const seq = [64,67,71,72,71,67,64,67, 60,64,67,69,67,64,60,64, 62,65,69,71,69,65,62,65, 59,62,67,71,67,62,59,62];
function note(m, t) {
  const f = 440 * 2 ** ((m - 69) / 12);
  for (const [mul, vol] of [[1, .13], [2, .04], [3.01, .015]]) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = 'sine'; o.frequency.value = f * mul;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + 2.4);
    o.connect(g); g.connect(ac.out); o.start(t); o.stop(t + 2.5);
  }
}
function setMusicUI(on) {
  musicOn = on; $('musBtn').classList.toggle('on', on); $('musBtn').setAttribute('aria-pressed', on);
  $('mnMusicT').textContent = on ? 'Jeda musik' : 'Putar musik';
}
function startMusic() {
  if (audio.readyState >= 2) { audio.play().then(() => setMusicUI(true)).catch(() => {}); return; }
  try {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      const m = ac.createGain(); m.gain.value = .5;
      const dl = ac.createDelay(); dl.delayTime.value = .34; const fb = ac.createGain(); fb.gain.value = .3;
      m.connect(ac.destination); m.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(ac.destination); ac.out = m;
    }
    ac.resume(); clearInterval(timer);
    timer = setInterval(() => { const n = seq[step % seq.length]; note(n + 12, ac.currentTime + .02); if (step % 8 === 0) note(n - 12, ac.currentTime + .02); step++; }, 420);
    setMusicUI(true);
  } catch (e) {}
}
function stopMusic() { audio.pause(); clearInterval(timer); timer = null; setMusicUI(false); }
const toggleMusic = () => musicOn ? stopMusic() : startMusic();
$('musBtn').addEventListener('click', toggleMusic);

/* ---------- overlay helpers ---------- */
let openOv = [];
function show(el) { el.hidden = false; openOv.push(el); document.body.classList.add('noscroll'); }
function hide(el) {
  el.hidden = true; openOv = openOv.filter(x => x !== el);
  if (!openOv.length) document.body.classList.remove('noscroll');
  if (!openOv.some(x => x.classList.contains('sheet'))) $('sheetBg').hidden = true;
}
function sheet(el) { $('sheetBg').hidden = false; show(el); }
$('sheetBg').addEventListener('click', () => openOv.filter(x => x.classList.contains('sheet')).forEach(hide));
document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => hide(b.closest('.sheet'))));
addEventListener('keydown', e => {
  if (e.key !== 'Escape' || !openOv.length) return;
  const top = openOv[openOv.length - 1];
  if (top === $('story')) closeStory(); else if (top === $('reel')) closeReel(); else hide(top);
});

/* =================== HITUNG MUNDUR =================== */
const target = new Date(CONFIG.WEDDING_DATE).getTime();
const pad = n => String(n).padStart(2, '0');
function left() { const s = Math.max(0, Math.floor((target - Date.now()) / 1000)); return {d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60}; }
function tickCd() {
  const t = left();
  $('stDays').textContent = t.d;
  document.querySelectorAll('[data-cd]').forEach(el => {
    el.querySelector('[data-d]').textContent = t.d; el.querySelector('[data-h]').textContent = pad(t.h);
    el.querySelector('[data-m]').textContent = pad(t.m); el.querySelector('[data-s]').textContent = pad(t.s);
  });
}
const cdHTML = '<div class="s-cd" data-cd><div><b data-d>–</b><span>Hari</span></div><div><b data-h>–</b><span>Jam</span></div><div><b data-m>–</b><span>Menit</span></div><div><b data-s>–</b><span>Detik</span></div></div>';

/* =================== STORY =================== */
const A = CONFIG.AKAD, R = CONFIG.RESEPSI;
const mapSVG = '<svg class="s-map" viewBox="0 0 220 150" fill="none" stroke="#A38966" stroke-width="1.2" stroke-linecap="round"><path d="M0 40 C60 50 90 20 150 30 S210 60 220 50M0 110 C50 100 80 130 140 118 S200 96 220 104M60 0 C70 50 50 100 66 150M160 0 C150 60 170 100 156 150" opacity=".55"/><path d="M110 92s-18-16-18-30a18 18 0 0 1 36 0c0 14-18 30-18 30z" fill="#fff"/><circle cx="110" cy="62" r="6"/></svg>';
const bgPhoto = i => `<div class="bgi" style="background-image:url('${CONFIG.STORY_PHOTOS[i] || ''}')"></div>`;
const deco = (s1, s2) => `<div class="cl" data-cluster="${s1}" data-w="300" data-h="200" style="top:64px;left:-90px;width:250px;opacity:.85" data-px="16"></div><div class="cl" data-cluster="${s2}" data-w="300" data-h="200" style="bottom:-30px;right:-60px;width:300px;rotate:180deg" data-px="26"></div>`;
const evSlide = (k, e) => ({ bg: 'g4', dur: 9000, html: `${deco(61, 62)}<div class="sl-in"><p class="s-k" style="color:#A38966">${k}</p><p class="s-big">${esc(CONFIG.DATE_LABEL)}</p><p class="s-time">${esc(e.time)}</p><p class="s-place s-t"><b>${esc(e.venue)}</b>${esc(e.address)}</p><div class="s-btns"><a class="s-btn" data-act href="${esc(e.maps)}" target="_blank" rel="noopener">${ic('pin', 'ic sm')}View Maps</a><a class="s-btn gh" data-act href="${esc(calUrl(k + ' ' + CONFIG.COUPLE, e.calStart, e.calEnd, e.venue))}" target="_blank" rel="noopener">${ic('cal', 'ic sm')}Kalender</a></div></div>` });

const STORIES = {
  opening: { label: 'Pembuka', sub: 'baru saja', slides: [
    { bg: 'g1', photo: 0, html: `${deco(71, 72)}<div class="sl-in"><p class="s-k">Kepada Yth.</p><p class="s-guest">${esc(guest)}</p><p class="s-t">Dengan penuh sukacita, kami ingin berbagi kabar bahagia ini denganmu.</p></div>` },
    { bg: 'g2', photo: 1, html: `${deco(73, 74)}<div class="sl-in"><p class="s-k">Our story</p><p class="s-big">Dua hati,<br>satu cerita.</p><p class="s-t">Dari pertemuan sederhana, tumbuh sebuah janji untuk berjalan bersama selamanya.</p></div>` },
    { bg: 'g3', photo: 2, dur: 8000, html: `${deco(75, 76)}<div class="sl-in"><p class="s-v">“Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.”</p><p class="s-k">QS. Ar-Rum : 21</p></div>` },
    { bg: 'g1', photo: 3, html: `${deco(77, 78)}<div class="sl-in"><p class="s-k">The wedding of</p><p class="s-script">${esc(CONFIG.COUPLE)}</p><p class="s-date">${esc(CONFIG.DATE_SHORT)}</p></div>` },
    { bg: 'g2', photo: 4, dur: 7000, html: `${deco(79, 80)}<div class="sl-in"><p class="s-k">Menuju hari bahagia</p>${cdHTML}<div class="s-btns"><button class="s-btn" type="button" data-act="close">Lihat undangan</button></div></div>` }
  ]},
  kisah: { label: 'Kisah', icon: 'book', sub: 'kisah kami', slides: CONFIG.LOVE_STORY.map((s, i) => (
    { bg: ['g2', 'g3', 'g1'][i % 3], html: `${deco(81 + i, 91 + i)}<div class="sl-in"><p class="s-yr">${esc(s.year)}</p><p class="s-big" style="font-size:32px">${esc(s.title)}</p><p class="s-t">${esc(s.text)}</p></div>` })) },
  akad: { label: 'Akad', icon: 'ring', sub: 'akad nikah', slides: [evSlide('Akad Nikah', A)] },
  resepsi: { label: 'Resepsi', icon: 'glass', sub: 'resepsi', slides: [evSlide('Resepsi', R)] },
  hadiah: { label: 'Hadiah', icon: 'gift', sub: 'tanda kasih', slides: [
    { bg: 'g4', dur: 15000, html: `${deco(63, 64)}<div class="sl-in" style="width:100%"><p class="s-k" style="color:#A38966">Wedding gift</p><p class="s-big" style="font-size:32px">Tanda Kasih</p><p class="s-t">Doa restumu adalah hadiah terindah. Bila ingin memberi tanda kasih, kamu dapat mengirimkannya melalui:</p>${CONFIG.BANKS.map(b => `<div class="s-bank"><small>${esc(b.bank)}</small><b>${esc(b.no)}</b><span>a.n. ${esc(b.name)}</span><button type="button" data-act="copy" data-no="${esc(b.no.replace(/\s/g, ''))}" data-bank="${esc(b.bank)}">${ic('copy', 'ic xs')}Salin</button></div>`).join('')}<div class="s-btns"><button class="s-btn" type="button" data-act="wa">Konfirmasi via WhatsApp</button></div></div>` }
  ]},
  lokasi: { label: 'Lokasi', icon: 'pin', sub: 'lokasi', slides: [
    { bg: 'g4', dur: 9000, html: `${deco(65, 66)}<div class="sl-in">${mapSVG}<p class="s-k" style="color:#A38966">Lokasi acara</p><p class="s-place s-t"><b>${esc(A.venue)}</b>${esc(A.address)}</p><div class="s-btns"><a class="s-btn" data-act href="${esc(A.maps)}" target="_blank" rel="noopener">${ic('pin', 'ic sm')}Buka Google Maps</a></div></div>` }
  ]}
};
const HL_ORDER = ['kisah', 'akad', 'resepsi', 'hadiah', 'lokasi'];

let cur = null, idx = 0, prog = 0, last = 0, raf = 0, paused = false, holdT = 0, held = false;
function openStory(key, at = 0) {
  cur = STORIES[key]; idx = at;
  $('stSub').textContent = cur.sub;
  $('stBars').innerHTML = cur.slides.map(() => '<span><i></i></span>').join('');
  if ($('story').hidden) show($('story'));
  render();
}
function render() {
  const s = cur.slides[idx];
  const photo = s.photo != null && CONFIG.STORY_PHOTOS[s.photo];
  $('stStage').innerHTML = `<div class="sl ${s.bg}">${photo ? bgPhoto(s.photo) : ''}${s.html}${idx === 0 && cur === STORIES.opening ? '<p class="s-tip">Ketuk kanan untuk lanjut · tahan untuk berhenti</p>' : ''}</div>`;
  const sl = $('stStage').firstChild;
  if (photo) { const bg = sl.querySelector('.bgi'); const t = new Image(); t.onerror = () => bg.remove(); t.src = photo; }
  paintClusters(sl); tickCd();
  [...$('stBars').children].forEach((b, i) => b.firstChild.style.width = i < idx ? '100%' : '0');
  prog = 0; last = performance.now(); paused = false;
  cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
}
function loop(t) {
  const dt = t - last; last = t;
  if (!paused) prog += dt / (cur.slides[idx].dur || 6000);
  const bar = $('stBars').children[idx];
  if (bar) bar.firstChild.style.width = Math.min(100, prog * 100) + '%';
  // parallax bunga di story: bergerak pelan seiring waktu + arah sentuhan
  $('stStage').querySelectorAll('[data-px]').forEach(el => {
    const k = +el.dataset.px;
    el.style.transform = `translate3d(${(px.x * k).toFixed(1)}px,${(px.y * k - prog * k * .8).toFixed(1)}px,0)`;
  });
  if (prog >= 1) return next();
  raf = requestAnimationFrame(loop);
}
const px = {x: 0, y: 0};
$('story').addEventListener('pointermove', e => { const r = $('story').getBoundingClientRect(); px.x = (e.clientX - r.left) / r.width - .5; px.y = (e.clientY - r.top) / r.height - .5; });
function next() { if (idx < cur.slides.length - 1) { idx++; render(); } else closeStory(); }
function prev() { if (idx > 0) { idx--; render(); } else render(); }
let seen = store.get('ig-seen', false);
function closeStory() {
  cancelAnimationFrame(raf); hide($('story'));
  if (cur === STORIES.opening && !seen) { seen = true; store.set('ig-seen', true); }
  $('avBtn').classList.toggle('ring', !seen);
}
$('avBtn').classList.toggle('ring', !seen);
$('stClose').addEventListener('click', e => { e.stopPropagation(); closeStory(); });
$('stPause').addEventListener('click', e => { e.stopPropagation(); paused = !paused; toast(paused ? 'Story dijeda' : 'Story dilanjutkan'); });
$('stStage').addEventListener('pointerdown', e => {
  if (e.target.closest('[data-act]')) return;
  held = false; holdT = setTimeout(() => { held = true; paused = true; }, 220);
});
$('stStage').addEventListener('pointerup', e => {
  clearTimeout(holdT);
  if (e.target.closest('[data-act]')) return;
  if (held) { paused = false; return; }
  const r = $('stStage').getBoundingClientRect();
  (e.clientX - r.left < r.width * .3) ? prev() : next();
});
$('stStage').addEventListener('pointerleave', () => { clearTimeout(holdT); if (held) { paused = false; held = false; } });
let sy = 0;
$('story').addEventListener('touchstart', e => sy = e.touches[0].clientY, {passive: true});
$('story').addEventListener('touchend', e => { if (e.changedTouches[0].clientY - sy > 90) closeStory(); });
addEventListener('keydown', e => {
  if ($('story').hidden) return;
  if (e.key === 'ArrowRight') next(); if (e.key === 'ArrowLeft') prev(); if (e.key === ' ') { e.preventDefault(); paused = !paused; }
});
$('stStage').addEventListener('click', async e => {
  const a = e.target.closest('[data-act]'); if (!a) return;
  const act = a.dataset.act;
  if (act === 'close') closeStory();
  if (act === 'copy') {
    paused = true;
    try { await navigator.clipboard.writeText(a.dataset.no); toast(`Nomor rekening ${a.dataset.bank} disalin`); }
    catch (err) { toast(`Salin manual: ${a.dataset.no}`); }
  }
  if (act === 'wa') {
    paused = true;
    const n = (store.get('ig-rsvp', {}).name) || store.get('ig-name', '') || '';
    const msg = `Halo ${CONFIG.COUPLE}, ${n ? 'saya ' + n + ' ' : 'saya '}telah mengirimkan tanda kasih. Berikut bukti transfernya.`;
    window.open(`https://wa.me/${CONFIG.WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  }
  if (a.tagName === 'A') paused = true;
});

/* =================== OPENING =================== */
$('open').addEventListener('click', () => {
  startMusic();
  $('splash').classList.add('gone');
  document.body.classList.remove('locked');
  setTimeout(() => { $('splash').remove(); }, 800);
  openStory('opening');
});
// parallax bunga di layar pembuka mengikuti kursor / kemiringan
const spl = $('splash');
spl.addEventListener('pointermove', e => {
  const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
  spl.querySelectorAll('[data-px]').forEach(el => el.style.transform = `translate3d(${(x * el.dataset.px).toFixed(1)}px,${(y * el.dataset.px).toFixed(1)}px,0)`);
});

/* =================== PROFIL =================== */
$('venueName').textContent = A.venue;
$('mapLink').href = A.maps;
const fullCal = calUrl('Pernikahan ' + CONFIG.COUPLE, A.calStart, R.calEnd, A.venue);
$('mnCal').href = fullCal;
$('calBtn').addEventListener('click', () => window.open(fullCal, '_blank', 'noopener'));
$('avBtn').addEventListener('click', () => openStory('opening'));

$('hls').innerHTML = HL_ORDER.map((k, i) => `<button class="hl" role="listitem" type="button" data-hl="${k}"><span class="hl-c"><span>${ic(STORIES[k].icon)}<svg class="rs" viewBox="0 0 40 40"><use href="#rose" width="40" height="40" color="#f1cfc6"/></svg></span></span>${STORIES[k].label}</button>`).join('');
$('hls').addEventListener('click', e => { const b = e.target.closest('[data-hl]'); if (b) openStory(b.dataset.hl); });

/* tab */
const tabs = [['tGrid', 'pGrid'], ['tReels', 'pReels'], ['tTag', 'pTag']];
tabs.forEach(([t, p]) => $(t).addEventListener('click', () => {
  tabs.forEach(([t2, p2]) => { $(t2).setAttribute('aria-selected', t2 === t); $(p2).hidden = p2 !== p; });
  if (p === 'pReels') loadReelThumbs();
  req();
}));

/* grid postingan */
$('pGrid').innerHTML = CONFIG.POSTS.map((p, i) => `<button class="tile" type="button" data-post="${i}" aria-label="Buka postingan ${i + 1}"><div class="pm">${placeholder(i)}</div></button>`).join('');
const tiles = [...document.querySelectorAll('.tile')];
CONFIG.POSTS.forEach((p, i) => tryImg(p.img, im => { im.alt = `Foto ${i + 1}`; tiles[i].querySelector('.pm').replaceChildren(im); p.ok = im.src; }));
$('pGrid').addEventListener('click', e => { const t = e.target.closest('[data-post]'); if (t) openFeed(+t.dataset.post); });

/* tag: mempelai */
const person = (p, role) => `<div class="cp"><div class="cp-ph" data-ph="${esc(p.photo)}">${esc(p.name[0])}</div><div><p class="cp-r">${role}</p><h3>${esc(p.full)}</h3><p>${esc(p.parents)}</p>${p.ig ? `<a href="https://instagram.com/${esc(p.ig.replace('@', ''))}" target="_blank" rel="noopener">${ic('link', 'ic xs')}@${esc(p.ig.replace('@', ''))}</a>` : ''}</div></div>`;
$('pTag').innerHTML = person(CONFIG.GROOM, 'Mempelai pria') + person(CONFIG.BRIDE, 'Mempelai wanita');
$('pTag').querySelectorAll('[data-ph]').forEach(el => tryImg(el.dataset.ph, im => { im.alt = ''; el.appendChild(im); }));

/* =================== FEED POSTINGAN =================== */
const likes = store.get('ig-likes', {}), saves = store.get('ig-saves', {});
function wishCount() { return store.get('ig-wishes', []).length; }
function postHTML(p, i) {
  const n = wishCount();
  return `<article class="post" data-i="${i}">
<div class="p-h"><span class="nav-av" style="${$('avImg').style.backgroundImage ? 'background-image:' + $('avImg').style.backgroundImage : ''}">${$('avImg').style.backgroundImage ? '' : 'R&amp;I'}</span><div><b>${esc(CONFIG.USERNAME)}</b><small>${esc(A.venue)}</small></div></div>
<div class="p-m" data-dbl>${p.ok ? `<img src="${p.ok}" alt="Foto ${i + 1}">` : placeholder(i)}<svg class="pop" viewBox="0 0 24 24"><use href="#i-heart"/></svg></div>
<div class="p-a"><button class="icb ${likes[i] ? 'liked' : ''}" type="button" data-like aria-label="Suka" aria-pressed="${!!likes[i]}">${ic('heart')}</button><button class="icb" type="button" data-cm aria-label="Ucapan">${ic('comment')}</button><button class="icb" type="button" data-share aria-label="Bagikan">${ic('send')}</button><button class="icb ${saves[i] ? 'saved' : ''}" type="button" data-save aria-label="Simpan">${ic('save')}</button></div>
<p class="p-l">${likes[i] ? 'Disukai oleh <b>kamu</b>' : 'Ketuk dua kali foto untuk menyukai'}</p>
<p class="p-c"><b>${esc(CONFIG.USERNAME)}</b>${esc(p.cap)}</p>
<button class="p-v" type="button" data-cm>${n ? `Lihat semua ${n} ucapan` : 'Tulis ucapan pertama'}</button>
<p class="p-d">${esc(CONFIG.DATE_LABEL)}</p></article>`;
}
function openFeed(i) {
  $('feedList').innerHTML = CONFIG.POSTS.map(postHTML).join('');
  show($('feed'));
  const el = $('feedList').children[i];
  $('feedList').scrollTop = el.offsetTop - $('feedList').offsetTop;
}
$('feedBack').addEventListener('click', () => hide($('feed')));
function setLike(art, on) {
  const i = art.dataset.i, b = art.querySelector('[data-like]');
  if (on) likes[i] = 1; else delete likes[i];
  store.set('ig-likes', likes);
  b.classList.toggle('liked', on); b.setAttribute('aria-pressed', on);
  art.querySelector('.p-l').innerHTML = on ? 'Disukai oleh <b>kamu</b>' : 'Ketuk dua kali foto untuk menyukai';
}
let lastTap = 0;
$('feedList').addEventListener('click', async e => {
  const art = e.target.closest('.post'); if (!art) return;
  if (e.target.closest('[data-like]')) return setLike(art, !likes[art.dataset.i]);
  if (e.target.closest('[data-cm]')) return openWishes();
  if (e.target.closest('[data-save]')) { const i = art.dataset.i, b = e.target.closest('[data-save]'); saves[i] ? delete saves[i] : saves[i] = 1; store.set('ig-saves', saves); b.classList.toggle('saved', !!saves[i]); return toast(saves[i] ? 'Disimpan ke koleksi' : 'Dihapus dari koleksi'); }
  if (e.target.closest('[data-share]')) return copyLink();
  if (e.target.closest('[data-dbl]')) {
    const now = Date.now();
    if (now - lastTap < 320) {
      const pop = art.querySelector('.pop'); pop.classList.remove('go'); void pop.getBoundingClientRect(); pop.classList.add('go');
      setLike(art, true);
    }
    lastTap = now;
  }
});
async function copyLink() {
  const url = location.origin + location.pathname;
  try { await navigator.clipboard.writeText(url); toast('Tautan undangan disalin'); } catch (e) { toast(url); }
}
$('mnCopy').addEventListener('click', () => { hide($('menu')); copyLink(); });

/* =================== REELS =================== */
let reelsLoaded = false;
function loadReelThumbs() {
  if (reelsLoaded) return; reelsLoaded = true;
  $('pReels').innerHTML = CONFIG.REELS.map((r, i) => `<button class="rt" type="button" data-reel="${i}" aria-label="Putar video ${i + 1}"><div class="pm">${placeholder(i + 5, 16 / 9, 'Film')}</div><span class="rl">${ic('play')}${esc(r.cap)}</span></button>`).join('');
  CONFIG.REELS.forEach((r, i) => {
    const tile = $('pReels').children[i];
    tryImg(r.poster, im => { im.alt = ''; im.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover'; tile.querySelector('.pm').replaceChildren(im); });
  });
}
$('pReels').addEventListener('click', e => { const t = e.target.closest('[data-reel]'); if (t) openReel(+t.dataset.reel); });
const vid = $('reelVid');
let resumeMusic = false;
function openReel(i) {
  const r = CONFIG.REELS[i];
  $('reelCap').textContent = r.cap;
  $('reelPh').hidden = true; vid.hidden = false;
  vid.muted = false; vid.src = r.video; if (r.poster) vid.poster = r.poster;
  show($('reel'));
  resumeMusic = musicOn; if (musicOn) stopMusic();
  setSnd();
  vid.play().catch(() => { vid.muted = true; setSnd(); vid.play().catch(() => {}); });
}
vid.addEventListener('error', () => { if ($('reel').hidden) return; vid.hidden = true; $('reelPh').hidden = false; paintClusters($('reelPh')); });
function setSnd() { $('reelSnd').innerHTML = ic(vid.muted ? 'mute' : 'sound'); }
$('reelSnd').addEventListener('click', () => { vid.muted = !vid.muted; setSnd(); });
vid.addEventListener('click', () => vid.paused ? vid.play() : vid.pause());
function closeReel() { vid.pause(); vid.removeAttribute('src'); vid.load(); hide($('reel')); if (resumeMusic) startMusic(); }
$('reelClose').addEventListener('click', closeReel);

/* =================== UCAPAN (komentar) =================== */
const PAGE = 8; let shown = PAGE;
const wl = store.get('ig-wish-likes', {});
function renderWishes() {
  const ws = store.get('ig-wishes', []);
  $('cmList').innerHTML = ws.slice(0, shown).map((w, i) => `<li class="cm"><span class="cm-av">${esc((w.n || '?')[0])}</span><p class="cm-t"><b>${esc(w.n)}</b>${esc(w.m)}<small>${esc(w.t)}</small></p><button class="cm-hrt ${wl[w.id] ? 'liked' : ''}" type="button" data-wl="${esc(w.id)}" aria-label="Suka ucapan">${ic('heart')}</button></li>`).join('');
  $('cmEmpty').hidden = ws.length > 0;
  $('cmMore').hidden = ws.length <= shown;
}
function openWishes() {
  shown = PAGE; renderWishes();
  const n = store.get('ig-name', '') || (store.get('ig-rsvp', {}).name || '');
  $('cmName').value = n; $('cmAv').textContent = n ? n[0] : '?';
  sheet($('wishes'));
  setTimeout(() => (n ? $('cmText') : $('cmName')).focus(), 300);
}
$('cmMore').addEventListener('click', () => { shown += PAGE; renderWishes(); });
$('cmName').addEventListener('input', () => { $('cmAv').textContent = $('cmName').value.trim()[0] || '?'; $('cmErr').textContent = ''; });
$('cmText').addEventListener('input', () => { $('cmErr').textContent = ''; const t = $('cmText'); t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; });
$('cmList').addEventListener('click', e => {
  const b = e.target.closest('[data-wl]'); if (!b) return;
  const id = b.dataset.wl; wl[id] ? delete wl[id] : wl[id] = 1; store.set('ig-wish-likes', wl); b.classList.toggle('liked', !!wl[id]);
});
$('cmForm').addEventListener('submit', e => {
  e.preventDefault();
  const n = $('cmName').value.trim(), m = $('cmText').value.trim();
  if (!n) { $('cmErr').textContent = 'Isi nama kamu dulu.'; return $('cmName').focus(); }
  if (!m) { $('cmErr').textContent = 'Tulis doa atau ucapanmu.'; return $('cmText').focus(); }
  const ws = store.get('ig-wishes', []);
  ws.unshift({ id: Date.now().toString(36), n, m, t: new Date().toLocaleDateString('id-ID', {day: 'numeric', month: 'short', year: 'numeric'}) });
  store.set('ig-wishes', ws); store.set('ig-name', n);
  $('cmText').value = ''; $('cmText').style.height = 'auto';
  renderWishes(); toast('Ucapan terkirim. Terima kasih!');
  document.querySelectorAll('.p-v').forEach(b => b.textContent = `Lihat semua ${ws.length} ucapan`);
});
$('wishBtn').addEventListener('click', openWishes);

/* =================== DM / RSVP =================== */
let rsvp = store.get('ig-rsvp', null), dmStep = '';
const body = $('dmBody');
function bubble(t, who) { const d = document.createElement('div'); d.className = 'msg ' + who; d.textContent = t; body.appendChild(d); body.scrollTop = body.scrollHeight; }
function say(t, then) {
  const ty = document.createElement('div'); ty.className = 'typing'; ty.innerHTML = '<i></i><i></i><i></i>'; body.appendChild(ty); body.scrollTop = body.scrollHeight;
  setTimeout(() => { ty.remove(); bubble(t, 'they'); then && then(); }, reduce ? 50 : 700);
}
function quick(opts) {
  $('dmQuick').innerHTML = opts.map(o => `<button type="button" data-q="${esc(o[0])}">${esc(o[1])}</button>`).join('');
}
function askInput(on) { $('dmForm').hidden = !on; if (on) setTimeout(() => $('dmIn').focus(), 200); }
function summary(r) { return r.att === 'yes' ? `Hadir · ${r.guests} orang` : 'Berhalangan hadir'; }
function startDM() {
  body.innerHTML = `<div class="dm-hello"><div class="av ring"><span class="av-in" style="${$('avImg').style.backgroundImage ? 'background-image:' + $('avImg').style.backgroundImage : ''}">${$('avImg').style.backgroundImage ? '' : 'R&amp;I'}</span></div><b>${esc(CONFIG.COUPLE)}</b><span>${esc(CONFIG.USERNAME)} · Mohon konfirmasi sebelum ${esc(CONFIG.RSVP_DEADLINE)}</span></div>`;
  quick([]); askInput(false);
  if (rsvp) {
    bubble(`Halo ${rsvp.name}!`, 'they'); bubble(`Konfirmasimu sudah kami terima: ${summary(rsvp)}.`, 'they');
    quick([['edit', 'Ubah jawaban']]);
    return;
  }
  dmStep = 'name';
  say('Halo! Kami akan sangat bahagia jika kamu bisa hadir di hari pernikahan kami.', () =>
    say('Boleh tahu namamu?', () => { const g = guest !== 'Tamu Undangan' ? guest : ''; if (g) quick([['name:' + g, g]]); askInput(true); }));
}
function setName(n) {
  rsvp = {name: n}; quick([]); askInput(false); bubble(n, 'me'); dmStep = 'att';
  say(`Terima kasih, ${n}. Apakah kamu bisa hadir pada ${CONFIG.DATE_LABEL}?`, () => quick([['yes', 'Insyaallah hadir'], ['no', 'Maaf, berhalangan']]));
}
$('dmQuick').addEventListener('click', e => {
  const b = e.target.closest('[data-q]'); if (!b) return; const q = b.dataset.q;
  if (q === 'edit') { rsvp = null; store.set('ig-rsvp', null); bubble('Saya ingin mengubah jawaban', 'me'); quick([]); dmStep = 'name'; return say('Tentu! Boleh tahu namamu?', () => { askInput(true); const n = store.get('ig-name', ''); if (n) quick([['name:' + n, n]]); }); }
  if (q.startsWith('name:')) return setName(q.slice(5));
  if (dmStep === 'att') {
    quick([]); bubble(b.textContent, 'me');
    if (q === 'no') { rsvp.att = 'no'; return finish(); }
    rsvp.att = 'yes'; dmStep = 'guests';
    return say('Alhamdulillah! Akan datang berapa orang?', () => quick([['1', '1 orang'], ['2', '2 orang']]));
  }
  if (dmStep === 'guests') { quick([]); bubble(b.textContent, 'me'); rsvp.guests = +q; finish(); }
});
function finish() {
  store.set('ig-rsvp', rsvp); store.set('ig-name', rsvp.name); dmStep = 'done';
  say(rsvp.att === 'yes' ? `Terima kasih ${rsvp.name}! Kami tunggu kehadiranmu (${rsvp.guests} orang). Sampai jumpa di hari bahagia kami.` : `Terima kasih atas kabarnya, ${rsvp.name}. Doa restumu sangat berarti bagi kami.`,
    () => say('Kamu juga bisa menulis doa & ucapan untuk kami.', () => quick([['wish', 'Tulis ucapan'], ['edit', 'Ubah jawaban']])));
  $('rsvpBtn').textContent = rsvp.att === 'yes' ? 'Hadir ✓' : 'Sudah konfirmasi';
}
$('dmQuick').addEventListener('click', e => { const b = e.target.closest('[data-q="wish"]'); if (b) { hide($('dm')); openWishes(); } });
$('dmForm').addEventListener('submit', e => { e.preventDefault(); const v = $('dmIn').value.trim(); if (!v) return; $('dmIn').value = ''; if (dmStep === 'name') setName(v.slice(0, 40)); });
$('rsvpBtn').addEventListener('click', () => { show($('dm')); startDM(); });
$('dmBack').addEventListener('click', () => hide($('dm')));
if (rsvp) $('rsvpBtn').textContent = rsvp.att === 'yes' ? 'Hadir ✓' : 'Sudah konfirmasi';

/* =================== MENU & NAVIGASI =================== */
const openMenu = () => sheet($('menu'));
$('menuBtn').addEventListener('click', openMenu);
$('menuUser').addEventListener('click', openMenu);
$('mnMusic').addEventListener('click', () => { toggleMusic(); hide($('menu')); });
$('mnStory').addEventListener('click', () => { hide($('menu')); openStory('opening'); });
$('mnCal').addEventListener('click', () => hide($('menu')));
document.querySelector('.bnav').addEventListener('click', e => {
  const b = e.target.closest('[data-nav]'); if (!b) return;
  const n = b.dataset.nav;
  if (n === 'home') scrollTo({top: 0, behavior: reduce ? 'auto' : 'smooth'});
  if (n === 'acara') openStory('akad');
  if (n === 'ucapan') openWishes();
  if (n === 'hadiah') openStory('hadiah');
  if (n === 'profil') openStory('opening');
});

/* =================== PARALLAX SAAT MENGGULIR =================== */
let ticking = false;
function draw() {
  ticking = false;
  const vh = innerHeight, y = scrollY;
  document.querySelectorAll('.backdrop [data-sp]').forEach(el => el.style.transform = `translate3d(0,${(-y * el.dataset.sp).toFixed(1)}px,0)`);
  const hf = document.querySelector('.hdr-fl'); if (hf) hf.style.transform = `translate3d(0,${(y * hf.dataset.sp).toFixed(1)}px,0) rotate(${(y * .02).toFixed(2)}deg)`;
  // isi tiap kotak grid bergeser pelan berlawanan arah gulir
  for (const t of document.querySelectorAll('.tile .pm,.rt .pm')) {
    const r = t.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh) continue;
    t.style.transform = `translate3d(0,${((r.top + r.height / 2 - vh / 2) * -.06).toFixed(1)}px,0)`;
  }
}
const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(draw); } };
if (!reduce) { addEventListener('scroll', req, {passive: true}); addEventListener('resize', req); draw(); }

tickCd(); setInterval(tickCd, 1000);
})();