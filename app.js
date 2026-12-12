// JavaScript ativo: libera as animações (sem ele, o site aparece direto, sem ficar travado)
document.documentElement.classList.remove('no-js');
document.documentElement.classList.add('js');

/* =========================================================
   >>> CONFIGURAÇÃO — TROQUE SÓ AQUI <<<
   WHATSAPP: código do país + DDD + número, só números (ex.: 5511987654321)
   WHATSAPP_EXIBICAO: como o número aparece no rodapé
   INSTAGRAM: usuário sem o @ (deixe "" para esconder)
   EMAIL: seu e-mail de contato (deixe "" para esconder)
   ========================================================= */
const CONFIG = {
  WHATSAPP: "5511932287033",
  WHATSAPP_EXIBICAO: "(11) 93228-7033",
  INSTAGRAM: "",
  EMAIL: "vitorsantoskc989@gmail.com"
};
/* ========================================================= */

/* =========================================================
   IDIOMAS — Português (padrão) / Español
   ========================================================= */
const ES = {
  nav_about:"Nosotros", nav_services:"Servicios", nav_how:"Cómo Funciona", nav_gallery:"Galería", nav_quote:"Cotización",
  slogan:"TU EVENTO EN BUENAS MANOS",
  hero_title:"Tu Evento en Buenas Manos",
  values_html:"PROFESIONALISMO <span>•</span> AGILIDAD <span>•</span> CONFIANZA",
  values_plain:"PROFESIONALISMO • AGILIDAD • CONFIANZA",
  btn_quote:"Solicitar Cotización", btn_services:"Conocer Servicios",
  badge:"Equipo completo",
  about_eyebrow:"Sobre Nosotros",
  about_title:'Excelencia en cada <span class="gold-text">detalle</span>',
  about_p1:"<strong>Vega's Events</strong> es especialista en brindar <strong>personal completo para eventos</strong>: desde conciertos y fiestas hasta bodas y eventos corporativos. Reunimos cargadores, producción, limpieza, seguridad y recepción en un solo lugar.",
  about_p2:"Trabajamos con <strong>profesionalismo, agilidad y confianza</strong> para que tú, como contratante, no tengas que preocuparte por nada. Mientras disfrutas, nuestro equipo se encarga de cada etapa, desde la primera caja hasta el último invitado.",
  v1:"Profesionalismo", v2:"Agilidad", v3:"Confianza",
  srv_eyebrow:"Nuestros Servicios",
  srv_title:'El equipo ideal para <span class="gold-text">cada momento</span>',
  srv_sub:"Profesionales capacitados y listos para que tu evento salga a la perfección.",
  s1_t:"CARGADORES", s1_d:"Equipo ágil y fuerte para montaje, desmontaje y logística.",
  s2_t:"PRODUCCIÓN", s2_d:"Apoyo integral en la producción y detrás de escena del evento.",
  s3_t:"LIMPIEZA", s3_d:"Limpieza durante y después del evento, manteniendo todo impecable.",
  s4_t:"SEGURIDAD", s4_d:"Seguridad capacitada para proteger el evento y a los invitados.",
  s5_t:"RECEPCIÓN", s5_d:"Recepcionistas elegantes y amables para recibir a los invitados.",
  btn_team:"Arma tu Equipo",
  how_eyebrow:"Cómo Funciona",
  how_title:'Así de simple, en <span class="gold-text">3 pasos</span>',
  h1_t:"Escríbenos por WhatsApp", h1_d:"Nos escribes por WhatsApp y nos cuentas todo sobre tu evento: fecha, lugar, tamaño y lo que necesitas.",
  h2_t:"Armamos tu equipo", h2_d:"Armamos el equipo ideal para ti, con la cantidad justa de profesionales para cada función.",
  h3_t:"Tú te relajas", h3_d:"Tú te relajas y disfrutas. Nosotros nos encargamos de todo, de principio a fin.",
  gal_eyebrow:"Nuestro Trabajo",
  gal_title:'Eventos con <span class="gold-text">nuestro sello</span>',
  gal_sub:"Conciertos, fiestas, bodas y eventos corporativos: en todos, la misma dedicación.",
  g1:"<small>Conciertos</small>Grandes Escenarios", g2:"<small>Corporativo</small>Congresos y Conferencias",
  g3:"<small>Bodas</small>Recepción", g4:"<small>Fiestas</small>Noches Inolvidables",
  g5:"<small>Celebraciones</small>Fiestas Privadas", g6:"<small>Festivales</small>Montaje",
  g7:"<small>Eventos de Gala</small>Salones y Banquetes", g8:"<small>Conciertos</small>Detrás de Escena",
  q_eyebrow:"Cotización",
  q_title:'Hagamos realidad <span class="gold-text">tu evento</span>',
  q_sub:"Completa los datos y recibe tu cotización directamente en WhatsApp, sin compromiso.",
  q_l1:"Respuesta rápida", q_l2:"Equipo a la medida de tu evento", q_l3:"Profesionales capacitados y de confianza",
  f_name:"Nombre", f_type:"Tipo de evento", f_date:"Fecha", f_city:"Ciudad", f_qty:"Cant. de profesionales",
  ph_name:"Tu nombre completo", ph_city:"Ciudad del evento", ph_qty:"Ej.: 10", ph_whats:"+00 000 000 0000",
  o0:"Selecciona", o1:"Concierto / Festival", o2:"Boda", o3:"Fiesta / Cumpleaños",
  o4:"Evento Corporativo", o5:"Feria / Congreso", o6:"Graduación", o7:"Otro",
  q_btn:"Quiero una Cotización",
  q_note:"Al enviar, serás redirigido a nuestro WhatsApp con los datos completados.",
  ft_about:"Sobre Nosotros", ft_nav:"NAVEGA", ft_contact:"CONTACTO",
  ft_desc:"Personal completo para eventos: cargadores, producción, limpieza, seguridad y recepción. Profesionalismo, agilidad y confianza.",
  rights:"Todos los derechos reservados.",
  wa_tip:"¡Contáctanos!",
  skip:"Saltar al contenido",
  made_by:"hecho por",
  reach_eyebrow:"Dónde trabajamos",
  reach_title:'Presentes en todo Brasil y en <span class="gold-text">América del Sur</span>',
  reach_sub:"Donde sea tu evento, Vega's Events va hasta ti. Llevamos a nuestro equipo a eventos en todo Brasil y en todos los países de América del Sur, con el mismo nivel de calidad.",
  reach_br:"Brasil", reach_sa:"América del Sur",
  pl_1:"Argentina", pl_2:"Bolivia", pl_3:"Chile", pl_4:"Colombia", pl_5:"Ecuador", pl_6:"Guyana", pl_7:"Paraguay", pl_8:"Perú", pl_9:"Surinam", pl_10:"Uruguay", pl_11:"Venezuela",
  reach_note:"¿Tu ciudad no está en la lista? Escríbenos: trabajamos en todo Brasil y en América del Sur.",
  reach_btn:"Consultar mi ciudad", ft_reach:"Dónde Trabajamos",
  rot_prefix:"PERSONAL COMPLETO PARA",
  types_title:"ATENDEMOS TODO TIPO DE EVENTO",
  ty1:"Conciertos", ty2:"Bodas", ty3:"Corporativos", ty4:"Fiestas", ty5:"Graduaciones", ty6:"Ferias",
  why_eyebrow:"Diferenciales", why_title:'¿Por qué elegir <span class="gold-text">Vega\'s</span>?',
  w1_t:"Equipo capacitado", w1_d:"Profesionales preparados para cada función, con buena actitud y educación.",
  w2_t:"Puntualidad", w2_d:"Llegamos a la hora acordada y seguimos el cronograma de tu evento.",
  w4_t:"Equipo a la medida", w4_d:"La cantidad justa de profesionales según el tamaño de tu evento.",
  w5_t:"Atención rápida", w5_d:"Cotización directa por WhatsApp, sin trámites ni complicaciones.",
  w6_t:"Todo en un solo lugar", w6_d:"Cargadores, producción, limpieza, seguridad y recepción con un único contacto.",
  cta_eyebrow:"Hablemos", cta_title:'Tu próximo evento merece el <span class="gold-text">mejor equipo</span>',
  cta_sub:"Cuéntanos lo que necesitas y recibe una propuesta a la medida, sin compromiso.",
  cta_btn:"Hablar por WhatsApp", cta_btn2:"Completar Cotización",
  f_services:"Servicios que necesitas", f_error:"Completa los campos marcados para continuar.",
  ft_faq:"Preguntas Frecuentes", toast:"Abriendo WhatsApp con tu pedido...",
  faq_eyebrow:"Dudas", faq_title:'Preguntas <span class="gold-text">Frecuentes</span>',
  fq1:"¿Con cuánta anticipación debo contratar?", fa1:"Cuanto antes, mejor: así garantizamos el equipo ideal para tu fecha. Aun así, escríbenos por WhatsApp, porque siempre hacemos lo posible por atender pedidos de último momento.",
  fq2:"¿Puedo contratar un solo servicio?", fa2:"Sí. Puedes contratar una sola función, como seguridad o recepción, o armar un equipo completo con todos los servicios.",
  fq4:"¿Atienden fuera de São Paulo?", fa4:"¡Sí! Trabajamos en todo Brasil y en todos los países de América del Sur. Indica la ciudad de tu evento en la cotización o por WhatsApp y organizamos el equipo para ese lugar.",
  fq5:"¿Cómo se calcula la cotización?", fa5:"El valor depende del tipo de evento, la duración, el lugar y la cantidad de profesionales. Envíanos los detalles y armamos una propuesta a la medida, sin compromiso.",
  marquee:"CARGADORES <i>✦</i> PRODUCCIÓN <i>✦</i> LIMPIEZA <i>✦</i> SEGURIDAD <i>✦</i> RECEPCIÓN <i>✦</i>"
};
const META = {
  pt:{title:"Vega's Events | Seu Evento em Boas Mãos", desc:"Vega's Events — staff completo para eventos em todo o Brasil e na América do Sul: carregadores, produção, limpeza, segurança e recepção. Profissionalismo, agilidade e confiança."},
  es:{title:"Vega's Events | Tu Evento en Buenas Manos", desc:"Vega's Events — personal completo para eventos en todo Brasil y América del Sur: cargadores, producción, limpieza, seguridad y recepción. Profesionalismo, agilidad y confianza."}
};
const FORM_TXT = {
  pt:{head:"Solicitação de Orçamento — Vega's Events", name:"Nome", type:"Tipo de evento", date:"Data", city:"Cidade", qty:"Qtd. de profissionais", whats:"WhatsApp", services:"Serviços", none:"A definir"},
  es:{head:"Solicitud de Cotización — Vega's Events", name:"Nombre", type:"Tipo de evento", date:"Fecha", city:"Ciudad", qty:"Cant. de profesionales", whats:"WhatsApp", services:"Servicios", none:"Por definir"}
};

