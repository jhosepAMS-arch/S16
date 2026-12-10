// ---------- DATOS: ACORDES ----------
// cuerdas: [E2, A2, D3, G3, B3, E4] · midi base
const STRING_MIDI = [40, 45, 50, 55, 59, 64];
// frets: -1 = silenciada, 0 = al aire, 1.. = traste. dots: [cuerda 0-5, traste, dedo], desde la izquierda = 6ª (grave)
const CHORDS = {
  Em:{ frets:[0,2,2,0,0,0], dots:[[1,2,2],[2,2,3]], desc:'El acorde más fácil y bonito para empezar. Suena cálido y perfecto para baladas y rock suave.', fingers:['Dedo medio → 5ª cuerda, traste 2','Dedo anular → 4ª cuerda, traste 2','El resto suena al aire'], tip:'💡 Si la 5ª cuerda no suena, tu dedo está tapando la 6ª. Levanta un poco el arco del dedo.' },
  Am:{ frets:[-1,0,2,2,1,0], dots:[[2,2,2],[3,2,3],[4,1,1]], desc:'La menor: el acorde “triste” perfecto. Base de miles de canciones con Em y G.', fingers:['Índice → 2ª cuerda, traste 1','Medio → 4ª cuerda, traste 2','Anular → 3ª cuerda, traste 2'], tip:'💡 La 6ª cuerda no se toca: apaga el sonido rozándola con el pulgar o no la rasguees.' },
  G:{ frets:[3,2,0,0,0,3], dots:[[0,3,3],[1,2,2],[5,3,4]], desc:'Sol mayor: alegre y brillante. Con Em, Am y C forma el círculo de canciones infinito.', fingers:['Medio → 5ª cuerda, traste 2','Anular → 6ª cuerda, traste 3','Meñique → 1ª cuerda, traste 3'], tip:'💡 Alternativa fácil: no pongas el meñique en la 1ª cuerda. ¡Suena casi igual para empezar!' },
  C:{ frets:[-1,3,2,0,1,0], dots:[[1,3,3],[2,2,2],[4,1,1]], desc:'Do mayor: el acorde de la fogata por excelencia. Te costará unos días… y luego será automático.', fingers:['Índice → 2ª cuerda, traste 1','Medio → 4ª cuerda, traste 2','Anular → 5ª cuerda, traste 3'], tip:'💡 Si una cuerda se apaga, suele ser el anular demasiado “plano”. Usa más la punta.' },
  D:{ frets:[-1,-1,0,2,3,2], dots:[[3,2,1],[4,3,3],[5,2,2]], desc:'Re mayor: brillante y con mucho cuerpo. Solo se tocan las 4 primeras cuerdas.', fingers:['Índice → 3ª cuerda, traste 2','Medio → 1ª cuerda, traste 2','Anular → 2ª cuerda, traste 3'], tip:'💡 Deja el pulgar “flotando” detrás del mástil: tendrás más control y menos calambres.' },
  Dm:{ frets:[-1,-1,0,2,3,1], dots:[[3,2,1],[4,3,3],[5,1,1]], desc:'Re menor: el primo “serio” del D. Ideal para baladas y tonos menores completos.', fingers:['Índice → 1ª cuerda, traste 1','Medio → 3ª cuerda, traste 2','Anular → 2ª cuerda, traste 3'], tip:'💡 El índice hace doble trabajo: traste 1 en la 1ª cuerda, cuidando de no tapar la 2ª.' },
  F:{ frets:[-1,-1,3,2,1,1], dots:[[2,3,3],[3,2,2],[4,1,1],[5,1,1]], desc:'Fa simplificado (mini-F): la versión amable para empezar. Sin cejilla, solo 4 cuerdas.', fingers:['Índice → 1ª y 2ª cuerda, traste 1','Medio → 3ª cuerda, traste 2','Anular → 4ª cuerda, traste 3'], tip:'💡 El F completo con cejilla viene en el mes 2. Este mini-F ya te abre todas las canciones del plan.' },
  A:{ frets:[-1,0,2,2,2,0], dots:[[2,2,1],[3,2,2],[4,2,3]], desc:'La mayor: tres dedos en fila. Perfecto para practicar la pisada en bloque.', fingers:['Índice → 4ª cuerda, traste 2','Medio → 3ª cuerda, traste 2','Anular → 2ª cuerda, traste 2'], tip:'💡 Prueba los 3 dedos juntos como un bloque que se mueve entre A, D y E. ¡Truco de cambio rápido!' },
  E:{ frets:[0,2,2,1,0,0], dots:[[1,2,2],[2,2,3],[3,1,1]], desc:'Mi mayor: el “hermano mayor” del Em. Solo suma el índice al primer traste.', fingers:['Índice → 3ª cuerda, traste 1','Medio → 5ª cuerda, traste 2','Anular → 4ª cuerda, traste 2'], tip:'💡 Cambiar Em ↔ E es el calentamiento clásico: 1 minuto y tus dedos ya despiertan.' },
};

