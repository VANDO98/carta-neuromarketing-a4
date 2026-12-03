const STORAGE_KEY = '1up_cafe_menu_v8';

const PAPER_COLORS = {
  marfil: '#FAF7F2',
  blanco: '#FFFFFF',
  mantequilla: '#F6EFE2',
  perla: '#F2F0EC'
};

const PALETTES = {
  espresso: { accent: '#261C15', accentTint: '#F2EAE0', ink: '#221B16' },
  marino: { accent: '#1F2D3D', accentTint: '#EAEFF4', ink: '#1A222B' },
  burdeos: { accent: '#6E2634', accentTint: '#F5EAEC', ink: '#2A181B' },
  salvia: { accent: '#425949', accentTint: '#ECF1ED', ink: '#1E2921' },
  terracota: { accent: '#8F432E', accentTint: '#F6ECE7', ink: '#291914' },
  ciruela: { accent: '#55354B', accentTint: '#F3ECF1', ink: '#251821' }
};

const BUILTIN_FONTS = [
  { label: 'Cinzel (Clásica Oliver)', value: "'Cinzel', Georgia, serif" },
  { label: 'Playfair Display (Serif Editorial)', value: "'Playfair Display', Georgia, serif" },
  { label: 'Cormorant Garamond (Elegante)', value: "'Cormorant Garamond', Georgia, serif" },
  { label: 'Great Vibes (Caligráfica)', value: "'Great Vibes', cursive" },
  { label: 'Oswald (Condensada Alta)', value: "'Oswald', sans-serif" },
  { label: 'DM Sans (Limpia Moderna)', value: "'DM Sans', sans-serif" },
  { label: 'Montserrat (Geométrica)', value: "'Montserrat', sans-serif" },
  { label: 'Lora (Serif Lectura)', value: "'Lora', Georgia, serif" }
];

const DEFAULT_FONTS = {
  logo: { family: "'Cinzel', Georgia, serif", size: 31 },
  script: { family: "'Great Vibes', cursive", size: 17 },
  heading: { family: "'Oswald', sans-serif", size: 12.5 },
  headingItalic: { family: "'Cormorant Garamond', Georgia, serif", size: 15.5 },
  subtitle: { family: "'Cormorant Garamond', Georgia, serif", size: 9.2 },
  body: { family: "'DM Sans', sans-serif", size: 8.2 }
};

const SKETCHES = {
  juice: `<svg class="mini-sketch" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 9h14l-2 17H11L9 9z"/><path d="M16 9l4-6h3"/><path d="M10 15h12"/><circle cx="15" cy="20" r="1.5"/></svg>`,
  cocktail: `<svg class="mini-sketch" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M8 8h16l-8 10-8-10z"/><path d="M16 18v8"/><path d="M12 26h8"/><circle cx="21" cy="7" r="2.2"/></svg>`,
  frappe: `<svg class="mini-sketch" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M10 12h12l-1.5 14h-9L10 12z"/><path d="M10 12c0-3 2.5-5 6-5s6 2 6 5"/><path d="M18 7l3-4"/></svg>`,
  coffee: `<svg class="mini-sketch" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M7 13h13v7a5 5 0 0 1-5 5h-3a5 5 0 0 1-5-5v-7z"/><path d="M20 15h2.5a2.5 2.5 0 0 1 0 5H20"/><path d="M11 8c0-1.5 1.5-2 1.5-3.5M15 8c0-1.5 1.5-2 1.5-3.5"/></svg>`,
  waffle: `<svg class="mini-sketch" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="20" height="16" rx="3"/><path d="M12 8v16M20 8v16M6 16h20"/></svg>`,
  icecream: `<svg class="mini-sketch" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M11 15l5 13 5-13"/><path d="M10 15a6 6 0 0 1 12 0"/><circle cx="16" cy="7.5" r="2"/></svg>`
};

const DEFAULT_PHOTO_URL =
  'https://images.unsplash.com/photo-1558584724-0e4d32ca55a4?auto=format&fit=crop&w=1200&q=85';

const DEFAULT_PHOTO_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360"><rect width="600" height="360" fill="#2A1D15"/><text x="300" y="185" text-anchor="middle" fill="#FAF7F2" font-family="Georgia, serif" font-size="18">Sube tu foto Food Porn aquí</text></svg>`);

