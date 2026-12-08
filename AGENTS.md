# Reglas del proyecto: Landings EZVIZ H6c G1 3K y H3c 3K

## Alcance del proyecto

Este repositorio contiene dos landings estáticas de cámaras EZVIZ dirigidas a Bucaramanga y su área metropolitana. `index.html` es la página principal de la EZVIZ H6c G1 3K (5 MP), para interiores. `ezviz-h3c-3k.html` es la alternativa EZVIZ H3c 3K (5 MP), para exteriores. `ezviz-h6c-g1.html` redirige a la página principal para conservar enlaces anteriores.

## Archivos y responsabilidades

- `index.html`: landing principal H6c, contenido y estructura.
- `estilos-base.css`: reglas visuales comunes y responsive compartidas por todas las cámaras.
- `estilos-h6c.css`, `configuracion-h6c.js`, `script-h6c.js`: estilos, datos y lógica de la H6c.
- `ezviz-h3c-3k.html`: landing alternativa H3c.
- `estilos.css`, `configuracion.js`, `script.js`: estilos, datos y lógica de la H3c.
- Mant?n las landings independientes; no agregues enlaces cruzados entre cámaras salvo que el usuario lo solicite.
- `imagenes/`: recursos gráficos locales, si se agregan.

Las páginas usan Tailwind CSS por CDN y colores personalizados con el prefijo `sec-*`. La tipografía es Plus Jakarta Sans. La H6c usa acento cian y la H3c acento azul; ambas usan verde para WhatsApp.

## Reglas para modificar la landing

Antes de cambiar cualquiera de las dos landings, revisa la estructura de esa cámara y sus archivos asociados. La skill `responsive-css-yerdana` describe un producto anterior y no aplica a estas páginas.

Cada cambio visual debe mantener el diseño responsive:

1. Trabaja mobile-first y evita desbordamiento horizontal desde 280 px.
2. Conserva las clases de Tailwind, los colores `sec-*` y la identidad visual de cada modelo.
3. Mantén objetivos táctiles de al menos 44 × 44 px, foco visible, texto legible y soporte de `prefers-reduced-motion`.
4. Las imágenes deben reservar su proporción o dimensiones y usar `object-fit` apropiado. Cada hero muestra una ilustración SVG hasta que la configuración de ese modelo tenga una imagen válida.
5. La barra fija inferior solo aparece en móvil. Debe respetar `env(safe-area-inset-bottom)` y no cubrir el contenido. No agregues enlaces entre modelos salvo que el usuario los solicite.
6. No agregues bloques `<style>` a las p?ginas HTML. Las reglas generales compartidas van en `estilos-base.css`; las reglas espec?ficas de c?mara van en `estilos-h6c.css` para H6c o `estilos.css` para H3c. Carga siempre la base antes de la hoja espec?fica y organiza las reglas por secciones y comentarios.
7. Evita duplicar en CSS lo que ya resuelve Tailwind. Evita `!important`; si fuera imprescindible, deja un comentario que explique por qué.

### Breakpoints de referencia

Usa los breakpoints del proyecto cuando sean necesarios: 360, 430, 480, 640, 768, 1024, 1280 y 1536 px. Revisa también celulares angostos (280–359 px), móvil horizontal, tabletas, laptop y pantallas amplias.

### Páginas y secciones actuales

- H6c principal: `index.html`, cámara giratoria para interiores.
- H3c alternativa: `ezviz-h3c-3k.html`, cámara para exteriores.
- Ambas landings tienen sus propias secciones de producto, oferta, preguntas frecuentes y compra; se mantienen independientes.

- Hero de producto y precio.
- Beneficios principales (`#beneficios`).
- H3c: modos de visión nocturna (`#vision-nocturna`), inteligencia y defensa activa (`#inteligencia`), resistencia IP67.
- H6c: cobertura 360° (`#cobertura-360`), IA y privacidad (`#ia-privacidad`), usos interiores (`#espacios`).
- Comunicación desde el celular.
- Resistencia para exteriores (IP67).
- Lugares de instalación.
- Aplicación y control inteligente.
- Contenido de la caja (`#contenido`).
- Oferta, cantidad y compra (`#oferta`).
- Preguntas frecuentes (`#preguntas`).
- Llamado final, footer, botón flotante de WhatsApp y barra fija móvil.

Al agregar una sección, conserva el orden visual de la página y crea su bloque en la hoja CSS correspondiente si necesita estilos propios.

## Configuración y JavaScript

- Precio, número de WhatsApp, nombre/modelo e imagen principal se editan en el archivo `configuracion-*.js` de cada cámara. No dupliques datos comerciales distintos en la lógica de compra.
- Cada archivo de configuración debe cargarse antes de su script de lógica. Son scripts clásicos, sin `type="module"`.
- Conserva los IDs y funciones que usa cada landing. Si cambias uno, actualiza todas las referencias de su HTML y JavaScript.
- La cantidad permitida actualmente va de 1 a 10 en ambas landings. Conserva ese límite salvo que el usuario solicite otro.
- No inventes precios, cobertura, tiempos de entrega, garantía ni especificaciones técnicas. Si un dato comercial requiere confirmación, conserva el texto existente o consulta al usuario.

## Al terminar cada tarea

Informa qué archivos modificaste y resume los cambios responsive. Recomienda revisar manualmente al menos 360, 390, 768 y 1280 px; incluye 280 px y móvil horizontal cuando el cambio afecte el layout o los controles fijos.
