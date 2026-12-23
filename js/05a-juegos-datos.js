/* ============================================
   TIKIGAMES - LOS JUEGOS (datos)
   La lista de juegos que usan la portada (js/05b-juegos-portada.js) y la página
   Juegos (js/05-juegos.js), y la lectura de los juegos de la app (abajo).
   Va ANTES de esos dos.
   ============================================ */

const DESCARGA = 'https://github.com/davidrocaCOL/tikigames/releases/latest/download/TikiGames-Instalador.exe';

const CATEGORIAS = [
  { id: 'todos',    nombre: 'Todos',           color: '#eef0f6' },
  { id: 'carreras', nombre: 'Carreras',        color: '#ff0050' },
  { id: 'buenos',   nombre: 'Buenos vs malos', color: '#5aa9ff' },   // 22-nov-2026: tú (o los héroes) contra lo que manda el chat
  { id: 'juntos',   nombre: 'Todos juntos',    color: '#a78bfa' },   // todo el público a la vez, cada uno con lo suyo
  { id: 'equipos',  nombre: 'Rojo vs Azul',    color: '#00f0ff' },
  { id: 'futbol',   nombre: 'Fútbol',          color: '#3ddc97' },
  { id: 'paises',   nombre: 'Por países',      color: '#ffc13b' },
];