// ---------- DATOS: CANCIONES ----------
const SONGS = [
  { title:'Stand By Me', artist:'Ben E. King', level:'Semana 1 · Fácil', chords:['G','Em','C','D'], pattern:'↓  ↓  ↑  ↑  ↓  ↑', tip:'La progresión de las 50s: G – Em – C – D, una vuelta por acorde. Si cambias lento, baja a 2 rasgueos por acorde.' },
  { title:'La Bamba', artist:'Tradicional · México', level:'Semana 2 · Fácil', chords:['C','F','G'], pattern:'↓ ↓ ↑  ↓ ↓ ↑  (rápido)', tip:'Solo 3 acordes en bucle. El secreto es el ritmo con energía: acentúa el primer golpe de cada compás.' },
  { title:'Riptide', artist:'Vance Joy', level:'Semana 2 · Fácil', chords:['Am','G','C'], pattern:'↓ ↓ ↑ ↑ ↓ ↑', tip:'Am – G – C – C y vuelta a empezar. Graba la progresión en el móvil y canta encima.' },
  { title:'Hallelujah', artist:'Leonard Cohen (versión fácil)', level:'Semana 3 · Medio', chords:['C','Am','F','G'], pattern:'Arpegio ↓ ↑ ↓ ↑ (suave)', tip:'En versión fácil cambia el Em por Am. Tócala con arpegios lentos: cada cuerda por separado.' },
  { title:'El Cóndor Pasa', artist:'Tradicional andina · Perú 🇵🇪', level:'Semana 4 · Medio', chords:['Em','G','Am','C'], pattern:'Arpegio andino ↓ ↑ ↓ ↑', tip:'Un orgullo tocarla en guitarra: Em – G – Am – C en arpegio suave, como una quena cantando.' },
  { title:'Love Me Do', artist:'The Beatles', level:'Semana 3 · Medio', chords:['G','C','D','Em'], pattern:'↓  ↑  ↓  ↑  ↓  ↑', tip:'Los Beatles aprendieron así: pocos acordes, mucho ritmo. G – C – G – D y a cantar.' },
];

// ---------- DATOS: PREMIOS ----------
const PRIZES = [
  { day:7, icon:'🎖️', title:'Medalla “Primeros acordes”', text:'Guía PDF con los 8 acordes esenciales + diploma digital de la Semana 1.', code:'PRIMER-DIA7' },
  { day:14, icon:'🎁', title:'Pack de 5 canciones fáciles', text:'Tablaturas + audio guía de Stand By Me, La Bamba, Riptide y dos más, paso a paso.', code:'TABS-DIA14' },
  { day:21, icon:'💿', title:'20% dto. + playlist de práctica', text:'Descuento en el curso completo “Taller del mes 2” y tu playlist para practicar con ritmo.', code:'RITMO20' },
  { day:30, icon:'🏆', title:'Certificado + clase privada', text:'Certificado “Desde Cero · 30 días” y una clase privada de 25 min para planificar tus próximos 90 días.', code:'FINALISTA30' },
];

