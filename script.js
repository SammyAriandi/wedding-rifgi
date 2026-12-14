/* Undangan Pernikahan Rifgi & Idni — script.js */

/* ====== PENGATURAN ====== */
const CONFIG = {
  WEDDING_DATE: '2027-04-05T16:00:00+07:00',      // untuk hitung mundur
  CAL_YEAR: 2027, CAL_MONTH: 4, CAL_DAY: 5,        // kalender (bulan 1-12)
  CAL_TITLE: 'Pernikahan Rifgi & Idni',
  CAL_START: '20270405T090000Z',                   // jam UTC = WIB - 7
  CAL_END:   '20270405T140000Z',
  CAL_PLACE: 'The Crystal Horizon Villa, Bogor',
  WA_NUMBER: '6281234567890',                      // nomor WhatsApp konfirmasi hadiah (format 62...)
  FILTER_LINK: 'https://instagram.com/',           // link filter Instagram
  MUSIC: 'assets/music.mp3',
  GROOM_PHOTO: 'assets/groom.jpg',
  BRIDE_PHOTO: 'assets/bride.jpg',
  GALLERY: [1,2,3,4,5,6,7,8,9].map(n => `assets/gallery/${n}.jpg`)
};

(() => {
const $ = id => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* nama tamu: ?to=Nama */
try {
  const g = new URLSearchParams(location.search).get('to');
  if (g && g.trim()) $('guest').textContent = g.trim().slice(0, 60);
} catch (e) {}

/* link dari pengaturan */
$('addCal').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE'
  + '&text=' + encodeURIComponent(CONFIG.CAL_TITLE)
  + '&dates=' + CONFIG.CAL_START + '/' + CONFIG.CAL_END
  + '&location=' + encodeURIComponent(CONFIG.CAL_PLACE);
$('filterLink').href = CONFIG.FILTER_LINK;

/* kalender */
(() => {
  const {CAL_YEAR:y, CAL_MONTH:m, CAL_DAY:day} = CONFIG;
  const lead = (new Date(y, m - 1, 1).getDay() + 6) % 7;
  const dim = new Date(y, m, 0).getDate(), prev = new Date(y, m - 1, 0).getDate();
  let h = ['Sn','Sl','Rb','Km','Jm','Sb','Mg'].map(d => `<b>${d}</b>`).join('');
  for (let i = lead; i > 0; i--) h += `<span class="o2">${prev - i + 1}</span>`;
  for (let d = 1; d <= dim; d++) h += d === day
    ? `<span class="d" aria-label="${d}, hari pernikahan"><svg><use href="#heart"/></svg>${d}</span>`
    : `<span>${d}</span>`;
  for (let d = 1; d <= (7 - (lead + dim) % 7) % 7; d++) h += `<span class="o2">${d}</span>`;
  $('cal').innerHTML = h;
  const months = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  document.querySelector('.cal .m').textContent = `${months[m - 1]} ${y}`;
})();

/* galeri: ilustrasi sementara, diganti foto bila file ada */
const ph = i => `<span class="phx"><span><svg viewBox="0 0 70 110"><use href="#sprig"/></svg>Foto ${i + 1}</span></span>`;
$('gw').innerHTML = CONFIG.GALLERY.map((_, i) => `<button class="ph" type="button" aria-label="Lihat foto ${i + 1}">${ph(i)}</button>`).join('');
const tiles = [...document.querySelectorAll('.ph')];
function tryImg(src, ok) { if (!src) return; const im = new Image(); im.onload = () => ok(im); im.src = src; }
tiles.forEach((t, i) => tryImg(CONFIG.GALLERY[i], im => { im.alt = `Foto ${i + 1}`; im.loading = 'lazy'; t.replaceChildren(im); }));
tryImg(CONFIG.GROOM_PHOTO, im => { im.alt = 'Rifgi'; $('pfM').querySelector('.arch-in').replaceChildren(im); });
tryImg(CONFIG.BRIDE_PHOTO, im => { im.alt = 'Idni'; $('pfW').querySelector('.arch-in').replaceChildren(im); });

/* parallax */
const layers = [...document.querySelectorAll('[data-sp]')].filter(e => +e.dataset.sp);
let ticking = false;
function draw() {
  ticking = false;
  const vh = innerHeight;
  for (const e of layers) {
    if (e.parentElement.classList.contains('bg') || e.parentElement.classList.contains('side')) {
      e.style.transform = `translate3d(0,${(-scrollY * e.dataset.sp).toFixed(1)}px,0)`;
      continue;
    }
    const r = (e.closest('.sec') || e.parentElement).getBoundingClientRect();
    if (r.bottom < -400 || r.top > vh + 400) continue;
    const d = r.top + r.height / 2 - vh / 2;
    e.style.transform = `translate3d(0,${(d * e.dataset.sp).toFixed(1)}px,0)`;
  }
}
const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(draw); } };
if (!reduce) { addEventListener('scroll', req, {passive: true}); addEventListener('resize', req); draw(); }