// texto: una línea para la tarjeta · largo: lo que dice la ficha (el texto de cada juego en la app, juegos.json)
// 22-nov-2026: la web al día con la app 1.2.47: los 19 juegos publicados, los más nuevos primero (sin los BETA)
const JUEGOS = [
  // 22-dic-2026: la web al día con la app 1.2.85: estos 5, y World Map pasa a llamarse Tiki World Map (con su portada nueva)
  // Publicado el 22-dic-2026, de la app 1.2.85
  { id: 'tikiwizards', nombre: 'Tiki Wizards', cats: ['buenos'], nuevo: true,
    texto: 'Magos buenos contra magos oscuros.',
    largo: 'Un camino de piedra que sube del bosque tenebroso, entre montañas, hasta lo alto de un castillo de magos. Cada regalo de los magos buenos trae a su mago con su hechizo y te lanza hacia arriba; cada regalo de los magos oscuros te tira hacia abajo. Arriba, aguanta la cuenta atrás y la win es tuya.' },
  // Publicado el 19-dic-2026, de la app 1.2.83
  { id: 'worldmaprealistic', nombre: 'Tiki World Map Realistic', cats: ['paises'], nuevo: true,
    texto: 'El mundo real, conquistado a regalos.',
    largo: 'El mundo real en 100 zonas: cada país lo conquista a punta de regalos con tanques, barcos, misiles y aviones, y con el mundo entero tiene que aguantar 60 segundos con su escudo.' },
  // Publicado el 17-dic-2026, de la app 1.2.82
  { id: 'tikidoom', nombre: 'Tiki Doom', cats: ['buenos'], nuevo: true,
    texto: 'Sube la torre: héroes contra villanos.',
    largo: 'Una torre en espiral hasta las nubes que subes tú, saltando de plataforma en plataforma. Cada regalo de los héroes trae a su personaje con su poder y su cinemática y te lanza hacia arriba; cada regalo de los villanos te tira hacia abajo. Arriba, aguanta la cuenta atrás y la win es tuya.' },
  // Publicado el 15-dic-2026
  { id: 'peluqueria', nombre: 'Barber Battle', cats: ['buenos'], nuevo: true,
    texto: 'Corta el pelo antes de que crezca.',
    largo: 'Una barbería en 3D de buenos contra malos. Los buenos le cortan el pelo al cliente con tijeras, la maquinita, un enjambre de tijeras, la Rapadora que baja del techo o un tornado de tijeras; los malos se lo hacen crecer a golpes cómicos: capón, bofetada, batazo, sartenazo, un mazo gigante o una lluvia de golpes con yunque. El pelo crece y se corta de verdad, mechón a mechón. Las tijeras las llevas tú. Arriba, los pelos que le quedan: a cero, win de los buenos; y si nadie corta, la melena crece sin tope, hasta el suelo.' },
  // Publicado el 15-dic-2026
  { id: 'rascacielos', nombre: 'Skyline Wash', cats: ['buenos'], nuevo: true,
    texto: 'Limpia la torre desde la góndola.',
    largo: 'Una torre de lujo que los malos ensucian y tú limpias desde la góndola con la hidrolavadora: la manejas tú. Cada regalo de los malos ensucia (palomas, grafiti con su nombre, el camión de barro, la alcantarilla de hollín, la avioneta de barro, la tormenta de polvo) y cada regalo de los buenos limpia (robotito limpiacristales, compañero en cuerda, dron lavador, camión de bomberos, helicóptero cisterna, la cascada del depósito). Arriba, la mugre que queda en millones: a cero, win de la limpieza.' },
  // 15-dic-2026 (revisión automática): Tiki Mop (Mega Mop hasta el 22-dic-2026), publicado el 14-dic-2026
  { id: 'superlimpio', nombre: 'Tiki Mop', cats: ['buenos'], nuevo: true,
    texto: 'Limpia el súper de Navidad con tu fregona.',
    largo: 'Un supermercado de Navidad que los malos llenan de barro y un duende limpia con su fregona: lo manejas tú. Cada regalo de los malos ensucia (el regalo sorpresa que revienta, la estantería, el trineo desbocado, el camión del carbón, la avalancha de nieve sucia, la bola de carbón que viene del espacio) y cada regalo de los buenos limpia (robotitos, quitanieves, remolino de nieve, estrella de Navidad, trineo de Santa). Arriba, el barro que queda en millones: a cero, win de la limpieza.' },
  // 10-dic-2026 (revisión automática): Snow Tree, publicado el 9-dic-2026
  { id: 'snowtree', nombre: 'Snow Tree', cats: ['paises'], nuevo: true,
    texto: 'Árboles de Navidad por países, capa a capa.',
    largo: 'Un planeta nevado de bloques: cada país hace crecer su árbol de Navidad, capa a capa, con luces, bolas y adornos de su tierra. Gana la ronda el árbol más grande.' },
  // 1-dic-2026 (revisión automática): Dragon Race, de la app 1.2.62
  { id: 'dragonrace', nombre: 'Dragon Race', cats: ['carreras', 'paises'],
    texto: 'Carrera de dragones por aros y paisajes.',
    largo: 'Carrera de dragones en 3D por países. Cada país vuela con su dragón por aros a través de ocho paisajes: mar, acantilados, cascadas, tormenta, volcán, desierto, montañas nevadas e islas flotantes. Los regalos los impulsan con poderes de dragón; gana el país que más aros cruza cuando se acaba el reloj.' },
  // 26-nov-2026 (revisión automática): World Map 3D, de la app 1.2.54
  { id: 'worldmap3d', nombre: 'World Map 3D', cats: ['paises'],
    texto: 'La Tierra en 3D, capa a capa.',
    largo: 'La Tierra en 3D: cada país sube capa a capa con los colores de su bandera y la foto de quien puso la última. Gana la ronda el que más metros tenga.' },
  // 24-nov-2026 (revisión automática): Stairs to Heaven, de la app 1.2.50
  { id: 'stairstoheaven', nombre: 'Stairs to Heaven', cats: ['buenos'],
    texto: 'Escalera al cielo: buenos contra malos.',
    largo: 'Escalera al cielo: los regalos de los buenos te suben escalones y los de los malos te bajan.' },
  { id: 'futbolito', nombre: 'Futbolito', cats: ['futbol', 'paises'],
    texto: 'Una mesa de futbolito con hasta 16 países.',
    largo: 'Una mesa de futbolito con hasta 16 países: cada uno con sus muñecos, su barra y su portería. Quien comenta su país se une a él; los taps patean balones y los regalos lanzan escudos, cañonazos que se tragan las bolas, tornados, posesiones, meteoritos y agujeros negros. Gana la ronda el país que más goles mete.' },
  { id: 'zumbaclass', nombre: 'Zumba Class', cats: ['juntos'],
    texto: 'Una clase de zumba en directo.',
    largo: 'Una clase de zumba en directo: el profe y la profe marcan los pasos en su tarima y los alumnos, en filas detrás, los copian al ritmo de salsa, merengue y reggaetón. Cada regalo te mete en la clase como chico o chica, te cambia la ropa deportiva, te sube a bailar con el DJ o te hace el profe; el Quiéreme te pone de DJ, y también hay lluvia de confeti y máxima intensidad.' },
  { id: 'leavingearth', nombre: 'Leaving Earth', cats: ['juntos'],
    texto: 'Un viaje por el espacio con tu directo.',
    largo: 'Un viaje por el espacio con tu directo: quien comenta hace fila y sube al cohete. La tripulación esquiva asteroides comentando izquierda o derecha, los taps y los regalos reparan la nave y la mejoran (hasta 500 plazas), y en cada planeta llega un mensaje alienígena por descifrar.' },
  { id: 'worldmap', nombre: 'Tiki World Map', cats: ['paises'],
    texto: 'El mundo en 100 zonas para pintar.',
    largo: 'El mundo en 100 zonas: cada país lo va pintando con sus colores a punta de regalos y, con el mundo entero, tiene que aguantar 60 segundos con su escudo.' },
  { id: 'parchis', nombre: 'Parchís', cats: ['carreras', 'paises'],
    texto: 'Carrera de figuritas en un parqués 3D.',
    largo: 'Carrera de figuritas por países en un parqués 3D sobre una mesa: los regalos, los tap-taps y los comentarios del directo mueven la ficha de cada país, con su música típica y efectos cada vez más grandes. Cada vuelta es un punto; gana el que más vueltas da cuando se acaba el tiempo.' },
  { id: 'neonrace', nombre: 'Neon Race', cats: ['carreras', 'paises'],
    texto: 'Motos de luz en una ciudad de neón.',
    largo: 'Carrera de motos de luz en 3D por países, de noche, sobre una pista elevada en una ciudad de neón. Cada país tiene su moto con sus colores y deja una estela de luz con ellos. Los regalos y los taps las aceleran; gana el país que da más vueltas.' },
  { id: 'weddingparty', nombre: 'Wedding Party', cats: ['juntos'],
    texto: 'La fiesta después de la boda.',
    largo: 'La fiesta después de la boda: los novios en su tarima, los invitados bailando salsa, merengue y reggaetón alrededor y la banda en vivo. Cada regalo da un papel en la fiesta (invitado, músico, novio o novia) o lanza el ramo, la lluvia de dinero o la fiesta disco.' },
  { id: 'trompobattle', nombre: 'Trompo Battle', cats: ['juntos'],
    texto: 'Todos contra todos con trompos.',
    largo: 'Todos contra todos con trompos: cada persona del directo tiene el suyo y los regalos lanzan poderes para tumbar a los demás. Gana el último en pie o el de más puntaje.' },
  { id: 'donttouchwater', nombre: 'Don’t Touch the Water', cats: ['buenos'],
    texto: 'Parkour a oscuras: no toques el agua.',
    largo: 'Parkour a oscuras por unos backrooms inundados, solo con tu linterna. Si tocas el agua, algo te oye y viene a por ti. 50 niveles en los que el directo te sube o te baja de nivel, te empuja, te deja sin batería… o te da un impulso.' },
  { id: 'animalrace', nombre: 'Animal Race', cats: ['carreras', 'paises'],
    texto: 'Carrera de animales en 3D por países.',
    largo: 'Carrera de animales en 3D por países: cada país tiene su animal y corre en una pista tipo Fórmula 1. Los regalos y los taps los hacen correr; gana el país que da más vueltas y sube al podio.' },
  { id: 'poolcleaning', nombre: 'Pool Cleaning', cats: ['buenos'],
    texto: 'Una piscina con un millón de bolas.',
    largo: 'Una piscina gigante con un millón de bolas. Los regalos la llenan o la vacían con una máquina enorme, y tú la limpias con tu manguera hasta dejarla vacía.' },
  { id: 'snakerun', nombre: 'Snake Run', cats: ['carreras', 'buenos'],
    texto: 'Runner 3D de héroes y villanos.',
    largo: 'Runner 3D: los regalos invocan héroes que empujan hacia la meta y villanos que empujan hacia atrás.' },
  { id: 'ballracing', nombre: 'Ball Racing', cats: ['carreras', 'paises'],
    texto: 'Carrera de canicas con ambiente de F1.',
    largo: 'Carrera de canicas con ambiente de F1. Los regalos dan poderes y el público corre por su país o por su cuenta.' },
  { id: 'chessbattle', nombre: 'Chess Battle', cats: ['equipos'],
    texto: 'Ajedrez 3D, rojo contra azul.',
    largo: 'Batalla de ajedrez en 3D, rojo contra azul. Cada regalo invoca una ficha para su bando, del peón a la reina, y gana el que derriba al rey rival.' },
  { id: 'towerup', nombre: 'Tower Up', cats: ['equipos'],
    texto: 'Dos torres de cubos, rojo contra azul.',
    largo: 'Dos torres de cubos, Rojo contra Azul. Regalos, taps y follows suman bloques a su equipo, y los regalos grandes atacan la torre rival.' },
  { id: 'poparena', nombre: 'Pop Arena', cats: ['equipos'],
    texto: 'Rojo contra azul en una arena redonda.',
    largo: 'Rojo contra azul en una arena redonda: los regalos sueltan bolitas de cada equipo y la pelota las revienta para sumar puntos. Quien más sume al final de la ronda se lleva el win.' },
  { id: 'dropclash', nombre: 'Drop Clash', cats: ['paises'],
    texto: 'Lluvia de fichas por países.',
    largo: 'Lluvia de fichas por países: los regalos sueltan fichas en el tablero y el país que más puntos suma se lleva la ronda.' },
  { id: 'mundialito', nombre: 'Mundialito', cats: ['futbol', 'paises'],
    texto: 'Torneo de fútbol por países.',
    largo: 'Torneo por países en el que la audiencia apoya a su selección hasta coronar al campeón. Clasificación, goleadores y récords que se guardan entre transmisiones.' },
  { id: 'carreritas', nombre: 'Carreritas', cats: ['carreras', 'paises'],
    texto: 'Carrera de animales por países.',
    largo: 'Carrera de animales por países. Cada país corre con los regalos, los taps y los follows de su gente, con turbos, multiplicadores y tarjetas.' },
];

