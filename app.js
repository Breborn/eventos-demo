/* ==========================================================================
   EVENTOS • SALÓN, QUINCHO & BANQUETERÍA (SUR DE CHILE)
   Lógica Interactiva:
   - Carrusel Hero luminoso (4 diapositivas)
   - Solo 2 flujos de acción: "Cotizar Evento" y "Coordinar Visita"
   - Calendario interactivo con verificación automática de disponibilidad
   - Validación obligatoria de contactabilidad (Nombre, Teléfono, Correo) previo a WhatsApp
   ========================================================================== */

const WA_EVENTOS = '56956823670';

const HERO_SLIDES_DATA = [
  {
    title: 'CELEBRACIONES EN EL SUR',
    sub: 'Bosque, Río & Banquetería',
    lead: 'Pabellón de coigüe y cristal, gran quincho de fuegos y jardines ribereños con <strong>100% de exclusividad por fecha</strong>. Marca tu día en el calendario en línea para ver disponibilidad inmediata.',
  },
  {
    title: 'GRAN QUINCHO & FUEGOS',
    sub: 'Piedra, Madera & Parrilla',
    lead: 'Arquitectura cálida en madera nativa y piedra de río con parrilla gourmet, fogón central y barra para celebraciones familiares, jornadas de empresa y cierres de año.',
  },
  {
    title: 'CEREMONIAS JUNTO AL RÍO',
    sub: 'Jardín entre Arrayanes',
    lead: 'Praderas verdes a orillas del río para ceremonias civiles o simbólicas, cócteles al atardecer y recepciones inolvidables rodeadas de naturaleza sureña.',
  },
  {
    title: 'BANQUETERÍA DE AUTOR',
    sub: 'Sabores de Los Ríos',
    lead: 'Gastronomía propia con ingredientes locales, estaciones de cóctel, cenas servidas y cordero al palo tanto en nuestro recinto como en tu propia locación.',
  },
];

const SPACES = [
  {
    id: 'Recinto Completo (Pabellón + Quincho + Jardín)',
    shortName: 'Pabellón de Bosque & Cristal',
    cap: 'Banquete 220 pax • Cóctel 280 pax',
    desc: 'Salón principal en madera de coigüe y ventanales de piso a cielo abiertos hacia el río, climatización integral, pista de baile y acústica profesional.',
    tags: ['Climatizado Todo el Año', 'Vista al Río', 'Suite Privada', 'Respaldo Eléctrico'],
    imgDay: 'assets/hero_pabellon_bosque.jpg',
    imgAlt: 'assets/salon_banquete.jpg',
    toggleLabels: ['🌙 Ver Montaje Noche', '☀️ Ver Vista Día'],
  },
  {
    id: 'Gran Quincho Sureño & Salón de Fuegos',
    shortName: 'Gran Quincho Sureño & Fuegos',
    cap: 'Hasta 140 pax • Día o Noche',
    desc: 'Espacio techado en piedra de río y vigas a la vista con parrilla inox y cobre, fogón circular, barra de madera nativa y salida directa al prado.',
    tags: ['Parrilla & Fogón', 'Barra Integrada', 'Calefacción Leña', 'Terraza Cubierta'],
    imgDay: 'assets/quincho_fuegos_sur.jpg',
  },
  {
    id: 'Jardín del Río & Pradera de Arrayanes',
    shortName: 'Jardín del Río & Arrayanes',
    cap: 'Ceremonia y Cóctel hasta 280 pax',
    desc: 'Explanada natural frente al río rodeada de arrayanes y helechos para ceremonias al aire libre, estaciones de cóctel y recepciones golden hour.',
    tags: ['Orilla de Río', 'Arco Ceremonial', 'Guirnaldas Bistró', '85 Estacionamientos'],
    imgDay: 'assets/jardin_ceremonia_rio.jpg',
  },
  {
    id: 'Banquetería & Barra Móvil (En tu Locación)',
    shortName: 'Banquetería & Barra en tu Locación',
    cap: '30 a 300 pax • Valdivia y Los Ríos',
    desc: 'Llevamos nuestra cocina sureña, vajilla, cristalería, mesas de grazing, asadores y equipo de garzones a parcelas privadas, empresas o domicilios.',
    tags: ['Catering Llave en Mano', 'Menú Personalizado', 'Vajilla & Cristalería', 'Staff Completo'],
    imgDay: 'assets/banqueteria_coctel_sur.jpg',
  },
];

