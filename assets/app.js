/* Touristik · prototipo multipágina */
const WA = '50432370002';
const TEL = '+50425161700';
const TEL_TXT = '+504 2516-1700';
const WA_TXT = '+504 3237-0002';
const MAIL = 'info@touristikhn.com';
const WP = 'https://touristikhn.com/wp-content/uploads/';
const US = (id, w = 1000) => `https://images.unsplash.com/photo-${id}?w=${w}&q=70&auto=format&fit=crop`;

/* Iconos (trazo) */
const I = {
  pin:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>',
  phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 13.5a6 6 0 0 1 4 6.5"/>',
  plane:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  ship:'<path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.4 17 21 12.6a1 1 0 0 0-.6-1.3L12 8l-8.4 3.3a1 1 0 0 0-.6 1.3L4.6 17"/><path d="M12 2v6M7 5h10v4.5"/>',
  car:'<path d="M5 17h14v-5l-2-5H7l-2 5z"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/><path d="M5 12h14"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  bag:'<rect x="4" y="7" width="16" height="14" rx="2"/><path d="M9 7V4h6v3"/>',
  star:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  filter:'<path d="M22 3H2l8 9.5V19l4 2v-8.5z"/>',
  globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/>',
  tag:'<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.5"/>',
  build:'<rect x="4" y="2" width="16" height="20" rx="1"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>'
};
const ic = (n, c = 'ico') => `<svg class="${c}" viewBox="0 0 24 24">${I[n]}</svg>`;
const WA_SVG = '<svg class="ico ico-f" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1 1 2 1.3 2.3 1.4.3.2.5.1.6 0l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.7-.1 1.2z"/></svg>';

/* Destinos */
const DEST = {
  honduras:{n:'Honduras',s:'Roatán, Tela, La Ceiba',img:US('1544551763-46a013bb70d5',800)},
  caribe:{n:'Caribe y México',s:'Cancún, Riviera Maya',img:US('1510097467424-192d713fd8b2',800)},
  usa:{n:'Estados Unidos',s:'Nueva York, Orlando, Miami',img:US('1496442226666-8d4d0e62e6e9',800)},
  europa:{n:'Europa',s:'Madrid, circuitos guiados',img:US('1539037116277-4db20889f2d4',800)},
  crucero:{n:'Cruceros',s:'Caribe occidental y Bahamas',img:US('1548574505-5e239809ee19',800)}
};

