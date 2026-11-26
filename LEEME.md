# Catálogo Boutique Inmobiliaria

Sitio estático gratuito para GitHub Pages. Cada propiedad tiene su propio enlace (para WhatsApp) y se agrega subiendo una carpeta, sin tocar código.

## 1. Publicarlo por primera vez
1. Crea una cuenta gratis en github.com.
2. Botón **New repository**. Nombre (ejemplo): `catalogo`. Déjalo **Public** y crea el repositorio.
3. Dentro del repositorio: **Add file > Upload files**. Arrastra el *contenido* de esta carpeta (incluida `.github`; si tu navegador no sube carpetas ocultas, usa GitHub Desktop) y pulsa **Commit changes**.
4. **Settings > Pages**. En *Build and deployment* elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`. Guarda.
5. En 1 o 2 minutos tu catálogo estará en `https://TU-USUARIO.github.io/catalogo/`. Ese es el enlace para tus clientes.
6. Edita `config.json` en GitHub (ícono del lápiz): pon en `sitio` tu enlace completo y en `whatsapp` tu número con lada de país, sin + ni espacios (ejemplo: `523521234567`). Con `sitio` configurado, WhatsApp muestra foto y título al compartir cada propiedad.

## 2. Agregar una propiedad
1. Abre `admin/index.html` (en tu sitio: `.../admin/`), llena el formulario y descarga `propiedad.json`.
2. En GitHub: **Add file > Upload files** y arrastra una carpeta con esta forma:
   `inmuebles/ranchos/nombre-de-la-propiedad/` con `propiedad.json`, la subcarpeta `fotos/` (01.jpg, 02.jpg, la 01 es la portada) y, si aplica, `videos/`, `plano.jpg` o `ficha.pdf`.
   Categorías: `ranchos`, `terrenos`, `propiedades` (casas, departamentos, locales).
3. Commit. Un minuto después, GitHub genera solo la página y el enlace: `.../p/nombre-de-la-propiedad/`.

## 3. Actualizar o quitar
- **Precio, disponibilidad o texto:** abre su `propiedad.json` en GitHub, pulsa el lápiz, cambia el valor y guarda. Disponibilidad: `disponible`, `apartada`, `vendida` u `oculta`.
- **Fotos o videos:** sube o borra archivos en su carpeta.
- **Quitar:** borra la carpeta de la propiedad (o pon `oculta`).

## 4. Notas
- Videos: pueden ser archivos `.mp4` en la carpeta `videos/` (ligeros, de pocos MB) o enlaces de YouTube no listado en la lista `videos`.
- Las fotos deben pesar poco (ancho máximo de 1600 px). Si me las mandas, yo las optimizo.
- El repositorio es público: **no subas escrituras, títulos, identificaciones ni datos personales de propietarios.**
- Los campos vacíos no se muestran. Para el mapa, pon `lat` y `lng` en `propiedad.json`.
- Descargar PDF: abre el diálogo de impresión con diseño de ficha. Si agregas `ficha.pdf` en la carpeta, el botón descarga ese archivo.
- Archivos generados (no los edites): `index.html`, `p/`, `data/`, `sitemap.xml`, `robots.txt`.