/* muncul saat terlihat (teks & garis) */
const io = new IntersectionObserver(es => {
  for (const x of es) if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
}, {threshold: 0.12});
const observeAll = () => document.querySelectorAll('main .rv, main .draw, .side .draw').forEach(e => io.observe(e));

/* musik: file mp3, cadangan melodi kotak musik */
const audio = new Audio(); audio.loop = true; audio.preload = 'auto'; audio.src = CONFIG.MUSIC;
let ac = null, timer = null, step = 0;
const seq = [64,67,71,72,71,67,64,67, 60,64,67,69,67,64,60,64, 62,65,69,71,69,65,62,65, 59,62,67,71,67,62,59,62];
function note(m, t) {
  const f = 440 * 2 ** ((m - 69) / 12);
  for (const [mul, vol] of [[1, .14], [2, .04], [3.01, .015]]) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = 'sine'; o.frequency.value = f * mul;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .01);
    g.gain.exponentialRampToValueAtTime(.0001, t + 2.4);
    o.connect(g); g.connect(ac.out); o.start(t); o.stop(t + 2.5);
  }
}
function setOn(on) { $('mus').classList.toggle('on', on); $('mus').setAttribute('aria-pressed', on); }
function startMusic() {
  if (audio.readyState >= 2) { audio.play().then(() => setOn(true)).catch(() => {}); return; }
  try {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      const master = ac.createGain(); master.gain.value = .5;
      const dl = ac.createDelay(); dl.delayTime.value = .34;
      const fb = ac.createGain(); fb.gain.value = .3;
      master.connect(ac.destination); master.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(ac.destination);
      ac.out = master;
    }
    ac.resume(); clearInterval(timer);
    timer = setInterval(() => {
      const n = seq[step % seq.length];
      note(n + 12, ac.currentTime + .02);
      if (step % 8 === 0) note(n - 12, ac.currentTime + .02);
      step++;
    }, 420);
    setOn(true);
  } catch (e) {}
}
function stopMusic() { audio.pause(); clearInterval(timer); timer = null; setOn(false); }
$('mus').addEventListener('click', () => $('mus').classList.contains('on') ? stopMusic() : startMusic());

/* sampul */
requestAnimationFrame(() => setTimeout(() => document.querySelectorAll('.cover .draw').forEach(e => e.classList.add('in')), 100));
$('open').addEventListener('click', () => {
  $('cover').classList.add('gone');
  document.body.classList.remove('locked');
  document.body.classList.add('opened');
  scrollTo(0, 0);
  startMusic();
  observeAll(); req();
});

/* hitung mundur */
const target = new Date(CONFIG.WEDDING_DATE).getTime();
const pad = n => String(n).padStart(2, '0');
function tick() {
  const s = Math.max(0, Math.floor((target - Date.now()) / 1000));
  $('cdD').textContent = Math.floor(s / 86400);
  $('cdH').textContent = pad(Math.floor(s % 86400 / 3600));
  $('cdM').textContent = pad(Math.floor(s % 3600 / 60));
  $('cdS').textContent = pad(s % 60);
}
tick(); setInterval(tick, 1000);