/* Paquetes: Honduras con precios publicados hoy en touristikhn.com; internacionales a cotizar */
const ITIN_PLAYA = [['Día 1 · Llegada','Traslado al resort, check-in y tarde libre en la playa.'],['Día 2 · Día libre','Disfruta playa, piscinas y actividades del hotel.'],['Día 3 · Regreso','Desayuno, check-out y regreso a casa.']];
const PKG = [
 {id:'telamar',t:'Telamar Resort',d:'honduras',l:'Tela, Atlántida',p:142,u:'por persona',n:'2 días / 1 noche',tipo:'Resort de playa',img:WP+'2024/08/Telamar.webp',hot:'Oferta',
  inc:['Hospedaje frente al mar','Alimentación según plan','Acceso a playa y piscinas','Asesoría personalizada'],no:['Transporte terrestre (cotizable)','Propinas']},
 {id:'la-ensenada',t:'La Ensenada Beach Resort',d:'honduras',l:'Tela, Atlántida',p:250,u:'por persona',n:'2 días / 1 noche',tipo:'Todo incluido',img:WP+'2024/08/La-ensenadaa.webp',
  inc:['Plan todo incluido','Bebidas nacionales','Playa y piscinas','Actividades del resort'],no:['Transporte terrestre (cotizable)','Servicios de spa']},
 {id:'la-ensenada-pareja',t:'La Ensenada · Promo pareja',d:'honduras',l:'Tela, Atlántida',p:540,u:'por 2 personas',n:'2 días / 1 noche',tipo:'Todo incluido',img:WP+'2024/08/La-ensenada-familiar-promo.webp',hot:'Promo',
  inc:['Todo incluido para 2 personas','Bebidas ilimitadas','Playa y piscinas','Actividades del resort'],no:['Transporte terrestre (cotizable)']},
 {id:'indura',t:'Indura Beach & Golf Resort',d:'honduras',l:'Tela, Atlántida',p:98,u:'por persona, por noche',n:'Precio por noche',tipo:'Resort de lujo',img:WP+'2024/08/Indura-promo.webp',hot:'Oferta',
  inc:['Hospedaje en resort de lujo','Desayuno incluido','Playa y piscinas','Financiamiento disponible'],no:['Green fees de golf','Transporte terrestre (cotizable)']},
 {id:'henry-morgan',t:'Henry Morgan Beach Resort',d:'honduras',l:'West Bay, Roatán',p:279,u:'por persona',n:'Paquete con ferry',tipo:'Todo incluido',img:WP+'2024/08/Henry-Morgan-promo.webp',
  inc:['Comidas y bebidas ilimitadas','Ferry a Roatán incluido','Todo incluido','Financiamiento disponible'],no:['Transporte a La Ceiba (cotizable)','Tours de buceo']},
 {id:'fantasy-island',t:'Fantasy Island Beach Resort',d:'honduras',l:'French Harbour, Roatán',p:240,u:'por persona',n:'Paquete con ferry',tipo:'Todo incluido',img:WP+'2024/08/Fantasy-Island-promo.webp',
  inc:['Comidas y bebidas ilimitadas','Ferry a Roatán incluido','Todo incluido','Financiamiento disponible'],no:['Transporte a La Ceiba (cotizable)','Buceo certificado']},
 {id:'paraiso-rainforest',t:'Paraíso Rainforest & Beach Hotel',d:'honduras',l:'La Ceiba, Atlántida',p:80,u:'por persona, por noche',n:'Precio por noche',tipo:'Naturaleza y playa',img:WP+'2024/08/Paraiso-Rainforest-and-Beach-Hotel.webp',hot:'Mejor precio',
  inc:['Hospedaje entre selva y playa','Desayuno incluido','Piscina y jardines','Financiamiento disponible'],no:['Transporte terrestre (cotizable)','Tours de canopy o rafting']},
 {id:'palma-real',t:'Hotel Palma Real',d:'honduras',l:'La Ceiba, Atlántida',p:86,u:'por persona',n:'2 días / 1 noche',tipo:'Todo incluido',img:WP+'2017/01/Hotel-Palma-Real-Promo.webp',
  inc:['Plan todo incluido','Piscinas y área infantil','Acceso a playa','Ideal para familias'],no:['Transporte terrestre (cotizable)']},
 {id:'nueva-york',t:'Nueva York en temporada navideña',d:'usa',l:'Nueva York, EE. UU.',p:0,n:'5 días / 4 noches',tipo:'Ciudad',img:US('1496442226666-8d4d0e62e6e9'),hot:'Internacional',
  inc:['Boleto aéreo desde San Pedro Sula','Hotel en Manhattan','Traslados aeropuerto','Asesoría de visa'],no:['Alimentación','Visa y pasaporte'],
  itin:[['Día 1 · Llegada','Vuelo, traslado al hotel y paseo por Times Square.'],['Día 2 · Midtown','Rockefeller Center, Quinta Avenida y Central Park.'],['Día 3 · Downtown','Estatua de la Libertad, Wall Street y Brooklyn Bridge.'],['Día 4 · Libre','Compras o espectáculo en Broadway.'],['Día 5 · Regreso','Traslado al aeropuerto.']]},
 {id:'cancun',t:'Cancún todo incluido',d:'caribe',l:'Quintana Roo, México',p:0,n:'5 días / 4 noches',tipo:'Todo incluido',img:US('1510097467424-192d713fd8b2'),hot:'Internacional',
  inc:['Vuelo + hotel','Plan todo incluido','Traslados aeropuerto–hotel','Asistencia en viaje'],no:['Tours opcionales (Xcaret, Chichén Itzá)'],
  itin:[['Día 1 · Llegada','Vuelo y traslado al hotel en la zona hotelera.'],['Días 2–4 · Playa y tours','Días libres o tours opcionales a parques y cenotes.'],['Día 5 · Regreso','Traslado al aeropuerto.']]},
 {id:'crucero-caribe',t:'Crucero por el Caribe occidental',d:'crucero',l:'Salida desde Miami',p:0,n:'5 a 7 noches',tipo:'Crucero',img:US('1548574505-5e239809ee19'),hot:'Crucero',
  inc:['Camarote a elección','Comidas a bordo','Entretenimiento a bordo','Paradas en islas del Caribe'],no:['Vuelo a puerto de salida (cotizable)','Excursiones en tierra','Propinas a bordo'],
  itin:[['Embarque','Llegada al puerto y bienvenida a bordo.'],['Días en altamar','Restaurantes, shows y piscinas del barco.'],['Puertos del Caribe','Paradas en destinos como Cozumel, Roatán o Gran Caimán, según itinerario.'],['Desembarque','Regreso al puerto de salida.']]},
 {id:'europa-madrid',t:'Europa clásica: Madrid y más',d:'europa',l:'España y Europa',p:0,n:'10 a 15 días',tipo:'Circuito guiado',img:US('1539037116277-4db20889f2d4'),hot:'Internacional',
  inc:['Vuelos internacionales','Hoteles céntricos','Circuito con guía en español','Desayunos diarios'],no:['Comidas no especificadas','Entradas a museos'],
  itin:[['Llegada a Madrid','Traslado y recorrido por el centro histórico.'],['Circuito','Ciudades de España y Europa según el programa elegido.'],['Regreso','Vuelo de vuelta a Honduras.']]}
];
const byId = id => PKG.find(p => p.id === id);

