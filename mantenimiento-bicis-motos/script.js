// ---------- DATOS ----------
const DATA = {
  bici: {
    label:'Bicicleta', icon:'🚲',
    heroImg:'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1100&q=80',
    heroImg2:'https://images.unsplash.com/photo-1471506480208-91b3a4cc78be?auto=format&fit=crop&w=800&q=80',
    time:'45–60 min', save:'Ahorras S/ 80',
    meta:['⏱️ 45–60 min','💰 S/ 25 en insumos','📅 Cada 2–3 meses','🛠️ Nivel: principiante'],
    guideTitle:'Mantenimiento de bicicleta,<br />paso a paso',
    toolsTitle:'Lo que necesitas<br />para tu bicicleta',
    kitLabel:'de bicicleta',
    stepsLabel:'pasos guiados · bici',
    steps:[
      {t:'Limpieza e inspección general', time:'10 min', diff:1, tools:['🧽 Esponja y cepillo','🧴 Desengrasante','🪣 Balde con agua'], desc:'Bajo la bici en un soporte o apóyala. Lava cuadro, ruedas y transmisión con agua y desengrasante. Mientras limpias, revisa: ¿hay fisuras en el cuadro? ¿Rayos sueltos? ¿Plásticos rotos? Anota todo lo que veas.', tip:'💡 Si la cadena está negra y seca, es señal de que faltó lubricación la vez anterior.'},
      {t:'Frenos: pastillas y ajuste', time:'10 min', diff:2, tools:['🔧 Llave Allen 5 mm','🧰 Destornillador'], desc:'Gira la rueda: no debe rozar las pastillas. Si roza, afloja el cable con la Allen y tensa hasta que frene bien con recorrido corto de la maneta. Revisa el grosor de las pastillas: si quedan menos de 1 mm, cámbialas.', tip:'🛑 Prueba siempre a paso lento en recta. Nunca estrenes frenos en una bajada.'},
      {t:'Cadena: limpieza y lubricación', time:'10 min', diff:1, tools:['⛓️ Desengrasante','🪥 Cepillo viejo','🛢️ Lubricante para cadena'], desc:'Pasa el cepillo con desengrasante por cada eslabón girando los pedales hacia atrás. Seca bien y aplica 1 gota de lubricante en el interior de cada eslabón. Deja absorber 5 minutos y retira el exceso con un trapo: el exceso solo atrae tierra.', tip:'💡 Cadena seca = desgaste rápido de plato y piñones. Lubrica cada 150–200 km.'},
      {t:'Cambios: ajuste de desviadores', time:'10 min', diff:3, tools:['🔧 Allen 5 mm','🧰 Destornillador Phillips'], desc:'Cambia a todos los piñones. Si la cadena se cae o “salta”, ajusta la tensión del cable del desviador trasero (tornillo del puño del cambio) de cuarto de vuelta en cuarto de vuelta. Un clic por palanca debe mover la cadena un piñón exacto.', tip:'⚙️ Si duda entre dos piñones, es tensión de cable: un cuarto de vuelta lo resuelve casi siempre.'},
      {t:'Llantas: presión y estado', time:'5 min', diff:1, tools:['🎈 Inflador con manómetro','🤏 La regla del pulgar (no!)'], desc:'Infla según el flanco de la llanta (ej. 40–65 PSI en ruta, 30–50 PSI en montaña). Revisa pinchazos con la mano por el interior y busca cortes, clavos o alambres incrustados antes de inflar.', tip:'🛞 Baja presión = pinchazos seguros. La presión correcta está escrita en el costado de la llanta.'},
      {t:'Ruedas: centrado y ejes', time:'5 min', diff:2, tools:['🔧 Llaves Allen','🧰 Conos / llave 15 mm'], desc:'Levanta cada rueda y hazla girar: si oscila más de 2–3 mm, un rayo está flojo (ajusta de cuarto de vuelta). Toma el eje con las manos y muévelo lateralmente: no debe tener juego. Si lo tiene, aprieta los conos con cuidado.', tip:'💡 Un “clac” al pedalear suele ser eje de pedalera o de rueda sueltos, no la cadena.'},
      {t:'Tornillería y puntos de desgaste', time:'5 min', diff:2, tools:['🗝️ Juego de Allen','🧴 Grasa multiuso'], desc:'Revisa todos los tornillos: stem, asiento, portabotellas, pinzas de freno. Aprieta con firmeza, sin exagerar. Echa una pizca de grasa donde pueda entrar agua (ejes, cables). Cambia cubiertas gastadas y patillas de cambio torcidas.', tip:'🔩 Tornillo que se afloja dos veces seguidas: usa fijador de roscas azul, no más fuerza.'},
      {t:'Prueba final y ajuste fino', time:'5 min', diff:1, tools:['🚲 ¡Tu bici!','📝 Checklist (esta guía)'], desc:'Sal a rodar 5 minutos en zona plana y segura: frena, cambia marchas, sube y baja cadencia. Escucha ruidos raros. Vuelve, ajusta lo que falte y ¡listo! Anota la fecha para el próximo servicio en 2–3 meses.', tip:'🎉 Marca este paso como completado aquí arriba y guarda la guía para la próxima vez.'},
    ],
    tools:[
      {icon:'🗝️',name:'Juego de llaves Allen (2–8 mm)',desc:'La herramienta #1 de la bici: frenos, stem, asiento, desviadores.',price:'S/ 25–45',lvl:'esencial'},
      {icon:'🧰',name:'Destornilladores Phillips y planos',desc:'Para tensores de cable, sensores y tapas del cambio.',price:'S/ 15–30',lvl:'esencial'},
      {icon:'🎈',name:'Inflador con manómetro',desc:'Presión exacta en PSI/bar. Piezas válvula Presta y Schrader.',price:'S/ 35–70',lvl:'esencial'},
      {icon:'🛢️',name:'Lubricante para cadena',desc:'Seco para polvo, húmedo para lluvia. 100 ml dura meses.',price:'S/ 18–35',lvl:'esencial'},
      {icon:'🧴',name:'Desengrasante + cepillos',desc:'Limpia cadena, plato y piñones sin dañar la pintura.',price:'S/ 15–25',lvl:'esencial'},
      {icon:'🩹',name:'Kit de parches y palancas',desc:'Parche, pegamento, 2 palancas y una cámara de repuesto.',price:'S/ 12–20',lvl:'esencial'},
      {icon:'⛓️',name:'Corta-cadena / tronchacadenas',desc:'Para acortar o abrir la cadena al cambiarla o repararla.',price:'S/ 30–55',lvl:'recomendado'},
      {icon:'🌀',name:'Extractor de casete',desc:'Para desmontar piñones traseros y limpiarlos a fondo.',price:'S/ 25–45',lvl:'recomendado'},
      {icon:'🧴',name:'Grasa multiuso y fijador azul',desc:'Grasa para ejes y pedales; fijador para tornillos rebeldes.',price:'S/ 15–25',lvl:'recomendado'},
      {icon:'🔧',name:'Llave dinamométrica (torque)',desc:'Aprieta a los Nm exactos en carbono y aluminio. Evita roturas.',price:'S/ 120–220',lvl:'recomendado'},
      {icon:'🧼',name:'Soporte de reparación',desc:'Sostiene la bici a la altura de trabajo. Comodidad total.',price:'S/ 150–300',lvl:'recomendado'},
      {icon:'📏',name:'Medidor de desgaste de cadena',desc:'Dice cuándo cambiar la cadena (0.5% / 0.75%) y salva tus piñones.',price:'S/ 20–40',lvl:'recomendado'},
    ],
    freq:[
      {icon:'⛓️',when:'Cada 150–200 km',what:'Lubricación de cadena',desc:'Solo aplicar lubricante y limpiar el exceso. 5 minutos, máxima diferencia.'},
      {icon:'🛞',when:'Cada semana',what:'Presión de llantas',desc:'Revisa con manómetro. Una llanta baja arruina el paseo y pincha fácil.'},
      {icon:'🛑',when:'Cada mes',what:'Frenos, cambios y tornillos',desc:'Pastillas, tensión de cables y apriete general. 15 minutos bien invertidos.'},
      {icon:'🔧',when:'Cada 2–3 meses',what:'Servicio completo',desc:'Toda esta guía: limpieza profunda, ejes, ruedas y prueba final. O 500 km.'},
      {icon:'🩹',when:'Al instante',what:'Pinchazo o corte',desc:'No esperes: parcha o cambia la cámara antes de que el daño crezca.'},
      {icon:'⛓️',when:'Cada ~2,000 km',what:'Cadena nueva',desc:'Mídela: a 0.75% de desgaste, cámbiala o se comerá plato y piñones.'},
    ],
    faqs:[
      {q:'¿Necesito un soporte de taller para empezar?', a:'No. Apoya la bici contra una pared o sobre un soporte sencillo y trabaja por partes. El soporte de taller es comodidad, no requisito: empieza con el kit esencial y cómpralo cuando lo necesites.'},
      {q:'¿Cada cuánto cambio la cadena de la bici?', a:'Aproximadamente cada 1,500–2,500 km según uso y limpieza, o cuando el medidor marque 0.75% de desgaste. Una cadena gastada destruye plato y piñones: sale mucho más cara.'},
      {q:'¿Puedo lavar la bici con la manguera?', a:'Sí, con chorro suave y nunca directo a los rodamientos, frenos de disco ni eje de pedalera. Seca y lubrica la cadena justo después del lavado.'},
      {q:'Mi bici hace ruido al pedalear, ¿qué reviso?', a:'En orden: cadena seca o sucia, tornillos sueltos, eje de pedalera con juego, pedales flojos y asiento. El 80% de los ruidos desaparecen con limpieza, lubricación y apriete.'},
    ],
  },
  moto: {
    label:'Motocicleta', icon:'🏍️',
    heroImg:'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1100&q=80',
    heroImg2:'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80',
    time:'60–90 min', save:'Ahorras S/ 200',
    meta:['⏱️ 60–90 min','💰 S/ 90 en insumos','📅 Cada 3 meses','🛠️ Nivel: intermedio'],
    guideTitle:'Mantenimiento de moto,<br />paso a paso',
    toolsTitle:'Lo que necesitas<br />para tu moto',
    kitLabel:'de moto',
    stepsLabel:'pasos guiados · moto',
    steps:[
      {t:'Seguridad y preparación', time:'5 min', diff:1, tools:['🧤 Guantes','🥽 Lentes','🏍️ Caballete central/delantero'], desc:'Motor totalmente frío, moto en caballete sobre superficie plana, llave fuera del contacto. Si vas a medir con multímetro, tenlo a la mano. Ten bolsa para tornillos: no los pierdas.', tip:'⚠️ Nunca trabajes bajo una moto sostenida solo con el gato. Usa caballete siempre.'},
      {t:'Cambio de aceite y filtro', time:'20 min', diff:2, tools:['🛢️ Aceite según manual','🔩 Llave del tapón','🕳️ Embudo + recipiente','🌀 Filtro nuevo (si lleva)'], desc:'Ubica el tapón de drenaje bajo el motor, pon el recipiente y desenrosca: saldrá con fuerza al principio. Deja drenar 10 min en caliente tibio. Cambia la arandela, pon el tapón con torque suave, echa la medida exacta del manual por el embudo y revisa el nivel por la mirilla.', tip:'♻️ El aceite usado se entrega en puntos de reciclaje. Jamás al desagüe ni a la tierra.'},
      {t:'Filtro de aire y bujía', time:'10 min', diff:2, tools:['🪛 Destornillador','🔑 Llave de bujía','🧹 Aire comprimido / cepillo'], desc:'Abre la caja del filtro: si está negro de polvo, lávalo (si es lavable) o cámbialo. La bujía: sácala con la llave, revisa el color del electrodo (café = bien, negro = exceso de combustible, blanco = mezcla pobre) y calibra la luz según manual.', tip:'🔥 Una bujía en mal estado falla el arranque antes que la batería. Revísala cada servicio.'},
      {t:'Cadena: limpieza, tensión y engrase', time:'15 min', diff:2, tools:['⛓️ Limpiador de cadena','🛢️ Grasa/lubricante de cadena','📏 Cinta métrica'], desc:'Limpia con cepillo y limpiador girando la rueda trasera en neutro. Mide la holgura en el punto medio: normalmente 25–35 mm (según manual). Ajusta con los tensores por igual en ambos lados y engrasa eslabón por eslabón. Al final, alinea la rueda con las marcas del basculante.', tip:'⛓️ Cadena muy tensa rompe rodamientos; muy suelta, se sale en marcha. Mídela, no la “eches un ojo”.'},
      {t:'Frenos: pastillas, líquido y disco', time:'15 min', diff:3, tools:['🛢️ Líquido DOT 4','🧰 Llave Allen','🩸 Kit de purga (opcional)'], desc:'Revisa el grosor de las pastillas (mira la ranura de desgaste) y que el disco no tenga surcos profundos. Nivel del depósito de líquido entre MIN y MAX; líquido oscuro o con más de 2 años = cambiarlo y purgar el circuito hasta que salga limpio y sin burbujas.', tip:'🛑 El líquido de frenos absorbe agua con el tiempo: viejo = freno esponjoso y peligroso.'},
      {t:'Llantas y presión', time:'10 min', diff:1, tools:['🎈 Calibrador de presión','📏 Medidor de profundidad'], desc:'Infla en frío a la presión del manual o de la etiqueta del basculante (delantera ≠ trasera). Revisa la profundidad del dibujo: si llega a los testigos de desgaste, toca cambiar. Busca clavos, cortes y grietas laterales.', tip:'🛞 Neumáticos con 5+ años se endurecen aunque se vean bien: revisa la fecha en el flanco.'},
      {t:'Batería, luces y niveles', time:'10 min', diff:2, tools:['🔋 Multímetro','🧴 Agua destilada (si aplica)','💡 Focos de repuesto'], desc:'Con el motor apagado la batería debe marcar ~12.6 V; encendida, 13.5–14.5 V. Limpia terminales y aprieta. Revisa todas las luces, intermitentes y bocina. Completa refrigerante (nunca abras la tapa en caliente), líquido de frenos y nivel de combustible.', tip:'🔌 Menos de 12.4 V apagada = batería en las últimas. Cárgala o cámbiala antes de quedarte tirado.'},
      {t:'Prueba final y registro', time:'10 min', diff:1, tools:['🏍️ ¡Tu moto!','📝 Libreta / app de registro'], desc:'Arranca, escucha ralentí parejo sin humo raro, prueba frenos y cambios dando una vuelta corta en zona segura. Busca fugas mirando el piso. Anota fecha, km, aceite usado y qué cambiaste: tu próximo servicio ya tiene fecha.', tip:'🎉 Completado = moto segura por 3 meses o 2,500 km. Marca el paso aquí arriba.'},
    ],
    tools:[
      {icon:'🔩',name:'Juego de dados y llaves mixtas',desc:'Milimétricos 8–19 mm: tapón de aceite, ejes, tensores y más.',price:'S/ 80–160',lvl:'esencial'},
      {icon:'🗝️',name:'Llaves Allen y Torx',desc:'Cubiertas, carenados, pinzas de freno y tapas del motor.',price:'S/ 35–70',lvl:'esencial'},
      {icon:'🛢️',name:'Aceite + filtro según tu moto',desc:'El grado exacto del manual (ej. 10W-40). No escatimes aquí.',price:'S/ 45–90',lvl:'esencial'},
      {icon:'🎈',name:'Calibrador de presión',desc:'Digital o analógico. Llantas frías, presión exacta.',price:'S/ 25–60',lvl:'esencial'},
      {icon:'🏍️',name:'Caballete central / elevador',desc:'Levanta la moto segura para cadena, llantas y aceite.',price:'S/ 90–250',lvl:'esencial'},
      {icon:'⛓️',name:'Limpiador y grasa para cadena',desc:'Lubricante específico (con o sin orings). Nunca WD-40 como lubricante final.',price:'S/ 35–60',lvl:'esencial'},
      {icon:'🔑',name:'Llave de bujía + calibrador',desc:'Extrae la bujía y mide/regula la luz del electrodo.',price:'S/ 20–40',lvl:'esencial'},
      {icon:'🔋',name:'Multímetro automotriz',desc:'Voltaje de batería y carga. Diagnóstico básico en 1 minuto.',price:'S/ 35–80',lvl:'recomendado'},
      {icon:'🔧',name:'Torquímetro 1/4" y 3/8"',desc:'Aprieta tapón de aceite, ejes y culata a los Nm del manual.',price:'S/ 180–350',lvl:'recomendado'},
      {icon:'🕳️',name:'Embudo, recipiente y bandeja',desc:'Aceite sin derrames y tornillos sin perder.',price:'S/ 20–45',lvl:'recomendado'},
      {icon:'💉',name:'Kit de purga de frenos',desc:'Manguera, válvula y recipiente para cambiar el líquido DOT.',price:'S/ 40–80',lvl:'recomendado'},
      {icon:'🧴',name:'Limpiador de frenos en spray',desc:'Desengrasa disco y pinzas sin contaminar pastillas.',price:'S/ 20–35',lvl:'recomendado'},
    ],
    freq:[
      {icon:'🛢️',when:'Cada 2,000–3,000 km',what:'Cambio de aceite y filtro',desc:'O cada 3 meses, lo que ocurra primero. Es el corazón del motor.'},
      {icon:'⛓️',when:'Cada 500 km',what:'Cadena: limpiar, tensar, engrasar',desc:'Y siempre después de mojarse o andar con polvo.'},
      {icon:'🛞',when:'Cada semana',what:'Presión de llantas',desc:'En frío, antes de salir. Salva agarre, consumo y tu seguridad.'},
      {icon:'🛑',when:'Cada mes',what:'Frenos y niveles',desc:'Pastillas, líquido, refrigerante y batería: chequeo visual de 10 min.'},
      {icon:'🔧',when:'Cada 3 meses',what:'Servicio completo',desc:'Toda esta guía. O al cumplir los km de aceite, lo primero que pase.'},
      {icon:'🔥',when:'Cada 8,000 km',what:'Bujía y filtro de aire',desc:'Según manual: bujía de iridio dura más; la estándar, menos.'},
    ],
    faqs:[
      {q:'¿Cada cuánto cambio el aceite de mi moto?', a:'Cada 2,000–3,000 km o 3 meses, lo que ocurra primero (algunas sintéticas llegan a 5,000 km según el manual). El aceite viejo pierde viscosidad y deja pasar metal: el motor lo paga caro.'},
      {q:'¿Qué pasa si me paso de aceite?', a:'Exceso de presión, fugas por retenes y consumo irregular. Siempre mide por la mirilla/varilla con la moto recta y en frío o según indique el manual, y ajusta por arriba del máximo con una jeringa.'},
      {q:'¿Puedo usar aceite de carro en mi moto?', a:'Solo si cumple la norma JASO MA/MA2 y la viscosidad del manual. Muchos aceites de carro tienen modificadores que deslizan el embrague. Ante la duda, usa aceite específico para moto.'},
      {q:'La cadena suena o se sale, ¿la cambio o la ajusto?', a:'Primero mide holgura (25–35 mm típico) y estado: eslabones duros, óxido o estiramiento = cambio. Una cadena suelta se ajusta; una gastada se cambia con su kit de arrastre (plato y piñón).'},
    ],
  },
};

