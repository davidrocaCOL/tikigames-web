/* ============================================
   TIKIGAMES - NOVEDADES DE LA APP (pages/comunidad.html)
   Las mismas tarjetas que enseña la app en «X cosas nuevas»
   (TikiGames/js/13y-novedades.js; 3-dic-2026: 8-dic-2026: las de la 1.2.69: repaso de toda la app y regalos grandes seguidos, más 4 de la 1.2.68; 10-dic-2026: la 1.2.70, Snow Ski (BETA), más 5 de la 1.2.69; 12-dic-2026: la 1.2.75, títulos en la Batalla, más 5 de la 1.2.71 a la 1.2.74; 15-dic-2026: la 1.2.80, Skyline Wash y Barber Battle (BETA) y Mega Mop, más los títulos de la Batalla; 22-dic-2026: las 5 de la 1.2.85 (reúnen lo de la 1.2.81 a la 1.2.85) y Mega Mop de Navidad, de la 1.2.83).
   Cuando la app saque una versión con
   novedades nuevas, se copian aquí arriba.
   El número de la última versión y su fecha se leen solos de GitHub.
   Va ANTES de 02-animaciones.js para que las tarjetas también se animen.
   ============================================ */

const NOVEDADES_WEB = {
  version: '1.2.85',   // (solo se ve un instante: la versión publicada se lee de GitHub)
  entrada: '1.2.85',   // la entrada de NOVEDADES (TikiGames/js/13y-novedades.js) de la que salen estas tarjetas; la revisión automática la compara
  cosas: [
    { c: '#a78bfa', t: 'Tiki Wizards, para todos', d: 'Magos buenos contra magos oscuros camino del castillo: cada regalo con su mago y su hechizo, el fénix y la serpiente de lo gratis, partida, récords y Live Studio', ic: '<path d="M4 20L15 9"/><path d="M17.5 2.5v4M15.5 4.5h4M20 9.5v3M18.5 11h3M11 3.5v3M9.5 5h3"/>' },
    { c: '#ff0050', t: 'Tiki World Map Realistic', d: 'El mundo real en 100 zonas y una guerra de máquinas: cada regalo con su ataque (cañonazo, tanques, barcos, misiles o el escuadrón de aviones), lo gratis, partida, récords y Live Studio', ic: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9s1.3-6.3 3.9-9z"/>' },
    { c: '#ff0050', t: 'Tiki Doom, para todos', d: 'En su Configuración eliges qué sale con los taps, los follows y los compartidos: el escudo, el martillo o un personaje. La vida de la base empieza en 10.000', ic: '<path d="M12 3l7 4v10l-7 4-7-4V7z"/><path d="M12 8v8M8.5 10l7 4M15.5 10l-7 4"/>' },
    { c: '#ff0050', t: 'Skyline Wash', d: 'Su Configuración en la app: regalos con sus poderes, lo gratis, partida, récords y Live Studio', ic: '<path d="M5 21V5l7-2.5V21M12 8l7 2v11M3 21h18"/><path d="M8 8v.5M8 12v.5M8 16v.5M15.5 13v.5M15.5 17v.5"/>' },
    { c: '#ff0050', t: 'Barber Battle', d: 'Su Configuración en la app: regalos con sus poderes, lo gratis, partida, récords y Live Studio', ic: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>' },
    { c: '#ff0050', t: 'Tiki Mop de Navidad', d: 'Poderes navideños, montañas de basura sin límite, y el Gatito León y los Flying Jets en su Configuración', ic: '<path d="M14 3l-5 11"/><path d="M5 14h8l1 3H4z"/><path d="M6 17l-1 4M9 17v4M12 17l1 4"/>' },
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
