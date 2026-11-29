// Iconos propios (SVG) que reemplazan a los emoji de la interfaz.
// Funciona solo: mira el texto de la pantalla y cambia cada emoji conocido por su icono.
// Los emoji que no están en la lista (por ejemplo los de categorías) se dejan como están.

const P = {
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  xcirc: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
  caja: '<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  refrescar: '<path d="M20 11a8 8 0 0 0-14.5-3.5L4 9"/><path d="M4 4v5h5"/><path d="M4 13a8 8 0 0 0 14.5 3.5L20 15"/><path d="M20 20v-5h-5"/>',
  efectivo: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.01M18 12h.01"/>',
  usuario: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
  usuarios: '<circle cx="9" cy="8" r="3.5"/><path d="M2 21v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M22 21v-1a5 5 0 0 0-3.5-4.8"/>',
  ajustes: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  alerta: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  alertacirc: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>',
  punto: '<circle cx="12" cy="12" r="6" fill="currentColor" stroke="none"/>',
  borrador: '<path d="M20 20H9l-5-5a2 2 0 0 1 0-3l9-9a2 2 0 0 1 3 0l5 5a2 2 0 0 1 0 3L13 20"/><path d="M8 8l9 9"/>',
  grafico: '<path d="M3 3v18h18"/><path d="M8 17v-5M13 17V7M18 17v-8"/>',
  lista: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6M9 16h4"/>',
  impresora: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  cartera: '<path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v11a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1V10a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2z"/><path d="M16 14.5h.01"/>',
  banco: '<path d="M3 10l9-6 9 6"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18"/>',
  candado: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  abierto: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/>',
  camara: '<path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/>',
  cohete: '<path d="M12 2c3 2 5 6 5 10l-2 3H9l-2-3c0-4 2-8 5-10z"/><circle cx="12" cy="9" r="1.5"/><path d="M9 15l-2 5M15 15l2 5"/>',
  recibo: '<path d="M5 2h14v20l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h3"/>',
  tema: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',
  buscar: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  carpeta: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  guardar: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',
  mas: '<path d="M12 5v14M5 12h14"/>',
  campana: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
  campanaoff: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0M3 3l18 18"/>',
  corona: '<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',
  papelera: '<path d="M3 6h18M8 6V4h8v2"/><path d="M6 6l1 14h10l1-14M10 11v6M14 11v6"/>',
  reloj: '<path d="M6 2h12M6 22h12"/><path d="M7 2v4l5 6-5 6v4M17 2v4l-5 6 5 6v4"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  correo: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  bajar: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
  subir: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  enviar: '<path d="M12 15V3M7 8l5-5 5 5M4 21h16"/>',
  cambio: '<path d="M7 4l-4 4 4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
  carrito: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',
  baja: '<path d="M23 18l-9.5-9.5-5 5L1 6M17 18h6v-6"/>',
  sube: '<path d="M23 6l-9.5 9.5-5-5L1 18M17 6h6v6"/>',
  prohibido: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
  ojo: '<path d="M17.9 17.9A10.9 10.9 0 0 1 12 20c-7 0-11-8-11-8a18.5 18.5 0 0 1 5.1-5.9M9.9 4.2A9 9 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.2 3.2M1 1l22 22"/>',
  lapiz: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  senal: '<path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 20h.01M2 9a15 15 0 0 1 20 0"/>',
  salir: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/>',
  tarjeta: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
  calculadora: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h.01M16 19h.01"/>',
  calendario: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  archivo: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
  imagen: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>',
  llave: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L21 2M16 7l3 3"/>',
  flecha: '<path d="M5 12h14M12 5l7 7-7 7"/>',
  trofeo: '<path d="M6 9H4a2 2 0 0 1-2-2V5h4M18 9h2a2 2 0 0 0 2-2V5h-4"/><path d="M6 3h12v6a6 6 0 0 1-12 0zM12 15v4M8 21h8M10 19h4"/>',
  luna: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  estrella: '<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
};