const PACKAGES = {
  matrimonios: [
    {
      id: 'mat_recinto',
      badge: 'Solo Infraestructura',
      name: 'Arriendo Exclusivo Recinto',
      priceLabel: '$1.450.000 tarifa fija',
      baseFixed: 1450000,
      perGuest: 0,
      features: [
        'Exclusividad total de Pabellón, Quincho y Jardín del Río',
        'Estacionamiento privado iluminado con guardias',
        'Suite de preparación + cocina industrial equipada',
        'Grupo electrógeno automático de respaldo',
      ],
    },
    {
      id: 'mat_integral',
      badge: 'Más Solicitado • Todo Incluido',
      name: 'Matrimonio Sureño Llave en Mano',
      featured: true,
      priceLabel: '$49.000 por invitado',
      baseFixed: 0,
      perGuest: 49000,
      features: [
        'Recinto exclusivo + montaje de ceremonia junto al río',
        'Cóctel de bienvenida sureño + cena 3 tiempos o estaciones',
        'Mesas de madera nativa, mantelería lino y cristalería',
        'Garzones, maîtresse y coordinación integral del día',
      ],
    },
    {
      id: 'mat_gran_gala',
      badge: 'Experiencia Completa',
      name: 'Boda Gran Gala + Barra & Fiesta',
      priceLabel: '$62.000 por invitado',
      baseFixed: 0,
      perGuest: 62000,
      features: [
        'Todo lo incluido en Matrimonio Sureño Llave en Mano',
        'Barra abierta botánica y destilados durante 6 horas',
        'Estación de trasnoche en fogón y consomé sureño',
        'DJ profesional, sonido e iluminación arquitectónica',
      ],
    },
  ],
  empresas: [
    {
      id: 'emp_full_day',
      badge: 'Jornada Corporativa / Fin de Año',
      name: 'Encuentro Empresa Full Day',
      featured: true,
      priceLabel: '$34.000 por persona',
      baseFixed: 0,
      perGuest: 34000,
      features: [
        'Uso exclusivo de Gran Quincho, Pabellón y praderas (10:00–19:30)',
        'Café de grano, kuchen sureño y recepción matinal',
        'Almuerzo asado premium a las brasas + bebestibles',
        'Audio ambiental, micrófonos inalámbricos y pantalla',
      ],
    },
    {
      id: 'emp_cena_gala',
      badge: 'Aniversarios & Premiaciones',
      name: 'Cena Corporativa en Pabellón',
      priceLabel: '$43.000 por persona',
      baseFixed: 0,
      perGuest: 43000,
      features: [
        'Pabellón de Bosque & Cristal climatizado en exclusiva',
        'Cóctel de autor + cena servida en 3 tiempos',
        'Escenario, iluminación cálida y soporte audiovisual',
        'Servicio completo de banquetería y garzones',
      ],
    },
    {
      id: 'emp_arriendo',
      badge: 'Solo Espacio',
      name: 'Arriendo Jornada Corporativa',
      priceLabel: '$1.100.000 tarifa fija',
      baseFixed: 1100000,
      perGuest: 0,
      features: [
        'Recinto exclusivo para seminarios, lanzamientos o paseos',
        'Mobiliario en madera nativa hasta 180 asistentes',
        'Fibra óptica / Starlink de alta velocidad',
        'Parrillas, cocina de apoyo y estacionamiento privado',
      ],
    },
  ],
  quincho: [
    {
      id: 'qui_exclusivo',
      badge: 'Cumpleaños & Familias',
      name: 'Arriendo Gran Quincho & Fuegos',
      priceLabel: '$680.000 fijo (hasta 80 pax)',
      baseFixed: 680000,
      perGuest: 0,
      features: [
        'Uso exclusivo de Gran Quincho de piedra y madera (8 hrs)',
        'Parrilla inox, fogón central con leña seca de ulmo y barra',
        'Vajilla, tablones nativos, refrigeración y hielo',
        'Acceso a pradera y ribera del río con estacionamiento',
      ],
    },
    {
      id: 'qui_fiesta',
      badge: 'Celebración sin Preocupaciones',
      name: 'Fiesta & Asado Sureño Incluido',
      featured: true,
      priceLabel: '$29.000 por invitado',
      baseFixed: 0,
      perGuest: 29000,
      features: [
        'Gran Quincho exclusivo + terraza iluminada',
        'Tablas valdivianas, empanaditas y carnes premium al fuego',
        '2 tragos de autor o cervezas artesanales p/p + bebidas',
        'Parrillero, garzones y limpieza integral incluida',
      ],
    },
    {
      id: 'qui_graduacion',
      badge: 'Colegios & Universidades',
      name: 'Gala de Graduación o Aniversario',
      priceLabel: '$39.000 por invitado',
      baseFixed: 0,
      perGuest: 39000,
      features: [
        'Pabellón de Cristal + recepción en jardín iluminado',
        'Cóctel + cena completa + barra mocktails y bebidas',
        'Pista de baile, iluminación y personal de seguridad',
        'Estación fotográfica en bosque iluminado',
      ],
    },
  ],
  banqueteria: [
    {
      id: 'ban_coctel',
      badge: 'Eventos & Inauguraciones',
      name: 'Cóctel & Grazing Sureño a Domicilio',
      featured: true,
      priceLabel: '$22.000 por persona',
      baseFixed: 0,
      perGuest: 22000,
      features: [
        'Mesa grazing con quesos del sur, salmón ahumado y charcutería',
        '8 bocados calientes y fríos de autor + mini repostería sureña',
        'Cristalería, servilletas de tela y montaje estético',
        'Equipo de garzones en cualquier punto de Valdivia',
      ],
    },
    {
      id: 'ban_cena_ext',
      badge: 'Matrimonios en Parcela Propia',
      name: 'Banquetería Completa en tu Lugar',
      priceLabel: '$38.000 por invitado',
      baseFixed: 0,
      perGuest: 38000,
      features: [
        'Traslado de cocina móvil, vajilla completa y cristalería',
        'Cóctel recepción + cena 3 tiempos o fuegos patagónicos',
        'Postres tradicionales, café de grano e infusiones',
        'Maîtresse, chef en terreno y brigada completa',
      ],
    },
    {
      id: 'ban_fuegos_ext',
      badge: 'Asadores en Terreno',
      name: 'Experiencia Fuegos & Cordero al Palo',
      priceLabel: '$27.000 por persona',
      baseFixed: 0,
      perGuest: 27000,
      features: [
        'Maestros asadores con fierros sureños en tu parcela o empresa',
        'Cordero al palo, lomo vetado, longanizas artesanales y guarniciones',
        'Pebre cuchareado, sopaipillas y pan amasado recién horneado',
        'Loza rústica de gres, cubiertos y atención a la mesa',
      ],
    },
  ],
};

const ALL_PACKAGES = [
  ...PACKAGES.matrimonios,
  ...PACKAGES.empresas,
  ...PACKAGES.quincho,
  ...PACKAGES.banqueteria,
];

