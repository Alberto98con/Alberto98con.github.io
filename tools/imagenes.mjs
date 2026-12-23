// Genera en /img las versiones ligeras (WebP) de las fotos originales de /images.
// Uso:  npm install --no-save sharp   (solo la primera vez)
//       node tools/imagenes.mjs
// Para añadir una foto: súbela a /images, añade una línea a la lista y vuelve a ejecutar.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const raiz = path.resolve(import.meta.dirname, '..');
const sharp = createRequire(process.env.SHARP_DESDE || import.meta.url)('sharp');

// [original, nombre final, anchos, opciones]
const fotos = [
  ['Index/zen.jpg', 'piedras-equilibrio', [640, 1000, 1600, 2400], { espejo: true }],
  ['terapiaGrupal.jpg', 'terapia-grupal', [540, 1080]],
  ['terapia2.jpg', 'sesion-terapia', [540, 1080]],
  ['cafe.webp', 'lectura-cafe', [640, 1296]],
  ['libros2.webp', 'libros', [700, 1429]],
  ['giratorias/Depresión.jpg', 'depresion', [300]],
  ['giratorias/Ansiedad.jpg', 'ansiedad', [300]],
  ['giratorias/terapia indovidual.jpg', 'terapia-individual', [300]],
  ['giratorias/insmonio.jpg', 'insomnio', [300]],
  ['giratorias/adicciones.jpg', 'adicciones', [300]],
  ['giratorias/pareja.jpg', 'pareja', [300]],
  ['niñoBurbujas.jpg', 'infantil', [300, 640]],
  ['giratorias/familia.jpg', 'familia', [300]],
  ['Equipo/Retrato cálido en despacho acogedor.png', 'alberto-moraleda', [160, 520, 1040]],
  ['Mari Paz.jpeg', 'mari-paz-gonzalez', [160, 520, 1040]],
  ['Infantil/niño-manos.webp', 'manos-pintura', [640, 1280]],
  ['Infantil/autis.webp', 'autismo', [480, 960]],
  ['Infantil/tdah.webp', 'tdah', [480, 960]],
  ['Infantil/dislexia.webp', 'dislexia', [480, 960]],
  ['Infantil/niños-dibujo.webp', 'dibujo-infantil', [512]],
  ['Articulos/aglomeracion-adolescentes.webp', 'aglomeracion-adolescentes', [480, 960, 1440]],
  ['Articulos/adolescentes-paseando.webp', 'adolescentes-paseando', [480, 960, 1440]],
  ['Articulos/adolescentes-en-playa.webp', 'adolescentes-en-playa', [480, 960, 1440]],
  ['Articulos/apoyo_anciano.webp', 'apoyo-anciano', [480, 1200]],
  ['Articulos/mano_apoyo.webp', 'mano-apoyo', [480, 1200]],
  ['Articulos/ovejas.jpg', 'ovejas', [640]],
  ['Articulos/hamburguesa.webp', 'hamburguesa', [480, 960]],
  ['Articulos/bascula.webp', 'bascula', [480, 960]],
  ['Articulos/pajaro_discusion.webp', 'pajaros-discusion', [640]],
  ['Articulos/conejos_pascua.webp', 'conejos-pascua', [640]],
  ['controller_videogame.webp', 'mando-videojuegos', [480, 1200]],
  ['ringfit.webp', 'videojuego-ejercicio', [640]],
  ['Familia.webp', 'familia-paseo', [480, 1200]],
  ['Embarazo.jpg', 'embarazo', [300]],
  ['psicologo_icono.png', 'icono-psicologo', [144]],
  ['red-mundial.png', 'icono-online', [144]],
  ['facil.png', 'icono-reserva', [144]],
  ['plato_vacio.webp', 'plato-vacio', [480, 1200]],
  ['comida.webp', 'plato-comida', [480, 960]],
];

const salida = path.join(raiz, 'img');
fs.mkdirSync(salida, { recursive: true });
let antes = 0, despues = 0;
for (const [origen, nombre, anchos, opciones = {}] of fotos) {
  const f = path.join(raiz, 'images', origen);
  antes += fs.statSync(f).size;
  const { width, height } = await sharp(f).rotate().metadata();
  const hechas = [];
  for (const a of anchos) {
    const w = Math.min(a, width);
    const b = await sharp(f).rotate().flop(!!opciones.espejo).resize({ width: w }).webp({ quality: a <= 640 ? 76 : 72, effort: 6 }).toBuffer();
    fs.writeFileSync(path.join(salida, `${nombre}-${w}.webp`), b);
    despues += b.length;
    hechas.push(`${w}(${Math.round(b.length / 1024)}KB)`);
  }
  console.log(`${nombre}  ${width}x${height}  ${hechas.join(' ')}`);
}
console.log(`Originales ${(antes / 1048576).toFixed(1)} MB  ->  todas las versiones ${(despues / 1048576).toFixed(1)} MB`);