/* ─── Juegos vivos (22-nov-2026, Ace: «se me había olvidado por completo que la página web existía») ───
   La web lee la misma lista que usa la app (juegos.json, público en GitHub, sin los BETA). Así:
   · un juego que se publica en la app sale aquí al momento: primero, con su portada, su texto y «Nuevo»;
   · uno que se quita de la app desaparece de la web;
   · «Nuevo» se pone y se quita solo: los juegos estrenados hace menos de 14 días.
   Sin internet, o si GitHub no contesta, se queda la lista de arriba tal cual.
   La revisión automática (tarea programada «web-al-dia») después le pone su categoría, su frase corta y su portada
   en la web, y lo pasa a la lista de arriba. */
const RAIZ = /\/pages\//.test(location.pathname) ? '../' : '';
const MANIFIESTO_JUEGOS = 'https://raw.githubusercontent.com/davidrocaCOL/tikigames-juegos/main/juegos.json';
const DIAS_NUEVO = 14;
let LISTA_JUEGOS = JUEGOS.slice();

const portadaDe = j => j.img || `${RAIZ}assets/img/portadas/portada-${j.id}.jpg`;
// la primera frase del texto de la app, para la tarjeta («Escalera al cielo: los regalos…» → «Escalera al cielo.»)
const fraseCorta = t => { const s = String(t || '').trim(); const m = s.match(/^[^.:;!?]{8,70}/); return m ? m[0].trim() + '.' : s.slice(0, 60); };
// los números («19 juegos») se cuentan solos
const pintarNumerosJuegos = () => document.querySelectorAll('[data-n-juegos]').forEach(e => { e.textContent = LISTA_JUEGOS.length; });