let LANG = 'pt';
// guarda o texto original em português
document.querySelectorAll('[data-i18n]').forEach(el=> el.dataset.pt = el.innerHTML);
document.querySelectorAll('[data-i18n-ph]').forEach(el=> el.dataset.ptPh = el.placeholder);

const waLink = msg => `https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(msg || "Olá, Vega's Events!")}`;
function applyWaLinks(){
  document.querySelectorAll('.js-wa').forEach(a=>{
    a.href = waLink(LANG === 'es' && a.dataset.msgEs ? a.dataset.msgEs : a.dataset.msg);
    a.target = "_blank"; a.rel = "noopener noreferrer";
  });
}

function setLang(lang){
  LANG = lang === 'es' ? 'es' : 'pt';
  document.documentElement.lang = LANG === 'es' ? 'es' : 'pt-BR';
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const k = el.dataset.i18n;
    el.innerHTML = (LANG === 'es' && ES[k] !== undefined) ? ES[k] : el.dataset.pt;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el=>{
    const k = el.dataset.i18nPh;
    el.placeholder = (LANG === 'es' && ES[k]) ? ES[k] : el.dataset.ptPh;
  });
  document.title = META[LANG].title;
  document.querySelector('meta[name="description"]').content = META[LANG].desc;
  document.querySelectorAll('.lang-btn').forEach(b=> b.classList.toggle('active', b.dataset.lang === LANG));
  applyWaLinks();
  try{ localStorage.setItem('vegas_lang', LANG); }catch(e){}
  document.dispatchEvent(new Event('langchange'));
}
document.querySelectorAll('.lang-btn').forEach(b=> b.addEventListener('click', ()=> setLang(b.dataset.lang)));