const DEFAULT_DATA = {
  brandName: '1UP CAFÉ',
  brandSub1: 'Waffles',
  brandSub2: '& Frappés',
  footerNote: 'Si tienes alguna alergia, avísanos en barra. Todo se prepara al instante.',
  paperColor: 'marfil',
  palette: 'espresso',
  showSketches: true,
  fonts: structuredClone(DEFAULT_FONTS),
  customFonts: [],
  photoDataUrl: '',
  tagLeft: 'Waffle Belga',
  tagTop: '',
  tagBottom: 'Combo Estrella · 19',
  qrText: 'Escanea y juega en pareja mientras preparamos tu pedido',
  qrUrl: 'https://instagram.com',
  qrCustomDataUrl: '',
  sections: {
    combos: {
      active: true,
      title: 'Los Favoritos 1UP',
      subtitle: 'Combinaciones pensadas para disfrutar sin prisa',
      priceMode: 'inline',
      scriptTitle: false,
      sketch: '',
      items: [
        { id: 'c2', active: true, name: 'Combo Dúo Romántico', desc: 'Dos waffles dorados o crepes tibios con fruta fresca, baño brillante de fudge y dos frappés cremosos en vaso grande', price: '34' },
        { id: 'c1', active: true, name: 'Combo Estrella (El Favorito)', desc: 'Waffle belga tibio y crocante con fresas frescas y bola de helado artesanal, más frappé cremoso en vaso grande a elección', price: '19' },
        { id: 'c3', active: true, name: 'Combo Tardes Tibias', desc: 'Crepe francés recién doblado con plátano caramelizado, fudge tibio y nube de chantilly, más mocktail burbujeante', price: '17' },
        { id: 'c4', active: true, name: 'Combo Refrescante Express', desc: 'Copa doble de helado artesanal cremoso con lluvia crocante y jugo recién licuado bien helado', price: '15' }
      ]
    },
    jugos: {
      active: true,
      title: 'Jugos Clásicos',
      subtitle: 'Fruta fresca recién licuada al momento (16 oz)',
      priceMode: 'dotted',
      scriptTitle: true,
      sketch: 'juice',
      items: [
        { id: 'j1', active: true, name: 'Papaya o Piña Golden', desc: 'Recién licuado, bien frío y de dulzor natural', price: '7' },
        { id: 'j2', active: true, name: 'Naranja Pura Exprimida', desc: 'Cítrico fresco exprimido al instante, bien helado', price: '8' },
        { id: 'j3', active: true, name: 'Surtido Especial', desc: 'Mezcla refrescante y sedosa de frutas de estación', price: '9' },
        { id: 'j4', active: true, name: 'Verde Refrescante', desc: 'Piña dulce, espinaca tierna y toque de limón', price: '9' },
        { id: 'j5', active: true, name: 'Fresa con Leche', desc: 'Textura aterciopelada con espuma suave', price: '10' }
      ]
    },
    mocktails: {
      active: true,
      title: 'Mocktails Burbujeantes',
      subtitle: 'Refrescantes sin alcohol con frutas naturales',
      priceMode: 'inline',
      scriptTitle: false,
      sketch: 'cocktail',
      items: [
        { id: 'm1', active: true, name: 'Maracuyá Sunset', desc: 'Explosión cítrica helada con burbujas finas y aroma fresco a hierbabuena', price: '10' },
        { id: 'm2', active: true, name: 'Pink Lemonade 1UP', desc: 'Limón fresco, jarabe artesanal de frutos rojos y hielo picado', price: '10' },
        { id: 'm3', active: true, name: 'Strawberry Spritz', desc: 'Fresas maceradas, agua gasificada helada y toque herbal suave', price: '11' },
        { id: 'm4', active: true, name: 'Mango Citrus Splash', desc: 'Pulpa dulce de mango maduro con burbujas cítricas bien frías', price: '11' }
      ]
    },
    frappes: {
      active: true,
      title: 'Frappés Cremosos 16 oz',
      subtitle: 'Espesos, bien helados y coronados con chantilly',
      priceMode: 'inline',
      scriptTitle: true,
      sketch: 'frappe',
      items: [
        { id: 'f1', active: true, name: 'Frappé Clásico de Café', desc: 'Espresso frío batido a punto cremoso con leche helada y nube de chantilly', price: '11' },
        { id: 'f2', active: true, name: 'Frappé Cookies & Oreo', desc: 'Base cremosa de vainilla con galleta triturada crocante y baño de fudge', price: '11' },
        { id: 'f3', active: true, name: 'Frappé Fresa & Maracuyá', desc: 'Contraste dulce y cítrico con hielo frappé sedoso y fruta fresca', price: '12' },
        { id: 'f4', active: true, name: 'Frappé Supremo Nutella', desc: 'Textura ultra cremosa de avellanas y cacao con lluvia crocante en copa', price: '14' },
        { id: 'f5', active: true, name: 'Frappé Frutos Rojos', desc: 'Arándanos, fresas y mora batidos con crema suave y compota brillante', price: '14' }
      ]
    },
    cafes: {
      active: true,
      title: 'Barra Caliente',
      subtitle: 'Grano tostado medio recién molido',
      priceMode: 'dotted',
      scriptTitle: false,
      sketch: 'coffee',
      items: [
        { id: 'cf1', active: true, name: 'Americano Clásico', desc: 'Grano recién molido, tibio y de aroma intenso', price: '7' },
        { id: 'cf2', active: true, name: 'Capuccino Cremoso', desc: 'Espresso con espuma sedosa', price: '9' },
        { id: 'cf3', active: true, name: 'Latte Vainilla o Caramelo', desc: 'Suave, tibio y envolvente', price: '10' },
        { id: 'cf4', active: true, name: 'Chocolate Caliente Artesanal', desc: 'Cacao espeso y reconfortante', price: '10' }
      ]
    },
    waffles: {
      active: true,
      title: 'Waffles Artesanales',
      subtitle: 'Masa tibia y crocante recién salida de plancha',
      priceMode: 'inline',
      scriptTitle: false,
      sketch: 'waffle',
      items: [
        { id: 'w1', active: true, name: 'Waffle Clásico Dorado', desc: 'Fresas o plátano en rodajas con baño brillante de fudge, miel o leche condensada', price: '12' },
        { id: 'w2', active: true, name: 'Waffle Tentación Gelato', desc: 'Dos frutas frescas de estación, nube de chantilly y bola de helado artesanal', price: '15' },
        { id: 'w3', active: true, name: 'Waffle Princesa Berry', desc: 'Fresas maceradas, jarabe tibio de frutos rojos, chantilly y bola de helado', price: '16' },
        { id: 'w4', active: true, name: 'Waffle Mix Frutal & Nutella', desc: 'Cuatro frutas frescas, hilos generosos de Nutella tibia y helado artesanal', price: '18' },
        { id: 'w5', active: true, name: 'Waffle Oreo Crunch', desc: 'Trozos crocantes de galleta, fudge tibio brillante, chantilly y bola de helado', price: '16' }
      ]
    },
    crepes: {
      active: true,
      title: 'Crepes al Momento',
      subtitle: 'Lámina tibia y suave doblada al instante',
      priceMode: 'inline',
      scriptTitle: true,
      sketch: '',
      items: [
        { id: 'cr1', active: true, name: 'Crepe Clásico Francés', desc: 'Relleno de fresas o plátano fresco con baño brillante de fudge o leche condensada', price: '12' },
        { id: 'cr2', active: true, name: 'Crepe Fiesta Crocante', desc: 'Plátano caramelizado, lluvia de chispas, fudge tibio, chantilly y bola de helado', price: '15' },
        { id: 'cr3', active: true, name: 'Crepe Cheesecake Berry', desc: 'Relleno cremoso estilo cheesecake con galleta crocante, arándanos y compota brillante', price: '16' },
        { id: 'cr4', active: true, name: 'Crepe Mix Frutal & Helado', desc: 'Cuatro frutas frescas, fudge tibio y bola de helado que se funde al contacto', price: '17' },
        { id: 'cr5', active: true, name: 'Crepe Triple Salado', desc: 'Mantequilla aromática, jamón inglés suave y queso derretido al momento', price: '13' }
      ]
    },
    heladeria: {
      active: true,
      title: 'Heladería Artesanal',
      subtitle: 'Cremosidad fría y textura suave',
      priceMode: 'dotted',
      scriptTitle: true,
      sketch: 'icecream',
      items: [
        { id: 'h1', active: true, name: 'Cono o Vasito (1 bola)', desc: 'Cremoso y bien frío en vainilla, fresa, chocolate o lúcuma', price: '6' },
        { id: 'h2', active: true, name: 'Copa Doble (2 bolas)', desc: 'Incluye 1 topping líquido brillante', price: '10' },
        { id: 'h3', active: true, name: 'Milkshake Artesanal 16 oz', desc: 'Batido espeso y aterciopelado en fresa, Oreo o maracuyá', price: '13' },
        { id: 'h4', active: true, name: 'Ensalada de Frutas & Helado', desc: '4 frutas frescas, granola y bola cremosa', price: '14' },
        { id: 'h5', active: true, name: 'Banana Split Vertical', desc: '2 bolas, plátano, chantilly y fudge tibio', price: '15' }
      ]
    },
    vitrina: {
      active: true,
      title: 'Vitrina & Postres',
      subtitle: 'Porciones artesanales listas para acompañar tu café',
      priceMode: 'inline',
      scriptTitle: false,
      sketch: '',
      items: [
        { id: 'v1', active: true, name: 'Galleta Chispas de Chocolate', desc: 'Borde ligeramente crocante y centro suave con cacao fundente', price: '6' },
        { id: 'v2', active: true, name: 'Rollo de Canela Tibio', desc: 'Masa esponjosa aromatizada con canela y glaseado suave de vainilla', price: '10' },
        { id: 'v3', active: true, name: 'Torta Húmeda de Chocolate', desc: 'Bizcocho tibio y esponjoso con doble capa de fudge brillante', price: '13' },
        { id: 'v4', active: true, name: 'Cheesecake Cuchareable', desc: 'Capas frías de crema suave, galleta crocante y compota de frutos rojos', price: '14' },
        { id: 'v5', active: true, name: 'Brownie Tibio con Helado', desc: 'Trocito melcochudo de cacao intenso contrastado con bola de helado frío', price: '14' }
      ]
    },
    upsell: {
      active: true,
      title: 'El Toque Final',
      subtitle: 'Pequeños detalles para elevar tu antojo',
      priceMode: 'dotted',
      scriptTitle: false,
      sketch: '',
      items: [
        { id: 'u1', active: true, name: 'Bola extra de helado', desc: '', price: '4' },
        { id: 'u2', active: true, name: 'Extra Nutella tibia', desc: '', price: '4' },
        { id: 'u3', active: true, name: 'Extra Fudge tibio', desc: '', price: '3' },
        { id: 'u4', active: true, name: 'Nube de chantilly', desc: '', price: '2' },
        { id: 'u5', active: true, name: 'Porción fruta fresca', desc: '', price: '2' },
        { id: 'u6', active: true, name: 'Lluvia crocante Oreo', desc: '', price: '2' }
      ]
    }
  }
};