const FAQS = [
  { q:'¿Necesito saber leer música o tener oído?', a:'No. Todo el plan usa acordes y ritmos por imitación, como aprendió casi todo el mundo. La lectura de partituras es opcional y llega mucho después, si la quieres.' },
  { q:'¿Qué guitarra compro para empezar?', a:'Una acústica (o clásica de nylon) de tamaño normal, de precio medio-básico. Lo importante: que el mástil sea cómodo y las cuerdas no estén a 1 cm de altura. Si puedes, pruébala en tienda: 5 minutos valen más que 100 reseñas.' },
  { q:'¿Me van a doler los dedos?', a:'Al principio, un poco: las yemas se están acostumbrando y en ~2 semanas salen callos. Por eso practicamos 15 minutos: suficiente para avanzar sin castigarte. Si hay dolor agudo (no solo sensibilidad), para y revisa tu postura.' },
  { q:'¿15 minutos al día de verdad alcanza?', a:'Sí, y es la evidencia práctica de los profesores: la constancia diaria vence a los atracones del domingo. Por eso el calendario premia la racha: 30 días de 15 min = 7.5 horas de práctica real, como tu primera canción completa.' },
  { q:'¿Y si un día no puedo practicar?', a:'No pasa nada: el calendario no castiga, solo premia. Marca el día siguiente y sigue. Lo que no funciona es parar una semana entera: los dedos “olvidan”. Mejor 5 minutos que cero.' },
];

const MARQUEE = ['Desde cero','15 min al día','Acordes reales','Canciones en la semana 1','Calendario con premios 🎁','Sin leer música','Guitarra acústica'];
const $ = s => document.querySelector(s);
let toastTimer;
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove('show'),3000); }

// ---------- MARQUEE ----------
$('#marqueeTrack').innerHTML = [...MARQUEE,...MARQUEE].map(m=>`<span>✦ ${m}</span>`).join('');

// ---------- AUDIO (Web Audio) ----------
let actx = null;
function audio(){
  if(!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
  if(actx.state==='suspended') actx.resume();
  return actx;
}
function pluck(midi, when=0, vel=0.5){
  const ctx = audio();
  const t = ctx.currentTime + when;
  const freq = 440 * Math.pow(2, (midi-69)/12);
  const osc = ctx.createOscillator(); osc.type='triangle'; osc.frequency.value=freq;
  const osc2 = ctx.createOscillator(); osc2.type='sine'; osc2.frequency.value=freq*2;
  const g = ctx.createGain(); const g2 = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vel, t+0.012);
  g.gain.exponentialRampToValueAtTime(0.001, t+1.1);
  g2.gain.setValueAtTime(vel*0.18, t); g2.gain.exponentialRampToValueAtTime(0.001, t+0.45);
  const filter = ctx.createBiquadFilter(); filter.type='lowpass'; filter.frequency.value=3200;
  osc.connect(g).connect(filter).connect(ctx.destination);
  osc2.connect(g2).connect(filter);
  osc.start(t); osc2.start(t); osc.stop(t+1.2); osc2.stop(t+0.6);
}
function playChord(name, strum=false){
  const ch = CHORDS[name]; if(!ch) return;
  ch.frets.forEach((fret, string)=>{
    if(fret<0) return;
    pluck(STRING_MIDI[string] + fret, strum ? string*0.07 : string*0.09, 0.5);
  });
}
let songTimers = [];
function stopAllSongs(){
  songTimers.forEach(clearTimeout); songTimers = []; clearTimeout(window._songTimer);
  document.querySelectorAll('.song .btn').forEach(b=>{ b.classList.remove('playing'); b.textContent='▶ Escuchar progresión'; });
}
function playProgression(song, btn){
  stopAllSongs();
  btn.classList.add('playing'); btn.textContent='🎵 Sonando… toca otro para cambiar';
  let delay = 0;
  song.chords.forEach((name)=>{
    songTimers.push(setTimeout(()=> playChord(name, true), delay));
    delay += 1100;
  });
  window._songTimer = setTimeout(()=>{ btn.classList.remove('playing'); btn.textContent='▶ Escuchar progresión'; }, delay+200);
}

