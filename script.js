// ---------- DATOS ----------
const PRODUCTS = [
  { id:1, name:'Lúcuma Premium', cat:'premium', tag:'Más vendido', origin:'📍 Lúcuma de la costa · Ica', desc:'La fruta emblemática del Perú: dulce, cremosa y con notas a caramelo natural. Nuestra estrella premium.', price:12.50, old:15.00, img:'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80', emoji:'🍮', nutrition:['145 kcal','6g proteína','Probióticos'] },
  { id:2, name:'Maracuyá Tropical', cat:'frutas', tag:'Refrescante', origin:'📍 Maracuyá · Norte del Perú', desc:'Ácido, dulce y vibrante. Perfecto para días de calor y para mezclar con granola o avena.', price:9.90, old:null, img:'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80', emoji:'🌺', nutrition:['120 kcal','5g proteína','Vit. C'] },
  { id:3, name:'Fresa Salvaje', cat:'clasicos', tag:'Clásico', origin:'📍 Fresas · Valle de Arequipa', desc:'El clásico de siempre, elevado: fresas reales, sin colorantes ni sabores artificiales.', price:9.90, old:11.50, img:'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=800&q=80', emoji:'🍓', nutrition:['130 kcal','5g proteína','Sin azúcar añadida'] },
  { id:4, name:'Mango Kent', cat:'frutas', tag:'Edición verano', origin:'📍 Mango Kent · Piura', desc:'Medianamente dulce, jugoso y aromático. Solo en temporada: de diciembre a marzo.', price:11.90, old:null, img:'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=800&q=80', emoji:'🥭', nutrition:['138 kcal','5g proteína','Vit. A'] },
  { id:5, name:'Camu Camu', cat:'premium', tag:'Amazonía', origin:'📍 Camu camu · Loreto', desc:'60 veces más vitamina C que la naranja. El superalimento amazónico en tu vaso, con miel de abeja.', price:13.50, old:16.00, img:'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?auto=format&fit=crop&w=800&q=80', emoji:'🌿', nutrition:['115 kcal','Vit. C x60','Antioxidantes'] },
  { id:6, name:'Aguaymanto Andino', cat:'frutas', tag:'Andino', origin:'📍 Aguaymanto · Valle del Colca', desc:'Dorado, ácido y dulce a la vez. Cosechado en los valles de Caylloma, a 3,600 m de altura.', price:10.90, old:null, img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80', emoji:'💛', nutrition:['125 kcal','Vit. B','Fibra natural'] },
];

const TESTIMONIALS = [
  { text:'“El de lúcuma sabe a infancia. Cremoso, con fruta real, nada que ver con los yogures industriales del súper. Ya van 8 meses de suscripción familiar.”', name:'Juana Delgado', city:'Arequipa · Cliente desde 2024', initials:'JD' },
  { text:'“Entreno a las 6 a. m. y el Camu Camu es mi ritual. Me mantiene lleno, sabe riquísimo y sé exactamente de dónde viene la leche. De Chivay, de mi tierra.”', name:'Marco Rojas', city:'Chivay · Corredor', initials:'MR' },
  { text:'“Mis hijos pelean por el de mango. Se lo mando en la lonchera y vuelve el vaso vacío. Natural, rico y entrega siempre puntual. ¡100% recomendado!”', name:'Carmen Paredes', city:'Lima · Mamá de dos', initials:'CP' },
  { text:'“Probé de todo en Lima y nada iguala esto. Cuando visito Arequipa siempre traigo una caja. Ahora lo pido por suscripción y llega perfecto.”', name:'Luis Vega', city:'Miraflores, Lima', initials:'LV' },
];

const FAQS = [
  { q:'¿Dónde entregan y cuánto cuesta el envío?', a:'Entregamos en Chivay, Arequipa, Cusco y Lima con cadena de frío garantizada. El envío cuesta S/ 6.00 y es gratis en pedidos desde S/ 35 en Arequipa, o siempre gratis con el Plan Familiar y Andino Pro.' },
  { q:'¿El yogur es natural o tiene azúcar añadida?', a:'Usamos solo un toque de miel de abeja peruana y el dulzor propio de la fruta. Sin azúcar refinada, sin conservantes, sin colorantes ni esencias artificiales. Mira la etiqueta: solo conocerás 4 ingredientes.' },
  { q:'¿Cuánto dura refrigerado?', a:'Nuestro yogur dura 10 días refrigerado (0–4 °C) desde su elaboración, porque no tiene conservantes. Siempre lo producimos el día anterior a tu entrega: llega fresco, fresco.' },
  { q:'¿Puedo cancelar mi suscripción cuando quiera?', a:'Sí, sin permanencia ni penalidades. Puedes pausarla, cambiar sabores o cancelarla desde WhatsApp en menos de un minuto. Tú mandas.' },
  { q:'¿Hacen pedidos al por mayor para negocios?', a:'¡Claro! Cafeterías, restaurantes, gimnasios y bodegas de Arequipa y Lima ya revenden ANDINA. Escríbenos al WhatsApp corporativo +51 987 654 321 y te enviamos la tabla mayorista.' },
];

const MARQUEE = ['Lúcuma Premium','Maracuyá','Camu Camu','Mango Kent','Aguaymanto','Fresa Salvaje','Hecho en Chivay','100% Natural','Sin conservantes'];

// ---------- HELPERS ----------
const $ = s => document.querySelector(s);
const money = n => 'S/ ' + n.toFixed(2);
let toastTimer;
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove('show'),2600); }