// idioma inicial: ?lang=es na URL > escolha salva > idioma do navegador
(function(){
  let l = new URLSearchParams(location.search).get('lang');
  if(!l){ try{ l = localStorage.getItem('vegas_lang'); }catch(e){} }
  if(!l){ l = (navigator.language || '').toLowerCase().startsWith('es') ? 'es' : 'pt'; }
  setLang(l);
})();
(function(){
  const ig = String(CONFIG.INSTAGRAM || '').replace(/^@/, '').trim();
  const mail = String(CONFIG.EMAIL || '').trim();
  const igOk = /^[A-Za-z0-9._]{1,30}$/.test(ig);
  const mailOk = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(mail);
  // some o item do rodapé (ou só o ícone) quando o contato não foi configurado
  const hide = a => (a.closest('li') || a).remove();
  document.querySelectorAll('.js-ig').forEach(a=> igOk ? a.href = `https://www.instagram.com/${encodeURIComponent(ig)}/` : hide(a));
  document.querySelectorAll('.js-mail').forEach(a=> mailOk ? a.href = `mailto:${mail}` : hide(a));
  document.querySelectorAll('.js-ig-text').forEach(s=> s.textContent = '@' + ig);
  document.querySelectorAll('.js-mail-text').forEach(s=> s.textContent = mail);
  document.querySelectorAll('.js-wa-text').forEach(s=> s.textContent = CONFIG.WHATSAPP_EXIBICAO);
})();
document.getElementById('year').textContent = new Date().getFullYear();