// ---------- ACORDES: diagrama SVG ----------
function chordSVG(name){
  const ch = CHORDS[name];
  const W=220, x0=34, x1=186, y0=52, frets=4, fh=42;
  const sx = i => x0 + i*(x1-x0)/5;
  let s = '';
  // cuerdas
  for(let i=0;i<6;i++) s += `<line x1="${sx(i)}" y1="${y0}" x2="${sx(i)}" y2="${y0+frets*fh}" stroke="#8A6B4A" stroke-width="${i===0?3:2}"/>`;
  // trastes
  for(let f=0;f<=frets;f++) s += `<line x1="${x0}" y1="${y0+f*fh}" x2="${x1}" y2="${y0+f*fh}" stroke="#8A6B4A" stroke-width="${f===0?7:2}"/>`;
  // cejilla / nut label
  ch.frets.forEach((f,i)=>{
    if(f===0) s += `<circle cx="${sx(i)}" cy="${y0-18}" r="8" fill="none" stroke="#2FA84F" stroke-width="2.5"/>`;
    if(f<0) s += `<text x="${sx(i)}" y="${y0-11}" text-anchor="middle" font-size="17" font-weight="bold" fill="#C0392B">×</text>`;
  });
  // números de traste laterales
  for(let f=1;f<=frets;f++) s += `<text x="${x1+16}" y="${y0+(f-0.5)*fh+5}" font-size="13" font-weight="bold" fill="#7C6753">${f}</text>`;
  // puntos con dedo. String order in diagram: grave on LEFT. Our frets array index 0 = 6th string (grave) -> leftmost. dots use same index.
  ch.dots.forEach(([string, fret, finger])=>{
    s += `<circle cx="${sx(string)}" cy="${y0+(fret-0.5)*fh}" r="14" fill="#E8871E" stroke="#fff" stroke-width="2.5"/><text x="${sx(string)}" y="${y0+(fret-0.5)*fh+5}" text-anchor="middle" font-size="13" font-weight="bold" fill="#fff">${finger}</text>`;
  });
  // etiquetas de cuerdas abajo
  const labels=['6','5','4','3','2','1'];
  labels.forEach((l,i)=> s += `<text x="${sx(i)}" y="${y0+frets*fh+24}" text-anchor="middle" font-size="12" font-weight="bold" fill="#7C6753">${l}</text>`);
  s += `<text x="${W/2}" y="26" text-anchor="middle" font-size="21" font-weight="900" font-family="Fraunces,serif" fill="#2B1810">${name}</text>`;
  return s;
}

let currentChord = 'Em';
function selectChord(name, scroll=false){
  currentChord = name;
  const ch = CHORDS[name];
  document.querySelectorAll('.chord-btn').forEach(b=>b.classList.toggle('active', b.dataset.chord===name));
  $('#chordDiagram').innerHTML = chordSVG(name);
  $('#chordName').textContent = name;
  $('#chordDesc').textContent = ch.desc;
  $('#chordFingers').innerHTML = ch.fingers.map(f=>`<li>👆 ${f}</li>`).join('');
  $('#chordTip').textContent = ch.tip;
  if(scroll) document.getElementById('acordes').scrollIntoView({behavior:'smooth'});
}
$('#chordList').innerHTML = Object.keys(CHORDS).map(n=>`<button class="chord-btn" data-chord="${n}">${n}</button>`).join('');
$('#chordList').addEventListener('click', e=>{
  const b = e.target.closest('[data-chord]'); if(!b) return;
  selectChord(b.dataset.chord);
  playChord(b.dataset.chord, true);
});
$('#playChordBtn').addEventListener('click', ()=> playChord(currentChord, false));
$('#strumChordBtn').addEventListener('click', ()=> playChord(currentChord, true));
selectChord('Em');

// ---------- CANCIONES ----------
$('#songsGrid').innerHTML = SONGS.map((s,i)=>`
  <article class="song reveal">
    <div class="song-top"><div><h3>${s.title}</h3><p class="song-artist">${s.artist}</p></div><span class="song-level">${s.level}</span></div>
    <div class="song-progression">
      ${s.chords.map((c,ci)=>`<button class="song-chord" data-song-chord="${c}" title="Ver diagrama de ${c}">${c}</button>${ci<s.chords.length-1?'<span class="song-arrow">→</span>':''}`).join('')}
    </div>
    <p class="song-pattern">🥁 Ritmo: ${s.pattern}</p>
    <p class="song-tip">${s.tip}</p>
    <button class="btn btn-primary" data-play-song="${i}">▶ Escuchar progresión</button>
  </article>`).join('');

