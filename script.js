let cantidadActual = 1;

        function formatearCOP(valor) {
            return "$" + valor.toLocaleString("es-CO");
        }

        // Respaldo limpio si alguna ruta local aún no está cargada
        function aplicarFallbackImagen(imgEl, etiqueta) {
            imgEl.onerror = null;
            const texto = encodeURIComponent(etiqueta || "EZVIZ H3c 3K");
            imgEl.src = `https://placehold.co/800x650/0F172A/38BDF8?text=${texto}`;
        }

        document.addEventListener("DOMContentLoaded", () => {
            document.getElementById("currentYear").textContent = new Date().getFullYear();
            document.querySelectorAll("[data-product-price]").forEach(el => {
                el.textContent = `${formatearCOP(CONFIGURACION_H3C.precioUnitario)}${el.dataset.priceCurrency === "true" ? " COP" : ""}`;
            });
            document.querySelectorAll("[data-whatsapp-link]").forEach(link => {
                link.href = `https://wa.me/${CONFIGURACION_H3C.whatsappNumero}`;
            });
            document.getElementById("offerTotalDisplay").textContent = `${formatearCOP(CONFIGURACION_H3C.precioUnitario)} COP`;

            // Aplicar rutaBaseImagenes a todas las etiquetas con data-img-key
            document.querySelectorAll("img[data-img-key]").forEach(img => {
                const key = img.getAttribute("data-img-key");
                const archivo = CONFIGURACION_H3C.imagenes[key];
                if (archivo) {
                    img.onerror = () => aplicarFallbackImagen(img, img.alt);
                    img.src = encodeURI(CONFIGURACION_H3C.rutaBaseImagenes + archivo);
                }
            });

            document.getElementById("heroScenarioDialog").addEventListener("click", (event) => {
                if (event.target === event.currentTarget) {
                    cerrarEscenarioFullscreen();
                }
            });
        });

        // Escenarios ilustrativos del carrusel; cada espacio acepta una imagen posteriormente.
        const escenariosHero = [
            { clave: "hogares", imagen: "escenarioHogar", panoramica: "escenarioHogar", titulo: "Hogares", descripcion: "Vigila entradas, patios y perímetros exteriores con alertas de movimiento de personas y vehículos.", alt: "Cámara EZVIZ H3c 3K instalada en el exterior de una vivienda" },
            { clave: "negocios", imagen: "escenarioNegocio", panoramica: "escenarioNegocio", titulo: "Negocios", descripcion: "Apoya la vigilancia de la entrada o fachada exterior de tiendas y pequeños locales, con alertas de personas y vehículos.", alt: "Cámara EZVIZ H3c 3K instalada en la fachada de una tienda" },
            { clave: "accesos-vehiculares", imagen: "escenarioAccesoVehicular", panoramica: "escenarioAccesoVehicular", titulo: "Accesos vehiculares", descripcion: "Observa entradas de vehículos y parqueaderos privados; no reconoce placas ni analiza el tráfico.", alt: "Cámara EZVIZ H3c 3K instalada junto al acceso vehicular de una vivienda" }
        ];

        function seleccionarEscenarioHero(indice, botonSeleccionado) {
            const escenario = escenariosHero[indice];
            if (!escenario) return;

            document.getElementById("heroScenarioTitle").textContent = escenario.titulo;
            document.getElementById("heroScenarioDescription").textContent = escenario.descripcion;
            document.getElementById("heroScenarioVisual").dataset.imageSlot = escenario.clave;
            const imagen = document.getElementById("heroScenarioImage");
            const archivo = CONFIGURACION_H3C.imagenes[escenario.imagen];
            document.getElementById("heroScenarioOpen").setAttribute("aria-label", `Ampliar imagen de ${escenario.titulo.toLowerCase()}`);
            if (archivo) {
                imagen.alt = escenario.alt;
                imagen.onerror = () => aplicarFallbackImagen(imagen, escenario.titulo);
                imagen.src = encodeURI(CONFIGURACION_H3C.rutaBaseImagenes + archivo);
            }
            document.querySelectorAll(".hero-scenario-button").forEach((boton) => {
                const activo = boton === botonSeleccionado;
                boton.setAttribute("aria-pressed", String(activo));
                boton.classList.toggle("border-sec-sky", activo);
                boton.classList.toggle("border-transparent", !activo);
                boton.classList.toggle("opacity-80", !activo);
                boton.classList.toggle("opacity-100", activo);
            });
        }

        function abrirEscenarioFullscreen() {
            const clave = document.getElementById("heroScenarioVisual").dataset.imageSlot;
            const escenario = escenariosHero.find(item => item.clave === clave);
            if (!escenario) return;

            const dialogo = document.getElementById("heroScenarioDialog");
            const imagen = document.getElementById("heroScenarioFullscreenImage");
            const panorama = document.getElementById("heroScenarioFullscreenPanorama");
            const archivoMovil = CONFIGURACION_H3C.imagenes[escenario.imagen];
            const archivoPanoramico = CONFIGURACION_H3C.imagenesPanoramicas[escenario.panoramica];

            document.getElementById("heroScenarioDialogTitle").textContent = escenario.titulo;
            document.getElementById("heroScenarioDialogDescription").textContent = escenario.descripcion;
            imagen.alt = escenario.alt;
            imagen.onerror = () => {
                panorama.removeAttribute("srcset");
                aplicarFallbackImagen(imagen, escenario.titulo);
            };
            if (archivoPanoramico) {
                panorama.srcset = encodeURI(CONFIGURACION_H3C.rutaImagenesPanoramicas + archivoPanoramico);
            } else {
                panorama.removeAttribute("srcset");
            }
            if (archivoMovil) {
                imagen.src = encodeURI(CONFIGURACION_H3C.rutaBaseImagenes + archivoMovil);
            }

            if (!dialogo.open) dialogo.showModal();
        }

        function cerrarEscenarioFullscreen() {
            const dialogo = document.getElementById("heroScenarioDialog");
            if (dialogo.open) dialogo.close();
        }

        // Selector de cantidad en la sección de oferta
        function cambiarCantidad(delta) {
            const nueva = cantidadActual + delta;
            if (nueva >= 1 && nueva <= 10) {
                cantidadActual = nueva;
                document.getElementById("offerQuantityDisplay").textContent = cantidadActual;
                const total = CONFIGURACION_H3C.precioUnitario * cantidadActual;
                document.getElementById("offerTotalDisplay").textContent = `${formatearCOP(total)} COP`;
            }
        }

        // Abre WhatsApp con mensaje preconfigurado
        function abrirWhatsAppPedido(cantidad = 1) {
            const precioUnit = formatearCOP(CONFIGURACION_H3C.precioUnitario);
            const total = formatearCOP(CONFIGURACION_H3C.precioUnitario * cantidad);
            let mensaje = `Hola, estoy interesado en comprar la ${CONFIGURACION_H3C.producto} (${CONFIGURACION_H3C.modelo}) de ${precioUnit} COP. Quisiera realizar mi pedido en Bucaramanga / área metropolitana.`;
            if (cantidad > 1) {
                mensaje = `Hola, estoy interesado en comprar ${cantidad} unidades de la ${CONFIGURACION_H3C.producto} (${CONFIGURACION_H3C.modelo}) de ${precioUnit} COP c/u (Total: ${total} COP). Quisiera realizar mi pedido en Bucaramanga / área metropolitana.`;
            }
            const url = `https://wa.me/${CONFIGURACION_H3C.whatsappNumero}?text=${encodeURIComponent(mensaje)}`;
            window.open(url, "_blank", "noopener,noreferrer");
        }

        // Comparador interactivo de los 3 modos de visión nocturna
        function cambiarModoNocturno(modo) {
            const badge = document.getElementById("nightBadgeText");
            const caption = document.getElementById("nightSceneCaption");
            const subcaption = document.getElementById("nightSceneSubcaption");

            document.querySelectorAll(".night-tab").forEach(btn => {
                btn.className = "night-tab px-5 py-3 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer bg-white/5 border-white/15 text-slate-300 hover:bg-white/10";
            });

            const activoBtn = document.getElementById(`tab-night-${modo}`);
            activoBtn.className = "night-tab px-5 py-3 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer bg-sec-blue border-sec-sky text-white shadow-glow";

            if (modo === "color") {
                badge.innerHTML = `<span class="w-2 h-2 rounded-full bg-amber-300"></span> Modo Seleccionado • Alcance 30 Metros`;
                caption.textContent = "Visión nocturna a color con dos focos integrados";
                subcaption.textContent = "Enciende sus dos focos integrados para iluminar hasta 30 metros y capturar detalles a todo color durante toda la noche.";
            } else if (modo === "smart") {
                badge.innerHTML = `<span class="w-2 h-2 rounded-full bg-sec-sky"></span> Modo Inteligente • Cambio Automático`;
                caption.textContent = "Cambia de blanco y negro a color al detectar movimiento";
                subcaption.textContent = "Mantiene la vigilancia infrarroja discreta y enciende automáticamente sus dos focos a color cuando detecta una persona.";
            } else {
                badge.innerHTML = `<span class="w-2 h-2 rounded-full bg-slate-300"></span> Visión Infrarroja • Hasta 30 Metros`;
                caption.textContent = "Visión infrarroja en blanco y negro de largo alcance";
                subcaption.textContent = "Supervisión continua hasta 30 metros en blanco y negro de alto contraste sin emitir luz blanca visible.";
            }
        }