// ---------- MARQUEE ----------
$('#marqueeTrack').innerHTML = [...MARQUEE,...MARQUEE].map(m=>`<span>✦ ${m}</span>`).join('');

// ---------- PRODUCTOS ----------
function renderProducts(filter='todos'){
  const grid = $('#productsGrid');
  const list = PRODUCTS.filter(p => filter==='todos' || p.cat===filter);
  grid.innerHTML = list.map(p=>`
    <article class="product">
      <div class="product-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.style.display='none'" />
        <span class="product-tag">${p.tag}</span>
      </div>
      <div class="product-body">
        <h3>${p.emoji} ${p.name}</h3>
        <span class="origin">${p.origin}</span>
        <p>${p.desc}</p>
        <div class="nutrition">${p.nutrition.map(n=>`<span>${n}</span>`).join('')}</div>
        <div class="product-foot">
          <div class="price-now">${p.old?`<span class="old">${money(p.old)}</span> `:''}${money(p.price)}<small>vaso 500 ml</small></div>
          <button class="add-btn" data-add="${p.id}">+ Agregar</button>
        </div>
      </div>
    </article>`).join('');
}
renderProducts();

$('#filters').addEventListener('click', e=>{
  const btn = e.target.closest('.filter'); if(!btn) return;
  document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts(btn.dataset.filter);
});

// ---------- CARRITO ----------
let cart = {}; // id -> cantidad
let couponApplied = false;

function cartTotals(){
  let subtotal=0, count=0;
  for(const [id,qty] of Object.entries(cart)){
    const p = PRODUCTS.find(x=>x.id==id); if(!p) continue;
    subtotal += p.price*qty; count += qty;
  }
  const shipping = count===0 ? 0 : (subtotal>=35 ? 0 : 6);
  const discount = couponApplied ? subtotal*0.15 : 0;
  return { subtotal, shipping, discount, total: subtotal + shipping - discount, count };
}