let state = loadState();
let zoom = 0.75;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (!parsed.fonts) parsed.fonts = structuredClone(DEFAULT_FONTS);
      if (!parsed.fonts.headingItalic) parsed.fonts.headingItalic = structuredClone(DEFAULT_FONTS.headingItalic);
      if (!parsed.fonts.subtitle) parsed.fonts.subtitle = structuredClone(DEFAULT_FONTS.subtitle);
      if (!parsed.customFonts) parsed.customFonts = [];
      if (!parsed.paperColor) parsed.paperColor = 'marfil';
      return parsed;
    }
  } catch (e) {
    console.warn('No se pudo leer localStorage:', e);
  }
  return structuredClone(DEFAULT_DATA);
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('No se pudo guardar en localStorage:', e);
  }
}

async function registerCustomFonts() {
  for (const cf of state.customFonts || []) {
    try {
      const face = new FontFace(cf.name, `url(${cf.dataUrl})`);
      await face.load();
      document.fonts.add(face);
    } catch (e) {
      console.warn('Error cargando fuente personalizada:', cf.name, e);
    }
  }
}

function applyTypography() {
  const f = state.fonts || DEFAULT_FONTS;
  const root = document.documentElement.style;
  root.setProperty('--font-logo', f.logo.family);
  root.setProperty('--size-logo', `${f.logo.size}pt`);
  root.setProperty('--font-script', f.script.family);
  root.setProperty('--size-script', `${f.script.size}pt`);
  root.setProperty('--font-heading', f.heading.family);
  root.setProperty('--size-heading', `${f.heading.size}pt`);
  root.setProperty('--font-heading-italic', (f.headingItalic || DEFAULT_FONTS.headingItalic).family);
  root.setProperty('--size-heading-italic', `${(f.headingItalic || DEFAULT_FONTS.headingItalic).size}pt`);
  root.setProperty('--font-subtitle', (f.subtitle || DEFAULT_FONTS.subtitle).family);
  root.setProperty('--size-subtitle', `${(f.subtitle || DEFAULT_FONTS.subtitle).size}pt`);
  root.setProperty('--font-body', f.body.family);
  root.setProperty('--size-body', `${f.body.size}pt`);
}

