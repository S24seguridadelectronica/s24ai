
let cantidadActual = 1;

        function formatearCOP(valor) {
            return "$" + valor.toLocaleString("es-CO");
        }

        document.addEventListener("DOMContentLoaded", () => {
            document.getElementById("currentYear").textContent = new Date().getFullYear();

            // Sincronizar el precio oficial ($187.000 COP) en toda la landing
            const precioFormateado = `${formatearCOP(CONFIGURACION_H6C.precioUnitario)} COP`;
            document.querySelectorAll(".js-precio-texto").forEach(el => {
                el.textContent = precioFormateado;
            });

            // Mostrar foto real si se configuró en CONFIGURACION_H6C.imagenPrincipal
            if (CONFIGURACION_H6C.imagenPrincipal && CONFIGURACION_H6C.imagenPrincipal.trim() !== "") {
                const imgReal = document.getElementById("heroCameraRealImg");
                const ilustracion = document.getElementById("heroCameraIllustration");
                imgReal.addEventListener("load", () => {
                    imgReal.classList.remove("hidden");
                    ilustracion.classList.add("hidden");
                }, { once: true });
                imgReal.src = CONFIGURACION_H6C.imagenPrincipal;
            }
        });

        function cambiarCantidad(delta) {
            const nueva = cantidadActual + delta;
            if (nueva >= 1 && nueva <= 10) {
                cantidadActual = nueva;
                document.getElementById("offerQuantityDisplay").textContent = cantidadActual;
                const total = `${formatearCOP(CONFIGURACION_H6C.precioUnitario * cantidadActual)} COP`;
                document.getElementById("offerTotalDisplay").textContent = total;
            }
        }

        // Genera y abre el mensaje preconfigurado en WhatsApp con el valor de $187.000 COP
        function abrirWhatsAppPedido(cantidad = 1) {
            const precioUnit = formatearCOP(CONFIGURACION_H6C.precioUnitario);
            const total = formatearCOP(CONFIGURACION_H6C.precioUnitario * cantidad);
            const mensaje = `Hola, quiero comprar ${cantidad} unidad(es) de EZVIZ H6c G1 3K (modelo ${CONFIGURACION_H6C.modelo}). Precio unitario: ${precioUnit} COP. Total: ${total} COP. Estoy en Bucaramanga o su area metropolitana.`;
            const url = `https://wa.me/${CONFIGURACION_H6C.whatsappNumero}?text=${encodeURIComponent(mensaje)}`;
            window.open(url, "_blank", "noopener,noreferrer");
        }

        // Selector interactivo de cobertura panorámica / patrulla / montaje (Sección 4)
        function cambiarVistaCobertura(modo) {
            const badge = document.getElementById("covBadge");
            const title = document.getElementById("covTitle");
            const desc = document.getElementById("covDesc");

            document.querySelectorAll(".cov-tab").forEach(btn => {
                btn.className = "cov-tab px-5 py-3 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer bg-white/5 border-white/15 text-slate-300 hover:bg-white/10";
            });

            const activo = document.getElementById(`tab-cov-${modo}`);
            activo.className = "cov-tab px-5 py-3 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer bg-sec-cyanDark border-sec-cyan text-white shadow-glow-cyan";

            if (modo === "pan") {
                badge.innerHTML = `<span class="w-2 h-2 rounded-full bg-sec-cyan"></span> Panorámica 350° • Inclinación 85°`;
                title.textContent = "Cobertura completa de pared a pared y del piso al techo";
                desc.textContent = "Desliza tu dedo en la app EZVIZ para girar la cámara 350° horizontalmente o inclinarla 85° verticalmente en tiempo real.";
            } else if (modo === "patrol") {
                badge.innerHTML = `<span class="w-2 h-2 rounded-full bg-sec-cyan"></span> Patrulla Automática Programable`;
                title.textContent = "Recorridos automáticos para vigilar cada ángulo";
                desc.textContent = "Activa el modo de patrulla automática para que la cámara supervise periódicamente toda la habitación o local sin puntos ciegos.";
            } else {
                badge.innerHTML = `<span class="w-2 h-2 rounded-full bg-sec-cyan"></span> Escritorio o Techo (Placa Incluida)`;
                title.textContent = "Instalación versátil sobre mesa o fijada en el techo";
                desc.textContent = "Incluye placa de montaje, plantilla para taladrar y tornillos para instalarla en el techo o colocarla directamente sobre un mueble.";
            }
        }
