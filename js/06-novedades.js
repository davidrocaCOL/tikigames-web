/* ============================================
   TIKIGAMES - NOVEDADES DE LA APP (pages/comunidad.html)
   Las mismas tarjetas que enseña la app en «X cosas nuevas»
   (TikiGames/js/13y-novedades.js; 3-dic-2026: las de la 1.2.66: Stairs to Heaven con velocidad del gato, solo lo de pantalla, ritmo fijo y subida real).
   Cuando la app saque una versión con
   novedades nuevas, se copian aquí arriba.
   El número de la última versión y su fecha se leen solos de GitHub.
   Va ANTES de 02-animaciones.js para que las tarjetas también se animen.
   ============================================ */

const NOVEDADES_WEB = {
  version: '1.2.66',   // (solo se ve un instante: la versión publicada se lee de GitHub)
  entrada: '1.2.66',   // la entrada de NOVEDADES (TikiGames/js/13y-novedades.js) de la que salen estas tarjetas; la revisión automática la compara
  cosas: [
    { c: '#ff0050', t: 'Stairs to Heaven: velocidad del gato', d: 'En Partida, del 50 % al 300 %: más lento o más rápido', ic: '<path d="M13.5 2.5L5 13.5h6l-1 8 8.5-11h-6z"/>' },
    { c: '#ff0050', t: 'Stairs to Heaven: solo lo de pantalla', d: 'Cuentan los regalos de las columnas; el chat ya no elige bando', ic: '<path d="M3 20h5v-5h5v-5h5V5h3"/>' },
    { c: '#ff0050', t: 'Stairs to Heaven: ritmo fijo', d: '50 escalones el primer segundo, y cada vez más rápido', ic: '<path d="M3 20h5v-5h5v-5h5V5h3"/>' },
    { c: '#ff0050', t: 'Stairs to Heaven: subida real', d: 'Cada escalón es uno de verdad, y acelera por tramos', ic: '<path d="M3 20h5v-5h5v-5h5V5h3"/>' },
    { c: '#ff0050', t: 'Textos de las fichas', d: 'Enséñalos o escóndelos desde Partida', ic: '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1.2"/><circle cx="4" cy="12" r="1.2"/><circle cx="4" cy="18" r="1.2"/>' },
    { c: '#ff0050', t: 'Países en muchos idiomas', d: 'France, Deutschland o 🇫🇷 también se unen', ic: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>' },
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