document.addEventListener('click', e=>{
  const sc = e.target.closest('[data-song-chord]');
  if(sc){ selectChord(sc.dataset.songChord, true); setTimeout(()=>playChord(sc.dataset.songChord, true), 450); return; }
  const pl = e.target.closest('[data-play-song]');
  if(pl){ playProgression(SONGS[+pl.dataset.playSong], pl); return; }
});

// ---------- CALENDARIO DE PREMIOS ----------
const LS_KEY = 'desdecero-guitarra-v1';
let state = { days:[], claimed:[] };
try { const saved = JSON.parse(localStorage.getItem(LS_KEY)); if(saved && Array.isArray(saved.days)) state = saved; } catch(e){}
function saveState(){ try{ localStorage.setItem(LS_KEY, JSON.stringify(state)); }catch(e){} }

function renderCalendar(){
  const grid = $('#calendarGrid');
  grid.innerHTML = Array.from({length:30}, (_,i)=>{
    const day = i+1;
    const isPrize = PRIZES.some(p=>p.day===day);
    const done = state.days.includes(day);
    return `<button class="day ${done?'done':''} ${isPrize?'prize-day':''}" data-day="${day}" aria-label="Día ${day}${isPrize?' (premio)':''}">
      ${done?'✓':day}<small>${isPrize?'🎁 Premio':''}</small></button>`;
  }).join('');

  $('#prizesGrid').innerHTML = PRIZES.map(p=>{
    const unlocked = state.claimed.includes(p.day);
    return `<article class="prize-card ${unlocked?'unlocked':''}">
      <span class="prize-icon">${p.icon}</span><h3>${p.title}</h3><p>${p.text}</p>
      <span class="prize-day-label">DÍA ${p.day} DE PRÁCTICA</span>
      <span class="prize-status">${unlocked?'🎁 Desbloqueado':'🔒 Por desbloquear'}</span></article>`;
  }).join('');

  const n = state.days.length;
  $('#calCount').textContent = `${n} / 30 días`;
  $('#calFill').style.width = (n/30*100)+'%';
  const next = PRIZES.find(p=>!state.claimed.includes(p.day));
  $('#calMsg').textContent =
    n===0 ? 'Hoy es un gran día para empezar 🌱 — toca el Día 1' :
    n>=30 ? '🏆 ¡30 DÍAS! Eres oficialmente guitarrista. Premio mayor desbloqueado.' :
    next ? `🔥 Llevas ${n} día${n===1?'':'s'}. Te faltan ${next.day-n} para el premio del Día ${next.day} ${next.icon}` :
    '🎉 ¡Todos los premios desbloqueados!';
}

function checkPrizes(){
  const n = state.days.length;
  const newly = PRIZES.find(p=>p.day===n && !state.claimed.includes(p.day));
  if(newly){
    state.claimed.push(newly.day); saveState(); renderCalendar();
    showPrize(newly);
  }
}

function showPrize(p){
  $('#prizeIcon').textContent = p.icon;
  $('#prizeTitle').textContent = p.title;
  $('#prizeText').textContent = p.text + ' Tu código de premio es:';
  $('#prizeCode').textContent = p.code;
  const modal = $('#prizeModal');
  modal.classList.add('show');
  const box = $('#confetti'); box.innerHTML='';
  const colors = ['#E8871E','#FFC107','#2FA84F','#FF6B6B','#7C4DFF','#fff'];
  for(let i=0;i<60;i++){
    const el = document.createElement('i');
    el.style.left = Math.random()*100+'%';
    el.style.background = colors[i%colors.length];
    el.style.animationDuration = (2.2+Math.random()*2)+'s';
    el.style.animationDelay = (Math.random()*0.6)+'s';
    el.style.transform = `rotate(${Math.random()*360}deg)`;
    box.appendChild(el);
  }
  playChord('G', true);
  setTimeout(()=>playChord('C', true), 350);
  setTimeout(()=>playChord('Em', true), 700);
}
function hidePrize(){ $('#prizeModal').classList.remove('show'); }
$('#closePrize').addEventListener('click', hidePrize);
$('#prizeModal').addEventListener('click', e=>{ if(e.target.id==='prizeModal') hidePrize(); });
document.addEventListener('keydown', e=>{ if(e.key==='Escape') hidePrize(); });

