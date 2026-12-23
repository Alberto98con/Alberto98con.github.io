// Mantiene iguales en todas las páginas las partes comunes: cabecera, menú, pie,
// datos para buscadores y redes, índice de los artículos y sitemap.xml.
//
// Uso:  node tools/sincronizar.mjs            (no necesita instalar nada)
//       node tools/sincronizar.mjs --revisar  (solo avisa si algo está sin actualizar)
//
// Cada página HTML se puede editar a mano con normalidad. Lo único que este
// programa reescribe es lo que hay entre «INICIO común:…» y «FIN común:…».
import fs from 'node:fs';
import path from 'node:path';

const raiz = path.resolve(import.meta.dirname, '..');
const soloRevisar = process.argv.includes('--revisar');
const WEB = 'https://selianapsicologia.com';

const negocio = {
  nombre: 'Seliana Psicología',
  telefono: '681 025 888',
  telefonoEnlace: '+34681025888',
  correo: 'alberto@selianapsicologia.com',
  calle: 'Calle Santas Justa y Rufina, 48',
  cp: '45700',
  localidad: 'Consuegra',
  provincia: 'Toledo',
  mapa: 'https://maps.app.goo.gl/kr43FHaDE1PQ2jXPA',
  coordenadas: [39.4598956, -3.6001558],
  whatsapp: 'https://wa.me/34681025888?text=' + encodeURIComponent('Hola, me gustaría recibir información'),
  redes: {
    facebook: 'https://www.facebook.com/profile.php?id=61567056280449',
    instagram: 'https://www.instagram.com/selianapsicologia/',
    x: 'https://x.com/SelianaPsico',
  },
};

const menu = [
  ['/', 'Inicio'],
  ['/infanto-juvenil', 'Infanto-juvenil'],
  ['/equipo', 'Equipo'],
  [negocio.mapa, 'Ubicación'],
  ['/blog', 'Blog'],
];

const icono = (n) => `<svg class="icono" aria-hidden="true"><use href="/img/iconos.svg#${n}"></use></svg>`;
const fuera = 'target="_blank" rel="noopener"';

const enlaceMenu = (pagina) => ([url, texto]) => {
  const actual = url === pagina.url || (url === '/blog' && pagina.articulo);
  const extra = url.startsWith('http') ? ` ${fuera}` : actual ? ` aria-current="${url === pagina.url ? 'page' : 'true'}"` : '';
  return `        <li><a href="${url}"${extra}>${texto}</a></li>`;
};