const MARQUEE = ['Limpieza','Frenos','Cadena','Llantas','Aceite','Bujía','Batería','Herramientas','Ahorra en el taller','Rodada segura'];
const $ = s => document.querySelector(s);
const diffDots = n => '●'.repeat(n) + '<span style="opacity:.25">' + '●'.repeat(3-n) + '</span>';

let vehicle = 'bici';
const doneSteps = { bici:new Set(), moto:new Set() };
const ownedTools = { bici:new Set(), moto:new Set() };
let toastTimer;
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove('show'),2800); }

// ---------- MARQUEE ----------
$('#marqueeTrack').innerHTML = [...MARQUEE,...MARQUEE].map(m=>`<span>✦ ${m}</span>`).join('');

// ---------- RENDER POR VEHÍCULO ----------
function renderVehicle(){
  const d = DATA[vehicle];
  $('#guideEyebrow').textContent = `${d.icon} Guía · ${d.label}`;
  $('#guideTitle').innerHTML = d.guideTitle;
  $('#toolsTitle').innerHTML = d.toolsTitle;
  $('#kitVehicleLabel').textContent = d.kitLabel;
  $('#freqEyebrow').textContent = `📅 Calendario · ${d.label}`;
  $('#freqTitle').innerHTML = vehicle==='bici' ? '¿Cada cuánto<br />cuidar tu bici?' : '¿Cada cuánto<br />cuidar tu moto?';
  // 📷 IMÁGENES según el vehículo elegido (principal, secundaria y banner de la guía)
  const setImg = (sel, src, alt) => {
    const img = $(sel); if(!img) return;
    img.style.display = '';
    if(img.dataset.vehicle !== vehicle){ img.src = src; img.dataset.vehicle = vehicle; }
    img.alt = alt;
  };
  setImg('#heroImg', d.heroImg, vehicle==='bici' ? 'Bicicleta lista para mantenimiento' : 'Motocicleta lista para mantenimiento');
  setImg('#heroImg2', d.heroImg2, vehicle==='bici' ? 'Bicicleta en el taller' : 'Motocicleta en el taller');
  setImg('#guideImg', d.heroImg2, vehicle==='bici' ? 'Bicicleta: guía visual de mantenimiento' : 'Motocicleta: guía visual de mantenimiento');
  $('#heroImgEmoji').textContent = d.icon;
  $('#heroImg2Emoji').textContent = d.icon;
  $('#guideImgEmoji').textContent = d.icon;
  $('#vehicleChip').innerHTML = `${d.icon} Viendo: <strong>${d.label}</strong> · toca una foto ↓ para cambiar`;
  $('#guideImgLabel').textContent = `${d.icon} Guía visual · ${d.label}`;
  // Sincronizar botones superiores y miniaturas de fotos
  document.querySelectorAll('.v-btn').forEach(b=>b.classList.toggle('active', b.dataset.vehicle===vehicle));
  document.querySelectorAll('[data-vehicle-thumb]').forEach(b=>b.classList.toggle('active', b.dataset.vehicleThumb===vehicle));
  $('#fc1Icon').textContent = '⏱️';
  $('#fc1Title').textContent = d.time;
  $('#fc2Title').textContent = d.save;
  $('#statStepsLabel').textContent = d.stepsLabel;
  document.querySelectorAll('[data-count]').forEach((el,i)=>{ el.dataset.count = [d.steps.length,14,2,100][i]; el.textContent = el.dataset.count; });
  $('#heroMeta').innerHTML = d.meta.map(m=>`<span>${m}</span>`).join('');

  // Pasos
  $('#stepsGrid').innerHTML = d.steps.map((s,i)=>`
    <article class="step ${doneSteps[vehicle].has(i)?'done':''}" data-step="${i}">
      <div class="step-num">${doneSteps[vehicle].has(i)?'✓':i+1}</div>
      <div>
        <h3>${s.t}</h3>
        <p>${s.desc}</p>
        <div class="step-meta">
          <span class="chip">Dificultad <span class="difficulty">${diffDots(s.diff)}</span></span>
          ${s.tools.map(t=>`<span class="chip tool">🧰 ${t.replace(/^[^\wÁÉÍÓÚñÑ]+/,'')}</span>`).join('')}
        </div>
        <p class="step-tip">${s.tip}</p>
      </div>
      <div class="step-side">
        <span class="step-time">⏱️ ${s.time}</span>
        <button class="check-btn" data-check="${i}">${doneSteps[vehicle].has(i)?'✓ Completado':'Marcar listo'}</button>
      </div>
    </article>`).join('');

  // Herramientas
  $('#toolsGrid').innerHTML = d.tools.map((t,i)=>`
    <label class="tool-card ${ownedTools[vehicle].has(i)?'owned':''}">
      <div class="tool-top"><span class="tool-icon">${t.icon}</span><span class="tool-badge badge-${t.lvl}">${t.lvl==='esencial'?'⭐ Esencial':'Recomendado'}</span></div>
      <h3>${t.name}</h3><p>${t.desc}</p>
      <div class="tool-foot"><span class="tool-price">${t.price}</span>
      <span class="tool-check"><input type="checkbox" data-tool="${i}" ${ownedTools[vehicle].has(i)?'checked':''} /> Lo tengo</span></div>
    </label>`).join('');

  // Frecuencia
  $('#freqGrid').innerHTML = d.freq.map(f=>`
    <article class="freq-card reveal visible"><div class="icon">${f.icon}</div>
      <span class="freq-when">${f.when}</span><h3>${f.what}</h3><p>${f.desc}</p></article>`).join('');

  // FAQ
  $('#accordion').innerHTML = d.faqs.map(f=>`
    <div class="acc-item"><button class="acc-btn">${f.q}<span class="chev">⌄</span></button><div class="acc-body"><p>${f.a}</p></div></div>`).join('');
  document.querySelectorAll('.acc-item').forEach(item=>{
    item.querySelector('.acc-btn').addEventListener('click', ()=>{
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.acc-item').forEach(x=>{ x.classList.remove('open'); x.querySelector('.acc-body').style.maxHeight=null; });
      if(!wasOpen){ item.classList.add('open'); const b=item.querySelector('.acc-body'); b.style.maxHeight=b.scrollHeight+'px'; }
    });
  });

  updateProgress(); updateKit();
}

