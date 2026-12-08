<#
  Crea las reglas y skills para que los agentes de IA (Codex, Antigravity,
  Cursor, Copilot, Windsurf, Claude Code y Gemini CLI) mantengan el CSS
  responsive en cada modificación de la landing de Calzado Yerdana.

  USO (desde la carpeta del proyecto, donde está index.html):
    powershell -ExecutionPolicy Bypass -File .\crear-reglas-agentes.ps1

  Si ya existen archivos y quiere sobrescribirlos:
    powershell -ExecutionPolicy Bypass -File .\crear-reglas-agentes.ps1 -Forzar
#>
param([switch]$Forzar)

$ErrorActionPreference = "Stop"
$raiz = (Get-Location).Path
$utf8 = New-Object System.Text.UTF8Encoding($false)
$creados = @()
$omitidos = @()

if (-not (Test-Path (Join-Path $raiz "index.html"))) {
    Write-Host "No encuentro index.html en esta carpeta. Abra la terminal en la carpeta del proyecto y vuelva a ejecutar." -ForegroundColor Red
    exit 1
}

function Escribir-Archivo {
    param([string]$Ruta, [string]$Contenido)
    $completa = Join-Path $raiz $Ruta
    $carpeta = Split-Path $completa -Parent
    if (-not (Test-Path $carpeta)) { New-Item -ItemType Directory -Force -Path $carpeta | Out-Null }
    if ((Test-Path $completa) -and (-not $Forzar)) {
        $script:omitidos += $Ruta
        return
    }
    [System.IO.File]::WriteAllText($completa, $Contenido, $utf8)
    $script:creados += $Ruta
}

# ---------------------------------------------------------------------------
# 1. REGLAS PERMANENTES (AGENTS.md y equivalentes)
# ---------------------------------------------------------------------------
$reglas = @'
# Reglas del proyecto: Landing Calzado Yerdana (Mocasín Siena)

## Antes de empezar (obligatorio)
Antes de modificar index.html, estilos.css o agregar cualquier sección, componente, botón, imagen o formulario, lee la skill `responsive-css-yerdana`:
`.agents/skills/responsive-css-yerdana/SKILL.md`
Si tu herramienta no carga skills automáticamente, abre y lee ese archivo manualmente y síguelo.

## Estructura del proyecto
- index.html: estructura de la página.
- estilos.css: todos los estilos propios (enlazado después del script de Tailwind).
- configuracion.js: datos editables (precio, WhatsApp, colores, fotos, tallas, textos de envío y cambios).
- script.js: lógica (selectores de color y talla, cantidad, modal, envío a WhatsApp).
- imagenes/: fotografías.
- La página usa Tailwind CSS por CDN con colores personalizados "yerdana-*".

## Regla principal: cada cambio debe ser responsive
Cada vez que agregues o modifiques algo en la página:
1. Revisa y actualiza estilos.css para que se vea bien en todos los tamaños: celulares desde 280px (vertical y horizontal), plegables, tablets, laptops, monitores y 4K.
2. Trabaja mobile-first: estilos base para celular y @media (min-width) para ampliar. Breakpoints: 360, 480, 640, 768, 1024, 1280 y 1536px.
3. No debe haber scroll horizontal en ningún ancho.
4. Botones y elementos táctiles de al menos 44x44px; inputs con font-size mínimo de 16px.
5. Imágenes con aspect-ratio o tamaño definido y object-fit correcto, para que el diseño no salte al cargar.
6. Mantén :focus-visible, contraste mínimo 4.5:1 y prefers-reduced-motion.
7. La barra fija inferior móvil y el modal no deben tapar contenido (usar 100dvh y env(safe-area-inset-bottom)).
8. Si agregas una sección nueva, crea su bloque de estilos en estilos.css respetando el orden y los comentarios existentes.

## Reglas de código
- Los estilos propios van en estilos.css, organizado por secciones con comentarios. No crear bloques <style> en index.html.
- No duplicar con CSS lo que ya resuelve una clase de Tailwind.
- Precio, fotos, tallas, medidas y textos de envío o cambios se editan solo en configuracion.js.
- No cambiar IDs, atributos onclick/onchange/onsubmit ni nombres de funciones sin actualizar todas sus referencias en index.html y script.js.
- configuracion.js se carga siempre antes que script.js (scripts clásicos, sin type="module").
- No inventar precios, tallas, medidas, tiempos ni políticas: los textos entre corchetes [Completar...] los llena el dueño.
- Evitar !important salvo que sea imprescindible, y justificarlo con un comentario.

## Al terminar cada tarea
Informa: archivos modificados, qué se ajustó en estilos.css para mantener el diseño responsive y qué anchos conviene probar manualmente (por ejemplo 360, 390, 768 y 1280px).
'@