function cargarJuegosVivos(alCambiar) {
  pintarNumerosJuegos();
  fetch(MANIFIESTO_JUEGOS, { cache: 'no-cache' })
    .then(r => r.ok ? r.json() : null)
    .then(m => {
      if (!m || typeof m !== 'object' || Array.isArray(m)) return;
      const ahora = Date.now();
      const reciente = x => !!(x && x.estreno && ahora - Date.parse(x.estreno) < DIAS_NUEVO * 864e5);
      const conocidos = JUEGOS.filter(j => m[j.id]).map(j => ({ ...j, nuevo: reciente(m[j.id]) }));
      const yaEstan = new Set(JUEGOS.map(j => j.id));
      const deLaApp = Object.entries(m)
        .filter(([id, x]) => !yaEstan.has(id) && x && typeof x.nombre === 'string' && /^[a-z0-9-]+$/.test(id))
        .sort((a, b) => (Date.parse(b[1].estreno) || 0) - (Date.parse(a[1].estreno) || 0))
        .map(([id, x]) => ({
          id, nombre: x.nombre, cats: [], texto: fraseCorta(x.texto), largo: String(x.texto || ''),
          img: /^https:\/\//.test(x.portada || '') ? x.portada : `${RAIZ}assets/img/logo/og-image.png`,
          nuevo: !x.estreno || reciente(x), desdeApp: true,
        }));
      const lista = [...deLaApp, ...conocidos];
      if (!lista.length) return;
      const firma = l => l.map(j => j.id + (j.nuevo ? '*' : '')).join(',');
      if (firma(lista) === firma(LISTA_JUEGOS)) return;
      LISTA_JUEGOS = lista;
      pintarNumerosJuegos();
      if (alCambiar) alCambiar(LISTA_JUEGOS);
    })
    .catch(() => {});
}