const bloques = {
  cabeza: (p) => `  <link rel="canonical" href="${WEB}${p.url}">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <meta name="theme-color" content="#f3faf7">
  <link rel="preload" href="/fonts/lexend.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/atkinson.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/css/styles.css">
  <meta property="og:type" content="${p.articulo ? 'article' : 'website'}">
  <meta property="og:site_name" content="${negocio.nombre}">
  <meta property="og:locale" content="es_ES">
  <meta property="og:url" content="${WEB}${p.url}">
  <meta property="og:title" content="${p.tituloCorto}">
  <meta property="og:description" content="${p.descripcion}">
  <meta property="og:image" content="${WEB}${p.compartir}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <script type="speculationrules">{"prefetch":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}</script>
  <script src="/js/main.js" defer></script>
  <script src="https://pdcc.gdpr.es/pdcc.min.js" defer></script>
  <script src="/js/consentimiento.js" defer></script>
${datosBuscadores(p)}`,

  menú: (p) => `  <a class="saltar" href="#contenido">Saltar al contenido</a>
  <header class="cabecera">
    <div class="ancho cabecera__fila">
      <a class="cabecera__logo" href="/" aria-label="${negocio.nombre}, inicio"><img src="/img/marca/logotipo.svg" alt="" width="211" height="36"></a>
      <button class="cabecera__abrir" type="button" popovertarget="menu" aria-label="Abrir el menú">${icono('menu')}</button>
      <nav class="menu" id="menu" popover aria-label="Principal">
        <button class="menu__cerrar" type="button" popovertarget="menu" popovertargetaction="hide" aria-label="Cerrar el menú">${icono('cerrar')}</button>
        <ul>
${menu.map(enlaceMenu(p)).join('\n')}
        <li><a class="boton boton--menu" href="/calendar"${p.url === '/calendar' ? ' aria-current="page"' : ''}>Pedir cita</a></li>
        </ul>
      </nav>
    </div>
  </header>`,

  pie: () => `  <footer class="pie">
    <div class="ancho pie__rejilla">
      <div class="pie__marca">
        <img src="/img/marca/logotipo-claro.svg" alt="${negocio.nombre}" width="246" height="42" loading="lazy">
        <p>Promoviendo tu bienestar emocional con profesionales cualificados en toda España.</p>
        <ul class="pie__redes">
          <li><a href="${negocio.redes.facebook}" ${fuera} aria-label="Facebook">${icono('facebook')}</a></li>
          <li><a href="${negocio.redes.instagram}" ${fuera} aria-label="Instagram">${icono('instagram')}</a></li>
          <li><a href="${negocio.whatsapp}" ${fuera} aria-label="WhatsApp">${icono('whatsapp')}</a></li>
          <li><a href="${negocio.redes.x}" ${fuera} aria-label="X (antes Twitter)">${icono('x')}</a></li>
        </ul>
      </div>
      <nav aria-labelledby="pie-navegacion">
        <h2 id="pie-navegacion">Navegación</h2>
        <ul>
          <li><a href="/">Inicio</a></li>
          <li><a href="/infanto-juvenil">Infanto-juvenil</a></li>
          <li><a href="/equipo">Equipo</a></li>
          <li><a href="/#servicios">Servicios</a></li>
          <li><a href="/calendar">Pedir cita</a></li>
          <li><a href="/blog">Blog</a></li>
        </ul>
      </nav>
      <div>
        <h2>Contacto</h2>
        <ul>
          <li><a href="tel:${negocio.telefonoEnlace}">${negocio.telefono}</a></li>
          <li><a href="mailto:${negocio.correo}">${negocio.correo}</a></li>
          <li><a href="${negocio.mapa}" ${fuera}>${negocio.calle}<br>${negocio.cp} ${negocio.localidad} (${negocio.provincia})</a></li>
        </ul>
      </div>
    </div>
    <div class="ancho pie__final">
      <p>Todos los derechos reservados © ${negocio.nombre}</p>
      <ul>
        <li><a href="/aviso-legal">Aviso legal</a></li>
        <li><a href="/aviso-cookies">Política de cookies</a></li>
        <li><a href="/aviso-cookies" class="pdcc-open-modal">Panel de cookies</a></li>
      </ul>
    </div>
    <a class="whatsapp" href="${negocio.whatsapp}" ${fuera} aria-label="Escríbenos por WhatsApp">${icono('whatsapp')}</a>
  </footer>
  <link rel="stylesheet" href="https://pdcc.gdpr.es/pdcc.min.css">
  <link rel="stylesheet" href="/css/panel-cookies.css">`,

  índice: (p) => `        <details class="indice">
          <summary>En este artículo</summary>
          <ol>
${p.apartados.map(([id, t]) => `            <li><a href="#${id}">${t}</a></li>`).join('\n')}
          </ol>
        </details>`,
};