function cleanPrice(val) {
  return String(val || '').replace(/s\//gi, '').replace(/\.00\b/g, '').trim();
}

function renderSection(containerId, sectionData) {
  const el = document.getElementById(containerId);
  if (!el || !sectionData) return;

  if (sectionData.active === false) {
    el.style.display = 'none';
    return;
  }
  el.style.display = '';

  const activeItems = sectionData.items.filter((it) => it.active);
  const sketchHtml = sectionData.sketch && SKETCHES[sectionData.sketch] ? SKETCHES[sectionData.sketch] : '';
  const titleClass = sectionData.scriptTitle ? 'section-title script-style' : 'section-title';

  const itemsHtml = activeItems
    .map((item) => {
      const price = cleanPrice(item.price);
      if (sectionData.priceMode === 'dotted') {
        return `
          <div class="menu-item-dotted">
            <div class="menu-item-row">
              <span class="row-name">${escapeHtml(item.name)}</span>
              <span class="row-dots"></span>
              <span class="row-price">${escapeHtml(price)}</span>
            </div>
            ${item.desc ? `<p class="row-note">${escapeHtml(item.desc)}</p>` : ''}
          </div>
        `;
      }
      return `
        <div class="menu-item">
          <h4 class="menu-item-name">${escapeHtml(item.name)}</h4>
          <p class="menu-item-desc">
            ${escapeHtml(item.desc)}<span class="inline-price">${escapeHtml(price)}</span>
          </p>
        </div>
      `;
    })
    .join('');

  if (el.classList.contains('titled-on-border')) {
    el.innerHTML = `
      <div class="chamfer-frame"><div class="chamfer-frame-bg"></div></div>
      <div class="chamfer-content">
        <div class="border-title-pill">
          <h3 class="${titleClass}">${escapeHtml(sectionData.title)}</h3>
        </div>
        ${sectionData.subtitle ? `<p class="section-sub">${escapeHtml(sectionData.subtitle)}</p>` : ''}
        <div class="menu-list">
          ${itemsHtml}
        </div>
      </div>
    `;
  } else {
    el.innerHTML = `
      <div class="section-head">
        <div class="section-head-left">
          <h3 class="${titleClass}">${escapeHtml(sectionData.title)}</h3>
          <span class="section-rule"></span>
        </div>
        ${sketchHtml}
      </div>
      ${sectionData.subtitle ? `<p class="section-sub left-sub">${escapeHtml(sectionData.subtitle)}</p>` : ''}
      <div class="menu-list">
        ${itemsHtml}
      </div>
    `;
  }
}

function renderUpsell(containerId, sectionData) {
  const el = document.getElementById(containerId);
  if (!el || !sectionData) return;

  if (sectionData.active === false) {
    el.style.display = 'none';
    return;
  }
  el.style.display = '';

  const activeItems = sectionData.items.filter((it) => it.active);

  el.innerHTML = `
    <div class="chamfer-frame"><div class="chamfer-frame-bg"></div></div>
    <div class="chamfer-content">
      <div class="border-title-pill">
        <h3 class="section-title">${escapeHtml(sectionData.title)}</h3>
      </div>
      ${sectionData.subtitle ? `<p class="section-sub">${escapeHtml(sectionData.subtitle)}</p>` : ''}
      <div class="upsell-grid">
        ${activeItems
          .map(
            (it) => `
            <div class="menu-item-row">
              <span class="row-name">${escapeHtml(it.name)}</span>
              <span class="row-dots"></span>
              <span class="row-price">${escapeHtml(cleanPrice(it.price))}</span>
            </div>`
          )
          .join('')}
      </div>
    </div>
  `;
}

function getQrSrc() {
  if (state.qrCustomDataUrl) return state.qrCustomDataUrl;
  const url = encodeURIComponent(state.qrUrl || 'https://instagram.com');
  return `https://api.qrserver.com/v1/create-qr-code/?size=180x180&color=221B16&bgcolor=FFFFFF&data=${url}`;
}

function applyPalette() {
  const paper = PAPER_COLORS[state.paperColor] || PAPER_COLORS.marfil;
  const pal = PALETTES[state.palette] || PALETTES.espresso;
  const root = document.documentElement.style;
  root.setProperty('--paper', paper);
  root.setProperty('--accent', pal.accent);
  root.setProperty('--accent-tint', pal.accentTint);
  root.setProperty('--ink', pal.ink);

  document.querySelectorAll('[data-paper]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.paper === state.paperColor);
  });
  document.querySelectorAll('[data-palette]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.palette === state.palette);
  });
}

