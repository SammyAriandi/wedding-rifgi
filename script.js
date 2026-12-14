/* Undangan Pernikahan — script.js */
/* ====== PENGATURAN ====== */
const CONFIG={
  MUSIC:'assets/music.mp3',
  GALLERY:['assets/gallery/1.jpg','assets/gallery/2.jpg','assets/gallery/3.jpg','assets/gallery/4.jpg','assets/gallery/5.jpg','assets/gallery/6.jpg','assets/gallery/7.jpg','assets/gallery/8.jpg'],
  BRIDE_PHOTO:'assets/bride.jpg',
  GROOM_PHOTO:'assets/groom.jpg'
};
{
const $=id=>document.getElementById(id);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* nama tamu dari ?to=Nama */
try{const g=new URLSearchParams(location.search).get('to');if(g&&g.trim())$('guest').textContent=g.trim().slice(0,60)}catch(e){}

/* foto asli bila tersedia */
function tryImg(src,ok){if(!src)return;const im=new Image();im.onload=()=>ok(im);im.src=src}
document.querySelectorAll('.ph').forEach((p,i)=>tryImg(CONFIG.GALLERY[i],im=>{im.alt='Foto galeri '+(i+1);im.style.cssText='display:block;width:100%;height:auto';p.replaceChildren(im)}));
tryImg(CONFIG.BRIDE_PHOTO,im=>{const d=document.querySelector('.pp.w .pf div');d.textContent='';d.style.background=`center/cover url("${im.src}")`});
tryImg(CONFIG.GROOM_PHOTO,im=>{const d=document.querySelector('.pp.m .pf div');d.textContent='';d.style.background=`center/cover url("${im.src}")`});

/* parallax */
const els=[...document.querySelectorAll('[data-sp]')].filter(e=>+e.dataset.sp);
const plaque=document.querySelector('.plaque');
let ticking=false;
function draw(){
  ticking=false;
  const vh=innerHeight;
  for(const e of els){
    const r=e.parentElement.getBoundingClientRect();
    if(r.bottom<-300||r.top>vh+300)continue;
    const d=r.top+r.height/2-vh/2;
    e.style.transform=`translate3d(0,${(d*e.dataset.sp).toFixed(1)}px,0)`;
  }
  const hr=plaque.parentElement.getBoundingClientRect();
  plaque.style.transform=`translate(-50%,calc(-50% + ${(-hr.top*0.18).toFixed(1)}px))`;
}
function req(){if(!ticking){ticking=true;requestAnimationFrame(draw)}}
if(!reduce){addEventListener('scroll',req,{passive:true});addEventListener('resize',req);draw();}

/* reveal */
const io=new IntersectionObserver(es=>{for(const x of es)if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}},{threshold:.12});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));

/* petals */
if(!reduce){
  $('pt').innerHTML=Array.from({length:7},(_,i)=>`<span class="petal" style="left:${(i*14+Math.random()*8).toFixed(0)}%;--dx:${(Math.random()*160-80).toFixed(0)}px;animation-duration:${(11+Math.random()*9).toFixed(1)}s;animation-delay:-${(Math.random()*18).toFixed(1)}s;scale:${(.6+Math.random()*.6).toFixed(2)}"></span>`).join('');
}

/* music box (generated, no file) */
let ac=null,timer=null,step=0;
const seq=[60,64,67,72,71,67,64,67, 57,60,64,69,67,64,60,64, 53,57,60,65,64,60,57,60, 55,59,62,67,65,62,59,62];
function note(m,t){
  const f=440*2**((m-69)/12);
  for(const [mul,vol] of [[1,.16],[2,.05],[3.01,.02]]){
    const o=ac.createOscillator(),g=ac.createGain();
    o.type='sine';o.frequency.value=f*mul;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+2.2);
    o.connect(g);g.connect(ac.out);o.start(t);o.stop(t+2.3);
  }
}
const audio=new Audio();let useFile=false;
audio.loop=true;audio.preload='auto';
audio.addEventListener('canplaythrough',()=>{useFile=true},{once:true});
audio.src=CONFIG.MUSIC;
function startMusic(){
  if(useFile||audio.readyState>=2){audio.play().then(()=>{$('mus').classList.add('on');$('mus').setAttribute('aria-pressed','true')}).catch(()=>{});return}
  try{
    if(!ac){
      ac=new (window.AudioContext||window.webkitAudioContext)();
      const master=ac.createGain();master.gain.value=.55;
      const dl=ac.createDelay();dl.delayTime.value=.33;const fb=ac.createGain();fb.gain.value=.32;
      master.connect(ac.destination);master.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(ac.destination);
      ac.out=master;
    }
    ac.resume();
    clearInterval(timer);
    timer=setInterval(()=>{note(seq[step%seq.length]+12,ac.currentTime+.02);if(step%8===0)note(seq[step%seq.length]-12,ac.currentTime+.02);step++},380);
    $('mus').classList.add('on');$('mus').setAttribute('aria-pressed','true');
  }catch(e){}
}
function stopMusic(){audio.pause();clearInterval(timer);timer=null;$('mus').classList.remove('on');$('mus').setAttribute('aria-pressed','false')}
$('mus').addEventListener('click',()=>$('mus').classList.contains('on')?stopMusic():startMusic());