// emoji -> [icono, color opcional]
const M = {
  '✅': ['check', 'ic-ok'], '✔': ['check', 'ic-ok'], '❌': ['xcirc', 'ic-mal'], '✕': ['x'], '✖': ['x'],
  '📦': ['caja'], '🔄': ['refrescar'], '💵': ['efectivo'], '👤': ['usuario'], '👥': ['usuarios'],
  '⚙': ['ajustes'], '⚠': ['alerta', 'ic-aviso'], '🟢': ['punto', 'ic-ok'], '🔴': ['punto', 'ic-mal'],
  '⚪': ['punto', 'ic-gris'], '🧹': ['borrador'], '📊': ['grafico'], '📋': ['lista'], '🖨': ['impresora'],
  '💰': ['cartera'], '🏦': ['banco'], '🔒': ['candado'], '🔓': ['abierto'], '📷': ['camara'], '📸': ['camara'],
  '🚀': ['cohete'], '🧾': ['recibo'], '🌓': ['tema'], '🔍': ['buscar'], '📁': ['carpeta'], '📂': ['carpeta'],
  '🗂': ['carpeta'], '💾': ['guardar'], '➕': ['mas'], '🔔': ['campana'], '🔕': ['campanaoff'], '👑': ['corona', 'ic-aviso'],
  '🗑': ['papelera'], '⏳': ['reloj'], '☰': ['menu'], '📩': ['correo'], '✉': ['correo'], '📲': ['bajar'],
  '⬆': ['subir'], '📤': ['enviar'], '💱': ['cambio'], '🛒': ['carrito'], '📉': ['baja'], '📈': ['sube'],
  '🚫': ['prohibido'], '🙈': ['ojo'], '✏': ['lapiz'], '📶': ['senal'], '🚪': ['salir'], '💳': ['tarjeta'],
  '🧮': ['calculadora'], '🚨': ['alertacirc', 'ic-mal'], '📅': ['calendario'], '📄': ['archivo'], '🖼': ['imagen'],
  '🔑': ['llave'], '➔': ['flecha'], '🏆': ['trofeo', 'ic-aviso'], '😴': ['luna'], '👏': ['estrella', 'ic-aviso'],
};

const RX = new RegExp('(' + Object.keys(M).join('|') + ')\\uFE0F?', 'g');
const OMITIR = new Set(['OPTION', 'TEXTAREA', 'SCRIPT', 'STYLE', 'TITLE', 'SVG', 'INPUT']);

export function icono(nombre, clase = '') {
  return `<svg class="ic ${clase}" viewBox="0 0 24 24" aria-hidden="true">${P[nombre] || ''}</svg>`;
}

function nodoIcono(emoji) {
  const [n, c] = M[emoji];
  const t = document.createElement('template');
  t.innerHTML = icono(n, c || '');
  return t.content.firstChild;
}

function procesarTexto(nodo) {
  const txt = nodo.nodeValue;
  RX.lastIndex = 0;
  if (!txt || !RX.test(txt)) return;
  RX.lastIndex = 0;
  const frag = document.createDocumentFragment();
  let ultimo = 0, m;
  while ((m = RX.exec(txt))) {
    if (m.index > ultimo) frag.appendChild(document.createTextNode(txt.slice(ultimo, m.index)));
    frag.appendChild(nodoIcono(m[1]));
    ultimo = m.index + m[0].length;
  }
  if (ultimo < txt.length) frag.appendChild(document.createTextNode(txt.slice(ultimo)));
  nodo.parentNode.replaceChild(frag, nodo);
}

export function iconizar(raiz) {
  if (!raiz || typeof document === 'undefined' || !document.createTreeWalker) return;
  const base = raiz.nodeType === 3 ? raiz.parentNode : raiz;
  if (!base || OMITIR.has((base.nodeName || '').toUpperCase())) return;
  if (raiz.nodeType === 3) { procesarTexto(raiz); return; }
  const w = document.createTreeWalker(raiz, 4 /* SHOW_TEXT */, {
    acceptNode(n) {
      const p = n.parentNode;
      return p && !OMITIR.has((p.nodeName || '').toUpperCase()) ? 1 : 2;
    },
  });
  const lista = [];
  while (w.nextNode()) lista.push(w.currentNode);
  lista.forEach(procesarTexto);
}

export function iniciarIconos() {
  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined' || !document.body) return;
  let pendiente = new Set(), prog = false;
  const vaciar = () => {
    prog = false;
    const l = pendiente; pendiente = new Set();
    l.forEach((n) => { if (n.isConnected !== false) iconizar(n); });
  };
  new MutationObserver((muts) => {
    for (const m of muts) {
      if (m.type === 'characterData') pendiente.add(m.target);
      else m.addedNodes.forEach((n) => { if (n.nodeType === 1 || n.nodeType === 3) pendiente.add(n); });
    }
    if (pendiente.size && !prog) { prog = true; (window.requestAnimationFrame || setTimeout)(vaciar); }
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
  iconizar(document.body);
}
export const NOMBRES = Object.keys(P);