function setCalloutText(id, text) {
  const el = document.getElementById(id);
  if (!el) return;
  const val = String(text || '').trim();
  el.textContent = val;
  el.style.display = val ? 'block' : 'none';
}

function checkA4Overflow() {
  const badge = document.getElementById('overflow-status');
  if (!badge) return;

  const issues = [];
  ['page-1', 'page-2'].forEach((id, idx) => {
    const page = document.getElementById(id);
    const frame = page?.querySelector('.oliver-frame');
    const footer = page?.querySelector('.page-footer');
    if (!page || !frame || !footer) return;
    const frameRect = frame.getBoundingClientRect();
    const footerRect = footer.getBoundingClientRect();
    if (frame.scrollHeight > frame.clientHeight + 2 || footerRect.bottom > frameRect.bottom + 2) {
      issues.push(`Cara ${idx + 1}`);
    }
  });

  if (issues.length === 0) {
    badge.className = 'fit-badge ok';
    badge.textContent = '✓ Encaje A4 perfecto';
  } else {
    badge.className = 'fit-badge warn';
    badge.textContent = `⚠ Desborde en ${issues.join(' y ')}: oculta ítems o reduce texto`;
  }
}

function renderPreview() {
  applyPalette();
  applyTypography();

  const stage = document.getElementById('pages-stage');
  stage.classList.toggle('sketches-hidden', !state.showSketches);

  document.getElementById('render-brand-name').textContent = state.brandName;
  document.getElementById('render-brand-name-2').textContent = state.brandName;
  document.getElementById('render-brand-sub1').textContent = state.brandSub1;
  document.getElementById('render-brand-sub2').textContent = state.brandSub2;
  document.getElementById('render-footer-note').textContent = state.footerNote;

  renderSection('render-combos', state.sections.combos);
  renderSection('render-jugos', state.sections.jugos);
  renderSection('render-mocktails', state.sections.mocktails);
  renderSection('render-frappes', state.sections.frappes);
  renderSection('render-cafes', state.sections.cafes);

  renderSection('render-waffles', state.sections.waffles);
  renderSection('render-crepes', state.sections.crepes);
  renderSection('render-heladeria', state.sections.heladeria);
  renderSection('render-vitrina', state.sections.vitrina);
  renderUpsell('render-upsell', state.sections.upsell);

  const photoEl = document.getElementById('render-photo');
  photoEl.onerror = () => {
    photoEl.onerror = null;
    photoEl.src = DEFAULT_PHOTO_SVG;
  };
  photoEl.src = state.photoDataUrl || DEFAULT_PHOTO_URL;

  setCalloutText('render-tag-left', state.tagLeft);
  setCalloutText('render-tag-top', state.tagTop);
  setCalloutText('render-tag-bottom', state.tagBottom);

  const qrSrc = getQrSrc();
  document.getElementById('render-qr-1').src = qrSrc;
  document.getElementById('render-qr-2').src = qrSrc;
  document.getElementById('render-qr-text-1').textContent = state.qrText;
  document.getElementById('render-qr-text-2').textContent = state.qrText;

  requestAnimationFrame(checkA4Overflow);
}