function renderCart(){
  const box = $('#cartItems');
  const {subtotal, shipping, discount, total, count} = cartTotals();
  $('#cartCount').textContent = count;
  $('#cartDrawerCount').textContent = count ? `(${count})` : '';
  const entries = Object.entries(cart);
  if(entries.length===0){
    box.innerHTML = '<p class="cart-empty">Tu carrito está vacío 🥺<br /><a href="#sabores" id="emptyLink">Ver sabores →</a></p>';
  } else {
    box.innerHTML = entries.map(([id,qty])=>{
      const p = PRODUCTS.find(x=>x.id==id);
      return `<div class="cart-item">
        <img src="${p.img}" alt="${p.name}" onerror="this.style.display='none'" />
        <div class="cart-item-info"><strong>${p.emoji} ${p.name}</strong><small>${money(p.price)} × ${qty} = ${money(p.price*qty)}</small></div>
        <div class="qty"><button data-dec="${p.id}">−</button><span>${qty}</span><button data-inc="${p.id}">+</button></div>
        <button class="remove-btn" data-remove="${p.id}" aria-label="Quitar">🗑</button>
      </div>`;
    }).join('');
  }
  $('#subtotal').textContent = money(subtotal);
  $('#shipping').textContent = count===0 ? '—' : (shipping===0 ? '¡GRATIS! 🎉' : money(shipping));
  $('#discount').textContent = '-' + money(discount);
  $('#total').textContent = money(total);
}

function addToCart(id){
  cart[id] = (cart[id]||0)+1;
  renderCart();
  const p = PRODUCTS.find(x=>x.id==id);
  toast(`✅ ${p.name} agregado al carrito`);
}

document.addEventListener('click', e=>{
  const add = e.target.closest('[data-add]'); if(add){ addToCart(+add.dataset.add); return; }
  const inc = e.target.closest('[data-inc]'); if(inc){ cart[inc.dataset.inc]++; renderCart(); return; }
  const dec = e.target.closest('[data-dec]'); if(dec){ const id=dec.dataset.dec; cart[id]--; if(cart[id]<=0) delete cart[id]; renderCart(); return; }
  const rem = e.target.closest('[data-remove]'); if(rem){ delete cart[rem.dataset.remove]; renderCart(); toast('Producto eliminado'); return; }
});

// Abrir / cerrar carrito
const drawer = $('#cartDrawer'), overlay = $('#overlay');
function openCart(){ drawer.classList.add('open'); overlay.classList.add('show'); }
function closeCart(){ drawer.classList.remove('open'); overlay.classList.remove('show'); }
$('#cartBtn').addEventListener('click', openCart);
$('#closeCart').addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);
document.addEventListener('keydown', e=>{ if(e.key==='Escape'){ closeCart(); hideModal(); }});
document.addEventListener('click', e=>{ if(e.target.id==='emptyLink') closeCart(); });

// Cupón
$('#applyCoupon').addEventListener('click', ()=>{
  const code = $('#couponInput').value.trim().toUpperCase();
  const msg = $('#couponMsg');
  if(code==='PRIMER_YOGUR'){
    couponApplied = true; msg.textContent='🎉 Cupón aplicado: -15% en tu pedido'; msg.className='coupon-msg ok';
    toast('🎉 ¡15% de descuento aplicado!');
  } else {
    couponApplied = false; msg.textContent='❌ Cupón no válido. Prueba con PRIMER_YOGUR'; msg.className='coupon-msg err';
  }
  renderCart();
});

// Checkout
$('#checkoutBtn').addEventListener('click', ()=>{
  const {count,total} = cartTotals();
  if(count===0){ toast('🛒 Agrega un sabor primero'); return; }
  closeCart();
  showModal('¡Pedido confirmado! 🎉', `Tu total es <strong>${money(total)}</strong>. Te escribimos por WhatsApp en menos de 1 hora para coordinar la entrega. ¡Gracias por apoyar lo peruano! 🇵🇪`);
  cart = {}; couponApplied = false; $('#couponInput').value=''; $('#couponMsg').textContent='';
  renderCart();
});

// Planes -> se agregan como mensaje y abren el formulario
document.querySelectorAll('.plan-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    showModal('¡Buena elección! ⭐', `Elegiste el <strong>${btn.dataset.plan}</strong>. Completa el formulario de la sección de pedidos y te llamamos para activarlo hoy mismo.`);
    document.getElementById('faq').scrollIntoView({behavior:'smooth'});
  });
});

// ---------- MODAL ----------
function showModal(title, html){ $('#modalTitle').textContent=title; $('#modalText').innerHTML=html; $('#successModal').classList.add('show'); }
function hideModal(){ $('#successModal').classList.remove('show'); }
$('#closeModal').addEventListener('click', hideModal);
$('#successModal').addEventListener('click', e=>{ if(e.target.id==='successModal') hideModal(); });