# ---------------------------------------------------------------------------
# 2. SKILL DETALLADA (según la estructura real del CSS de la página)
# ---------------------------------------------------------------------------
$skill = @'
---
name: responsive-css-yerdana
description: Usar SIEMPRE que se modifique, agregue o elimine cualquier parte de la landing de Calzado Yerdana (index.html, estilos.css, secciones, botones, imágenes, formularios, modal). Garantiza que el CSS se actualice y la página siga siendo responsive en celulares, tablets, laptops, monitores y 4K.
---

# Skill: CSS responsive de la landing Calzado Yerdana

## Cuándo usar esta skill
Cada vez que el usuario pida un cambio en la página: nueva sección, texto largo, imagen, botón, tarjeta, formulario, cambio en el modal, nuevo color o talla, etc. Aunque el cambio parezca pequeño, revisa el CSS.

## Archivos y responsabilidades
- index.html: estructura y clases de Tailwind.
- estilos.css: estilos propios y media queries.
- configuracion.js: datos (precio, WhatsApp, colores, fotos, tallas, textos). No contiene estilos.
- script.js: lógica. Asigna clases por JavaScript a elementos dinámicos. No modificarlo salvo que la tarea lo pida.

## Orden obligatorio de estilos.css
1. Reset y base (box-sizing, fuente base 16px, interlineado 1.5 a 1.7, fondo crema, scrollbar, acordeón de preguntas, transición de fotos).
2. Variables en :root (colores, espacios, radios, sombras, tamaños con clamp()).
3. Tipografía fluida (h1, h2, h3, textos).
4. Layout general (ancho máximo aprox. 1200px, padding lateral, secciones).
5. Componentes, en el orden en que aparecen en la página (ver mapa abajo).
6. Estados: :hover, :focus-visible, :active, deshabilitado.
7. Media queries (mobile-first, con min-width).
8. Accesibilidad y utilidades (prefers-reduced-motion, forced-colors, prefers-color-scheme, print).
Cada bloque lleva un comentario con el nombre de la sección.