/* cover */
$('open').addEventListener('click',()=>{
  $('cover').classList.add('gone');
  document.body.classList.remove('locked');document.body.classList.add('opened');
  scrollTo(0,0);startMusic();req();
  setTimeout(()=>$('cover').style.display='none',1400);
});

/* countdown */
const target=new Date('2027-04-05T16:00:00+07:00').getTime();
const pad=n=>String(n).padStart(2,'0');
function tickCd(){
  let s=Math.max(0,Math.floor((target-Date.now())/1000));
  $('cdD').textContent=Math.floor(s/86400);$('cdH').textContent=pad(Math.floor(s%86400/3600));
  $('cdM').textContent=pad(Math.floor(s%3600/60));$('cdS').textContent=pad(s%60);
}
tickCd();setInterval(tickCd,1000);

/* copy account */
$('copy').addEventListener('click',async()=>{
  const no=$('acc').textContent.replace(/\s/g,'');
  try{await navigator.clipboard.writeText(no);$('cpok').textContent='Nomor rekening disalin.'}
  catch(e){$('cpok').textContent='Salin manual: '+no;const r=document.createRange();r.selectNodeContents($('acc'));getSelection().removeAllRanges();getSelection().addRange(r)}
  setTimeout(()=>$('cpok').textContent='',4000);
});

/* gallery lightbox */
const phs=[...document.querySelectorAll('.ph')];let cur=0;
function showLb(i){cur=(i+phs.length)%phs.length;$('lbf').innerHTML=phs[cur].innerHTML;$('lbc').textContent=`${cur+1} / ${phs.length}`}
phs.forEach((p,i)=>p.addEventListener('click',()=>{showLb(i);$('lb').classList.add('on');$('lbx').focus()}));
function closeLb(){$('lb').classList.remove('on');phs[cur].focus()}
$('lbx').addEventListener('click',closeLb);
$('lbp').addEventListener('click',()=>showLb(cur-1));
$('lbn').addEventListener('click',()=>showLb(cur+1));
$('lb').addEventListener('click',e=>{if(e.target===$('lb'))closeLb()});
addEventListener('keydown',e=>{if(!$('lb').classList.contains('on'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowLeft')showLb(cur-1);if(e.key==='ArrowRight')showLb(cur+1)});
let tx=0;$('lb').addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
$('lb').addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)showLb(cur+(d<0?1:-1))});

/* RSVP */
const f=$('f'),sec=$('rsvp'),KEY='wedding-rsvp-v2';
function syncGuests(){$('gf').style.display=f.att.value==='yes'?'':'none'}
f.addEventListener('change',syncGuests);
function show(d){
  $('ty').textContent=d.att==='yes'
    ?`${d.name}, kami sangat senang Anda akan hadir (${d.guests} orang). Sampai jumpa pada 5 April 2027.`
    :`${d.name}, terima kasih atas kabarnya. Doa restu Anda sangat berarti bagi kami.`;
  sec.classList.add('sent');
}
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&s.name){f.nm.value=s.name;f.att.value=s.att;f.guests.value=s.guests;syncGuests();show(s)}}catch(e){}
f.addEventListener('submit',e=>{
  e.preventDefault();
  const name=f.nm.value.trim();
  if(!name){$('er').textContent='Mohon isi nama Anda.';f.nm.focus();return}
  $('er').textContent='';
  const d={name,att:f.att.value,guests:f.guests.value};
  try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}
  show(d);
});
$('ag').addEventListener('click',()=>{sec.classList.remove('sent');f.nm.focus()});

/* wishes */
const WK='wedding-wishes-v1';let wishes=[];
try{wishes=JSON.parse(localStorage.getItem(WK)||'[]')}catch(e){}
function renderW(){
  $('wl').innerHTML=wishes.map(w=>`<li><b>${esc(w.n)}</b><time>${esc(w.t)}</time><p>${esc(w.m)}</p></li>`).join('');
  $('we').style.display=wishes.length?'none':'';
}
renderW();
$('wf').addEventListener('submit',e=>{
  e.preventDefault();
  const n=$('wn').value.trim(),m=$('wm').value.trim();
  if(!n||!m){$('wer').textContent='Mohon isi nama dan ucapan.';return}
  $('wer').textContent='';
  const t=new Date().toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});
  wishes.unshift({n,m,t});
  try{localStorage.setItem(WK,JSON.stringify(wishes))}catch(e){}
  $('wm').value='';renderW();
});
}