// ---------- TESTIMONIOS ----------
let tIndex = 0, tTimer;
function showTestimonial(i){
  tIndex = (i + TESTIMONIALS.length) % TESTIMONIALS.length;
  const t = TESTIMONIALS[tIndex];
  $('#testimonialText').textContent = t.text;
  $('#testimonialName').textContent = t.name;
  $('#testimonialCity').textContent = t.city;
  $('#testimonialAvatar').textContent = t.initials;
  document.querySelectorAll('#testimonialDots button').forEach((d,di)=>d.classList.toggle('active', di===tIndex));
}
$('#testimonialDots').innerHTML = TESTIMONIALS.map((_,i)=>`<button aria-label="Opinión ${i+1}" data-dot="${i}"></button>`).join('');
$('#testimonialDots').addEventListener('click', e=>{ const b=e.target.closest('[data-dot]'); if(b){ showTestimonial(+b.dataset.dot); restartTestimonials(); }});
function restartTestimonials(){ clearInterval(tTimer); tTimer=setInterval(()=>showTestimonial(tIndex+1), 5000); }
showTestimonial(0); restartTestimonials();

// ---------- FAQ ----------
$('#accordion').innerHTML = FAQS.map((f,i)=>`
  <div class="acc-item"><button class="acc-btn">${f.q}<span class="chev">⌄</span></button><div class="acc-body"><p>${f.a}</p></div></div>`).join('');
document.querySelectorAll('.acc-item').forEach(item=>{
  item.querySelector('.acc-btn').addEventListener('click', ()=>{
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.acc-item').forEach(x=>{ x.classList.remove('open'); x.querySelector('.acc-body').style.maxHeight = null; });
    if(!wasOpen){ item.classList.add('open'); const b=item.querySelector('.acc-body'); b.style.maxHeight = b.scrollHeight+'px'; }
  });
});

// ---------- FORMULARIO ----------
$('#orderForm').addEventListener('submit', e=>{
  e.preventDefault();
  const name = $('#fName').value.trim();
  const phone = $('#fPhone').value.replace(/\D/g,'');
  const err = $('#formError'), ok = $('#formOk');
  err.textContent=''; ok.textContent='';
  if(name.length < 3){ err.textContent='⚠️ Escribe tu nombre completo.'; return; }
  if(phone.length < 9){ err.textContent='⚠️ Escribe un celular válido de 9 dígitos.'; return; }
  ok.textContent = `✅ ¡Gracias, ${name.split(' ')[0]}! Te llamaremos al ${$('#fPhone').value.trim()} en menos de 1 hora.`;
  toast('✅ Pedido registrado. ¡Te llamamos pronto!');
  e.target.reset();
});

// ---------- MENÚ MÓVIL ----------
$('#menuBtn').addEventListener('click', ()=> $('#navLinks').classList.toggle('open'));
document.querySelectorAll('#navLinks a').forEach(a=>a.addEventListener('click', ()=> $('#navLinks').classList.remove('open')));

// ---------- WHATSAPP ----------
$('#whatsappFloat').addEventListener('click', ()=> window.open('https://wa.me/51987654321?text=Hola%20ANDINA%2C%20quiero%20pedir%20yogur%20artesanal','_blank'));

// ---------- ANIMACIONES AL SCROLLEAR + CONTADORES ----------
const io = new IntersectionObserver(entries=>{
  entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('visible'); io.unobserve(en.target); } });
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

const counterIO = new IntersectionObserver(entries=>{
  entries.forEach(en=>{
    if(!en.isIntersecting) return;
    const el = en.target, target = +el.dataset.count, dur = 1400, t0 = performance.now();
    (function tick(now){ const p = Math.min((now-t0)/dur,1); el.textContent = Math.round(target*p); if(p<1) requestAnimationFrame(tick); })(t0);
    counterIO.unobserve(el);
  });
},{threshold:.5});
document.querySelectorAll('[data-count]').forEach(el=>counterIO.observe(el));

renderCart();