## Mapa de la página y comportamiento responsive esperado
- Barra superior de confianza: el texto se apila y no se corta desde 280px.
- Header sticky (logo YERDANA, menú, botón "Pedir Ahora"): el menú se oculta bajo 768px; logo y botón nunca chocan; no ocupa demasiado en pantallas de baja altura.
- Hero (#heroImageWrapper, #heroSwatches): imagen arriba y texto abajo en celular; dos columnas desde 1024px. Fotos verticales 1080x1350 con object-fit: contain, sin recortes.
- Beneficios (4 tarjetas): 1 columna en celular, 2 en tablet, 4 en laptop.
- Galería de colores (#colores, #galleryColorButtons, #galleryThumbnailsGrid): píldoras y miniaturas que envuelven en varias filas sin desbordar; visor grande arriba en celular y al lado desde 1024px.
- Configurador de compra (#comprar, #configColorOptions, #configSizeOptions): rejilla de 3 columnas en celular y 6 en pantallas grandes; botón de compra siempre visible.
- Características (#caracteristicas): foto y ficha apiladas en celular; 2 columnas desde 1024px.
- Guía de tallas (#tallas, #sizeGuideTableBody): la tabla se desplaza dentro de su contenedor (overflow-x: auto) y nunca ensancha la página.
- Cómo comprar (3 pasos): apilados en celular, 3 columnas desde 768px.
- Preguntas frecuentes (#preguntas, details/summary): texto legible y áreas táctiles amplias.
- Llamado final: centrado y legible en todos los anchos.
- Footer: centrado y legible.
- Barra fija inferior móvil: visible solo bajo 768px, con env(safe-area-inset-bottom); el body ya reserva espacio abajo (pb-24 md:pb-0) y no debe tapar el footer.
- Modal de pedido (#orderModal, #checkoutForm, #formErrorBox): ancho máximo cómodo, scroll interno completo, inputs de 16px o más, botón de WhatsApp siempre visible, usable en celular horizontal.

## Elementos generados por JavaScript
script.js crea estos elementos y les asigna clases de Tailwind con className/classList. Estilízalos con los selectores existentes y sin pedir cambios al JS:
- .hero-swatch, .gallery-pill, .gallery-thumb, .cfg-color-btn, .cfg-size-btn
- Contenedores: #heroSwatches, #galleryColorButtons, #galleryThumbnailsGrid, #configColorOptions, #configSizeOptions, #sizeGuideTableBody
Si agregas un elemento nuevo generado por JS, decláralo aquí y en estilos.css.

## Breakpoints y pantallas de prueba
- Breakpoints: 360, 480, 640, 768, 1024, 1280 y 1536px.
- Celulares: 280, 320, 344, 360, 375, 390, 393, 412, 430, 440 px de ancho.
- Horizontal: 568x320, 667x375, 844x390, 915x412, 932x430.
- Tablets: 744, 768, 820, 834, 912 px de ancho en vertical y 1024x768 y 1366x1024 en horizontal.
- Laptops y monitores: 1280, 1366, 1440, 1536, 1920, 2560 y 3840 px.
- Contexto adicional: navegadores internos de Instagram, Facebook y TikTok (usar 100dvh, no 100vh), pantalla dividida, zoom del navegador de 50% a 300%.

## Checklist por cada cambio
1. ¿El cambio agrega elementos o texto? Actualiza o crea su bloque en estilos.css.
2. ¿Se ve bien a 280px sin desbordar ni cortar texto?
3. ¿Hay scroll horizontal en algún ancho? No debe haberlo.
4. ¿Botones y áreas táctiles de al menos 44x44px? ¿Inputs de 16px o más?
5. ¿Las imágenes tienen aspect-ratio o tamaño definido?
6. ¿Funciona en celular horizontal (poca altura) y en pantallas muy grandes (contenido centrado)?
7. ¿Se conservan :focus-visible, contraste 4.5:1 y prefers-reduced-motion?
8. ¿El header sticky, la barra fija inferior y el modal siguen sin tapar contenido?
9. ¿Se evitó duplicar lo que ya hace Tailwind y el uso de !important?
10. ¿Seguirá funcionando script.js? No se cambiaron IDs ni nombres de funciones.

## Qué NO hacer
- No crear bloques <style> en index.html.
- No inventar precios, tallas, medidas, tiempos ni políticas ([Completar...] lo llena el dueño).
- No tocar script.js ni configuracion.js salvo que la tarea lo pida.
- No eliminar funcionalidades existentes ni cambiar la identidad visual (colores, tipografías, estilo).

## Informe final obligatorio
Al terminar, resume: archivos modificados, qué se ajustó en estilos.css y qué anchos conviene probar a mano en Chrome (F12, modo dispositivos).
'@

# ---------------------------------------------------------------------------
# 3. WORKFLOW OPCIONAL (comando manual en Antigravity)
# ---------------------------------------------------------------------------
$workflow = @'
---
description: Revisa que index.html y estilos.css sigan siendo responsive en todos los tamaños
---

1. Lee la skill `responsive-css-yerdana` en `.agents/skills/responsive-css-yerdana/SKILL.md`.
2. Lee index.html y estilos.css completos.
3. Recorre el checklist de la skill sección por sección e identifica problemas de desborde, texto cortado, áreas táctiles pequeñas o elementos que se tapan.
4. Corrige solo estilos.css (y el mínimo de clases en index.html si es imprescindible). No toques script.js ni configuracion.js.
5. Entrega el informe final: archivos modificados, problemas encontrados y anchos para probar a mano.
'@

# ---------------------------------------------------------------------------
# 4. CREAR ARCHIVOS
# ---------------------------------------------------------------------------

# Reglas siempre activas
Escribir-Archivo "AGENTS.md" $reglas
Escribir-Archivo "CLAUDE.md" ("@AGENTS.md`r`n`r`nLee y sigue siempre las reglas de AGENTS.md y la skill responsive-css-yerdana.`r`n")
Escribir-Archivo "GEMINI.md" $reglas
Escribir-Archivo ".github/copilot-instructions.md" $reglas
Escribir-Archivo ".cursor/rules/responsive-css.mdc" ("---`r`ndescription: Reglas responsive y de CSS para la landing de Calzado Yerdana`r`nalwaysApply: true`r`n---`r`n`r`n" + $reglas)
Escribir-Archivo ".windsurf/rules/responsive-css.md" ("---`r`ntrigger: always_on`r`n---`r`n`r`n" + $reglas)

# Skill (misma skill en la carpeta de cada herramienta)
Escribir-Archivo ".agents/skills/responsive-css-yerdana/SKILL.md" $skill
Escribir-Archivo ".claude/skills/responsive-css-yerdana/SKILL.md" $skill
Escribir-Archivo ".gemini/skills/responsive-css-yerdana/SKILL.md" $skill

# Workflow opcional
Escribir-Archivo ".agents/workflows/revisar-responsive.md" $workflow

# ---------------------------------------------------------------------------
# 5. RESUMEN
# ---------------------------------------------------------------------------
Write-Host ""
Write-Host "Archivos creados ($($creados.Count)):" -ForegroundColor Green
foreach ($c in $creados) { Write-Host "  + $c" }
if ($omitidos.Count -gt 0) {
    Write-Host ""
    Write-Host "Ya existían y no se tocaron ($($omitidos.Count)). Use -Forzar para sobrescribirlos:" -ForegroundColor Yellow
    foreach ($o in $omitidos) { Write-Host "  = $o" }
}
Write-Host ""
Write-Host "Listo. Si cambia AGENTS.md, vuelva a ejecutar con -Forzar para actualizar las copias." -ForegroundColor Cyan