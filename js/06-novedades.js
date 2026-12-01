/* ============================================
   TIKIGAMES - NOVEDADES DE LA APP (pages/comunidad.html)
   Las mismas tarjetas que enseña la app en «X cosas nuevas»
   (TikiGames/js/13y-novedades.js; 1-dic-2026: las de la 1.2.62: países en muchos idiomas, Dragon Race en lista y Podio de países).
   Cuando la app saque una versión con
   novedades nuevas, se copian aquí arriba.
   El número de la última versión y su fecha se leen solos de GitHub.
   Va ANTES de 02-animaciones.js para que las tarjetas también se animen.
   ============================================ */

const NOVEDADES_WEB = {
  version: '1.2.62',   // (solo se ve un instante: la versión publicada se lee de GitHub)
  entrada: '1.2.62',   // la entrada de NOVEDADES (TikiGames/js/13y-novedades.js) de la que salen estas tarjetas; la revisión automática la compara
  cosas: [
    { c: '#ff0050', t: 'Países en muchos idiomas', d: 'France, Deutschland o 🇫🇷 también se unen', ic: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>' },
    { c: '#ff0050', t: 'Dragon Race, en lista', d: 'Cada regalo con su poder de dragón y sus aros', ic: '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1.2"/><circle cx="4" cy="12" r="1.2"/><circle cx="4" cy="18" r="1.2"/>' },
    { c: '#ff0050', t: 'Podio de países', d: 'Quién lleva más vueltas, aros, copas o victorias', ic: '<path d="M5 21V4"/><path d="M5 4h13l-2.5 4.5L18 13H5"/>' },
    { c: '#ff0050', t: 'Podio con tus juegos', d: 'Los récords de siempre y los del directo', ic: '<path d="M2.5 21v-6a1 1 0 0 1 1-1h5V9.5a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v6h4a1 1 0 0 1 1 1V21z"/><path d="M8.5 14V21M15.5 15.5V21"/>' },
    { c: '#ff0050', t: 'Dragon Race en Live Studio', d: 'Elige Completo o Cuadrado, el más nítido', ic: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>' },
    { c: '#ff0050', t: 'Todo a mano en ventana pequeña', d: 'Baja con la rueda hasta el último ajuste', ic: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M12 8v8M9 13l3 3 3-3"/>' },
  ],
};

(function () {
  const rejilla = document.getElementById('nv-rejilla');
  const etiqueta = document.getElementById('nv-version');
  if (!rejilla) return;
  // filas parejas, como en la app: 8 = 4 y 4, 10 = 5 y 5…
  const n = NOVEDADES_WEB.cosas.length;
  rejilla.style.setProperty('--cols', n <= 5 ? n : n % 2 === 0 && n / 2 <= 5 ? n / 2 : [3, 4, 5].find(c => n % c === 0 && n / c <= 4) || Math.ceil(n / Math.ceil(n / 5)));
  rejilla.innerHTML = NOVEDADES_WEB.cosas.map(x => `
    <div class="nv-cosa reveal" style="--g:${x.c}">
      <span class="ic-caja"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${x.ic}</svg></span>
      <b>${x.t}</b><small>${x.d}</small>
    </div>`).join('');
  if (etiqueta) etiqueta.textContent = 'Versión ' + NOVEDADES_WEB.version;

  // La última versión publicada, leída de GitHub (si falla, se queda la de arriba)
  fetch('https://api.github.com/repos/davidrocaCOL/tikigames/releases/latest')
    .then(r => r.ok ? r.json() : null)
    .then(r => {
      if (!r || !r.tag_name || !etiqueta) return;
      const v = r.tag_name.replace(/^v/, '');
      const f = new Date(r.published_at).toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' });
      etiqueta.textContent = `Versión ${v} · ${f}`;
    })
    .catch(() => {});
})();
