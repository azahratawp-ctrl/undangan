/* CONFIG */
const EVENT_DATE = new Date("2025-12-20T10:00:00+07:00").getTime();
const GMAPS_Q = "Gedung Serbaguna Depok";

/* HELPERS */
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));

/* OPEN COVER */
$('#open-invite').addEventListener('click', ()=>{
  $('#cover').style.display = 'none';
  $('#main').classList.remove('hidden');
  const bg = $('#bg-music'); if(bg && bg.src) { bg.play().catch(()=>{}); }
});

/* COUNTDOWN */
function updateCountdown(){
  const now = Date.now(); const diff = Math.max(0, EVENT_DATE - now);
  const days = Math.floor(diff / (1000*60*60*24));
  const hours = Math.floor((diff/(1000*60*60))%24);
  const mins = Math.floor((diff/(1000*60))%60);
  const secs = Math.floor((diff/1000)%60);
  $('#cd-days').textContent = days;
  $('#cd-hours').textContent = String(hours).padStart(2,'0');
  $('#cd-mins').textContent = String(mins).padStart(2,'0');
  $('#cd-secs').textContent = String(secs).padStart(2,'0');
}
setInterval(updateCountdown,1000); updateCountdown();

/* GMAPS / WA links */
$('#open-gmaps').addEventListener('click', ()=> {
  window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(GMAPS_Q)}`,'_blank');
});
$('#wa-direction').href = `https://wa.me/?text=${encodeURIComponent('Petunjuk arah ke '+GMAPS_Q)}`;

/* SHARE WA */
$('#share-wa').href = `https://wa.me/?text=${encodeURIComponent('Undangan Tiara & Muhammad — cek di sini!')}`;

/* LIGHTBOX */
const gallery = $('#gallery'), lightbox = $('#lightbox'), lbImg = $('#lb-img'), lbClose = $('#lb-close');
gallery && gallery.addEventListener('click', e => {
  const img = e.target.closest('img'); if(!img) return;
  lbImg.src = img.dataset.full || img.src; lightbox.classList.add('show');
});
lbClose.addEventListener('click', ()=> lightbox.classList.remove('show'));
lightbox.addEventListener('click', e=> { if(e.target===lightbox) lightbox.classList.remove('show'); });
document.addEventListener('keydown', e=> { if(e.key==='Escape') lightbox.classList.remove('show'); });

/* COPY REK */
$('#copy-rek').addEventListener('click', ()=>{
  const rek = $('#bank-rek').textContent.trim();
  navigator.clipboard?.writeText(rek).then(()=> alert('Nomor rekening disalin: '+rek)).catch(()=> alert('Gagal menyalin. Silakan salin manual.'));
});

/* RSVP - store in localStorage */
const RSVP_KEY = 'inv_rsvp_v3'; const rform = $('#rsvp-form'); const rlist = $('#rsvp-list');
function renderRsvps(){ const arr = JSON.parse(localStorage.getItem(RSVP_KEY)||'[]'); if(arr.length===0){ rlist.innerHTML='<p class="muted">Belum ada konfirmasi.</p>'; return; } rlist.innerHTML = arr.map(i=>`<div class="rsvp-item"><strong>${esc(i.name)}</strong> • ${esc(i.attendance)} <div class="small">${esc(i.phone)} ${i.note? '• '+esc(i.note):''}</div></div>`).join(''); }
function esc(s){ return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }
rform.addEventListener('submit', e => { e.preventDefault(); const fd = new FormData(rform); const obj = {name:fd.get('name'), phone:fd.get('phone'), attendance:fd.get('attendance'), note:fd.get('note')}; const arr = JSON.parse(localStorage.getItem(RSVP_KEY)||'[]'); arr.unshift(obj); localStorage.setItem(RSVP_KEY, JSON.stringify(arr)); rform.reset(); renderRsvps(); alert('Terima kasih! Konfirmasi diterima.'); });
renderRsvps();

/* THEME toggle (dark is default luxury bg already used; this toggles lighter bg) */
$('#toggle-theme').addEventListener('click', ()=> {
  document.body.classList.toggle('light-mode');
  if(document.body.classList.contains('light-mode')){
    document.body.style.background = 'linear-gradient(180deg,#fffaf6,#f5f0ec)';
    document.querySelectorAll('.content').forEach(c=> c.style.background='linear-gradient(180deg,#fff,#fff)');
  } else {
    document.body.style.background = '';
    document.querySelectorAll('.content').forEach(c=> c.style.background='linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))');
  }
});

/* Optional: autoplay music on first user gesture */
const bg = $('#bg-music');
document.addEventListener('click', ()=> { if(bg && bg.src) bg.play().catch(()=>{}); }, {once:true});