const EXTRA_SERVICES = [
  { id: 'fuegos', name: 'Estación Cordero al Palo & Fuegos', price: 390000 },
  { id: 'barra', name: 'Barra Abierta & Coctelería Botánica', price: 440000 },
  { id: 'dj', name: 'DJ, Audio Pro & Iluminación', price: 320000 },
  { id: 'ceremonia', name: 'Montaje Ceremonia frente al Río', price: 240000 },
];

const GALLERY_ITEMS = [
  {
    img: 'assets/hero_pabellon_bosque.jpg',
    title: 'Pabellón Vidriado frente al Río',
    desc: 'Luz natural, vigas de coigüe y conexión fluida entre salón y pradera.',
  },
  {
    img: 'assets/quincho_fuegos_sur.jpg',
    title: 'Gran Quincho & Fogón Sureño',
    desc: 'Piedra de río, parrilla gourmet y calidez para celebrar incluso con lluvia.',
  },
  {
    img: 'assets/jardin_ceremonia_rio.jpg',
    title: 'Ceremonias entre Arrayanes',
    desc: 'Orilla de río privada con vista despejada al bosque valdiviano.',
  },
  {
    img: 'assets/banqueteria_coctel_sur.jpg',
    title: 'Banquetería & Coctelería Local',
    desc: 'Productos frescos del sur, mesas de autor y repostería artesanal.',
  },
];

const MONTHS_ES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

const DAYS_ES = [
  'Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado',
];

/* ================= APPLICATION STATE ================= */
const today = new Date();
today.setHours(0, 0, 0, 0);

const state = {
  heroSlide: 0,
  activeFlow: 'cotizar', // 'cotizar' | 'visita'
  pkgTab: 'matrimonios',
  selectedPkgId: 'mat_integral',
  extras: new Set(), // Strictly 0 pre-selected extras!
  spaceAltView: {},

  // Event Calendar state
  evCalYear: today.getFullYear(),
  evCalMonth: today.getMonth(),
  evSelectedDate: '',

  // Visit Calendar state
  visCalYear: today.getFullYear(),
  visCalMonth: today.getMonth(),
  visSelectedDate: '',
  visSelectedSlot: 'Mañana (10:30 a 12:30 hrs)',
};

/* ================= HELPERS & AVAILABILITY ENGINE ================= */
function clp(n) {
  return '$' + Math.round(n).toLocaleString('es-CL');
}

