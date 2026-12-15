(() => {
  'use strict';

  /* =========================================================
     Idioma: textos en i18n.js; el elegido en Ajustes o, en «auto», el del navegador
     ========================================================= */
  const I18N = window.I18N;
  const STORE = 'inicio.v1';
  let lang = 'en', dict = I18N.en, plural = new Intl.PluralRules('en'), fmtDate;
  function setLang(pref) {
    const wanted = pref && pref !== 'auto' ? [pref] : (navigator.languages?.length ? navigator.languages : [navigator.language || 'en']);
    lang = wanted.map(l => String(l).toLowerCase().split('-')[0]).find(l => I18N[l]) || 'en';
    dict = I18N[lang];
    plural = new Intl.PluralRules(lang);
    fmtDate = new Intl.DateTimeFormat(lang, { weekday: 'long', day: 'numeric', month: 'long' });
    document.documentElement.lang = lang;
  }
  function t(key, vars = {}) {
    let s = dict[key] ?? I18N.en[key] ?? key;
    if (typeof s === 'object') s = s[plural.select(vars.n ?? 0)] ?? s.other;
    return s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] ?? m));
  }
  // Textos fijos del HTML: data-i18n (texto), data-i18n-placeholder, data-i18n-aria, data-i18n-title
  function translatePage() {
    for (const n of document.querySelectorAll('[data-i18n]')) n.textContent = t(n.dataset.i18n);
    for (const n of document.querySelectorAll('[data-i18n-placeholder]')) n.placeholder = t(n.dataset.i18nPlaceholder);
    for (const n of document.querySelectorAll('[data-i18n-aria]')) n.setAttribute('aria-label', t(n.dataset.i18nAria));
    for (const n of document.querySelectorAll('[data-i18n-title]')) n.title = t(n.dataset.i18nTitle);
  }
  try { setLang(JSON.parse(localStorage.getItem(STORE))?.lang); } catch { setLang('auto'); }

  /* =========================================================
     Iconos (trazo, 24×24)
     ========================================================= */
  const ICONS = {
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    contract: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
    git: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="7" r="2"/><path d="M6 7v10M18 9c0 4-4 5-7 5.5S6.5 16 6.3 17"/>',
    portal: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
    status: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>',
    database: '<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    events: '<circle cx="12" cy="12" r="2"/><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-5 3 3 5-7"/>',
    logs: '<path d="M9 6h12M9 12h12M9 18h12"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6z"/><path d="m9 12 2 2 4-4"/>',
    task: '<rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><path d="m8 12 3 3 5-6"/>',
    gate: '<path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/>',
    ticket: '<path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4z"/><path d="M14 7v2M14 11v2M14 15v2"/>',
    person: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    flask: '<path d="M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7.2 15h9.6"/>',
    book: '<path d="M4 19.5V5a2 2 0 0 1 2-2h14v14H6a2 2 0 0 0-2 2.5A2 2 0 0 0 6 21h14"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    diagram: '<rect x="3" y="3" width="7" height="6" rx="1.5"/><rect x="14" y="3" width="7" height="6" rx="1.5"/><rect x="14" y="15" width="7" height="6" rx="1.5"/><path d="M10 6h4M17.5 9v6"/>',
    cloud: '<path d="M7 18a5 5 0 0 1-.6-9.96A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    terminal: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="m7 9 3 3-3 3M13 15h4"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9z"/>',
  };
  const UI = {
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    grip: '<path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01"/>',
    sliders: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    upload: '<path d="M12 15V4M7 9l5-5 5 5M5 20h14"/>',
  };
  function svg(paths, sw = 1.7) {
    const t = document.createElement('template');
    t.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
    return t.content.firstChild;
  }
  const icon = (name) => svg(ICONS[name] || ICONS.link);

  /* =========================================================
     Datos por defecto
     ========================================================= */
  // Ejemplos genéricos para el primer arranque; cada persona los cambia o importa los suyos
  const defaultGroups = () => [
    { name: t('dg.daily'), links: [
      { name: 'Gmail', sub: t('ds.mail'), icon: 'mail', url: 'https://mail.google.com/' },
      { name: 'Google Calendar', sub: t('ds.calendar'), icon: 'calendar', url: 'https://calendar.google.com/' },
      { name: 'Google Drive', sub: t('ds.drive'), icon: 'folder', url: 'https://drive.google.com/' },
    ]},
    { name: t('dg.dev'), links: [
      { name: 'GitHub', sub: t('ds.repos'), icon: 'git', url: 'https://github.com/' },
      { name: 'MDN', sub: t('ds.webdocs'), icon: 'book', url: 'https://developer.mozilla.org/' },
      { name: 'Stack Overflow', sub: t('ds.qa'), icon: 'code', url: 'https://stackoverflow.com/' },
    ]},
    { name: t('dg.tools'), links: [
      { name: 'Excalidraw', sub: t('ds.sketch'), icon: 'pen', url: 'https://excalidraw.com/' },
      { name: 'draw.io', sub: t('ds.diagrams'), icon: 'diagram', url: 'https://app.diagrams.net/' },
      { name: 'Wikipedia', sub: t('ds.encyclopedia'), icon: 'globe', url: `https://${lang}.wikipedia.org/` },
    ]},
  ];

  /* =========================================================
     Estado y persistencia
     ========================================================= */
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36));
  const withIds = (groups) => groups.map(g => ({
    id: g.id || uid(), name: String(g.name || t('group.fallback')),
    links: (g.links || []).map(l => ({ id: l.id || uid(), name: String(l.name || ''), sub: String(l.sub || ''), url: String(l.url || ''), icon: ICONS[l.icon] ? l.icon : 'link' })),
  }));
  /* Temas: nombre, color del favicon y muestra de Ajustes.
     El resto de colores de la interfaz está en las variables CSS [data-theme] de index.html. */
  const THEMES = {
    bosque:  { dot: ['#1f3533', '#a9dcc4'], icon: '#7cc4ae' },
    pizarra: { dot: ['#26292b', '#cfd5da'], icon: '#b4bcc2' },
    lago:    { dot: ['#1b2b40', '#a9c8ec'], icon: '#8db4e0' },
    niebla:  { dot: ['#d8dcde', '#3d4850'], icon: '#5d6a72' },
    salvia:  { dot: ['#cbdad5', '#2f5d52'], icon: '#3f7a6b' },
  };

  /* Fondos: color sólido, degradados propios (CSS, sin imágenes de terceros), URL o imagen propia */
  const COLORS = [
    { id: 'tema', key: 'tema' }, { id: '#1f2123', key: 'grafito' }, { id: '#1b2b25', key: 'pino' },
    { id: '#121a2a', key: 'noche' }, { id: '#2a1f2d', key: 'ciruela' }, { id: '#2b241e', key: 'tierra' },
    { id: '#d9dcdf', key: 'perla' }, { id: '#ddd5c7', key: 'arena' },
  ];
  const PRESETS = [
    { id: 'bosque', css: 'radial-gradient(60% 70% at 18% 22%, #3b6e5e 0, transparent 70%), radial-gradient(55% 60% at 82% 78%, #1f4552 0, transparent 70%), radial-gradient(40% 45% at 70% 18%, #4d7c63 0, transparent 70%), linear-gradient(160deg, #10201c, #0b1513)' },
    { id: 'aurora', css: 'radial-gradient(55% 60% at 25% 30%, #1f6f62 0, transparent 70%), radial-gradient(50% 55% at 75% 25%, #3f3a8a 0, transparent 70%), radial-gradient(60% 55% at 60% 85%, #155a6b 0, transparent 70%), linear-gradient(170deg, #0b1220, #070b14)' },
    { id: 'oceano', css: 'radial-gradient(60% 65% at 20% 80%, #1d4f7a 0, transparent 70%), radial-gradient(55% 60% at 80% 20%, #2b6a8f 0, transparent 70%), linear-gradient(165deg, #0d1a2b, #08111d)' },
    { id: 'atardecer', css: 'radial-gradient(55% 60% at 25% 75%, #8a3f4f 0, transparent 70%), radial-gradient(55% 55% at 78% 30%, #a0603a 0, transparent 70%), radial-gradient(45% 50% at 55% 10%, #5a3466 0, transparent 70%), linear-gradient(165deg, #231621, #140d14)' },
    { id: 'grafito', css: 'radial-gradient(60% 65% at 25% 25%, #3a3f44 0, transparent 70%), radial-gradient(55% 60% at 80% 80%, #2a2e33 0, transparent 70%), linear-gradient(160deg, #17191b, #0e0f11)' },
    { id: 'niebla', css: 'radial-gradient(60% 65% at 20% 25%, #ffffff 0, transparent 70%), radial-gradient(55% 60% at 80% 75%, #c4ccd1 0, transparent 70%), linear-gradient(160deg, #e3e7ea, #cfd5d9)' },
  ];
  const BG_TYPES = ['color', 'preset', 'url', 'file'];

  const defaults = () => ({ name: '', lang: 'auto', theme: 'bosque', icons: 'preset', bg: { type: 'preset', preset: 'bosque', color: 'tema', url: '' }, groups: withIds(defaultGroups()) });

  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(STORE));
      if (s && Array.isArray(s.groups)) {
        const d = defaults();
        const bg = { ...d.bg, ...(s.bg || {}) };
        if (!BG_TYPES.includes(bg.type)) bg.type = d.bg.type; // el antiguo «bosque generado» pasa al fondo por defecto
        if (!PRESETS.some(p => p.id === bg.preset)) bg.preset = d.bg.preset;
        if (!COLORS.some(c => c.id === bg.color)) bg.color = d.bg.color;
        delete bg.seed;
        return { name: s.name ?? d.name, lang: I18N[s.lang] ? s.lang : 'auto', theme: THEMES[s.theme] ? s.theme : d.theme, icons: s.icons === 'favicon' ? 'favicon' : 'preset', bg, groups: withIds(s.groups) };
      }
    } catch { /* datos corruptos: usar defaults */ }
    return defaults();
  }
  let state = load();
  const save = () => localStorage.setItem(STORE, JSON.stringify(state));

  const $ = (s, r = document) => r.querySelector(s);
  const live = $('#live');
  let liveTimer;
  function announce(msg) { clearTimeout(liveTimer); live.textContent = ''; liveTimer = setTimeout(() => { live.textContent = msg; }, 120); }

  function safeUrl(raw) {
    let u = String(raw || '').trim();
    if (!u) return null;
    if (!/^[a-z][a-z0-9+.-]*:/i.test(u)) u = (/^(localhost|127\.|\d+\.\d+\.\d+\.\d+)/i.test(u) ? 'http://' : 'https://') + u;
    try {
      const p = new URL(u);
      return ['http:', 'https:', 'file:'].includes(p.protocol) ? p.href : null;
    } catch { return null; }
  }
  const findLink = (id) => {
    for (const g of state.groups) { const i = g.links.findIndex(l => l.id === id); if (i > -1) return { g, i, link: g.links[i] }; }
    return null;
  };

  /* =========================================================
     Reloj de cristal (dígitos dibujados a trazo) y fecha
     ========================================================= */

  // Cada dígito es un trazo en una celda de 56×100 (se pinta con trazo grueso y puntas redondas)
  // Todos los dígitos ocupan la misma franja: arriba en y=8 y abajo en y=92 (celda de 56×100)
  const DIGITS = {
    0: 'M8,28A20,20 0 0 1 48,28V72A20,20 0 0 1 8,72Z',
    1: 'M15,21L31,8V92',
    2: 'M8,28A20,20 0 0 1 48,28C48,45 8,66 8,92H48',
    3: 'M9,8H47L24.35,50.32A21,21 0 1 1 9.81,81.5',
    4: 'M38,92V8L8,64H49',
    5: 'M46,8H14.5V54.9A21,21 0 1 1 9.81,81.5',
    6: 'M42,8Q12,33 7,71A21,21 0 1 0 49,71A21,21 0 1 0 7,71',
    7: 'M8,8H48L22,92',
    8: 'M8.5,27.5A19.5,19.5 0 1 1 47.5,27.5A19.5,19.5 0 1 1 8.5,27.5ZM7,71A21,21 0 1 1 49,71A21,21 0 1 1 7,71Z',
    9: 'M49,29A21,21 0 1 0 7,29A21,21 0 1 0 49,29Q44,66 14,92',
  };
  const CELL = 56, GAP = 8, COLON = 30;
  const CLOCK_W = CELL * 4 + GAP * 4 + COLON; // 286: d·d·:·d·d
  function clockPath(hh, mm) {
    const parts = [];
    let x = 0;
    const put = (d) => { parts.push(DIGITS[d].replace(/([MLHVACQZ])([^MLHVACQZ]*)/gi, (m, c, args) => shift(c, args, x))); };
    for (const d of hh) { put(d); x += CELL + GAP; }
    parts.push(`M${x + COLON / 2},36h.01M${x + COLON / 2},68h.01`); x += COLON + GAP;
    for (const d of mm) { put(d); x += CELL + GAP; }
    return parts.join('');
  }
  // Desplaza en X las coordenadas absolutas de un comando de trazado
  function shift(cmd, args, dx) {
    const n = args.trim() ? args.trim().split(/[\s,]+/).map(Number) : [];
    const C = cmd.toUpperCase();
    if (C === 'H') return `H${n[0] + dx}`;
    if (C === 'V' || C === 'Z') return cmd + args;
    if (C === 'A') { for (let i = 0; i < n.length; i += 7) n[i + 5] += dx; return `A${n.join(' ')}`; }
    for (let i = 0; i < n.length; i += 2) n[i] += dx;
    return `${C}${n.join(' ')}`;
  }

  let lastClock = '';
  function tick() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const t = `${hh}:${mm}`;
    if (t !== lastClock) {
      lastClock = t;
      const d = clockPath(hh, mm);
      $('#clock-path').setAttribute('d', d);
      const mask = `url("data:image/svg+xml,${encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' viewBox='-6 -6 ${CLOCK_W + 12} 112'><path d='${d}' fill='none' stroke='#000' stroke-width='12' stroke-linecap='round' stroke-linejoin='round'/></svg>`)}")`;
      const frost = $('#clock-frost');
      frost.style.webkitMaskImage = mask;
      frost.style.maskImage = mask;
      $('#clock-text').textContent = t;
      $('#clock').dateTime = t;
    }
    renderDate(now);
    setTimeout(tick, 1000 - now.getMilliseconds() + 5);
  }
  function renderDate(now = new Date()) {
    const d = fmtDate.format(now);
    $('#date').textContent = d.charAt(0).toUpperCase() + d.slice(1);
  }
  function renderGreeting() {
    const n = (state.name || '').trim();
    $('#hello').replaceChildren(n ? t('greet', { name: n }) : t('greetAnon'), el('span', { class: 'wave', role: 'img', 'aria-label': t('wave') }, '👋'));
    layout();
  }

  /* =========================================================
     Favicons de las webs (opcional, en Ajustes)
     Se piden directamente a cada web (sin servicios de terceros):
     - los iconos que declara la propia página en su HTML (<link rel="icon">,
       apple-touch-icon…), siguiendo las redirecciones del inicio de sesión;
     - las rutas estándar /apple-touch-icon.png y /favicon.ico;
     - la caché de favicons del navegador.
     Se elige el de más calidad (SVG o el de más píxeles) y se guarda ya
     dibujado (PNG 96 px) por origen: no se vuelve a pedir en cada pestaña.
     Fuera de la extensión (abriendo el archivo) solo se prueban las rutas estándar.
     ========================================================= */
  const FAV_KEY = 'inicio.fav3', DAY = 864e5;
  localStorage.removeItem('inicio.fav'); localStorage.removeItem('inicio.fav2'); // cachés de versiones anteriores
  const favCache = (() => { try { return JSON.parse(localStorage.getItem(FAV_KEY)) || {}; } catch { return {}; } })();
  const saveFav = () => { try { localStorage.setItem(FAV_KEY, JSON.stringify(favCache)); } catch { /* lleno */ } };
  const probing = new Map();
  const inExt = !!globalThis.chrome?.runtime?.id;
  const CACHE_PREFIX = inExt ? chrome.runtime.getURL('/_favicon/') : '';
  const cacheIcon = (pageUrl) => `${CACHE_PREFIX}?pageUrl=${encodeURIComponent(pageUrl)}&size=64`;

  async function fetchT(url, ms = 8000) {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), ms);
    try { return await fetch(url, { credentials: 'include', signal: ctl.signal }); } finally { clearTimeout(t); }
  }
  function loadImg(src, ms = 8000) {
    return new Promise((res) => {
      const im = new Image();
      const done = (v) => { clearTimeout(t); im.onload = im.onerror = null; res(v); };
      const t = setTimeout(() => { im.src = ''; done(null); }, ms);
      im.onload = () => done(im.naturalWidth >= 16 || /svg/.test(src) ? im : null);
      im.onerror = () => done(null);
      im.referrerPolicy = 'no-referrer';
      im.src = src;
    });
  }

  // Iconos que declara la página (tras seguir redirecciones) + rutas estándar de cada origen
  async function candidates(pageUrl) {
    const out = [], origins = new Set([new URL(pageUrl).origin]);
    if (inExt) {
      try {
        const r = await fetchT(pageUrl);
        origins.add(new URL(r.url).origin);
        if (/html/i.test(r.headers.get('content-type') || '')) {
          const doc = new DOMParser().parseFromString(await r.text(), 'text/html');
          const base = new URL(doc.querySelector('base[href]')?.getAttribute('href') || '', r.url).href;
          for (const l of doc.querySelectorAll('link[rel][href]')) {
            const rel = l.getAttribute('rel').toLowerCase();
            if (!/(^|\s)(icon|apple-touch-icon|apple-touch-icon-precomposed)(\s|$)/.test(rel)) continue;
            try { out.push({ src: new URL(l.getAttribute('href'), base).href, touch: rel.includes('apple-touch') }); } catch { /* href roto */ }
          }
        }
      } catch { /* sin acceso a la página */ }
    }
    for (const o of origins) {
      out.push({ src: `${o}/apple-touch-icon.png`, touch: true }, { src: `${o}/apple-touch-icon-precomposed.png`, touch: true }, { src: `${o}/favicon.ico` });
    }
    if (inExt) out.push({ src: cacheIcon(pageUrl), cache: true });
    const seen = new Set();
    return out.filter(c => !seen.has(c.src) && seen.add(c.src));
  }

  // Descarga una imagen candidata; dentro de la extensión, con la sesión del navegador
  async function grab(c) {
    let url = c.src, svg = /\.svg(\?|#|$)/i.test(c.src) || c.src.startsWith('data:image/svg');
    if (inExt && !c.src.startsWith('data:')) {
      try {
        const r = await fetchT(c.src);
        const type = r.headers.get('content-type') || '';
        if (!r.ok || /html|json|text\/plain/i.test(type)) return null;
        svg ||= /svg/i.test(type);
        url = URL.createObjectURL(await r.blob());
      } catch { /* sin permiso o bloqueado: se intenta como imagen normal */ }
    }
    const im = await loadImg(url);
    return im && { ...c, im, svg, w: svg ? 4096 : im.naturalWidth };
  }

  // Huella de 16×16 para reconocer el globo genérico que da la caché cuando no tiene favicon
  const sig = (im) => {
    const c = document.createElement('canvas'); c.width = c.height = 16;
    const x = c.getContext('2d'); x.drawImage(im, 0, 0, 16, 16);
    return x.getImageData(0, 0, 16, 16).data.join(',');
  };
  let globeSig;
  const getGlobe = () => (globeSig ??= (async () => {
    const g = await grab({ src: cacheIcon('https://sin-favicon.invalid/') });
    return g ? sig(g.im) : '';
  })());

  // Dibuja el icono elegido en un PNG de 96 px para guardarlo
  function raster(im) {
    const S = 96, c = document.createElement('canvas'); c.width = c.height = S;
    const x = c.getContext('2d');
    const w = im.naturalWidth || S, h = im.naturalHeight || S, k = Math.min(S / w, S / h);
    x.imageSmoothingQuality = 'high';
    x.drawImage(im, (S - w * k) / 2, (S - h * k) / 2, w * k, h * k);
    return c.toDataURL('image/png');
  }

  function probeFav(origin, pageUrl) {
    if (!probing.has(origin)) probing.set(origin, (async () => {
      const got = (await Promise.all((await candidates(pageUrl)).map(grab))).filter(Boolean);
      let best = null;
      for (const g of got) {
        if (g.cache && sig(g.im) === await getGlobe()) continue;
        if (!best || g.w > best.w) best = g;
      }
      let entry = { src: null, t: Date.now() };
      if (best) {
        let src = best.src;
        if (inExt) { try { src = raster(best.im); } catch { /* lienzo bloqueado: se guarda la URL */ } }
        entry = { src, w: best.w, fill: !!best.touch && best.w >= 96, t: Date.now() };
      }
      favCache[origin] = entry;
      saveFav();
      return entry;
    })());
    return probing.get(origin);
  }

  function showFav(box, f, l) {
    const img = el('img', { src: f.src, alt: '', draggable: 'false', referrerpolicy: 'no-referrer', decoding: 'async' });
    img.addEventListener('error', () => { // dejó de estar disponible: vuelve el predefinido y se reintenta otro día
      delete favCache[new URL(l.url).origin]; saveFav();
      box.className = 'ico'; box.replaceChildren(icon(l.icon));
    }, { once: true });
    box.className = `ico fav ${f.fill ? 'fill' : 'small'}`;
    box.replaceChildren(img);
  }

  function icoFor(l) {
    const box = el('span', { class: 'ico' }, icon(l.icon));
    if (state.icons !== 'favicon' || !/^https?:/i.test(l.url)) return box;
    const origin = new URL(l.url).origin;
    const c = favCache[origin];
    if (c?.src) showFav(box, c, l);
    if (c && Date.now() - c.t < (c.src ? 7 * DAY : DAY / 4)) return box; // reciente: no se vuelve a pedir
    (async () => {
      try {
        const f = await probeFav(origin, l.url);
        if (f.src && f.src !== c?.src && box.isConnected) showFav(box, f, l);
      } catch { /* sin favicon: se queda el predefinido */ }
    })();
    return box;
  }

  /* =========================================================
     Render
     ========================================================= */
  const root = document.documentElement;
  const groupsEl = $('#groups');
  let editing = false;

  function el(tag, attrs = {}, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k === 'data') Object.assign(e.dataset, v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const k of kids) if (k != null) e.append(k);
    return e;
  }
  const mini = (paths, label, data, extra = '') =>
    el('button', { type: 'button', class: `mini ${extra}`, 'aria-label': label, title: label, data }, svg(paths, 2));

  function render(focusSel) {
    const frag = document.createDocumentFragment();
    state.groups.forEach((g, gi) => {
      const head = el('header', { class: 'group-head' });
      if (editing) head.append(el('button', {
        type: 'button', class: 'grip', data: { gid: g.id }, title: t('grip.title'),
        'aria-label': t('grip.label', { name: g.name, pos: gi + 1, total: state.groups.length }),
      }, svg(UI.grip, 2.6)));
      head.append(el('h2', { id: `g-${g.id}` }, g.name));
      if (editing) head.append(el('div', { class: 'group-tools' },
        mini(UI.edit, t('renameGroupX', { name: g.name }), { act: 'g-edit', gid: g.id }),
        mini(UI.x, t('deleteGroupX', { name: g.name }), { act: 'g-del', gid: g.id }, 'del')));
      const tiles = el('div', { class: 'tiles', role: 'list' });
      for (const l of g.links) {
        const a = el('a', { class: 'tile glass', href: l.url, draggable: editing ? 'false' : null, data: { id: l.id } },
          icoFor(l),
          el('span', { class: 'txt' }, el('span', { class: 'name' }, l.name), l.sub ? el('span', { class: 'sub' }, l.sub) : null));
        if (editing) a.setAttribute('aria-description', t('tileEditHint'));
        const wrap = el('div', { class: 'tile-wrap', role: 'listitem', data: { id: l.id } }, a);
        if (editing) wrap.append(el('div', { class: 'tile-actions' },
          mini(UI.edit, t('editX', { name: l.name }), { act: 'l-edit', id: l.id }),
          mini(UI.x, t('deleteX', { name: l.name }), { act: 'l-del', id: l.id }, 'del')));
        tiles.append(wrap);
      }
      if (editing) tiles.append(el('button', { type: 'button', class: 'add-tile', data: { act: 'l-add', gid: g.id } }, svg(UI.plus, 2), t('addLink')));
      frag.append(el('section', { class: 'group', 'aria-labelledby': `g-${g.id}`, data: { gid: g.id } }, head, tiles));
    });
    if (editing) frag.append(el('button', { type: 'button', class: 'add-tile add-group', data: { act: 'g-add' } }, svg(UI.plus, 2), t('addGroup')));
    if (!state.groups.length && !editing) frag.append(el('p', { class: 'empty-msg' }, t('empty')));
    groupsEl.replaceChildren(frag);
    layout();
    applyFilter();
    if (focusSel) groupsEl.querySelector(focusSel)?.focus({ preventScroll: false });
  }

  // Columnas de ancho fijo: caben tantas como permita la pantalla, y el bloque se centra
  const COL_W = 372, COL_GAP = 22, SIDE = 32;
  function layout() {
    const vw = $('#scroller').clientWidth;
    const avail = vw - SIDE * 2;
    const fit = Math.max(1, Math.floor((avail + COL_GAP) / (COL_W + COL_GAP)));
    const n = Math.min(fit, Math.max(1, state.groups.length + (editing ? 1 : 0)));
    const w = avail < COL_W ? avail : n * COL_W + (n - 1) * COL_GAP;
    root.style.setProperty('--cols', n);
    root.style.setProperty('--wrap-w', `${w}px`);
    // Fecha + buscador centrados; si chocan con el saludo (izq.) o el reloj (der.), pasan a otra fila
    const bar = $('#topbar'), W = bar.clientWidth, EDGE = 24, GAP = 24;
    const half = Math.max($('#search-box').offsetWidth, $('#date').offsetWidth) / 2;
    const side = Math.max($('#greet').scrollWidth, $('#clock').offsetWidth);
    bar.classList.toggle('stacked', W / 2 - half - GAP < EDGE + side);
    root.style.setProperty('--head-h', `${bar.offsetHeight}px`);
  }

  function setEditing(on) {
    editing = on;
    root.classList.toggle('editing', on);
    $('#btn-edit').setAttribute('aria-pressed', String(on));
    if (on) clearSearch();
    render();
    announce(t(on ? 'editOn' : 'editOff'));
  }

  /* =========================================================
     Acciones (delegación)
     ========================================================= */
  groupsEl.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-act]');
    const tile = e.target.closest('a.tile');
    if (tile && editing && !btn) {
      e.preventDefault();
      if (suppressClick) { suppressClick = false; return; }
      openLinkDialog(tile.dataset.id);
      return;
    }
    if (!btn) return;
    const { act, id, gid } = btn.dataset;
    const gi = state.groups.findIndex(g => g.id === gid);
    switch (act) {
      case 'l-add': openLinkDialog(null, gid); break;
      case 'l-edit': openLinkDialog(id); break;
      case 'l-del': deleteLink(id); break;
      case 'g-add': openGroupDialog(null); break;
      case 'g-edit': openGroupDialog(gid); break;
      case 'g-del': {
        const g = state.groups[gi];
        const n = g.links.length;
        if (await confirmBox(n ? t('confirmDeleteGroupLinks', { name: g.name, n }) : t('confirmDeleteGroup', { name: g.name }))) {
          state.groups.splice(gi, 1); save(); render(); announce(t('groupDeleted', { name: g.name }));
        }
        break;
      }
    }
  });

  async function deleteLink(id) {
    const f = findLink(id);
    if (!f) return;
    if (await confirmBox(t('confirmDeleteLink', { name: f.link.name }))) {
      f.g.links.splice(f.i, 1); save(); render(); announce(t('linkDeleted', { name: f.link.name }));
    }
  }

  // Brillo que sigue al puntero en el cristal
  document.addEventListener('pointermove', (e) => {
    const t = e.target.closest?.('.tile, .round');
    if (!t) return;
    const r = t.getBoundingClientRect();
    t.style.setProperty('--mx', `${e.clientX - r.left}px`);
    t.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });

  /* =========================================================
     Reordenar: arrastrar accesos y grupos (puntero) + teclado
     ========================================================= */
  let drag = null;
  let suppressClick = false;

  groupsEl.addEventListener('pointerdown', (e) => {
    if (!editing || drag || !e.isPrimary || e.button !== 0) return;
    const btn = e.target.closest('button');
    if (btn && !btn.classList.contains('grip')) return;
    const head = e.target.closest('.group-head');
    const node = head ? head.closest('.group') : e.target.closest('.tile-wrap');
    if (!node) return;
    drag = { kind: head ? 'group' : 'link', node, pid: e.pointerId, x: e.clientX, y: e.clientY, moved: false, target: null };
  });
  document.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.pid) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved) {
      if (Math.hypot(dx, dy) < 6) return;
      drag.moved = true;
      drag.node.classList.add('dragging');
      root.classList.add('is-dragging');
    }
    drag.node.style.translate = `${dx}px ${dy}px`;
    if (drag.kind === 'link') updateLinkDrop(e.clientX, e.clientY);
    else updateGroupDrop(e.clientX, e.clientY);
  });
  document.addEventListener('pointerup', (e) => endDrag(e.pointerId, false));
  document.addEventListener('pointercancel', (e) => endDrag(e.pointerId, true));
  document.addEventListener('keydown', (e) => {
    if (drag && e.key === 'Escape') { e.preventDefault(); endDrag(drag.pid, true); }
  });

  function clearMarkers() {
    groupsEl.querySelectorAll('.drop-before, .drop-after').forEach(n => n.classList.remove('drop-before', 'drop-after'));
  }
  const nextGroup = (n) => { let s = n.nextElementSibling; while (s && !s.classList.contains('group')) s = s.nextElementSibling; return s; };

  function updateLinkDrop(cx, cy) {
    clearMarkers();
    drag.target = null;
    const group = document.elementFromPoint(cx, cy)?.closest('.group');
    if (!group) return;
    const others = [...group.querySelectorAll('.tile-wrap')].filter(w => w !== drag.node);
    const before = others.find(w => { const r = w.getBoundingClientRect(); return cy < r.top + r.height / 2; }) || null;
    const beforeId = before ? before.dataset.id : null;
    let next = drag.node.nextElementSibling;
    if (next && !next.classList.contains('tile-wrap')) next = null;
    if (drag.node.closest('.group') === group && (next ? next.dataset.id : null) === beforeId) return; // en su sitio
    drag.target = { gid: group.dataset.gid, beforeId };
    (before || group.querySelector('.add-tile')).classList.add('drop-before');
  }

  function updateGroupDrop(cx, cy) {
    clearMarkers();
    drag.target = null;
    // El grupo (o "Nuevo grupo") más cercano al puntero, aunque esté en un hueco
    let best = null, bestD = Infinity;
    for (const n of groupsEl.querySelectorAll('.group, .add-group')) {
      if (n === drag.node) continue;
      const r = n.getBoundingClientRect();
      const d = Math.hypot(Math.max(r.left - cx, 0, cx - r.right), Math.max(r.top - cy, 0, cy - r.bottom));
      if (d < bestD) { bestD = d; best = n; }
    }
    if (!best) return;
    let beforeId, cls = 'drop-before';
    if (best.classList.contains('add-group')) beforeId = null;
    else {
      const r = best.getBoundingClientRect();
      if (cx > r.left + r.width / 2) { cls = 'drop-after'; beforeId = nextGroup(best)?.dataset.gid ?? null; }
      else beforeId = best.dataset.gid;
    }
    if (beforeId === drag.node.dataset.gid || beforeId === (nextGroup(drag.node)?.dataset.gid ?? null)) return; // en su sitio
    drag.target = { beforeId };
    best.classList.add(cls);
  }

  function endDrag(pid, cancel) {
    if (!drag || pid !== drag.pid) return;
    const { kind, node, moved, target } = drag;
    drag = null;
    root.classList.remove('is-dragging');
    clearMarkers();
    if (!moved) return;
    suppressClick = true;
    setTimeout(() => { suppressClick = false; }, 350);
    if (!cancel && target) {
      if (kind === 'link') moveLink(node.dataset.id, target.gid, target.beforeId);
      else moveGroup(node.dataset.gid, target.beforeId);
    } else {
      node.classList.remove('dragging');
      node.style.translate = '';
      if (cancel) announce(t('moveCancelled'));
    }
  }

  const pop = (n) => n?.animate([{ scale: 1.03 }, { scale: 1 }], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });

  function moveLink(id, gid, beforeId, viaKeys) {
    const f = findLink(id);
    const tg = state.groups.find(g => g.id === gid);
    if (!f || !tg) return;
    const [link] = f.g.links.splice(f.i, 1);
    const idx = beforeId ? tg.links.findIndex(l => l.id === beforeId) : -1;
    tg.links.splice(idx < 0 ? tg.links.length : idx, 0, link);
    save();
    render(viaKeys ? `a.tile[data-id="${id}"]` : null);
    pop(groupsEl.querySelector(`.tile-wrap[data-id="${id}"]`));
    announce(t('linkMoved', { name: link.name, group: tg.name, pos: tg.links.indexOf(link) + 1, total: tg.links.length }));
  }

  function moveGroup(gid, beforeId, viaKeys) {
    const i = state.groups.findIndex(g => g.id === gid);
    if (i < 0) return;
    const [g] = state.groups.splice(i, 1);
    const idx = beforeId ? state.groups.findIndex(x => x.id === beforeId) : -1;
    state.groups.splice(idx < 0 ? state.groups.length : idx, 0, g);
    save();
    render(viaKeys ? `.grip[data-gid="${gid}"]` : null);
    pop(groupsEl.querySelector(`.group[data-gid="${gid}"]`));
    announce(t('groupMoved', { name: g.name, pos: state.groups.indexOf(g) + 1, total: state.groups.length }));
  }

  groupsEl.addEventListener('keydown', (e) => {
    if (!editing) return;
    // Asa del grupo: flechas mueven el grupo
    if (e.target.matches('.grip')) {
      const gid = e.target.dataset.gid;
      const i = state.groups.findIndex(g => g.id === gid);
      if ((e.key === 'ArrowLeft' || e.key === 'ArrowUp') && i > 0) moveGroup(gid, state.groups[i - 1].id, true);
      else if ((e.key === 'ArrowRight' || e.key === 'ArrowDown') && i < state.groups.length - 1) moveGroup(gid, state.groups[i + 2]?.id ?? null, true);
      else return;
      e.preventDefault();
      return;
    }
    // Acceso: Alt + flechas
    if (!e.altKey || !e.target.matches('a.tile')) return;
    const id = e.target.dataset.id;
    const f = findLink(id);
    if (!f) return;
    const gi = state.groups.indexOf(f.g);
    if (e.key === 'ArrowUp' && f.i > 0) moveLink(id, f.g.id, f.g.links[f.i - 1].id, true);
    else if (e.key === 'ArrowDown' && f.i < f.g.links.length - 1) moveLink(id, f.g.id, f.g.links[f.i + 2]?.id ?? null, true);
    else if (e.key === 'ArrowLeft' && gi > 0) moveLink(id, state.groups[gi - 1].id, null, true);
    else if (e.key === 'ArrowRight' && gi < state.groups.length - 1) moveLink(id, state.groups[gi + 1].id, null, true);
    else return;
    e.preventDefault();
  });

  /* =========================================================
     Buscar / filtrar (escribe en cualquier parte) + flechas
     ========================================================= */
  const q = $('#q');
  const norm = (s) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
  let visible = [];   // accesos visibles, en orden de lectura
  let sel = -1;       // índice del seleccionado con flechas

  function applyFilter() {
    const term = norm(q.value.trim());
    $('#search-box').classList.toggle('has-q', !!term);
    visible = [];
    for (const sec of groupsEl.querySelectorAll('.group')) {
      const g = state.groups.find(x => x.id === sec.dataset.gid);
      const gMatch = term && norm(g.name).includes(term);
      let any = false;
      for (const w of sec.querySelectorAll('.tile-wrap')) {
        const l = g.links.find(x => x.id === w.dataset.id);
        const hit = !term || gMatch || norm(`${l.name} ${l.sub} ${l.url}`).includes(term);
        w.hidden = !hit;
        if (hit) { any = true; visible.push(w.querySelector('a.tile')); }
      }
      sec.hidden = !!term && !any && !editing;
    }
    sel = term && visible.length ? 0 : -1;
    paintSel(false);
  }
  function paintSel(fromKeys) {
    groupsEl.querySelectorAll('.tile.selected').forEach(n => n.classList.remove('selected'));
    const tile = visible[sel];
    if (!tile) return;
    tile.classList.add('selected');
    if (fromKeys) {
      tile.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      const sub = tile.querySelector('.sub')?.textContent;
      announce(t('selAnnounce', { name: `${tile.querySelector('.name').textContent}${sub ? `, ${sub}` : ''}`, pos: sel + 1, total: visible.length }));
    }
  }
  // Navegación espacial: busca el acceso más cercano en la dirección pedida
  function moveSel(dir) {
    if (!visible.length) return;
    if (sel < 0) { sel = dir === 'up' ? visible.length - 1 : 0; paintSel(true); return; }
    const c = visible[sel].getBoundingClientRect();
    const cx = c.left + c.width / 2, cy = c.top + c.height / 2;
    const horiz = dir === 'left' || dir === 'right';
    const sign = dir === 'right' || dir === 'down' ? 1 : -1;
    let best = -1, bestScore = Infinity;
    visible.forEach((t, i) => {
      if (i === sel) return;
      const r = t.getBoundingClientRect();
      const dx = r.left + r.width / 2 - cx, dy = r.top + r.height / 2 - cy;
      const along = (horiz ? dx : dy) * sign;
      const across = Math.abs(horiz ? dy : dx);
      if (along < (horiz ? c.width : c.height) / 2) return;        // no está en esa dirección
      if (!horiz && across > c.width / 2) return;                  // arriba/abajo: misma columna
      // primero la columna/fila más cercana, luego la más alineada
      const score = Math.round(along / 10) * 1e5 + across;
      if (score < bestScore) { bestScore = score; best = i; }
    });
    // Al final de una columna, seguir en orden de lectura
    if (best < 0 && dir === 'down' && sel < visible.length - 1) best = sel + 1;
    if (best < 0 && dir === 'up' && sel > 0) best = sel - 1;
    if (best >= 0) { sel = best; paintSel(true); }
  }
  const ARROWS = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
  function openTile(t, newTab) {
    if (newTab) window.open(t.href, '_blank', 'noopener');
    else location.href = t.href;
  }
  function clearSearch() { q.value = ''; applyFilter(); }

  q.addEventListener('input', applyFilter);
  q.addEventListener('blur', () => { if (!q.value.trim()) { sel = -1; paintSel(false); } });
  q.addEventListener('keydown', (e) => {
    const dir = ARROWS[e.key];
    // ←/→ mueven la selección cuando hay una; si no, mueven el cursor del texto
    if (dir && (dir === 'up' || dir === 'down' || sel >= 0)) {
      e.preventDefault();
      moveSel(dir);
    } else if (e.key === 'Enter') {
      const t = visible[sel];
      if (t) { e.preventDefault(); openTile(t, e.metaKey || e.ctrlKey); }
    } else if (e.key === 'Escape') {
      e.preventDefault(); clearSearch(); q.blur();
    }
  });
  // Ctrl+F / ⌘F enfoca el buscador en lugar de abrir la búsqueda del navegador
  document.addEventListener('keydown', (e) => {
    if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey || e.key.toLowerCase() !== 'f') return;
    if (document.querySelector('dialog[open]')) return;
    e.preventDefault();
    q.focus();
    q.select();
  });
  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || editing) return;
    if (document.querySelector('dialog[open]')) return;
    if (e.target.closest?.('input, textarea, select, [contenteditable]')) return;
    if (e.key === 'Escape' && q.value) { clearSearch(); return; }
    if (ARROWS[e.key] && !e.target.closest?.('a, button')) {
      e.preventDefault(); q.focus(); moveSel(ARROWS[e.key]); return;
    }
    if (e.key.length === 1 && e.key !== ' ') q.focus(); // el carácter cae en el buscador
  });

  /* =========================================================
     Diálogos
     ========================================================= */
  // Respaldo de "light dismiss" donde closedby no existe (Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, d) => { const r = d.getBoundingClientRect(); return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom; };
    for (const d of document.querySelectorAll('dialog[closedby="any"]')) {
      let down = false;
      d.addEventListener('pointerdown', (e) => { down = outside(e, d); });
      d.addEventListener('pointerup', (e) => { if (down && outside(e, d)) d.close(); });
    }
  }
  // Aviso fiable de cierre: el evento 'close' no siempre llega (algunas versiones de Chromium
  // no lo emiten en diálogos con closedby), así que se vigila también el atributo open.
  // Cada cambio trae su valor anterior, así se detecta el cierre aunque se abra y cierre de golpe.
  function whenClosed(d, fn) {
    let open = d.open;
    const fire = (wasOpen) => { if ((open || wasOpen) && !d.open) { open = false; const v = d.returnValue; d.returnValue = ''; fn(v); } else open = d.open; };
    new MutationObserver((recs) => fire(recs.some(r => r.oldValue !== null)))
      .observe(d, { attributes: true, attributeFilter: ['open'], attributeOldValue: true });
    d.addEventListener('close', () => fire(false));
  }
  let confirmResolve = null;
  whenClosed($('#dlg-confirm'), (v) => { const r = confirmResolve; confirmResolve = null; r?.(v === 'ok'); });

  function confirmBox(msg, okLabel = t('delete')) {
    const d = $('#dlg-confirm');
    $('#dc-msg').textContent = msg;
    $('#dc-ok').textContent = okLabel;
    d.returnValue = '';
    d.showModal();
    return new Promise(res => { confirmResolve = res; });
  }

  // --- Acceso directo
  const dlgLink = $('#dlg-link');
  const formLink = $('#form-link');
  const picker = $('#icon-pick');
  for (const name of Object.keys(ICONS)) {
    picker.append(el('label', { title: name },
      el('input', { class: 'sr', type: 'radio', name: 'icon', value: name, 'aria-label': name }), icon(name)));
  }
  let editingLinkId = null;

  function openLinkDialog(id, gid) {
    const f = id ? findLink(id) : null;
    editingLinkId = f ? id : null;
    $('#dl-title').textContent = t(f ? 'link.edit' : 'link.new');
    $('#dl-delete').hidden = !f;
    const sel = formLink.elements.group;
    sel.replaceChildren(...state.groups.map(g => el('option', { value: g.id }, g.name)),
      el('option', { value: '__new' }, t('group.newOption')));
    formLink.elements.name.value = f?.link.name ?? '';
    formLink.elements.sub.value = f?.link.sub ?? '';
    formLink.elements.url.value = f?.link.url ?? '';
    formLink.elements.url.setCustomValidity('');
    sel.value = f?.g.id ?? gid ?? state.groups[0]?.id ?? '__new';
    const ic = f?.link.icon ?? 'link';
    formLink.querySelector(`input[name="icon"][value="${ic}"]`).checked = true;
    dlgLink.returnValue = '';
    dlgLink.showModal();
  }
  formLink.elements.url.addEventListener('input', (e) => e.target.setCustomValidity(''));
  formLink.addEventListener('submit', (e) => {
    if (e.submitter?.value !== 'save') return;
    const u = formLink.elements.url;
    if (!safeUrl(u.value)) {
      e.preventDefault();
      u.setCustomValidity(t('invalidUrl'));
      u.reportValidity();
    }
  });
  whenClosed(dlgLink, (v) => {
    if (v !== 'save') return;
    const fe = formLink.elements;
    let gid = fe.group.value;
    if (gid === '__new' || !state.groups.some(g => g.id === gid)) {
      const g = { id: uid(), name: t('group.new'), links: [] };
      state.groups.push(g); gid = g.id;
    }
    const data = {
      name: fe.name.value.trim(), sub: fe.sub.value.trim(),
      url: safeUrl(fe.url.value), icon: formLink.querySelector('input[name="icon"]:checked')?.value || 'link',
    };
    const tg = state.groups.find(g => g.id === gid);
    const f = editingLinkId ? findLink(editingLinkId) : null;
    if (f) {
      Object.assign(f.link, data);
      if (f.g !== tg) { f.g.links.splice(f.i, 1); tg.links.push(f.link); }
    } else {
      tg.links.push({ id: uid(), ...data });
    }
    save(); render(); announce(t('saved', { name: data.name }));
  });
  $('#dl-delete').addEventListener('click', () => {
    const id = editingLinkId;
    dlgLink.close();
    deleteLink(id);
  });

  // --- Grupo
  const dlgGroup = $('#dlg-group');
  let editingGroupId = null;
  function openGroupDialog(gid) {
    const g = state.groups.find(x => x.id === gid);
    editingGroupId = g ? gid : null;
    $('#dg-title').textContent = t(g ? 'group.rename' : 'group.new');
    dlgGroup.querySelector('input[name="name"]').value = g?.name ?? '';
    dlgGroup.returnValue = '';
    dlgGroup.showModal();
  }
  whenClosed(dlgGroup, (v) => {
    if (v !== 'save') return;
    const name = dlgGroup.querySelector('input[name="name"]').value.trim();
    if (!name) return;
    const g = state.groups.find(x => x.id === editingGroupId);
    if (g) g.name = name; else state.groups.push({ id: uid(), name, links: [] });
    save(); render();
  });

  /* =========================================================
     Ajustes, fondo, exportar / importar
     ========================================================= */
  const idb = {
    open() {
      return new Promise((res, rej) => {
        const r = indexedDB.open('inicio', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('kv');
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
      });
    },
    async run(mode, fn) {
      const db = await this.open();
      return new Promise((res, rej) => {
        const tx = db.transaction('kv', mode);
        const req = fn(tx.objectStore('kv'));
        tx.oncomplete = () => res(req?.result);
        tx.onerror = () => rej(tx.error);
      });
    },
    get(k) { return this.run('readonly', s => s.get(k)); },
    set(k, v) { return this.run('readwrite', s => s.put(v, k)); },
  };

  const dlgSet = $('#dlg-settings');
  const formSet = $('#form-settings');
  const fe = formSet.elements;
  let pendingFile = null, objUrl = null;

  // Opciones de fondo: colores (bolitas) y fondos incluidos (miniaturas)
  $('#bg-colors').append(...COLORS.map(c => el('label', {},
    el('input', { class: 'sr', type: 'radio', name: 'bgcolor', value: c.id }),
    el('span', { class: 'dot', 'aria-hidden': 'true', style: c.id === 'tema' ? '--a:var(--solid);--b:var(--solid)' : `--a:${c.id};--b:${c.id}` }),
    el('span', { 'data-i18n': `color.${c.key}` }))));
  $('#bg-presets').append(...PRESETS.map(p => el('label', {},
    el('input', { class: 'sr', type: 'radio', name: 'bgpreset', value: p.id }),
    el('span', { class: 'thumb', 'aria-hidden': 'true', style: `background:${p.css}` }),
    el('span', { 'data-i18n': `preset.${p.id}` }))));
  // Idiomas: «del navegador» y cada uno con su propio nombre
  const langSel = fe.lang;
  langSel.append(el('option', { value: 'auto', 'data-i18n': 'lang.auto' }),
    ...Object.entries(I18N).map(([id, d]) => el('option', { value: id, lang: id }, d.langName)));
  // Cambia el idioma de toda la página (vista previa en Ajustes o al guardar/importar)
  // Los accesos de ejemplo, si no se han tocado, cambian de idioma con la página
  const plain = (groups) => JSON.stringify(groups.map(g => [g.name, g.links.map(l => [l.name, l.sub, l.url, l.icon])]));
  function applyLang(pref) {
    const before = lang;
    const sample = plain(state.groups) === plain(defaultGroups());
    setLang(pref);
    if (sample && lang !== before) state.groups = withIds(defaultGroups());
    translatePage();
    renderDate();
    if (lang === before) return;
    renderGreeting();
    render();
    $('#bgfile-name').textContent = pendingFile ? $('#bgfile-name').textContent : t('bg.noFile');
  }

  const draftBg = () => ({ type: fe.bg.value, color: fe.bgcolor.value, preset: fe.bgpreset.value, url: safeUrl(fe.bgurl.value) || '' });
  function syncBgOpts() {
    const t = fe.bg.value;
    $('#bg-color-opts').hidden = t !== 'color';
    $('#bg-preset-opts').hidden = t !== 'preset';
    $('#bg-url-opts').hidden = t !== 'url';
    $('#bg-file-opts').hidden = t !== 'file';
  }
  // Acceso opcional a las webs, solo para buscar favicons; se retira al volver a los iconos predefinidos
  const WEB_ORIGINS = ['https://*/*', 'http://*/*'];
  async function dropWebAccess() {
    if (!inExt || !chrome.permissions) return;
    try { await chrome.permissions.remove({ origins: WEB_ORIGINS }); } catch { /* no estaba concedido */ }
  }
  // Vista previa detrás del diálogo mientras se elige
  formSet.addEventListener('change', (e) => {
    const n = e.target.name;
    if (n === 'theme') applyTheme(e.target.value);
    if (n === 'lang') applyLang(e.target.value);
    if (n === 'bg') syncBgOpts();
    // Favicons: se pide acceso a las webs (opcional) para leer el icono que declara cada página.
    // Si se rechaza, se usan solo las rutas estándar (/favicon.ico, /apple-touch-icon.png).
    if (n === 'icons' && e.target.value === 'favicon' && inExt && chrome.permissions) {
      (async () => { try { await chrome.permissions.request({ origins: WEB_ORIGINS }); } catch { /* rechazado */ } })();
    }
    if (['bg', 'bgcolor', 'bgpreset', 'bgurl'].includes(n)) paintBg(draftBg(), pendingFile);
  });

  $('#btn-settings').addEventListener('click', () => {
    fe.name.value = state.name || '';
    fe.lang.value = state.lang;
    fe.theme.value = state.theme;
    fe.icons.value = state.icons;
    fe.bg.value = state.bg.type;
    fe.bgcolor.value = state.bg.color;
    fe.bgpreset.value = state.bg.preset;
    fe.bgurl.value = state.bg.url || '';
    fe.bgfile.value = '';
    pendingFile = null;
    $('#bgfile-name').textContent = t('bg.noFile');
    syncBgOpts();
    dlgSet.returnValue = '';
    dlgSet.showModal();
  });
  fe.bgfile.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    $('#bgfile-name').textContent = file.name;
    try {
      const bmp = await createImageBitmap(file);
      const scale = Math.min(1, 2560 / Math.max(bmp.width, bmp.height));
      const c = document.createElement('canvas');
      c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
      c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
      pendingFile = await new Promise(r => c.toBlob(r, 'image/jpeg', .86));
    } catch { pendingFile = file; }
    paintBg(draftBg(), pendingFile);
  });
  whenClosed(dlgSet, async (v) => {
    if (v !== 'save') { applyTheme(state.theme); applyLang(state.lang); paintBg(); return; }
    state.name = fe.name.value.trim();
    state.lang = fe.lang.value;
    state.theme = curTheme;
    const iconsChanged = state.icons !== fe.icons.value;
    state.icons = fe.icons.value;
    state.bg = draftBg();
    if (state.bg.type === 'file' && pendingFile) {
      try { await idb.set('bg', pendingFile); } catch { announce(t('imgSaveFail')); }
    }
    save(); renderGreeting(); paintBg();
    if (iconsChanged) render();
    if (iconsChanged && state.icons === 'preset') dropWebAccess();
  });

  $('#btn-export').append(svg(UI.download, 1.9));
  $('#btn-import').append(svg(UI.upload, 1.9));
  const blobToDataUrl = (b) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(b); });
  // Exporta todo: accesos y ajustes (tema, iconos, fondo e imagen propia si la hay)
  $('#btn-export').addEventListener('click', async () => {
    const data = { app: 'home-glass', version: 2, name: state.name, lang: state.lang, theme: state.theme, icons: state.icons, bg: state.bg, groups: state.groups };
    if (state.bg.type === 'file') { try { const b = await idb.get('bg'); if (b) data.bgImage = await blobToDataUrl(b); } catch { /* sin imagen */ } }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = el('a', { href: URL.createObjectURL(blob), download: `home-glass-${new Date().toISOString().slice(0, 10)}.json` });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  $('#btn-import').addEventListener('click', () => $('#import-file').click());
  $('#import-file').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!Array.isArray(data.groups)) throw new Error('formato');
      const groups = withIds(data.groups).map(g => ({ ...g, links: g.links.filter(l => (l.url = safeUrl(l.url))) }));
      dlgSet.close();
      const withSettings = data.version >= 2;
      const counts = { links: t('links', { n: groups.reduce((n, g) => n + g.links.length, 0) }), groups: t('groups', { n: groups.length }) };
      if (await confirmBox(t(withSettings ? 'confirmImportAll' : 'confirmImport', counts), t('import.ok'))) {
        state.groups = groups;
        if (typeof data.name === 'string') state.name = data.name;
        if (withSettings) {
          if (THEMES[data.theme]) state.theme = data.theme;
          if (data.lang === 'auto' || I18N[data.lang]) state.lang = data.lang;
          if (data.icons === 'favicon' || data.icons === 'preset') state.icons = data.icons;
          if (state.icons === 'preset') dropWebAccess();
          if (data.bg && BG_TYPES.includes(data.bg.type)) {
            state.bg = { ...state.bg, ...data.bg };
            if (!PRESETS.some(p => p.id === state.bg.preset)) state.bg.preset = PRESETS[0].id;
            if (!COLORS.some(c => c.id === state.bg.color)) state.bg.color = COLORS[0].id;
            if (state.bg.url) state.bg.url = safeUrl(state.bg.url) || '';
          }
          if (typeof data.bgImage === 'string' && data.bgImage.startsWith('data:image/')) {
            try { await idb.set('bg', await (await fetch(data.bgImage)).blob()); } catch { announce(t('importImgFail')); }
          }
        }
        save(); applyTheme(state.theme); applyLang(state.lang); renderGreeting(); render(); paintBg(); announce(t('imported'));
      }
    } catch { alert(t('importBad')); }
  });
  $('#btn-reset').addEventListener('click', async () => {
    dlgSet.close();
    if (await confirmBox(t('confirmReset'), t('reset.ok'))) {
      const d = defaults();
      state.groups = d.groups; state.name = d.name;
      save(); renderGreeting(); render(); announce(t('resetDone'));
    }
  });

  // Pinta un fondo (el guardado o el que se está eligiendo en Ajustes)
  let paintN = 0;
  async function paintBg(bg = state.bg, file = null) {
    const n = ++paintN, img = $('#bgimg');
    const solid = bg.type === 'color';
    let src = null;
    if (bg.type === 'url' && bg.url) src = bg.url;
    else if (bg.type === 'file') {
      try {
        const blob = file || await idb.get('bg');
        if (n !== paintN) return; // llegó otra elección mientras tanto
        if (blob) { if (objUrl) URL.revokeObjectURL(objUrl); src = objUrl = URL.createObjectURL(blob); }
      } catch { /* sin IndexedDB */ }
    }
    const gradient = !solid && !src;
    root.classList.toggle('bg-solid', solid);
    root.classList.toggle('bg-gradient', gradient);
    img.style.backgroundColor = solid && bg.color !== 'tema' ? bg.color : '';
    img.style.backgroundImage = solid ? 'none'
      : gradient ? (PRESETS.find(p => p.id === bg.preset) || PRESETS[0]).css
      : `url(${JSON.stringify(src)})`;
  }

  /* =========================================================
     Temas
     ========================================================= */
  let curTheme = state.theme;
  const homeIcon = (c) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='${c}' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M3 10.5 12 3l9 7.5'/><path d='M5 9v11.5h14V9'/><path d='M10 20.5V15h4v5.5'/></svg>`)}`;
  function applyTheme(id) {
    curTheme = THEMES[id] ? id : 'bosque';
    root.dataset.theme = curTheme;
    $('#favicon').href = homeIcon(THEMES[curTheme].icon);
  }
  $('#themes').append(...Object.entries(THEMES).map(([id, th]) => el('label', {},
    el('input', { class: 'sr', type: 'radio', name: 'theme', value: id }),
    el('span', { class: 'dot', 'aria-hidden': 'true', style: `--a:${th.dot[0]};--b:${th.dot[1]}` }),
    el('span', { 'data-i18n': `theme.${id}` }))));

  /* =========================================================
     Init
     ========================================================= */
  $('#btn-edit').append(svg(UI.edit, 1.8));
  $('#btn-settings').append(svg(UI.sliders, 1.8));
  $('#btn-edit').addEventListener('click', () => setEditing(!editing));
  $('#edit-done').addEventListener('click', () => setEditing(false));
  applyTheme(state.theme);
  translatePage();
  renderGreeting();
  tick();
  addEventListener('resize', layout);
  render();
  paintBg();
})();