/* ─── Los MODS (27-nov-2026, Ace: «los mods que se han hecho… no sé si están») ───
   Igual que en la app (TikiGames/mods.js): un mod es una modificación de un juego de OTRA persona (su demo gratis de
   Steam), así que va en su propia pestaña «Mods», para que se entienda que no es un juego de TikiGames, y siempre con
   el crédito y el enlace de Steam de su creador. El texto, el creador y la tienda salen de la lista BASE de mods.js.
   La lista publicada (mods.json, sin los BETA) se lee sola como la de los juegos: un mod nuevo sale solo. */
const MODS = [
  { id: 'vacbotsimulator', nombre: 'VacBot Simulator', cats: ['mod'],
    texto: 'Limpia la casa antes de que el chat la ensucie.',
    largo: 'Limpia la casa con la aspiradora robot antes de que el chat la vuelva a ensuciar. Los regalos buenos limpian, los malos ensucian.',
    autor: 'RadioactiveElephant', tienda: 'https://store.steampowered.com/app/4297050' },
  { id: 'shredabillion', nombre: 'Shred a Billion', cats: ['mod'],
    texto: 'Tritura el dinero antes de que el chat lo devuelva.',
    largo: 'Vacía la bóveda de dinero y tritúralo antes de que el chat la vuelva a llenar. Los regalos buenos quitan, los malos ponen.',
    autor: 'ImSoTiredStudio', tienda: 'https://store.steampowered.com/app/5472080' },
];
const MANIFIESTO_MODS = 'https://raw.githubusercontent.com/davidrocaCOL/tikigames-juegos/main/mods.json';
let LISTA_MODS = MODS.slice();
const pintarNumerosMods = () => document.querySelectorAll('[data-n-mods]').forEach(e => { e.textContent = LISTA_MODS.length; });

function cargarModsVivos(alCambiar) {
  pintarNumerosMods();
  fetch(MANIFIESTO_MODS, { cache: 'no-cache' })
    .then(r => r.ok ? r.json() : null)
    .then(m => {
      if (!m || typeof m !== 'object' || Array.isArray(m)) return;
      const ahora = Date.now();
      const reciente = x => !!(x && x.estreno && ahora - Date.parse(x.estreno) < DIAS_NUEVO * 864e5);
      const publicado = x => x && x.beta !== true;
      const conocidos = MODS.filter(j => publicado(m[j.id])).map(j => ({ ...j, nuevo: reciente(m[j.id]) }));
      const yaEstan = new Set(MODS.map(j => j.id));
      const deLaApp = Object.entries(m)
        .filter(([id, x]) => !yaEstan.has(id) && publicado(x) && typeof x.nombre === 'string' && /^[a-z0-9-]+$/.test(id))
        .sort((a, b) => (Date.parse(b[1].estreno) || 0) - (Date.parse(a[1].estreno) || 0))
        .map(([id, x]) => ({
          id, nombre: x.nombre, cats: ['mod'], texto: 'Mod de un juego de Steam.', largo: 'Un mod de TikiGames para la demo gratis de un juego de Steam: tu público juega con sus regalos, taps y follows.',
          img: /^https:\/\//.test(x.portada || '') ? x.portada : `${RAIZ}assets/img/logo/og-image.png`,
          nuevo: !x.estreno || reciente(x), desdeApp: true,
        }));
      const lista = [...deLaApp, ...conocidos];
      const firma = l => l.map(j => j.id + (j.nuevo ? '*' : '')).join(',');
      if (firma(lista) === firma(LISTA_MODS)) return;
      LISTA_MODS = lista;
      pintarNumerosMods();
      if (alCambiar) alCambiar(LISTA_MODS);
    })
    .catch(() => {});
}

// los nombres y textos de la app van a la página como texto, nunca como código
const limpio = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
