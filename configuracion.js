/*
 * Para editar este proyecto, cambia aquí las rutas de las fotos, las tallas y sus medidas,
 * además de los textos de envío y cambios. Las fotos están en la carpeta imagenes/.
 */

/**
         * ===================================================================
         * PANEL DE CONFIGURACIÓN CENTRAL DE CALZADO YERDANA
         * Edita aquí tus fotografías reales, tallas disponibles, tiempos de
         * envío y políticas sin tener que modificar el diseño de la página.
         * ===================================================================
         */
        const CONFIGURACION_YERDANA = {
            marca: "Calzado Yerdana",
            producto: "Mocasín Siena",
            precioUnitario: 130000,
            whatsappNumero: "573157780990", // Número oficial con indicativo de Colombia (+57)

            // 1. COLORES Y RUTAS DE FOTOGRAFÍAS REALES
            // Reemplaza `imagen: null` por la ruta de cada foto real (ej: "fotos/mocasin-siena-negro.jpg")
            colores: [
                {
                    id: "rojo",
                    nombre: "Rojo",
                    hex: "#B91C1C",
                    imagen: "imagenes/1080x1350/mocasin-siena-rojo.jpg" // Fotografía real cargada
                },
                {
                    id: "negro",
                    nombre: "Negro",
                    hex: "#1C1917",
                    imagen: "imagenes/1080x1350/mocasin-siena-negro.jpg" // <-- Pegar aquí ruta de foto real en Negro
                },
                {
                    id: "beis",
                    nombre: "Beis",
                    hex: "#D6C3A5",
                    imagen: "imagenes/1080x1350/mocasin-siena-beis.jpg" // <-- Pegar aquí ruta de foto real en Beis
                },
                {
                    id: "azul",
                    nombre: "Azul",
                    hex: "#1E3A8A",
                    imagen: "imagenes/1080x1350/mocasin-siena-azul.jpg" // <-- Pegar aquí ruta de foto real en Azul
                },
                {
                    id: "gris",
                    nombre: "Gris",
                    hex: "#78716C",
                    imagen: "imagenes/1080x1350/mocasin-siena-gris.jpg" // <-- Pegar aquí ruta de foto real en Gris
                },
                {
                    id: "rosado",
                    nombre: "Rosado",
                    hex: "#E8A5B8",
                    imagen: "imagenes/1080x1350/mocasin-siena-rosado.jpg" // <-- Pegar aquí ruta de foto real en Rosado
                }
            ],

            // 2. TALLAS DISPONIBLES Y MEDIDAS EN CM
            // Completa la propiedad `cm` con las medidas exactas de la horma de fábrica
            tallas: [
                { numero: "35", cm: "[Completar medida en cm]" },
                { numero: "36", cm: "[Completar medida en cm]" },
                { numero: "37", cm: "[Completar medida en cm]" },
                { numero: "38", cm: "[Completar medida en cm]" },
                { numero: "39", cm: "[Completar medida en cm]" },
                { numero: "40", cm: "[Completar medida en cm]" }
            ],

            // 3. TEXTOS EDITABLES PARA PREGUNTAS FRECUENTES
            tiempoEnvioTexto: "[Completar aquí los tiempos estimados de entrega según ciudad principal o municipio en Colombia].",
            politicaCambiosTexto: "[Completar aquí las condiciones y plazos para cambio de talla en Calzado Yerdana]."
        };