function updateProgress(){
  const total = DATA[vehicle].steps.length;
  const done = doneSteps[vehicle].size;
  const pct = Math.round(done/total*100);
  $('#progressText').textContent = `${done} / ${total} pasos`;
  $('#progressFill').style.width = pct+'%';
  const msgs = {0:'¡A calentar las manos! 🔧',25:'Buen arranque, sigue así 💪',50:'¡Ya vas a la mitad! 🏁',75:'Casi, casi… ¡no aflojes! 🔥',100:'🎉 ¡Mantenimiento completo! A rodar seguro.'};
  $('#progressMsg').textContent = pct===100 ? msgs[100] : msgs[Math.floor(pct/25)*25];
  if(pct===100) toast(`🎉 ¡Mantenimiento de ${DATA[vehicle].label.toLowerCase()} completado!`);
}

function updateKit(){
  const essentials = DATA[vehicle].tools.map((t,i)=>t.lvl==='esencial'?i:-1).filter(i=>i>=0);
  const owned = essentials.filter(i=>ownedTools[vehicle].has(i)).length;
  const pct = Math.round(owned/essentials.length*100);
  $('#kitFill').style.width = pct+'%';
  $('#kitPct').textContent = pct+'%';
  if(pct===100) toast('🧰 ¡Kit esencial completo! Ya puedes hacer el 90% en casa.');
}

