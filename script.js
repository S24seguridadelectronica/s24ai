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
                    img.src = CONFIGURACION_H3C.rutaBaseImagenes + archivo;
                }
            });
        });

        // Cambiar imagen principal en la galería del Hero
        function seleccionarImagenHero(key, botonSeleccionado) {
            const mainImg = document.getElementById("heroMainImg");
            const archivo = CONFIGURACION_H3C.imagenes[key];
            if (!archivo) return;

            mainImg.style.opacity = "0.5";
            setTimeout(() => {
                mainImg.onerror = () => aplicarFallbackImagen(mainImg, mainImg.alt);
                mainImg.src = CONFIGURACION_H3C.rutaBaseImagenes + archivo;
                mainImg.style.opacity = "1";
            }, 120);

            document.querySelectorAll(".hero-thumb").forEach(btn => {
                btn.classList.remove("border-sec-sky", "opacity-100");
                btn.classList.add("border-transparent", "opacity-80");
            });
            botonSeleccionado.classList.remove("border-transparent", "opacity-80");
            botonSeleccionado.classList.add("border-sec-sky", "opacity-100");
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