/* WhatsApp */
function wa(msg){ window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank','noopener'); }
document.addEventListener('click', e => { const a = e.target.closest('[data-wa]'); if (a){ e.preventDefault(); wa(a.dataset.wa || 'Hola Touristik, quiero información.'); } });

/* Precio */
function precio(p, big){
  return p.p ? `<div class="price"><small>Desde</small><b>$${p.p}</b> <em>${p.u}</em></div>`
             : `<div class="price"><small>Precio</small><b class="q">A cotizar</b></div>`;
}

/* Tarjeta */
function card(p){
  return `<a class="card" href="paquete.html?id=${p.id}">
   <div class="ph"><img loading="lazy" src="${p.img}" alt="${p.t}">${p.hot?`<span class="tag ${p.p?'hot':''}">${p.hot}</span>`:''}</div>
   <div class="bd">
    <div class="loc">${ic('pin')}${p.l} · ${p.n}</div>
    <h3>${p.t}</h3>
    <ul>${p.inc.slice(0,3).map(i=>`<li>${ic('check')}${i}</li>`).join('')}</ul>
    <div class="ft">${precio(p)}<span class="btn btn-p">Ver paquete</span></div>
   </div></a>`;
}

/* Layout compartido */
function layout(active){
  const nav = [['index.html','Inicio'],['paquetes.html','Paquetes'],['destinos.html','Destinos'],['servicios.html','Servicios'],['nosotros.html','Nosotros'],['contacto.html','Contacto']];
  document.getElementById('top').innerHTML = `
  <div class="proto">Prototipo de propuesta para Touristik HN · Precios de Honduras tomados del sitio actual · Fotos internacionales de referencia</div>
  <header class="site"><div class="wrap">
   <a class="logo" href="index.html"><img src="assets/logo-color.png" alt="Touristik, agencia de viajes"></a>
   <nav class="main" id="nav">${nav.map(([h,t])=>`<a href="${h}" class="${active===h?'on':''}">${t}</a>`).join('')}</nav>
   <div class="h-ctas">
    <a class="help" href="tel:${TEL}"><span class="ic">${ic('phone')}</span><span><small>¿Necesitas ayuda?</small><b>${TEL_TXT}</b></span></a>
    <a class="btn btn-p btn-r" href="#" data-wa="Hola Touristik, quiero cotizar un viaje.">Cotizar gratis</a>
    <button class="burger" aria-label="Menú" onclick="document.getElementById('nav').classList.toggle('open')">${ic('menu')}</button>
   </div>
  </div></header>`;
  document.getElementById('bottom').innerHTML = `
  <footer class="site"><div class="wrap">
   <div class="cols">
    <div><a class="logo" href="index.html"><img src="assets/logo-blanco.png" alt="Touristik"></a>
     <p>Agencia de viajes en San Pedro Sula. Paquetes nacionales e internacionales, boletos aéreos, cruceros y renta de autos, con atención personalizada.</p>
     <div class="soc">
      <a href="https://www.facebook.com/touristikhn" target="_blank" rel="noopener" aria-label="Facebook"><svg class="ico ico-f" viewBox="0 0 24 24"><path d="M14 8V6c0-.9.6-1 1-1h2V2h-3c-3 0-4 2-4 4v2H8v3h2v11h4V11h3l.5-3z"/></svg></a>
      <a href="https://www.instagram.com/touristikhn/" target="_blank" rel="noopener" aria-label="Instagram"><svg class="ico" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/></svg></a>
      <a href="https://www.tiktok.com/@touristikhn" target="_blank" rel="noopener" aria-label="TikTok"><svg class="ico ico-f" viewBox="0 0 24 24"><path d="M16 3c.3 2.2 1.7 3.7 4 4v3c-1.5 0-2.9-.4-4-1.2V15a6 6 0 1 1-6-6v3.2a2.8 2.8 0 1 0 2.8 2.8V3z"/></svg></a>
      <a href="https://www.youtube.com/@TOURISTIK-HN" target="_blank" rel="noopener" aria-label="YouTube"><svg class="ico ico-f" viewBox="0 0 24 24"><path d="M22 8.2a3 3 0 0 0-2-2C18.2 5.7 12 5.7 12 5.7s-6.2 0-8 .5a3 3 0 0 0-2 2A31 31 0 0 0 1.7 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2 2c1.8.5 8 .5 8 .5s6.2 0 8-.5a3 3 0 0 0 2-2c.3-1.2.3-3.8.3-3.8s0-2.6-.3-3.8zM10 15V9l5.2 3z"/></svg></a>
     </div></div>
    <div><h4>Paquetes</h4><ul>${Object.entries(DEST).map(([k,v])=>`<li><a href="paquetes.html?destino=${k}">${v.n}</a></li>`).join('')}</ul></div>
    <div><h4>Empresa</h4><ul><li><a href="servicios.html">Servicios</a></li><li><a href="nosotros.html">Nosotros</a></li><li><a href="contacto.html#faq">Preguntas frecuentes</a></li><li><a href="contacto.html">Contacto</a></li></ul></div>
    <div><h4>Contacto</h4><ul><li><a href="tel:${TEL}">${TEL_TXT}</a></li><li><a href="#" data-wa="Hola Touristik, quiero información.">WhatsApp ${WA_TXT}</a></li><li><a href="mailto:${MAIL}">${MAIL}</a></li><li>Edificios Castro Valle, 6.ª Av. 11 Calle NO, San Pedro Sula, Cortés</li></ul></div>
   </div>
   <div class="legal"><span>© 2026 TOURISTIK-HN, S.A. de C.V. Todos los derechos reservados.</span><span>Política de privacidad · Términos y condiciones</span></div>
  </div></footer>
  <a class="wa-fab" href="#" data-wa="Hola Touristik, quiero información sobre sus paquetes.">${WA_SVG}¿Te ayudamos?</a>
  <nav class="mbar"><a href="tel:${TEL}">${ic('phone')}Llamar</a><a href="paquetes.html">${ic('bag')}Paquetes</a><a class="w" href="#" data-wa="Hola Touristik, quiero cotizar un viaje.">${WA_SVG}WhatsApp</a></nav>`;
}
const qs = k => new URLSearchParams(location.search).get(k);

/* Bloque CTA reutilizable */
function ctaBand(){
  return `<div class="cta-band"><div><h2>¿No encuentras el viaje que buscas?</h2><p>Cuéntanos destino, fechas y presupuesto. Un asesor te arma una propuesta a la medida, sin compromiso.</p></div>
  <div class="ctas"><a class="btn btn-w btn-lg" href="#" data-wa="Hola Touristik, quiero un viaje a la medida.">${WA_SVG}Cotizar por WhatsApp</a><a class="btn btn-ow btn-lg" href="tel:${TEL}">${ic('phone')}${TEL_TXT}</a></div></div>`;
}