// Navbar ao rolar
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60);
window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

// Menu mobile
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
function setMenu(open){
  burger.classList.toggle('open', open); navLinks.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  document.body.style.overflow = open ? 'hidden' : '';
}
burger.addEventListener('click', ()=> setMenu(!navLinks.classList.contains('open')));
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=> setMenu(false)));
document.addEventListener('keydown', e=>{ if(e.key === 'Escape' && navLinks.classList.contains('open')){ setMenu(false); burger.focus(); } });
window.addEventListener('resize', ()=>{ if(innerWidth > 900 && navLinks.classList.contains('open')) setMenu(false); });

// Animações ao rolar
const io = new IntersectionObserver(entries=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target); } });
},{threshold:.15, rootMargin:'0px 0px -40px 0px'});
// elementos recortados (clip-path) são revelados pelo contêiner, pois o navegador não os detecta enquanto estão ocultos
const clipped = '.g-item, .about-img';
document.querySelectorAll('.reveal').forEach(el=>{ if(!el.matches(clipped)) io.observe(el); });
const cio = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(!e.isIntersecting) return;
    e.target.querySelectorAll(clipped).forEach(el=>el.classList.add('visible'));
    cio.unobserve(e.target);
  });
},{threshold:.12});
document.querySelectorAll('.gallery-grid, .about-grid').forEach(el=>cio.observe(el));

// Contadores
const countIO = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.to, dur = 1800, t0 = performance.now();
    const tick = now => {
      const p = Math.min((now - t0) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if(p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick); countIO.unobserve(el);
  });
},{threshold:.6});
document.querySelectorAll('.count').forEach(el=>countIO.observe(el));

// Partículas douradas no hero
const sp = document.getElementById('sparkles');
const n = matchMedia('(max-width:900px), (hover:none)').matches ? 8 : 26;
for(let i=0;i<n;i++){
  const s = document.createElement('i');
  s.style.left = Math.random()*100 + '%';
  s.style.top = (60 + Math.random()*50) + '%';
  s.style.animationDuration = (8 + Math.random()*10) + 's';
  s.style.animationDelay = (-Math.random()*15) + 's';
  const sz = 1.5 + Math.random()*2.5; s.style.width = s.style.height = sz + 'px';
  sp.appendChild(s);
}