function buildSectionEditors(containerId, sectionKeys) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';

  sectionKeys.forEach((key) => {
    const sec = state.sections[key];
    if (!sec) return;
    const isSecActive = sec.active !== false;
    const visibleCount = sec.items.filter((it) => it.active).length;
    const isOverLimit = visibleCount > 6;

    const block = document.createElement('div');
    block.className = `cat-editor${isSecActive ? '' : ' section-off'}`;

    block.innerHTML = `
      <div class="cat-editor-head">
        <span class="cat-editor-title">${escapeHtml(sec.title)}</span>
        <div style="display:flex;gap:6px;align-items:center;">
          <span class="count-pill${isOverLimit ? ' over' : ''}" title="Recomendado máximo 6 ítems visibles para decisión rápida">
            ${visibleCount}/6 ítems
          </span>
          <button type="button" class="toggle-pill ${isSecActive ? 'is-on' : ''}" data-sec-toggle="${key}">
            ${isSecActive ? 'Sección On' : 'Apagada'}
          </button>
        </div>
      </div>
      <div class="field-group">
        <label>Título de categoría</label>
        <input type="text" data-sec="${key}" data-field="title" value="${escapeAttr(sec.title)}" />
      </div>
      <div class="field-group">
        <label>Subtítulo / frase sensorial</label>
        <input type="text" data-sec="${key}" data-field="subtitle" value="${escapeAttr(sec.subtitle || '')}" />
      </div>
      <div class="items-wrap"></div>
      <button type="button" class="btn-add-item" data-add="${key}">+ Agregar ítem a ${escapeHtml(sec.title)}</button>
    `;

    const wrap = block.querySelector('.items-wrap');
    sec.items.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = `item-card${item.active ? '' : ' inactive'}`;
      card.innerHTML = `
        <div class="item-card-top">
          <input type="text" placeholder="Nombre" value="${escapeAttr(item.name)}" data-sec="${key}" data-idx="${idx}" data-prop="name" />
          <input type="text" placeholder="Precio" value="${escapeAttr(item.price)}" data-sec="${key}" data-idx="${idx}" data-prop="price" />
          <button type="button" class="toggle-pill ${item.active ? 'is-on' : ''}" data-toggle="${key}:${idx}">
            ${item.active ? 'Visible' : 'Oculto'}
          </button>
          <button type="button" class="btn-del-item" title="Eliminar" data-del="${key}:${idx}">✕</button>
        </div>
        ${
          key !== 'upsell'
            ? `<textarea placeholder="Descripción sensorial (2+ disparadores)" data-sec="${key}" data-idx="${idx}" data-prop="desc">${escapeHtml(item.desc)}</textarea>`
            : ''
        }
      `;
      wrap.appendChild(card);
    });

    container.appendChild(block);
  });
}