// Interacciones pasos y herramientas
document.addEventListener('click', e=>{
  const chk = e.target.closest('[data-check]');
  if(chk){
    const i = +chk.dataset.check;
    doneSteps[vehicle].has(i) ? doneSteps[vehicle].delete(i) : doneSteps[vehicle].add(i);
    renderVehicle(); return;
  }
});
document.addEventListener('change', e=>{
  const tool = e.target.closest('[data-tool]');
  if(tool){
    const i = +tool.dataset.tool;
    tool.checked ? ownedTools[vehicle].add(i) : ownedTools[vehicle].delete(i);
    tool.closest('.tool-card').classList.toggle('owned', tool.checked);
    updateKit();
  }
});

// Selector de vehículo: botones superiores Y miniaturas de fotos cambian todo (imágenes incluidas)
function setVehicle(v){
  if(v===vehicle || !DATA[v]) return;
  vehicle = v;
  $('#cVehicle').value = vehicle;
  renderVehicle();
  toast(`${DATA[vehicle].icon} Guía de ${DATA[vehicle].label} cargada · fotos actualizadas 📷`);
}
document.querySelectorAll('.v-btn').forEach(btn=> btn.addEventListener('click', ()=> setVehicle(btn.dataset.vehicle)));
document.querySelectorAll('[data-vehicle-thumb]').forEach(btn=> btn.addEventListener('click', ()=> setVehicle(btn.dataset.vehicleThumb)));