/* wedding gift */
$('giftBtn').addEventListener('click', () => {
  const box = $('giftBox'), open = box.hidden;
  box.hidden = !open;
  $('giftBtn').setAttribute('aria-expanded', open);
  if (open) box.querySelectorAll('.rv').forEach(e => e.classList.add('in'));
});
document.querySelectorAll('.copy').forEach(btn => btn.addEventListener('click', async () => {
  const el = btn.parentElement.querySelector('[data-no]');
  const no = el.textContent.replace(/\s/g, '');
  const bank = btn.parentElement.querySelector('.b').textContent;
  try { await navigator.clipboard.writeText(no); $('cpok').textContent = `Nomor rekening ${bank} disalin.`; btn.textContent = 'Copied'; }
  catch (e) {
    $('cpok').textContent = `Salin manual: ${no}`;
    const r = document.createRange(); r.selectNodeContents(el);
    getSelection().removeAllRanges(); getSelection().addRange(r);
  }
  setTimeout(() => { $('cpok').textContent = ''; btn.textContent = 'Copy'; }, 3000);
}));
const gf = $('gf2');
gf.amt.addEventListener('input', () => {
  const v = gf.amt.value.replace(/\D/g, '');
  gf.amt.value = v ? Number(v).toLocaleString('id-ID') : '';
});
gf.addEventListener('submit', e => {
  e.preventDefault();
  const name = gf.nm.value.trim(), amt = gf.amt.value.trim();
  if (!name) { $('ger').textContent = 'Mohon isi nama pengirim.'; gf.nm.focus(); return; }
  $('ger').textContent = '';
  const msg = `Halo Rifgi & Idni, saya ${name} telah mengirim tanda kasih melalui ${gf.bank.value}${amt ? ' sebesar Rp ' + amt : ''}. Berikut bukti transfernya.`;
  window.open(`https://wa.me/${CONFIG.WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
});

/* lightbox galeri */
let cur = 0;
function showLb(i) {
  cur = (i + tiles.length) % tiles.length;
  $('lbf').innerHTML = tiles[cur].innerHTML;
  $('lbc').textContent = `${cur + 1} / ${tiles.length}`;
}
tiles.forEach((t, i) => t.addEventListener('click', () => { showLb(i); $('lb').classList.add('on'); $('lbx').focus(); }));
function closeLb() { $('lb').classList.remove('on'); tiles[cur].focus(); }
$('lbx').addEventListener('click', closeLb);
$('lbp').addEventListener('click', () => showLb(cur - 1));
$('lbn').addEventListener('click', () => showLb(cur + 1));
$('lb').addEventListener('click', e => { if (e.target === $('lb')) closeLb(); });
addEventListener('keydown', e => {
  if (!$('lb').classList.contains('on')) return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowLeft') showLb(cur - 1);
  if (e.key === 'ArrowRight') showLb(cur + 1);
});
let tx = 0;
$('lb').addEventListener('touchstart', e => tx = e.touches[0].clientX, {passive: true});
$('lb').addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) showLb(cur + (d < 0 ? 1 : -1)); });

/* RSVP (tersimpan di perangkat tamu) */
const f = $('f'), sec = $('rsvp'), KEY = 'wedding-rsvp';
const syncGuests = () => { $('gfs').style.display = f.att.value === 'yes' ? '' : 'none'; };
f.addEventListener('change', syncGuests);
function showThanks(d) {
  $('ty').textContent = d.att === 'yes'
    ? `${d.name}, kami sangat senang Anda akan hadir (${d.guests} orang). Sampai jumpa pada 5 April 2027.`
    : `${d.name}, terima kasih atas kabarnya. Doa restu Anda sangat berarti bagi kami.`;
  sec.classList.add('sent');
}
try {
  const s = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (s && s.name) { f.nm.value = s.name; f.att.value = s.att; f.guests.value = s.guests; syncGuests(); showThanks(s); }
} catch (e) {}
f.addEventListener('submit', e => {
  e.preventDefault();
  const name = f.nm.value.trim();
  if (!name) { $('er').textContent = 'Mohon isi nama Anda.'; f.nm.focus(); return; }
  $('er').textContent = '';
  const d = {name, att: f.att.value, guests: f.guests.value};
  try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {}
  showThanks(d);
});
$('ag').addEventListener('click', () => { sec.classList.remove('sent'); f.nm.focus(); });

/* wedding wish (tersimpan di perangkat tamu) */
const WK = 'wedding-wishes', PAGE = 5;
let wishes = [], shown = PAGE;
try { wishes = JSON.parse(localStorage.getItem(WK) || '[]'); } catch (e) {}
function renderW() {
  $('wl').innerHTML = wishes.slice(0, shown).map(w => `<li><b>${esc(w.n)}</b><time>${esc(w.t)}</time><p>${esc(w.m)}</p></li>`).join('');
  $('we').hidden = wishes.length > 0;
  $('more').hidden = wishes.length <= shown;
}
renderW();
$('more').addEventListener('click', () => { shown += PAGE; renderW(); });
$('wf').addEventListener('submit', e => {
  e.preventDefault();
  const n = $('wn').value.trim(), m = $('wm').value.trim();
  if (!n || !m) { $('wer').textContent = 'Mohon isi nama dan ucapan.'; return; }
  $('wer').textContent = '';
  const t = new Date().toLocaleDateString('id-ID', {day: 'numeric', month: 'short', year: 'numeric'});
  wishes.unshift({n, m, t});
  try { localStorage.setItem(WK, JSON.stringify(wishes)); } catch (e) {}
  $('wm').value = ''; renderW();
});
})();