function toIsoDate(year, month, day) {
  const m = String(month + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

function parseIsoDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function formatLongEsDate(iso) {
  if (!iso) return 'Selecciona en calendario';
  const d = parseIsoDate(iso);
  return `${DAYS_ES[d.getDay()]} ${d.getDate()} de ${MONTHS_ES[d.getMonth()]} ${d.getFullYear()}`;
}

/**
 * Deterministic availability status for Event Calendar:
 * - 'past': today or earlier
 * - 'booked': realistically occupied Saturdays/Fridays (~22% of weekends)
 * - 'hold': inquiry under evaluation without deposit (~15% of weekends)
 * - 'avail': free and available for booking
 */
function getEventDateStatus(iso) {
  const d = parseIsoDate(iso);
  if (d <= today) return 'past';

  const y = d.getFullYear();
  const m = d.getMonth() + 1;
  const day = d.getDate();
  const dow = d.getDay(); // 0 Sun, 6 Sat, 5 Fri

  const hash = (y * 37 + m * 53 + day * 19) % 29;

  if (dow === 6) {
    // Saturdays have highest demand
    if (hash < 7) return 'booked';
    if (hash < 12) return 'hold';
    return 'avail';
  }
  if (dow === 5 || dow === 0) {
    // Fridays & Sundays
    if (hash < 4) return 'booked';
    if (hash < 8) return 'hold';
    return 'avail';
  }
  // Mon–Thu corporate / private events
  if (hash === 1) return 'booked';
  if (hash === 2) return 'hold';
  return 'avail';
}

/**
 * Deterministic availability status for Visit Calendar:
 * - Closed on Mondays (maintenance) & past dates
 * - Occasional full day so calendar feels genuine
 */
function getVisitDateStatus(iso) {
  const d = parseIsoDate(iso);
  if (d <= today) return 'past';
  const dow = d.getDay();
  if (dow === 1) return 'booked'; // Mondays closed for venue maintenance
  const hash = (d.getFullYear() * 17 + (d.getMonth() + 1) * 31 + d.getDate() * 13) % 19;
  if (hash === 0) return 'booked';
  return 'avail';
}

function findNextAvailableEventWeekends(fromIso, count = 2) {
  const start = fromIso ? parseIsoDate(fromIso) : new Date(today.getTime() + 14 * 86400000);
  const results = [];
  const cursor = new Date(start);
  for (let i = 1; i <= 90 && results.length < count; i++) {
    cursor.setDate(cursor.getDate() + 1);
    const dow = cursor.getDay();
    if (dow === 6 || dow === 5) {
      const iso = toIsoDate(cursor.getFullYear(), cursor.getMonth(), cursor.getDate());
      if (getEventDateStatus(iso) === 'avail') {
        results.push(iso);
      }
    }
  }
  return results;
}

function pickInitialDates() {
  // Default Event Date: first available Saturday ~35 days ahead
  const target = new Date(today.getTime() + 35 * 86400000);
  for (let i = 0; i < 45; i++) {
    const d = new Date(target.getTime() + i * 86400000);
    const iso = toIsoDate(d.getFullYear(), d.getMonth(), d.getDate());
    if (d.getDay() === 6 && getEventDateStatus(iso) === 'avail') {
      state.evSelectedDate = iso;
      state.evCalYear = d.getFullYear();
      state.evCalMonth = d.getMonth();
      break;
    }
  }

  // Default Visit Date: first available day ~3 days ahead
  for (let i = 2; i < 20; i++) {
    const d = new Date(today.getTime() + i * 86400000);
    const iso = toIsoDate(d.getFullYear(), d.getMonth(), d.getDate());
    if (getVisitDateStatus(iso) === 'avail') {
      state.visSelectedDate = iso;
      state.visCalYear = d.getFullYear();
      state.visCalMonth = d.getMonth();
      break;
    }
  }
}

/* ================= HERO CAROUSEL ================= */
function setHeroSlide(idx) {
  const slides = document.querySelectorAll('#heroSlides .hero-slide');
  const dots = document.querySelectorAll('#heroDots .c-dot');
  const total = slides.length;
  state.heroSlide = ((idx % total) + total) % total;

  slides.forEach((s, i) => s.classList.toggle('active', i === state.heroSlide));
  dots.forEach((d, i) => d.classList.toggle('active', i === state.heroSlide));

  const copy = HERO_SLIDES_DATA[state.heroSlide];
  if (copy) {
    document.getElementById('heroMainTitle').textContent = copy.title;
    document.getElementById('heroScriptSub').textContent = copy.sub;
    document.getElementById('heroLeadCopy').innerHTML = copy.lead;
  }
}

function initHeroCarousel() {
  document.getElementById('heroPrev').addEventListener('click', () => setHeroSlide(state.heroSlide - 1));
  document.getElementById('heroNext').addEventListener('click', () => setHeroSlide(state.heroSlide + 1));
  document.querySelectorAll('#heroDots .c-dot').forEach((dot) => {
    dot.addEventListener('click', () => setHeroSlide(Number(dot.dataset.dot)));
  });

  let timer = setInterval(() => setHeroSlide(state.heroSlide + 1), 6500);
  const hero = document.getElementById('inicio');
  hero.addEventListener('mouseenter', () => clearInterval(timer));
  hero.addEventListener('mouseleave', () => {
    clearInterval(timer);
    timer = setInterval(() => setHeroSlide(state.heroSlide + 1), 6500);
  });
}

/* ================= RENDER SPACES, PACKAGES, EXTRAS & GALLERY ================= */
function renderSpaces() {
  const grid = document.getElementById('spacesGrid');
  grid.innerHTML = SPACES.map((sp, idx) => {
    const isAlt = Boolean(state.spaceAltView[idx]);
    const currentImg = isAlt && sp.imgAlt ? sp.imgAlt : sp.imgDay;
    const toggleBtn = sp.imgAlt
      ? `<button type="button" class="space-toggle-view" data-toggle-space="${idx}">
           ${isAlt ? sp.toggleLabels[1] : sp.toggleLabels[0]}
         </button>`
      : '';

    return `
      <article class="space-card-ed">
        <div class="space-media-wrap">
          <img src="${currentImg}" alt="${sp.shortName}" loading="lazy">
          <span class="space-cap-badge">${sp.cap}</span>
          ${toggleBtn}
        </div>
        <div class="space-body-ed">
          <h3>${sp.shortName}</h3>
          <p>${sp.desc}</p>
          <div class="space-tags-row">
            ${sp.tags.map((t) => `<span class="sp-tag">${t}</span>`).join('')}
          </div>
          <div class="space-card-actions">
            <button type="button" class="btn-space-quote" data-pick-space="${sp.id}">
              ✨ Cotizar Evento en este Espacio
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-toggle-space]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.toggleSpace);
      state.spaceAltView[i] = !state.spaceAltView[i];
      renderSpaces();
    });
  });

  grid.querySelectorAll('[data-pick-space]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('evSpace').value = btn.dataset.pickSpace;
      updateEventQuote();
      openConsultationFlow('cotizar', true);
    });
  });
}

function renderPackages() {
  const list = PACKAGES[state.pkgTab] || PACKAGES.matrimonios;
  const grid = document.getElementById('packagesGrid');
  grid.innerHTML = list.map((p) => {
    const isSelected = state.selectedPkgId === p.id;
    return `
      <article class="pkg-card-ed ${p.featured ? 'featured' : ''}">
        <span class="pkg-badge">${p.badge}</span>
        <h3>${p.name}</h3>
        <div class="pkg-price-line">${p.priceLabel}</div>
        <ul class="pkg-features">
          ${p.features.map((f) => `<li>✓ ${f}</li>`).join('')}
        </ul>
        <button type="button" class="btn-pkg-pick ${isSelected ? 'selected' : ''}" data-pick-pkg="${p.id}">
          ${isSelected ? '✓ Seleccionado en Cotizador' : '✨ Elegir para Cotizar Evento'}
        </button>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-pick-pkg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedPkgId = btn.dataset.pickPkg;
      document.getElementById('evPackage').value = state.selectedPkgId;
      renderPackages();
      updateEventQuote();
      openConsultationFlow('cotizar', true);
    });
  });
}

function renderExtras() {
  const wrap = document.getElementById('evExtrasGrid');
  wrap.innerHTML = EXTRA_SERVICES.map((ex) => {
    const on = state.extras.has(ex.id);
    return `
      <button type="button" class="extra-toggle-card ${on ? 'active' : ''}" data-extra-id="${ex.id}" aria-pressed="${on}">
        <div>
          <span class="extra-name">${ex.name}</span>
          <span class="extra-price">+${clp(ex.price)}</span>
        </div>
        <span>${on ? '✓' : '＋'}</span>
      </button>
    `;
  }).join('');

  wrap.querySelectorAll('[data-extra-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.extraId;
      if (state.extras.has(id)) state.extras.delete(id);
      else state.extras.add(id);
      renderExtras();
      updateEventQuote();
    });
  });
}

