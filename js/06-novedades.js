/* ============================================
   TIKIGAMES - NOVEDADES DE LA APP (pages/comunidad.html)
   Las mismas tarjetas que enseña la app en «X cosas nuevas»
   (TikiGames/js/13y-novedades.js; 3-dic-2026: 8-dic-2026: las de la 1.2.69: repaso de toda la app y regalos grandes seguidos, más 4 de la 1.2.68; 10-dic-2026: la 1.2.70, Snow Ski (BETA), más 5 de la 1.2.69).
   Cuando la app saque una versión con
   novedades nuevas, se copian aquí arriba.
   El número de la última versión y su fecha se leen solos de GitHub.
   Va ANTES de 02-animaciones.js para que las tarjetas también se animen.
   ============================================ */

const NOVEDADES_WEB = {
  version: '1.2.70',   // (solo se ve un instante: la versión publicada se lee de GitHub)
  entrada: '1.2.70',   // la entrada de NOVEDADES (TikiGames/js/13y-novedades.js) de la que salen estas tarjetas; la revisión automática la compara
  cosas: [
    { c: '#ff0050', t: 'Snow Ski (BETA)', d: 'Su Configuración en la app: regalos, poderes, partida y récords', ic: '<path d="M2.5 20l6.5-11 4 6.5 3-4.5 5.5 9z"/><path d="M9 9l1.7 2.8"/>' },
    { c: '#ff0050', t: 'Repaso de toda la app', d: 'Overlays, menús y Configuración revisados: todo cuenta y nada se congela', ic: '<path d="M20 6L9 17l-5-5"/>' },
    { c: '#ff0050', t: 'Regalos grandes seguidos', d: 'Varios iguales muy seguidos cuentan todos también en el simulador', ic: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8C10 4 6 4 7.5 7 8.5 8 12 8 12 8zM12 8c2-4 6-4 4.5-1C15.5 8 12 8 12 8z"/>' },
    { c: '#ff0050', t: 'World Map Blocks: Corgi y Quiéreme', d: 'El Corgi entre sus regalos y el Quiéreme da 1.000 m', ic: '<path d="M12 2.5l8.5 4.75v9.5L12 21.5l-8.5-4.75v-9.5z"/><path d="M3.5 7.25L12 12l8.5-4.75M12 12v9.5"/>' },
    { c: '#ff0050', t: 'World Map Blocks (BETA)', d: 'Su Configuración en la app: regalos, metros y partida', ic: '<path d="M12 2.5l8.5 4.75v9.5L12 21.5l-8.5-4.75v-9.5z"/><path d="M3.5 7.25L12 12l8.5-4.75M12 12v9.5"/>' },
    { c: '#ff0050', t: 'Stairs to Heaven: velocidad del gato', d: 'En Partida, del 50 % al 300 %: más lento o más rápido', ic: '<path d="M13.5 2.5L5 13.5h6l-1 8 8.5-11h-6z"/>' },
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