$('#calendarGrid').addEventListener('click', e=>{
  const d = e.target.closest('[data-day]'); if(!d) return;
  const day = +d.dataset.day;
  if(state.days.includes(day)){ state.days = state.days.filter(x=>x!==day); }
  else { state.days.push(day); state.days.sort((a,b)=>a-b); }
  saveState(); renderCalendar(); checkPrizes();
});
$('#markTodayBtn').addEventListener('click', ()=>{
  const today = Math.min(new Date().getDate(), 30);
  if(state.days.includes(today)){ toast(`El Día ${today} ya está marcado ✅ ¡sigue así!`); return; }
  state.days.push(today); state.days.sort((a,b)=>a-b);
  saveState(); renderCalendar(); checkPrizes();
  toast(`✅ Día ${today} practicado. ¡Racha en ${state.days.length}/30!`);
});
$('#simulateBtn').addEventListener('click', ()=>{
  let added = 0;
  for(let day=1; day<=30 && added<7; day++){
    if(!state.days.includes(day)){ state.days.push(day); added++; }
  }
  state.days.sort((a,b)=>a-b);
  saveState(); renderCalendar(); checkPrizes();
  if(!added) toast('Ya tienes los 30 días 🎉');
  else toast(`⏩ Semana simulada: +${added} días → ${state.days.length}/30`);
});
$('#resetCalBtn').addEventListener('click', ()=>{
  state = { days:[], claimed:[] }; saveState(); renderCalendar();
  toast('🔄 Calendario reiniciado. ¡Día 1 otra vez!');
});
renderCalendar();

// ---------- FAQ ----------
$('#accordion').innerHTML = FAQS.map(f=>`
  <div class="acc-item"><button class="acc-btn">${f.q}<span class="chev">⌄</span></button><div class="acc-body"><p>${f.a}</p></div></div>`).join('');
document.querySelectorAll('.acc-item').forEach(item=>{
  item.querySelector('.acc-btn').addEventListener('click', ()=>{
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.acc-item').forEach(x=>{ x.classList.remove('open'); x.querySelector('.acc-body').style.maxHeight=null; });
    if(!wasOpen){ item.classList.add('open'); const b=item.querySelector('.acc-body'); b.style.maxHeight=b.scrollHeight+'px'; }
  });
});

// ---------- FORMULARIO ----------
$('#joinForm').addEventListener('submit', e=>{
  e.preventDefault();
  const name = $('#fName').value.trim();
  const email = $('#fEmail').value.trim();
  const err = $('#formError'), ok = $('#formOk');
  err.textContent=''; ok.textContent='';
  if(name.length<3){ err.textContent='⚠️ Escribe tu nombre, por favor.'; return; }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){ err.textContent='⚠️ Escribe un correo válido (ej. tu@correo.com).'; return; }
  ok.textContent = `🎉 ¡Listo, ${name.split(' ')[0]}! Revisa tu bandeja: tu calendario de 30 días y la guía de acordes van en camino a ${email}.`;
  toast('🎸 Bienvenido a tu Día 1. ¡A practicar!');
  e.target.reset();
});

// ---------- MENÚ / ANIMACIONES / CONTADORES ----------
$('#menuBtn').addEventListener('click', ()=> $('#navLinks').classList.toggle('open'));
document.querySelectorAll('#navLinks a').forEach(a=>a.addEventListener('click', ()=> $('#navLinks').classList.remove('open')));

const io = new IntersectionObserver(entries=>{
  entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('visible'); io.unobserve(en.target); } });
},{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

const counterIO = new IntersectionObserver(entries=>{
  entries.forEach(en=>{
    if(!en.isIntersecting) return;
    const el = en.target, target = +el.dataset.count, dur=1300, t0=performance.now();
    (function tick(now){ const p=Math.min((now-t0)/dur,1); el.textContent=Math.round(target*p); if(p<1) requestAnimationFrame(tick); })(t0);
    counterIO.unobserve(el);
  });
},{threshold:.5});
document.querySelectorAll('[data-count]').forEach(el=>counterIO.observe(el));