// Lightbox da galeria
const lb = document.getElementById('lightbox'), lbImg = document.getElementById('lightboxImg');
let lbReturn = null;
const SAFE_IMG = /^https:\/\/images\.unsplash\.com\/[\w\-./?=&%]+$|^[\w\-./]+\.(jpe?g|png|webp)$/i;
function openLb(item){
  const src = item.dataset.img || '';
  if(!SAFE_IMG.test(src)) return;           // só abre imagens com endereço esperado
  lbImg.style.backgroundImage = `url("${src}")`;
  lbReturn = item;
  lb.inert = false; lb.classList.add('open'); lb.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
  document.getElementById('lightboxClose').focus();
}
function closeLb(){
  if(!lb.classList.contains('open')) return;
  lb.classList.remove('open'); lb.setAttribute('aria-hidden','true'); lb.inert = true;
  document.body.style.overflow = '';
  if(lbReturn) lbReturn.focus();
}
document.querySelectorAll('.g-item').forEach(item=>{
  item.setAttribute('tabindex','0');
  item.setAttribute('role','button');
  item.setAttribute('aria-label', (item.querySelector('.g-caption')?.textContent || 'Foto').trim());
  item.addEventListener('click', ()=> openLb(item));
  item.addEventListener('keydown', e=>{ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); openLb(item); } });
});
lb.addEventListener('click', e => { if(e.target !== lbImg) closeLb(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeLb(); });

// Data mínima = hoje
const dataInput = document.getElementById('data');
const localISO = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
dataInput.min = localISO(new Date());
dataInput.max = localISO(new Date(new Date().setFullYear(new Date().getFullYear() + 3)));

// Máscara de WhatsApp
const whats = document.getElementById('whats');
whats.addEventListener('input',()=>{
  if(LANG === 'es'){ whats.value = whats.value.replace(/[^\d+\s()-]/g,'').slice(0,20); return; }
  let v = whats.value.replace(/\D/g,'').slice(0,11);
  if(v.length > 10) v = v.replace(/(\d{2})(\d{5})(\d{0,4})/,'($1) $2-$3');
  else if(v.length > 6) v = v.replace(/(\d{2})(\d{4})(\d{0,4})/,'($1) $2-$3');
  else if(v.length > 2) v = v.replace(/(\d{2})(\d{0,5})/,'($1) $2');
  else if(v.length) v = v.replace(/(\d{0,2})/,'($1');
  whats.value = v;
});

// Formulário -> WhatsApp
let lastSend = 0;
document.getElementById('quoteForm').addEventListener('submit', e=>{
  e.preventDefault();
  const f = e.target;

  // anti-robô: campo invisível que pessoas não preenchem + intervalo entre envios
  if(f.website && f.website.value) return;
  const now = Date.now();
  if(now - lastSend < 4000) return;

  let ok = true;
  f.querySelectorAll('[required]').forEach(el=>{
    const v = el.value.trim();
    let valid = v !== '';
    if(valid && el === f.qtd){ const n = Number(v); valid = Number.isInteger(n) && n >= 1 && n <= 999; }
    if(valid && el === f.whats){ const d = v.replace(/\D/g,''); valid = d.length >= 8 && d.length <= 15; }
    if(valid && el === f.data){ valid = v >= dataInput.min && v <= dataInput.max; }
    if(valid && (el === f.nome || el === f.cidade)){ valid = v.length >= 2; }
    el.classList.remove('invalid'); void el.offsetWidth;
    if(!valid){ el.classList.add('invalid'); ok = false; }
  });
  document.getElementById('formError').classList.toggle('show', !ok);
  if(!ok){ f.querySelector('.invalid')?.focus(); return; }
  lastSend = now;

  // limpa o texto: tira caracteres invisíveis/de controle, quebras de linha e limita o tamanho
  const clean = (v, max) => String(v).replace(/[\u0000-\u001F\u007F\u200B-\u200F\u2028-\u202E]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
  const d = f.data.value ? f.data.value.split('-').reverse().join('/') : '';
  const t = FORM_TXT[LANG];
  const tipo = f.tipo.options[f.tipo.selectedIndex].textContent;
  const servicos = [...f.querySelectorAll('input[name="servicos"]:checked')].map(c=>{ const x = c.nextElementSibling.textContent.toLowerCase(); return x.charAt(0).toUpperCase() + x.slice(1); }).join(', ');
  const msg =
`*${t.head}*

*${t.name}:* ${clean(f.nome.value, 80)}
*${t.type}:* ${tipo}
*${t.date}:* ${d}
*${t.city}:* ${clean(f.cidade.value, 60)}
*${t.qty}:* ${parseInt(f.qtd.value, 10)}
*${t.whats}:* ${clean(f.whats.value, 24)}
*${t.services}:* ${servicos || t.none}`;
  const toast = document.getElementById('toast');
  toast.classList.add('show'); setTimeout(()=> toast.classList.remove('show'), 3200);
  // abre na hora do clique (atrasar faz o celular bloquear como pop-up)
  const w = window.open(waLink(msg), '_blank');
  if(w){ try{ w.opener = null; }catch(err){} } else { location.href = waLink(msg); }
});

/* =========================================================
   ABERTURA — assinatura, contagem e logo voando para o menu
   ========================================================= */
(function(){
  const body = document.body;
  const loader = document.getElementById('loader');
  const logo = document.getElementById('ldLogo');
  const cnt = document.getElementById('ldCount');
  const bar = document.getElementById('ldProgress');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){
    loader.classList.add('gone'); body.classList.remove('is-loading'); body.classList.add('loaded','landed'); return;
  }
  let seen = false; try{ seen = sessionStorage.getItem('vegas_intro') === '1'; }catch(e){}
  if(seen) loader.classList.add('quick');
  const minTime = seen ? 650 : 1750;
  let t0, ended = false;

  function tick(){
    const el = performance.now() - t0;
    const p = Math.min(el / minTime, 1);
    cnt.textContent = Math.round(p * 100);
    bar.style.transform = `scaleX(${p})`;
    if(el >= minTime){ cnt.textContent = 100; bar.style.transform = 'scaleX(1)'; exit(); }
    else requestAnimationFrame(tick);
  }
  function start(){
    if(t0) return;
    t0 = performance.now(); loader.classList.add('go'); requestAnimationFrame(tick);
  }
  function exit(){
    if(ended) return; ended = true;
    try{ sessionStorage.setItem('vegas_intro','1'); }catch(e){}
    loader.classList.add('out');
    setTimeout(()=>{
      // o logo da abertura voa e encolhe até o logo do menu
      const target = document.querySelector('.nav .logo-ring').getBoundingClientRect();
      const src = logo.getBoundingClientRect();
      const sc = target.width / src.width;
      const dx = (target.left + target.width / 2) - (src.left + src.width / 2);
      const dy = (target.top + target.height / 2) - (src.top + src.height / 2);
      logo.style.transform = `translate(${dx}px,${dy}px) scale(${sc})`;
      loader.classList.add('open');
    }, 240);
    setTimeout(()=>{ body.classList.add('loaded'); body.classList.remove('is-loading'); }, 430);
    setTimeout(()=>{ body.classList.add('landed'); loader.classList.add('land'); }, 960);
    setTimeout(()=> loader.classList.add('gone'), 1250);
  }
  // espera a fonte da assinatura (máx. 1,2s) para escrever "Vega's" com a letra certa
  const font = (document.fonts && document.fonts.load) ? document.fonts.load('84px "Great Vibes"') : Promise.resolve();
  Promise.race([font, new Promise(r => setTimeout(r, 500))]).then(start, start);
})();

/* =========================================================
   PALAVRAS QUE GIRAM NA CAPA
   ========================================================= */
(function(){
  const WORDS = {
    pt:['SHOWS','CASAMENTOS','EVENTOS CORPORATIVOS','FESTAS','FEIRAS E CONGRESSOS','FORMATURAS'],
    es:['CONCIERTOS','BODAS','EVENTOS CORPORATIVOS','FIESTAS','FERIAS Y CONGRESOS','GRADUACIONES']
  };
  const w = document.getElementById('rotWord');
  if(!w) return;
  let i = 0;
  const show = ()=> w.textContent = WORDS[LANG][i % WORDS[LANG].length];
  document.addEventListener('langchange', show); show();
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  setInterval(()=>{
    w.classList.add('out');
    setTimeout(()=>{
      i++; show();
      w.classList.remove('out'); w.classList.add('in');
      void w.offsetWidth;
      w.classList.remove('in');
    }, 450);
  }, 2600);
})();

/* =========================================================
   PROGRESSO DE ROLAGEM + PARALLAX DA CAPA
   ========================================================= */
(function(){
  const prog = document.getElementById('progress');
  const bg = document.getElementById('heroParallax');
  const content = document.getElementById('heroContent');
  let ticking = false;
  // parallax só no computador: no celular pesa na rolagem
  const parallax = matchMedia('(hover:hover) and (pointer:fine) and (min-width:901px)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let docH = document.documentElement.scrollHeight - innerHeight;
  window.addEventListener('resize', ()=> docH = document.documentElement.scrollHeight - innerHeight, {passive:true});
  window.addEventListener('load', ()=> docH = document.documentElement.scrollHeight - innerHeight);
  function update(){
    const y = window.scrollY;
    prog.style.transform = `scaleX(${docH > 0 ? Math.min(y / docH, 1) : 0})`;
    if(parallax && y < innerHeight * 1.2){
      bg.style.transform = `translate3d(0,${y * .35}px,0)`;
      content.style.transform = `translate3d(0,${y * .18}px,0)`;
      content.style.opacity = Math.max(1 - y / (innerHeight * .75), 0);
    }
    ticking = false;
  }
  window.addEventListener('scroll', ()=>{ if(!ticking){ requestAnimationFrame(update); ticking = true; } }, {passive:true});
  update();
})();

/* =========================================================
   LINK ATIVO NO MENU
   ========================================================= */
(function(){
  const links = [...document.querySelectorAll('.nav-links a:not(.btn)')];
  const map = {};
  links.forEach(a=>{ const id = a.getAttribute('href').slice(1); (map[id] = map[id] || []).push(a); });
  const sio = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        links.forEach(a=>a.classList.remove('active'));
        (map[e.target.id] || []).forEach(a=>a.classList.add('active'));
      }
    });
  },{rootMargin:'-45% 0px -50% 0px'});
  document.querySelectorAll('section[id]').forEach(sec=>sio.observe(sec));
})();