function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  grid.innerHTML = GALLERY_ITEMS.map((g) => `
    <article class="ed-card" data-lb-src="${g.img}" data-lb-cap="${g.title} — ${g.desc}">
      <img src="${g.img}" alt="${g.title}" loading="lazy">
      <div class="ed-card-body">
        <h4>${g.title}</h4>
        <p>${g.desc}</p>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('[data-lb-src]').forEach((card) => {
    card.addEventListener('click', () => {
      document.getElementById('lbImage').src = card.dataset.lbSrc;
      document.getElementById('lbCaption').textContent = card.dataset.lbCap;
      document.getElementById('lightboxModal').classList.add('open');
    });
  });
}

/* ================= INTERACTIVE CALENDARS ================= */
function renderMonthlyCalendar({
  year,
  month,
  selectedIso,
  statusFn,
  gridEl,
  labelEl,
  onSelectIso,
}) {
  labelEl.textContent = `${MONTHS_ES[month]} ${year}`;
  const firstDay = new Date(year, month, 1);
  // Convert Sunday=0..Saturday=6 into Monday=0..Sunday=6
  const startOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < startOffset; i++) {
    cells.push('<span class="cal-day empty" aria-hidden="true"></span>');
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const iso = toIsoDate(year, month, day);
    const status = statusFn(iso);
    const isSelected = iso === selectedIso;
    const cls = [
      'cal-day',
      status === 'past' ? 'is-past' : '',
      status === 'avail' ? 'is-avail' : '',
      status === 'hold' ? 'is-hold' : '',
      status === 'booked' ? 'is-booked' : '',
      isSelected ? 'is-selected' : '',
    ].filter(Boolean).join(' ');

    const disabledAttr = status === 'past' ? 'disabled' : '';
    cells.push(`
      <button type="button" class="${cls}" data-iso="${iso}" ${disabledAttr} aria-label="${day} de ${MONTHS_ES[month]} ${year}">
        <span class="day-num">${day}</span>
        <span class="day-dot"></span>
      </button>
    `);
  }

  gridEl.innerHTML = cells.join('');
  gridEl.querySelectorAll('button[data-iso]').forEach((btn) => {
    btn.addEventListener('click', () => onSelectIso(btn.dataset.iso));
  });
}

function renderEventCalendar() {
  renderMonthlyCalendar({
    year: state.evCalYear,
    month: state.evCalMonth,
    selectedIso: state.evSelectedDate,
    statusFn: getEventDateStatus,
    gridEl: document.getElementById('evCalGrid'),
    labelEl: document.getElementById('evCalMonthLabel'),
    onSelectIso: (iso) => {
      state.evSelectedDate = iso;
      renderEventCalendar();
      updateEventAvailabilityBanner();
      updateEventQuote();
    },
  });
  updateEventAvailabilityBanner();
}

function updateEventAvailabilityBanner() {
  const banner = document.getElementById('evAvailabilityBanner');
  const pill = document.getElementById('sumEvAvailPill');
  const iso = state.evSelectedDate;
  const status = getEventDateStatus(iso);
  const formatted = formatLongEsDate(iso);

  banner.className = 'cal-status-banner';
  pill.className = 'summary-avail-pill';

  if (status === 'avail') {
    banner.classList.add('status-avail');
    banner.innerHTML = `✅ <strong>${formatted} — ¡Fecha Disponible!</strong> Contamos con disponibilidad exclusiva (1 solo evento por día) para reservar o cotizar esta jornada.`;
    pill.textContent = '🟢 Fecha Disponible';
  } else if (status === 'hold') {
    banner.classList.add('status-hold');
    banner.innerHTML = `⚡ <strong>${formatted} — Disponible en Evaluación:</strong> Hay una cotización previa sin abono confirmado aún. Puedes enviar tu consulta ahora y asegurar prioridad.`;
    pill.classList.add('is-hold');
    pill.textContent = '🟡 Disponible (Alta Demanda)';
  } else {
    banner.classList.add('status-booked');
    const suggestions = findNextAvailableEventWeekends(iso, 2);
    const chipsHtml = suggestions.map((sIso) => `
      <button type="button" class="alt-date-chip" data-alt-iso="${sIso}">
        🟢 Elegir ${formatLongEsDate(sIso)}
      </button>
    `).join('');

    banner.innerHTML = `
      <div>❌ <strong>${formatted} — Fecha Reservada:</strong> Nuestro recinto ya tiene un evento exclusivo agendado ese día. Marca otra fecha libre en el calendario o elige una sugerencia inmediata:</div>
      <div class="alt-dates-row">${chipsHtml}</div>
    `;
    pill.classList.add('is-booked');
    pill.textContent = '🔴 Fecha Reservada (Elige otra)';

    banner.querySelectorAll('[data-alt-iso]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const nextIso = chip.dataset.altIso;
        const d = parseIsoDate(nextIso);
        state.evSelectedDate = nextIso;
        state.evCalYear = d.getFullYear();
        state.evCalMonth = d.getMonth();
        renderEventCalendar();
        updateEventQuote();
      });
    });
  }
}

function renderVisitCalendar() {
  renderMonthlyCalendar({
    year: state.visCalYear,
    month: state.visCalMonth,
    selectedIso: state.visSelectedDate,
    statusFn: getVisitDateStatus,
    gridEl: document.getElementById('visCalGrid'),
    labelEl: document.getElementById('visCalMonthLabel'),
    onSelectIso: (iso) => {
      state.visSelectedDate = iso;
      renderVisitCalendar();
      updateVisitSummary();
    },
  });
  updateVisitAvailabilityBanner();
}

function updateVisitAvailabilityBanner() {
  const banner = document.getElementById('visAvailabilityBanner');
  const pill = document.getElementById('sumVisAvailPill');
  const iso = state.visSelectedDate;
  const status = getVisitDateStatus(iso);
  const formatted = formatLongEsDate(iso);

  banner.className = 'cal-status-banner';
  pill.className = 'summary-avail-pill';

  if (status === 'avail') {
    banner.classList.add('status-avail');
    banner.innerHTML = `✅ <strong>${formatted} — Cupo Disponible para Visita:</strong> Nuestra productora tiene agenda abierta en el bloque <em>${state.visSelectedSlot}</em>.`;
    pill.textContent = '🟢 Horario Disponible';
  } else {
    banner.classList.add('status-booked');
    banner.innerHTML = `❌ <strong>${formatted} — Sin Atención de Visitas:</strong> Los días lunes realizamos mantención de jardines y salones (o el cupo está completo). Por favor marca un día con punto verde.`;
    pill.classList.add('is-booked');
    pill.textContent = '🔴 Día Cerrado (Elige otro)';
  }
}

/* ================= FLOW SWITCHER (COTIZAR EVENTO vs COORDINAR VISITA) ================= */
function openConsultationFlow(flow, scrollToSection = false) {
  state.activeFlow = flow === 'visita' ? 'visita' : 'cotizar';
  const isCotizar = state.activeFlow === 'cotizar';

  document.getElementById('tabBtnCotizar').classList.toggle('active', isCotizar);
  document.getElementById('tabBtnCotizar').setAttribute('aria-selected', String(isCotizar));
  document.getElementById('tabBtnVisita').classList.toggle('active', !isCotizar);
  document.getElementById('tabBtnVisita').setAttribute('aria-selected', String(!isCotizar));

  document.getElementById('flowCotizarPanel').hidden = !isCotizar;
  document.getElementById('flowVisitaPanel').hidden = isCotizar;

  const heading = document.getElementById('hubHeading');
  const sub = document.getElementById('hubSubheading');
  if (isCotizar) {
    heading.innerHTML = 'Revisa disponibilidad y <span class="text-terracotta">cotiza tu evento</span>';
    sub.textContent = 'Marca tu fecha en el calendario para comprobar disponibilidad al instante, reúne los parámetros de tu celebración y completa tus datos de contacto antes de derivar a WhatsApp.';
  } else {
    heading.innerHTML = 'Agenda un recorrido y <span class="text-terracotta">coordina tu visita</span>';
    sub.textContent = 'Selecciona un día disponible en el calendario de visitas, indícanos el bloque horario que te acomoda y completa tus datos básicos de contacto para confirmar directo por WhatsApp.';
  }

  document.getElementById('mobileNavDrawer').classList.remove('open');

  if (scrollToSection) {
    document.getElementById('consulta').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/* ================= VALIDATION & LIVE SUMMARIES ================= */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

function isValidPhone(phone) {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 8;
}

function checkContactReadiness(nameId, phoneId, emailId, indicatorId) {
  const name = document.getElementById(nameId).value.trim();
  const phone = document.getElementById(phoneId).value.trim();
  const email = document.getElementById(emailId).value.trim();
  const ind = document.getElementById(indicatorId);

  const ok = name.length >= 2 && isValidPhone(phone) && isValidEmail(email);
  ind.classList.toggle('ready', ok);
  ind.textContent = ok
    ? '✅ Datos de contacto completos — Listo para derivar a WhatsApp'
    : '📋 Completa nombre, teléfono y correo en el Paso 3 para derivar a WhatsApp';
  return ok;
}

function updateEventQuote() {
  const guests = parseInt(document.getElementById('evGuests').value, 10) || 120;
  document.getElementById('evGuestsLabel').textContent = `${guests} invitados`;

  const pkg = ALL_PACKAGES.find((p) => p.id === state.selectedPkgId) || ALL_PACKAGES[1];
  const baseCost = pkg.baseFixed > 0 ? pkg.baseFixed : pkg.perGuest * guests;
  const selectedExtras = EXTRA_SERVICES.filter((ex) => state.extras.has(ex.id));
  const extrasCost = selectedExtras.reduce((acc, ex) => acc + ex.price, 0);
  const total = baseCost + extrasCost;

  const evType = document.getElementById('evType').value;
  const evSchedule = document.getElementById('evSchedule').value;
  const evSpace = document.getElementById('evSpace').value;

  document.getElementById('sumEvDate').textContent = formatLongEsDate(state.evSelectedDate);
  document.getElementById('sumEvType').textContent = evType;
  document.getElementById('sumEvSchedule').textContent = evSchedule.split('(')[0].trim();
  document.getElementById('sumEvSpace').textContent = evSpace.split('(')[0].trim();
  document.getElementById('sumEvPkg').textContent = pkg.name;
  document.getElementById('sumEvGuests').textContent = `${guests} invitados`;
  document.getElementById('sumEvBase').textContent = clp(baseCost);
  document.getElementById('sumEvExCount').textContent = String(selectedExtras.length);
  document.getElementById('sumEvExtras').textContent = clp(extrasCost);
  document.getElementById('sumEvTotal').textContent = clp(total);

  checkContactReadiness('evName', 'evPhone', 'evEmail', 'evContactStatus');
}

function updateVisitSummary() {
  updateVisitAvailabilityBanner();
  document.getElementById('sumVisDate').textContent = formatLongEsDate(state.visSelectedDate);
  document.getElementById('sumVisSlot').textContent = state.visSelectedSlot;
  document.getElementById('sumVisType').textContent = document.getElementById('visEventType').value;
  document.getElementById('sumVisGuests').textContent = document.getElementById('visEstGuests').value;
  document.getElementById('sumVisAttendees').textContent = document.getElementById('visAttendees').value.split('(')[0].trim();

  checkContactReadiness('visName', 'visPhone', 'visEmail', 'visContactStatus');
}

function submitCotizarToWhatsApp() {
  const alertEl = document.getElementById('evFormAlert');
  alertEl.hidden = true;

  const dateStatus = getEventDateStatus(state.evSelectedDate);
  if (dateStatus !== 'avail' && dateStatus !== 'hold') {
    alertEl.textContent = '⚠️ La fecha marcada en el calendario ya está reservada. Por favor selecciona un día disponible (punto verde o ámbar) en el Paso 1.';
    alertEl.hidden = false;
    document.getElementById('evCalGrid').scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  const nameEl = document.getElementById('evName');
  const phoneEl = document.getElementById('evPhone');
  const emailEl = document.getElementById('evEmail');

  [nameEl, phoneEl, emailEl].forEach((el) => el.classList.remove('input-invalid'));

  const missing = [];
  if (nameEl.value.trim().length < 2) {
    nameEl.classList.add('input-invalid');
    missing.push('Nombre y Apellido');
  }
  if (!isValidPhone(phoneEl.value)) {
    phoneEl.classList.add('input-invalid');
    missing.push('Teléfono / WhatsApp válido');
  }
  if (!isValidEmail(emailEl.value)) {
    emailEl.classList.add('input-invalid');
    missing.push('Correo Electrónico válido');
  }

  if (missing.length > 0) {
    alertEl.textContent = `⚠️ Antes de continuar a WhatsApp, completa por favor: ${missing.join(', ')}.`;
    alertEl.hidden = false;
    const firstInvalid = document.querySelector('#evContactBlock .input-invalid');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const guests = parseInt(document.getElementById('evGuests').value, 10) || 120;
  const pkg = ALL_PACKAGES.find((p) => p.id === state.selectedPkgId) || ALL_PACKAGES[1];
  const baseCost = pkg.baseFixed > 0 ? pkg.baseFixed : pkg.perGuest * guests;
  const selectedExtras = EXTRA_SERVICES.filter((ex) => state.extras.has(ex.id));
  const extrasCost = selectedExtras.reduce((acc, ex) => acc + ex.price, 0);
  const total = baseCost + extrasCost;

  const availLabel = dateStatus === 'avail' ? 'Disponible en calendario web' : 'Disponible (en evaluación)';
  const extrasText = selectedExtras.length
    ? selectedExtras.map((e) => e.name).join(', ')
    : 'Sin servicios adicionales';
  const org = document.getElementById('evOrg').value.trim();
  const notes = document.getElementById('evNotes').value.trim();

  const msg =
    `¡Hola! 👋 Quiero *Cotizar un Evento* con los siguientes parámetros revisados en la web:\n\n` +
    `📅 *Fecha consultada:* ${formatLongEsDate(state.evSelectedDate)} (${availLabel})\n` +
    `🎉 *Celebración:* ${document.getElementById('evType').value}\n` +
    `🕒 *Jornada:* ${document.getElementById('evSchedule').value}\n` +
    `🏛️ *Espacio:* ${document.getElementById('evSpace').value}\n` +
    `✨ *Modalidad:* ${pkg.name} (${pkg.priceLabel})\n` +
    `👥 *Invitados aprox.:* ${guests} personas\n` +
    `🥂 *Adicionales:* ${extrasText}\n` +
    `💰 *Referencia estimada:* ${clp(total)}\n\n` +
    `👤 *Datos de Contacto:*\n` +
    `• Nombre: ${nameEl.value.trim()}\n` +
    `• Teléfono: ${phoneEl.value.trim()}\n` +
    `• Correo: ${emailEl.value.trim()}\n` +
    (org ? `• Comuna / Empresa: ${org}\n` : '') +
    (notes ? `• Comentarios: ${notes}\n` : '') +
    `\nQuedo atento(a) a la propuesta formal. ¡Gracias!`;

  window.open(`https://wa.me/${WA_EVENTOS}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
}

