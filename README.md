# Landings EZVIZ

Proyecto estatico para las camaras EZVIZ H6c G1 3K y H3c 3K.

## Paginas

- `index.html`: pagina principal EZVIZ H6c G1 3K para interiores, $187.000 COP.
- `ezviz-h3c-3k.html`: alternativa EZVIZ H3c 3K para exteriores, $228.000 COP.
- `ezviz-h6c-g1.html`: redireccion a la pagina principal, conservada para enlaces anteriores.

Abre los archivos desde un servidor estatico local. Las paginas usan Tailwind CSS por CDN y necesitan conexion a internet para cargarlo.

## Estilos

- `estilos-base.css`: reglas comunes de base y accesibilidad para todas las cámaras.
- Cada página carga primero `estilos-base.css` y luego su CSS de producto.
- `estilos-h6c.css` y `estilos.css` conservan los componentes, acentos y ajustes particulares de cada modelo.

## Archivos de producto

- H6c G1: `configuracion-h6c.js`, `script-h6c.js` y `estilos-h6c.css`.
- H3c: `configuracion.js`, `script.js` y `estilos.css`.

La foto principal de cada producto se configura en `imagenPrincipal`. Si queda vacia, aparece la ilustracion de respaldo.
