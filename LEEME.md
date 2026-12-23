# Web de Seliana Psicología

Web estática: lo que hay en este repositorio es lo que se publica (Cloudflare Pages, sin compilación).

## Cambiar un texto

Abre la página `.html`, cambia el texto y guarda. No hace falta nada más.

Solo hay una norma: no edites lo que está entre `<!-- INICIO común:… -->` y `<!-- FIN común:… -->`.
Esas partes (menú, pie, datos para Google) son iguales en todas las páginas y se cambian en
`tools/sincronizar.mjs`. Después se ejecuta:

    node tools/sincronizar.mjs

## Publicar un artículo

1. Copia un archivo de `articulos/`, por ejemplo `perdida_peso.html`, con el nombre nuevo.
2. Cambia `<title>`, `<meta name="description">`, el `<h1>`, la fecha del `<time>` y el texto
   que hay entre `<!-- cuerpo -->` y `<!-- /cuerpo -->`.
3. Añade su ficha en `blog.html` (copia un bloque `<article class="ficha">`).
4. Ejecuta `node tools/sincronizar.mjs`: crea el índice del artículo, sus datos para Google
   y la entrada en `sitemap.xml`.

## Añadir una foto

Sube el original a `images/`, añade una línea a la lista de `tools/imagenes.mjs` y ejecuta:

    npm install --no-save sharp
    node tools/imagenes.mjs

Las versiones ligeras se guardan en `img/`. En las páginas se usan siempre las de `img/`.

## Cookies y Google Analytics

Todo está en `js/consentimiento.js`. Google Tag Manager solo se carga si la persona acepta.
Las etiquetas nuevas se añaden dentro de Google Tag Manager, nunca pegando código en las páginas.
Si se añade un servicio que ponga cookies, hay que incluirlo también en la lista `servicios`
de ese archivo y en la política de cookies.

## Verla en el ordenador

    node tools/servir.mjs        →  http://localhost:4111

## Carpetas

| Carpeta | Qué hay |
| --- | --- |
| `articulos/` | Artículos del blog |
| `css/`, `js/`, `fonts/` | Estilos, programas y tipografías (servidas desde la propia web) |
| `images/` | Fotos originales |
| `img/` | Fotos ligeras, logotipo, iconos e imágenes para compartir en redes |
| `tools/` | Programas de mantenimiento (no se publican) |
| `_headers`, `_redirects` | Seguridad, caché y redirecciones de Cloudflare |