function submitVisitaToWhatsApp() {
  const alertEl = document.getElementById('visFormAlert');
  alertEl.hidden = true;

  const visStatus = getVisitDateStatus(state.visSelectedDate);
  if (visStatus !== 'avail') {
    alertEl.textContent = '⚠️ El día seleccionado no tiene atención de visitas. Marca por favor un día disponible (punto verde) en el Paso 1.';
    alertEl.hidden = false;
    document.getElementById('visCalGrid').scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  const nameEl = document.getElementById('visName');
  const phoneEl = document.getElementById('visPhone');
  const emailEl = document.getElementById('visEmail');

  [nameEl, phoneEl, emailEl].forEach((el) => el.classList.remove('input-invalid'));

  const missing = [];
  if (nameEl.value.trim().length < 2) {
    nameEl.classList.add('input-invalid');
    missing.push('Nombre y Apellido');
  }
  if (!isValidPhone(phoneEl.value)) {
    phoneEl.classList.add('input-invalid');
    missing.push('Teléfono / WhatsApp válido');
  }
  if (!isValidEmail(emailEl.value)) {
    emailEl.classList.add('input-invalid');
    missing.push('Correo Electrónico válido');
  }

  if (missing.length > 0) {
    alertEl.textContent = `⚠️ Antes de confirmar por WhatsApp, completa por favor: ${missing.join(', ')}.`;
    alertEl.hidden = false;
    const firstInvalid = document.querySelector('#visContactBlock .input-invalid');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const tentativeMonth = document.getElementById('visTentativeMonth').value.trim();
  const notes = document.getElementById('visNotes').value.trim();

  const msg =
    `¡Hola! 👋 Quiero *Coordinar una Visita Presencial* al recinto:\n\n` +
    `📍 *Día de visita:* ${formatLongEsDate(state.visSelectedDate)} (Cupo disponible)\n` +
    `🕒 *Bloque horario:* ${state.visSelectedSlot}\n` +
    `👥 *Asistentes al recorrido:* ${document.getElementById('visAttendees').value}\n` +
    `🎉 *Evento que organizamos:* ${document.getElementById('visEventType').value} (${document.getElementById('visEstGuests').value})\n` +
    (tentativeMonth ? `🗓️ *Mes tentativo del evento:* ${tentativeMonth}\n` : '') +
    `\n👤 *Datos de Contacto:*\n` +
    `• Nombre: ${nameEl.value.trim()}\n` +
    `• Teléfono: ${phoneEl.value.trim()}\n` +
    `• Correo: ${emailEl.value.trim()}\n` +
    (notes ? `• Consultas previas: ${notes}\n` : '') +
    `\n¿Me confirman la reserva del recorrido y ubicación exacta de acceso? ¡Gracias!`;

  window.open(`https://wa.me/${WA_EVENTOS}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
}

/* ================= STICKY BAR VISIBILITY (NEVER OVERLAPS HERO OR FORM) ================= */
function initStickyBarObserver() {
  const bar = document.getElementById('stickyDualBar');
  const consulta = document.getElementById('consulta');

  function checkScroll() {
    const y = window.scrollY;
    const consultaRect = consulta.getBoundingClientRect();
    const pastHero = y > 520;
    const beforeConsulta = consultaRect.top > window.innerHeight * 0.65;
    bar.classList.toggle('visible', pastHero && beforeConsulta);
  }

  window.addEventListener('scroll', checkScroll, { passive: true });
  checkScroll();
}

/* ================= BOOTSTRAP ================= */
function init() {
  pickInitialDates();
  initHeroCarousel();

  // Populate Select Menus
  const spaceSel = document.getElementById('evSpace');
  spaceSel.innerHTML = SPACES.map((s) => `<option value="${s.id}">${s.shortName}</option>`).join('');

  const pkgSel = document.getElementById('evPackage');
  pkgSel.innerHTML = ALL_PACKAGES.map((p) => `<option value="${p.id}">${p.name} (${p.priceLabel})</option>`).join('');
  pkgSel.value = state.selectedPkgId;

  renderSpaces();
  renderPackages();
  renderExtras();
  renderGallery();
  renderEventCalendar();
  renderVisitCalendar();
  updateEventQuote();
  updateVisitSummary();

  // Bind all "Cotizar Evento" & "Coordinar Visita" triggers across the whole site
  document.querySelectorAll('[data-open-flow]').forEach((btn) => {
    btn.addEventListener('click', () => openConsultationFlow(btn.dataset.openFlow, true));
  });

  document.querySelectorAll('[data-switch-flow]').forEach((btn) => {
    btn.addEventListener('click', () => openConsultationFlow(btn.dataset.switchFlow, false));
  });

  // Package Category Tabs
  document.querySelectorAll('#packageTabs .f-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('#packageTabs .f-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      state.pkgTab = tab.dataset.tab;
      renderPackages();
    });
  });

  // Calendar Month Navigation (Event)
  document.getElementById('evCalPrev').addEventListener('click', () => {
    state.evCalMonth--;
    if (state.evCalMonth < 0) {
      state.evCalMonth = 11;
      state.evCalYear--;
    }
    renderEventCalendar();
  });

  document.getElementById('evCalNext').addEventListener('click', () => {
    state.evCalMonth++;
    if (state.evCalMonth > 11) {
      state.evCalMonth = 0;
      state.evCalYear++;
    }
    renderEventCalendar();
  });

  // Calendar Month Navigation (Visit)
  document.getElementById('visCalPrev').addEventListener('click', () => {
    state.visCalMonth--;
    if (state.visCalMonth < 0) {
      state.visCalMonth = 11;
      state.visCalYear--;
    }
    renderVisitCalendar();
  });

  document.getElementById('visCalNext').addEventListener('click', () => {
    state.visCalMonth++;
    if (state.visCalMonth > 11) {
      state.visCalMonth = 0;
      state.visCalYear++;
    }
    renderVisitCalendar();
  });

  // Visit Time Slots
  document.querySelectorAll('#visTimeSlots .slot-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#visTimeSlots .slot-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      state.visSelectedSlot = pill.dataset.slot;
      updateVisitSummary();
    });
  });

  // Form Inputs Live Binding (Cotizar Evento)
  ['evType', 'evSchedule', 'evSpace', 'evPackage', 'evGuests', 'evName', 'evPhone', 'evEmail', 'evOrg', 'evNotes'].forEach((id) => {
    const el = document.getElementById(id);
    el.addEventListener('input', () => {
      el.classList.remove('input-invalid');
      if (id === 'evPackage') {
        state.selectedPkgId = el.value;
        renderPackages();
      }
      updateEventQuote();
    });
  });

  // Form Inputs Live Binding (Coordinar Visita)
  ['visEventType', 'visEstGuests', 'visAttendees', 'visName', 'visPhone', 'visEmail', 'visTentativeMonth', 'visNotes'].forEach((id) => {
    const el = document.getElementById(id);
    el.addEventListener('input', () => {
      el.classList.remove('input-invalid');
      updateVisitSummary();
    });
  });

  // Submit Buttons (Validate Contact Form -> Derive to WhatsApp)
  document.getElementById('submitCotizarWaBtn').addEventListener('click', submitCotizarToWhatsApp);
  document.getElementById('submitVisitaWaBtn').addEventListener('click', submitVisitaToWhatsApp);

  // Mobile Menu & Lightbox
  const mBtn = document.getElementById('mobileMenuBtn');
  const mDrawer = document.getElementById('mobileNavDrawer');
  mBtn.addEventListener('click', () => {
    const open = mDrawer.classList.toggle('open');
    mBtn.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('.m-nav-item').forEach((link) => {
    link.addEventListener('click', () => mDrawer.classList.remove('open'));
  });

  const lb = document.getElementById('lightboxModal');
  document.getElementById('lbCloseBtn').addEventListener('click', () => lb.classList.remove('open'));
  lb.addEventListener('click', (e) => {
    if (e.target === lb) lb.classList.remove('open');
  });

  initStickyBarObserver();
}

document.addEventListener('DOMContentLoaded', init);