function buildFontsEditor() {
  const container = document.getElementById('editor-fuentes');
  if (!container) return;

  const allFonts = [
    ...BUILTIN_FONTS,
    ...(state.customFonts || []).map((cf) => ({
      label: `${cf.name} (Personalizada)`,
      value: `'${cf.name}', sans-serif`
    }))
  ];

  const roles = [
    { key: 'logo', label: '1. Nombre del Local (Logo)', step: 1, min: 18, max: 42 },
    { key: 'script', label: '2. Caligrafía del Encabezado', step: 0.5, min: 11, max: 26 },
    { key: 'heading', label: '3. Títulos de Sección (Mayúsculas)', step: 0.5, min: 9, max: 20 },
    { key: 'headingItalic', label: '4. Títulos de Sección (Cursiva)', step: 0.5, min: 11, max: 22 },
    { key: 'subtitle', label: '5. Subtítulos / Frases Sensoriales', step: 0.2, min: 7, max: 14 },
    { key: 'body', label: '6. Productos, Descripciones y Precios', step: 0.2, min: 6.5, max: 12 }
  ];

  const rolesHtml = roles
    .map((r) => {
      const cur = state.fonts[r.key] || DEFAULT_FONTS[r.key];
      const optionsHtml = allFonts
        .map(
          (f) =>
            `<option value="${escapeAttr(f.value)}" ${cur.family === f.value ? 'selected' : ''}>${escapeHtml(f.label)}</option>`
        )
        .join('');

      return `
        <div class="cat-editor">
          <div class="field-group">
            <label>${escapeHtml(r.label)}</label>
            <div class="field-row-2">
              <select data-font-role="${r.key}" data-font-prop="family">
                ${optionsHtml}
              </select>
              <input type="number" step="${r.step}" min="${r.min}" max="${r.max}" value="${cur.size}" data-font-role="${r.key}" data-font-prop="size" title="Tamaño en puntos (pt)" />
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  container.innerHTML = `
    <p class="sidebar-hint" style="margin:-16px -18px 14px;padding:10px 18px;">
      Cada jerarquía visual de la carta tiene su propio control independiente (<strong>6 roles tipográficos</strong>).
    </p>
    ${rolesHtml}
    <div class="cat-editor">
      <div class="field-group" style="margin-bottom:0;">
        <label>Subir fuente personalizada (.ttf, .otf, .woff, .woff2)</label>
        <label class="btn-secondary file-label full-width">
          Subir archivo de fuente
          <input id="input-custom-font" type="file" accept=".ttf,.otf,.woff,.woff2" hidden />
        </label>
      </div>
    </div>
    <button id="btn-reset-fonts" class="btn-secondary full-width" type="button">
      Restaurar fuentes y tamaños por defecto
    </button>
  `;
}

function syncSidebarInputs() {
  document.getElementById('input-brand-name').value = state.brandName;
  document.getElementById('input-brand-sub1').value = state.brandSub1;
  document.getElementById('input-brand-sub2').value = state.brandSub2;
  document.getElementById('input-footer-note').value = state.footerNote;
  document.getElementById('input-show-sketches').checked = state.showSketches !== false;
  document.getElementById('input-tag-left').value = state.tagLeft;
  document.getElementById('input-tag-top').value = state.tagTop;
  document.getElementById('input-tag-bottom').value = state.tagBottom;
  document.getElementById('input-qr-text').value = state.qrText;
  document.getElementById('input-qr-url').value = state.qrUrl;

  buildSectionEditors('editor-cara1', ['combos', 'jugos', 'mocktails', 'frappes', 'cafes']);
  buildSectionEditors('editor-cara2', ['waffles', 'crepes', 'heladeria', 'vitrina', 'upsell']);
  buildFontsEditor();
}

function bindEvents() {
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
    });
  });

  const simpleMap = [
    ['input-brand-name', 'brandName'],
    ['input-brand-sub1', 'brandSub1'],
    ['input-brand-sub2', 'brandSub2'],
    ['input-footer-note', 'footerNote'],
    ['input-tag-left', 'tagLeft'],
    ['input-tag-top', 'tagTop'],
    ['input-tag-bottom', 'tagBottom'],
    ['input-qr-text', 'qrText'],
    ['input-qr-url', 'qrUrl']
  ];
  simpleMap.forEach(([id, prop]) => {
    document.getElementById(id).addEventListener('input', (e) => {
      state[prop] = e.target.value;
      saveState();
      renderPreview();
    });
  });

  document.getElementById('input-show-sketches').addEventListener('change', (e) => {
    state.showSketches = e.target.checked;
    saveState();
    renderPreview();
  });

  document.querySelectorAll('[data-paper]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.paperColor = btn.dataset.paper;
      saveState();
      renderPreview();
    });
  });

  document.querySelectorAll('[data-palette]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.palette = btn.dataset.palette;
      saveState();
      renderPreview();
    });
  });

  ['editor-cara1', 'editor-cara2'].forEach((containerId) => {
    const el = document.getElementById(containerId);

    el.addEventListener('input', (e) => {
      const t = e.target;
      if (t.dataset.field === 'title' || t.dataset.field === 'subtitle') {
        state.sections[t.dataset.sec][t.dataset.field] = t.value;
        saveState();
        renderPreview();
        return;
      }
      if (t.dataset.prop) {
        const { sec, idx, prop } = t.dataset;
        state.sections[sec].items[Number(idx)][prop] = t.value;
        saveState();
        renderPreview();
      }
    });

    el.addEventListener('click', (e) => {
      const secToggle = e.target.closest('[data-sec-toggle]');
      if (secToggle) {
        const key = secToggle.dataset.secToggle;
        state.sections[key].active = state.sections[key].active === false;
        saveState();
        syncSidebarInputs();
        renderPreview();
        return;
      }

      const toggle = e.target.closest('[data-toggle]');
      if (toggle) {
        const [sec, idx] = toggle.dataset.toggle.split(':');
        const item = state.sections[sec].items[Number(idx)];
        item.active = !item.active;
        saveState();
        syncSidebarInputs();
        renderPreview();
        return;
      }

      const del = e.target.closest('[data-del]');
      if (del) {
        const [sec, idx] = del.dataset.del.split(':');
        state.sections[sec].items.splice(Number(idx), 1);
        saveState();
        syncSidebarInputs();
        renderPreview();
        return;
      }

      const add = e.target.closest('[data-add]');
      if (add) {
        const sec = add.dataset.add;
        state.sections[sec].items.push({
          id: `custom_${Date.now()}`,
          active: true,
          name: 'Nuevo producto de temporada',
          desc: sec === 'upsell' ? '' : 'Descripción sensorial tibia, crocante o bien fría',
          price: '12'
        });
        saveState();
        syncSidebarInputs();
        renderPreview();
      }
    });
  });

  // Eventos pestaña Fuentes
  const fontsEl = document.getElementById('editor-fuentes');
  fontsEl.addEventListener('change', (e) => {
    const t = e.target;
    if (t.id === 'input-custom-font') {
      const file = t.files?.[0];
      if (!file) return;
      const fontName = file.name.replace(/\.[^.]+$/, '').replace(/[^a-zA-Z0-9_-]/g, '_');
      const reader = new FileReader();
      reader.onload = async () => {
        state.customFonts = state.customFonts || [];
        state.customFonts.push({ name: fontName, dataUrl: reader.result });
        await registerCustomFonts();
        saveState();
        buildFontsEditor();
        alert(`Fuente "${fontName}" cargada. Ahora puedes seleccionarla en cualquiera de los 4 roles.`);
      };
      reader.readAsDataURL(file);
      return;
    }

    if (t.dataset.fontRole) {
      const role = t.dataset.fontRole;
      const prop = t.dataset.fontProp;
      state.fonts[role][prop] = prop === 'size' ? Number(t.value) : t.value;
      saveState();
      renderPreview();
    }
  });

  fontsEl.addEventListener('input', (e) => {
    const t = e.target;
    if (t.dataset.fontRole && t.dataset.fontProp === 'size') {
      state.fonts[t.dataset.fontRole].size = Number(t.value) || DEFAULT_FONTS[t.dataset.fontRole].size;
      saveState();
      renderPreview();
    }
  });

  fontsEl.addEventListener('click', (e) => {
    if (e.target.id === 'btn-reset-fonts') {
      state.fonts = structuredClone(DEFAULT_FONTS);
      saveState();
      buildFontsEditor();
      renderPreview();
    }
  });

  document.getElementById('input-photo-file').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.photoDataUrl = reader.result;
      saveState();
      renderPreview();
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('btn-clear-photo').addEventListener('click', () => {
    state.photoDataUrl = '';
    saveState();
    renderPreview();
  });

  document.getElementById('input-qr-file').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.qrCustomDataUrl = reader.result;
      saveState();
      renderPreview();
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('btn-clear-qr').addEventListener('click', () => {
    state.qrCustomDataUrl = '';
    saveState();
    renderPreview();
  });

  document.getElementById('btn-export-json').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'carta-1up-cafe.json';
    a.click();
    URL.revokeObjectURL(a.href);
  });

  document.getElementById('input-import-json').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        state = JSON.parse(reader.result);
        await registerCustomFonts();
        saveState();
        syncSidebarInputs();
        renderPreview();
      } catch {
        alert('El archivo JSON no tiene un formato válido.');
      }
    };
    reader.readAsText(file);
  });

  document.getElementById('btn-reset').addEventListener('click', () => {
    if (!confirm('¿Restaurar toda la carta a los textos y precios iniciales?')) return;
    state = structuredClone(DEFAULT_DATA);
    saveState();
    syncSidebarInputs();
    renderPreview();
  });

  const applyZoom = () => {
    document.getElementById('pages-stage').style.transform = `scale(${zoom})`;
    document.getElementById('zoom-label').textContent = `${Math.round(zoom * 100)}%`;
  };
  applyZoom();

  document.getElementById('btn-zoom-in').addEventListener('click', () => {
    zoom = Math.min(1.2, +(zoom + 0.1).toFixed(2));
    applyZoom();
  });

  document.getElementById('btn-zoom-out').addEventListener('click', () => {
    zoom = Math.max(0.45, +(zoom - 0.1).toFixed(2));
    applyZoom();
  });

  document.getElementById('btn-print').addEventListener('click', () => {
    window.print();
  });
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/'/g, '&#39;');
}

(async function init() {
  await registerCustomFonts();
  syncSidebarInputs();
  renderPreview();
  bindEvents();
})();