// ---------- CALCULADORA ----------
$('#calcForm').addEventListener('submit', e=>{
  e.preventDefault();
  const v = $('#cVehicle').value;
  const days = +$('#cWhen').value;
  const kmMonth = +$('#cUse').value;
  const kmSince = Math.round(kmMonth * days / 30);
  const limitDays = v==='bici' ? 90 : 90;
  const limitKm = v==='bici' ? 500 : 2500;
  const box = $('#calcResult');
  let cls, title, body;
  if(days===999 || kmSince > limitKm*1.8 || days > 270){
    cls='bad'; title='🔴 ¡Toca ya, este fin de semana!'; body = `Han pasado aprox. <strong>${days===999?'muchos meses':days+' días'}</strong> (~${kmSince.toLocaleString('es-PE')} km). Haz el servicio completo de la guía antes de seguir rodando: frenos, cadena/lubricación y niveles no esperan.`;
  } else if(days > limitDays*0.7 || kmSince > limitKm*0.7){
    cls='warn'; title='🟡 Estás cerca del límite'; body = `Último servicio hace <strong>${days} días</strong> (~${kmSince.toLocaleString('es-PE')} km). Programa tu mantenimiento en los próximos 2–3 fines de semana para no pasarte.`;
  } else {
    cls='ok'; title='🟢 Estás al día'; body = `Último servicio hace <strong>${days} días</strong> (~${kmSince.toLocaleString('es-PE')} km). Sigue rodando tranquilo y repite el chequeo antes de ${v==='bici'?'los 3 meses / 500 km':'los 3 meses / 2,500 km'}.`;
  }
  box.className='calc-result show '+cls;
  box.innerHTML = `<strong>${title}</strong><br />${body}`;
});