/* ---------- Datos estructurados (schema.org) ---------- */
const persona = {
  alberto: { '@type': 'Person', '@id': `${WEB}/equipo#alberto`, name: 'Alberto Moraleda Olivares', jobTitle: 'Psicólogo General Sanitario', image: `${WEB}/img/alberto-moraleda-1040.webp`, url: `${WEB}/equipo#alberto`, telephone: '+34 681 025 888', email: negocio.correo, identifier: 'Colegiado M-43042', worksFor: { '@id': `${WEB}/#centro` } },
  mariPaz: { '@type': 'Person', '@id': `${WEB}/equipo#mari-paz`, name: 'Mª Paz González Calero', jobTitle: 'Psicóloga Sanitaria', image: `${WEB}/img/mari-paz-gonzalez-1040.webp`, url: `${WEB}/equipo#mari-paz`, telephone: '+34 676 471 746', email: 'psi.maripazgc@gmail.com', identifier: 'Colegiada EX02470', worksFor: { '@id': `${WEB}/#centro` } },
};
const centro = {
  '@type': 'MedicalBusiness', '@id': `${WEB}/#centro`, name: negocio.nombre, url: `${WEB}/`,
  logo: `${WEB}/img/marca/logotipo-1320.png`, image: `${WEB}/img/compartir/inicio.jpg`,
  telephone: '+34 681 025 888', email: negocio.correo, priceRange: '50 € - 60 €', currenciesAccepted: 'EUR',
  address: { '@type': 'PostalAddress', streetAddress: negocio.calle, postalCode: negocio.cp, addressLocality: negocio.localidad, addressRegion: negocio.provincia, addressCountry: 'ES' },
  geo: { '@type': 'GeoCoordinates', latitude: negocio.coordenadas[0], longitude: negocio.coordenadas[1] },
  hasMap: negocio.mapa, areaServed: { '@type': 'Country', name: 'España' }, availableLanguage: 'es',
  employee: [{ '@id': persona.alberto['@id'] }, { '@id': persona.mariPaz['@id'] }],
  sameAs: Object.values(negocio.redes),
};

function datosBuscadores(p) {
  if (p.oculta) return '  <!-- Sin datos estructurados: esta página no se indexa -->';
  const g = [];
  if (p.url === '/') {
    g.push({ '@type': 'WebSite', '@id': `${WEB}/#web`, url: `${WEB}/`, name: negocio.nombre, inLanguage: 'es-ES', publisher: { '@id': centro['@id'] } }, centro, persona.alberto, persona.mariPaz);
  }
  if (p.url === '/equipo') g.push(centro, persona.alberto, persona.mariPaz);
  if (p.preguntas.length) {
    g.push({ '@type': 'FAQPage', '@id': `${WEB}${p.url}#preguntas`, mainEntity: p.preguntas.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  }
  if (p.articulo) {
    g.push({
      '@type': 'BlogPosting', '@id': `${WEB}${p.url}#articulo`, headline: p.h1, description: p.descripcion, inLanguage: 'es-ES',
      image: `${WEB}${p.compartir}`, datePublished: p.fecha, dateModified: p.revisado || p.fecha, mainEntityOfPage: `${WEB}${p.url}`,
      author: { '@type': 'Person', '@id': persona.alberto['@id'], name: persona.alberto.name, url: persona.alberto.url, jobTitle: persona.alberto.jobTitle },
      publisher: { '@type': 'Organization', '@id': centro['@id'], name: negocio.nombre, url: `${WEB}/`, logo: { '@type': 'ImageObject', url: centro.logo } },
    });
  }
  if (p.url !== '/') {
    const pasos = [['Inicio', '/'], ...(p.articulo ? [['Blog', '/blog']] : []), [p.miga, p.url]];
    g.push({ '@type': 'BreadcrumbList', itemListElement: pasos.map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: WEB + u })) });
  }
  return `  <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': g })}</script>`;
}