/* =========================================================
   CURSOR DOURADO + CARDS 3D (apenas mouse)
   ========================================================= */
if(matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const ring = document.getElementById('cursorRing');
  // segue o mouse sem atraso: posição atualizada uma vez por quadro, direto onde o mouse está
  let x = 0, y = 0, queued = false;
  const paint = ()=>{ ring.style.transform = `translate3d(${x}px,${y}px,0)`; queued = false; };
  window.addEventListener('pointermove', e=>{
    if(e.pointerType && e.pointerType !== 'mouse') return;
    x = e.clientX; y = e.clientY;
    ring.classList.add('on');
    if(!queued){ queued = true; requestAnimationFrame(paint); }
  }, {passive:true});
  document.addEventListener('mouseleave', ()=> ring.classList.remove('on'));
  // cresce sobre itens clicáveis (um único ouvinte para a página toda)
  const HOVER = 'a,button,.g-item,.lang-btn,input,select,label.chip';
  document.addEventListener('mouseover', e=> ring.classList.toggle('hover', !!e.target.closest(HOVER)), {passive:true});

  document.querySelectorAll('.service').forEach(card=>{
    card.addEventListener('mousemove', e=>{
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      card.classList.add('tilting');
      card.style.transform = `perspective(900px) translateY(-10px) rotateX(${(.5 - py) * 10}deg) rotateY(${(px - .5) * 12}deg)`;
      card.style.setProperty('--mx', px * 100 + '%');
      card.style.setProperty('--my', py * 100 + '%');
    });
    card.addEventListener('mouseleave', ()=>{
      card.classList.remove('tilting');
      card.style.transition = 'transform .7s cubic-bezier(.22,.8,.26,1),border-color .4s,box-shadow .5s';
      card.style.transform = '';
      setTimeout(()=> card.style.transition = '', 700);
    });
  });

  // botões dourados "magnéticos"
  document.querySelectorAll('.hero-actions .btn, .services-cta .btn').forEach(btn=>{
    btn.addEventListener('mousemove', e=>{
      const r = btn.getBoundingClientRect();
      btn.style.transform = `translate(${(e.clientX - r.left - r.width/2) * .18}px,${(e.clientY - r.top - r.height/2) * .3}px)`;
    });
    btn.addEventListener('mouseleave', ()=> btn.style.transform = '');
  });
}