// ---------- FORMULARIO CURSO ----------
$('#courseForm').addEventListener('submit', e=>{
  e.preventDefault();
  const name = $('#fName').value.trim();
  const phone = $('#fPhone').value.replace(/\D/g,'');
  const err = $('#formError'), ok = $('#formOk');
  err.textContent=''; ok.textContent='';
  if(name.length<3){ err.textContent='⚠️ Escribe tu nombre completo.'; return; }
  if(phone.length<9){ err.textContent='⚠️ Escribe un celular válido de 9 dígitos.'; return; }
  ok.textContent = `✅ ¡Gracias, ${name.split(' ')[0]}! Te escribiremos al ${$('#fPhone').value.trim()} para coordinar tu clase.`;
  toast('🎓 Cupo apartado. ¡Nos vemos en el taller!');
  e.target.reset();
});

// ---------- MODAL / MENÚ / WHATSAPP ----------
function hideModal(){ $('#successModal').classList.remove('show'); }
$('#closeModal').addEventListener('click', hideModal);
$('#successModal').addEventListener('click', e=>{ if(e.target.id==='successModal') hideModal(); });
document.addEventListener('keydown', e=>{ if(e.key==='Escape') hideModal(); });
$('#menuBtn').addEventListener('click', ()=> $('#navLinks').classList.toggle('open'));
document.querySelectorAll('#navLinks a').forEach(a=>a.addEventListener('click', ()=> $('#navLinks').classList.remove('open')));
$('#whatsappFloat').addEventListener('click', ()=> window.open('https://wa.me/51987654321?text=Hola%2C%20quiero%20aprender%20mantenimiento%20de%20bici%20y%20moto','_blank'));

// ---------- ANIMACIONES ----------
const io = new IntersectionObserver(entries=>{
  entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('visible'); io.unobserve(en.target); } });
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

renderVehicle();