/* ---------- Lectura de cada página ---------- */
const limpio = (h) => h.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const primero = (t, r) => (t.match(r) || [])[1]?.trim() || '';
const aId = (t) => limpio(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').split('-').slice(0, 7).join('-');

function leer(rel) {
  let t = fs.readFileSync(path.join(raiz, rel), 'utf8');
  const base = rel.replace(/\.html$/, '');
  const articulo = rel.startsWith('articulos/');
  let cuerpo = primero(t, /<!-- cuerpo -->([\s\S]*?)<!-- \/cuerpo -->/);
  if (articulo) {
    // Cada apartado (h2) recibe un ancla para que el índice pueda enlazarlo.
    const conIds = cuerpo.replace(/<h2(?: id="[^"]*")?>([\s\S]*?)<\/h2>/g, (_, x) => `<h2 id="${aId(x)}">${x}</h2>`);
    t = t.replace(cuerpo, () => conIds);
    cuerpo = conIds;
  }
  const titulo = primero(t, /<title>([\s\S]*?)<\/title>/);
  const nombre = path.basename(base);
  const compartir = `/img/compartir/${nombre === 'index' ? 'inicio' : nombre}.jpg`;
  const p = {
    rel, articulo, texto: t,
    url: rel === 'index.html' ? '/' : `/${base}`,
    tituloCorto: titulo.replace(/ \| Seliana (Psicología|Blog)$/, ''),
    descripcion: primero(t, /<meta name="description" content="([^"]*)"/),
    oculta: /<meta name="robots" content="noindex/.test(t),
    h1: limpio(primero(t, /<h1[^>]*>([\s\S]*?)<\/h1>/)),
    miga: limpio(primero(t, /<nav class="migas"[\s\S]*?<li aria-current="page">([\s\S]*?)<\/li>/)),
    fecha: primero(t, /<time datetime="([^"]+)"/),
    revisado: primero(t, /<time datetime="([^"]+)" data-revisado/),
    compartir: fs.existsSync(path.join(raiz, compartir)) ? compartir : '/img/compartir/inicio.jpg',
    preguntas: [...t.matchAll(/<details class="pregunta"[^>]*>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)].map((m) => [limpio(m[1]), limpio(m[2])]),
    apartados: articulo ? [...cuerpo.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)].map((m) => [m[1], limpio(m[2])]) : [],
  };
  if (!p.miga) p.miga = p.h1;
  return p;
}

/* ---------- Escritura ---------- */
let pendientes = 0;
const guardar = (rel, nuevo) => {
  const f = path.join(raiz, rel);
  if (fs.existsSync(f) && fs.readFileSync(f, 'utf8') === nuevo) return;
  pendientes++;
  if (!soloRevisar) fs.writeFileSync(f, nuevo);
  console.log(`${soloRevisar ? 'Sin actualizar' : 'Actualizada'}: ${rel}`);
};

const html = (dir) => fs.readdirSync(path.join(raiz, dir)).filter((f) => f.endsWith('.html')).map((f) => path.join(dir, f));
const paginas = [...html('.'), ...html('articulos')].map(leer);
for (const p of paginas) {
  let t = p.texto;
  for (const [nombre, hacer] of Object.entries(bloques)) {
    const r = new RegExp(`([ \\t]*<!-- INICIO común:${nombre} -->\\n)[\\s\\S]*?([ \\t]*<!-- FIN común:${nombre} -->)`);
    if (r.test(t)) t = t.replace(r, (_, a, b) => `${a}${hacer(p)}\n${b}`);
    else if (nombre !== 'índice' || p.articulo) console.warn(`Aviso: a ${p.rel} le falta el bloque «común:${nombre}»`);
  }
  if (!p.descripcion && !p.oculta) console.warn(`Aviso: ${p.rel} no tiene descripción`);
  guardar(p.rel, t);
}

const visibles = paginas.filter((p) => !p.oculta).sort((a, b) => a.articulo - b.articulo || (a.articulo ? b.fecha.localeCompare(a.fecha) : a.url.localeCompare(b.url)));
guardar('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${visibles.map((p) => `  <url><loc>${WEB}${p.url}</loc>${p.articulo ? `<lastmod>${p.revisado || p.fecha}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`);
console.log(pendientes ? '' : 'Todo estaba al día.');
if (soloRevisar && pendientes) process.exit(1);