/* =========================================================
   PERGUNTAS FREQUENTES (abre uma por vez)
   ========================================================= */
document.querySelectorAll('.faq-q').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const item = btn.closest('.faq-item'), open = !item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(o=>{ o.classList.remove('open'); o.querySelector('.faq-q').setAttribute('aria-expanded','false'); });
    if(open){ item.classList.add('open'); btn.setAttribute('aria-expanded','true'); }
  });
});

/* =========================================================
   VOLTAR AO TOPO + LIMPAR ERRO AO DIGITAR
   ========================================================= */
(function(){
  const btn = document.getElementById('toTop');
  window.addEventListener('scroll', ()=> btn.classList.toggle('show', window.scrollY > innerHeight * 1.2), {passive:true});
  btn.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));
  document.querySelectorAll('#quoteForm [required]').forEach(el=>{
    el.addEventListener('input', ()=>{ if(el.value.trim()) el.classList.remove('invalid'); if(!document.querySelector('#quoteForm .invalid')) document.getElementById('formError').classList.remove('show'); });
    el.addEventListener('change', ()=> el.dispatchEvent(new Event('input')));
  });
})();

/* =========================================================
   FOTOS SOB DEMANDA (carregam perto de aparecer)
   ========================================================= */
(function(){
  const OK = /^url\('https:\/\/images\.unsplash\.com\/[^')]+'\)(,linear-gradient\([^()]*\))?$/;
  const load = el => { const bg = el.dataset.bg || ''; if(OK.test(bg)) el.style.backgroundImage = bg; el.removeAttribute('data-bg'); };
  // fundos de seção (data-photo): só carregam perto de aparecer
  const PHOTO = /^https:\/\/images\.unsplash\.com\/[\w\-./?=&%]+$/;
  const photos = [...document.querySelectorAll('[data-photo]')];
  const setPhoto = el => { const u = el.dataset.photo; if(PHOTO.test(u)) el.style.setProperty('--photo', `url("${u}")`); el.removeAttribute('data-photo'); };
  if('IntersectionObserver' in window){
    const pio2 = new IntersectionObserver(es=> es.forEach(e=>{ if(e.isIntersecting){ setPhoto(e.target); pio2.unobserve(e.target); } }), {rootMargin:'700px 0px'});
    photos.forEach(el=> pio2.observe(el));
  } else photos.forEach(setPhoto);
  const els = [...document.querySelectorAll('[data-bg]')];
  if(!('IntersectionObserver' in window)){ els.forEach(load); return; }
  // observa o card (a foto em si pode estar recortada pela animação); ao chegar perto, carrega a foto dele
  const map = new Map(els.map(el=> [el.closest('.service, .g-item') || el, el]));
  const lio = new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting){ load(map.get(e.target)); lio.unobserve(e.target); } });
  },{rootMargin:'600px 0px'});
  map.forEach((_, card)=> lio.observe(card));
})();

/* =========================================================
   DESEMPENHO: pausa animações das partes fora da tela
   ========================================================= */
(function(){
  if(!('IntersectionObserver' in window)) return;
  const pio = new IntersectionObserver(entries=>{
    entries.forEach(e=> e.target.classList.toggle('anim-paused', !e.isIntersecting));
  },{rootMargin:'100px 0px'});
  document.querySelectorAll('.hero, .marquee, .steps, .cta, .services, .why').forEach(el=> pio.observe(el));
})();

