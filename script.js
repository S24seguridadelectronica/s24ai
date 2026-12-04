// Estado actual de selección del cliente
        let estadoPedido = {
            colorId: "rojo",
            talla: "37",
            cantidad: 1
        };

        // Formateador de moneda colombiana ($130.000)
        function formatearCOP(valor) {
            return "$" + valor.toLocaleString("es-CO");
        }

        // Obtener objeto del color actualmente seleccionado
        function getColorActual() {
            return CONFIGURACION_YERDANA.colores.find(c => c.id === estadoPedido.colorId) || CONFIGURACION_YERDANA.colores[0];
        }

        // Manejador seguro si una imagen aún no existe en carpeta
        function handleImageError(imgElement) {
            imgElement.style.display = "none";
        }

        // Inicialización al cargar el DOM
        document.addEventListener("DOMContentLoaded", () => {
            document.getElementById("currentYear").textContent = new Date().getFullYear();

            // Cargar respuestas editables en Preguntas Frecuentes
            document.getElementById("faqShippingTimeAnswer").textContent = CONFIGURACION_YERDANA.tiempoEnvioTexto;
            document.getElementById("faqExchangePolicyAnswer").textContent = CONFIGURACION_YERDANA.politicaCambiosTexto;

            // Actualizar listado de tallas en características y FAQ
            const listaTallas = CONFIGURACION_YERDANA.tallas.map(t => t.numero).join(", ");
            document.getElementById("specsSizesText").textContent = `Tallas disponibles: ${listaTallas}.`;
            document.getElementById("faqSizesAnswer").innerHTML = `Manejamos las tallas: <strong class="text-yerdana-charcoal">${listaTallas}</strong>. Puedes seleccionar la tuya antes de confirmar tu pedido.`;

            renderizarSelectores();
            actualizarInterfazCompleta();
        });

        // Renderiza botones de colores, tallas, tabla guía y opciones del modal
        function renderizarSelectores() {
            const heroSwatches = document.getElementById("heroSwatches");
            const galleryColorButtons = document.getElementById("galleryColorButtons");
            const galleryThumbnailsGrid = document.getElementById("galleryThumbnailsGrid");
            const configColorOptions = document.getElementById("configColorOptions");
            const modalColorSelect = document.getElementById("modalColorSelect");

            heroSwatches.innerHTML = "";
            galleryColorButtons.innerHTML = "";
            galleryThumbnailsGrid.innerHTML = "";
            configColorOptions.innerHTML = "";
            modalColorSelect.innerHTML = "";

            CONFIGURACION_YERDANA.colores.forEach(color => {
                // 1. Swatches rápidos en Hero
                const swatchBtn = document.createElement("button");
                swatchBtn.type = "button";
                swatchBtn.title = color.nombre;
                swatchBtn.setAttribute("aria-label", `Color ${color.nombre}`);
                swatchBtn.dataset.colorId = color.id;
                swatchBtn.onclick = () => seleccionarColor(color.id);
                swatchBtn.className = "hero-swatch w-7 h-7 rounded-full border-2 border-white shadow-sm transition-transform hover:scale-110 cursor-pointer";
                swatchBtn.style.backgroundColor = color.hex;
                heroSwatches.appendChild(swatchBtn);

                // 2. Botones píldora en Galería
                const pillBtn = document.createElement("button");
                pillBtn.type = "button";
                pillBtn.dataset.colorId = color.id;
                pillBtn.onclick = () => seleccionarColor(color.id);
                pillBtn.className = "gallery-pill inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer";
                pillBtn.innerHTML = `<span class="w-3.5 h-3.5 rounded-full border border-black/15" style="background-color:${color.hex}"></span><span>${color.nombre}</span>`;
                galleryColorButtons.appendChild(pillBtn);

                // 3. Tarjeta miniatura en cuadrícula de Galería
                const thumbCard = document.createElement("button");
                thumbCard.type = "button";
                thumbCard.dataset.colorId = color.id;
                thumbCard.onclick = () => seleccionarColor(color.id);
                thumbCard.className = "gallery-thumb text-left bg-white p-3 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between";
                if (color.imagen) {
                    thumbCard.innerHTML = `
                        <div class="aspect-square rounded-xl overflow-hidden bg-yerdana-sand mb-2.5">
                            <img src="${color.imagen}" alt="Mocasín Siena ${color.nombre}" class="w-full h-full object-contain">
                        </div>
                        <div class="flex items-center justify-between">
                            <span class="font-semibold text-sm text-yerdana-charcoal">${color.nombre}</span>
                            <span class="w-3 h-3 rounded-full border border-black/15" style="background-color:${color.hex}"></span>
                        </div>
                    `;
                } else {
                    thumbCard.innerHTML = `
                        <div class="aspect-square rounded-xl bg-yerdana-sand/80 mb-2.5 flex flex-col items-center justify-center p-3 text-center border border-dashed border-yerdana-taupe">
                            <span class="w-9 h-9 rounded-full border-2 border-white shadow-sm mb-2" style="background-color:${color.hex}"></span>
                            <span class="text-[11px] font-medium text-yerdana-muted leading-tight">Foto real ${color.nombre} por cargar</span>
                        </div>
                        <div class="flex items-center justify-between">
                            <span class="font-semibold text-sm text-yerdana-charcoal">${color.nombre}</span>
                            <span class="w-3 h-3 rounded-full border border-black/15" style="background-color:${color.hex}"></span>
                        </div>
                    `;
                }
                galleryThumbnailsGrid.appendChild(thumbCard);

                // 4. Botones en sección Configurador de Compra
                const cfgColorBtn = document.createElement("button");
                cfgColorBtn.type = "button";
                cfgColorBtn.dataset.colorId = color.id;
                cfgColorBtn.onclick = () => seleccionarColor(color.id);
                cfgColorBtn.className = "cfg-color-btn flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer";
                cfgColorBtn.innerHTML = `<span class="w-5 h-5 rounded-full border border-black/15 shadow-xs" style="background-color:${color.hex}"></span><span>${color.nombre}</span>`;
                configColorOptions.appendChild(cfgColorBtn);

                // 5. Select en Modal
                const opt = document.createElement("option");
                opt.value = color.id;
                opt.textContent = color.nombre;
                modalColorSelect.appendChild(opt);
            });

            // Renderizar Tallas en Configurador, Tabla Guía y Modal
            const configSizeOptions = document.getElementById("configSizeOptions");
            const sizeGuideTableBody = document.getElementById("sizeGuideTableBody");
            const modalSizeSelect = document.getElementById("modalSizeSelect");

            configSizeOptions.innerHTML = "";
            sizeGuideTableBody.innerHTML = "";
            modalSizeSelect.innerHTML = "";

            CONFIGURACION_YERDANA.tallas.forEach(tallaObj => {
                // Botón en configurador
                const sizeBtn = document.createElement("button");
                sizeBtn.type = "button";
                sizeBtn.dataset.size = tallaObj.numero;
                sizeBtn.onclick = () => seleccionarTalla(tallaObj.numero);
                sizeBtn.className = "cfg-size-btn py-3 rounded-xl border text-sm font-bold transition-all cursor-pointer";
                sizeBtn.textContent = tallaObj.numero;
                configSizeOptions.appendChild(sizeBtn);

                // Fila en tabla guía de tallas
                const tr = document.createElement("tr");
                tr.className = "hover:bg-yerdana-cream/70 transition-colors";
                tr.innerHTML = `
                    <td class="py-3.5 px-5 font-bold text-yerdana-charcoal">Talla ${tallaObj.numero}</td>
                    <td class="py-3.5 px-5 text-yerdana-muted text-xs sm:text-sm">${tallaObj.cm}</td>
                    <td class="py-3.5 px-5 text-right">
                        <button type="button" onclick="seleccionarTallaYComprar('${tallaObj.numero}')" class="text-xs font-bold text-yerdana-goldDark hover:text-yerdana-charcoal underline cursor-pointer">
                            Elegir ${tallaObj.numero}
                        </button>
                    </td>
                `;
                sizeGuideTableBody.appendChild(tr);

                // Opción en Modal
                const opt = document.createElement("option");
                opt.value = tallaObj.numero;
                opt.textContent = `Talla ${tallaObj.numero}`;
                modalSizeSelect.appendChild(opt);
            });
        }

        function seleccionarColor(colorId) {
            estadoPedido.colorId = colorId;
            actualizarInterfazCompleta();
        }

        function seleccionarTalla(numeroTalla) {
            estadoPedido.talla = numeroTalla;
            actualizarInterfazCompleta();
        }

        function seleccionarTallaYComprar(numeroTalla) {
            estadoPedido.talla = numeroTalla;
            actualizarInterfazCompleta();
            openOrderModal();
        }

        function changeQuantity(delta) {
            const nuevaCantidad = estadoPedido.cantidad + delta;
            if (nuevaCantidad >= 1 && nuevaCantidad <= 10) {
                estadoPedido.cantidad = nuevaCantidad;
                actualizarInterfazCompleta();
            }
        }

        function syncFromModal() {
            estadoPedido.colorId = document.getElementById("modalColorSelect").value;
            estadoPedido.talla = document.getElementById("modalSizeSelect").value;
            estadoPedido.cantidad = parseInt(document.getElementById("modalQuantitySelect").value, 10) || 1;
            actualizarInterfazCompleta();
        }

        // Sincroniza todas las vistas (Hero, Galería, Configurador y Modal)
        function actualizarInterfazCompleta() {
            const color = getColorActual();
            const total = CONFIGURACION_YERDANA.precioUnitario * estadoPedido.cantidad;
            const totalFormateado = `${formatearCOP(total)} COP`;

            // Textos de color
            document.getElementById("heroColorLabel").textContent = color.nombre;
            document.getElementById("heroColorDot").style.backgroundColor = color.hex;
            document.getElementById("galleryActiveColorName").textContent = color.nombre;
            document.getElementById("configSelectedColorName").textContent = color.nombre;

            // Textos de talla, cantidad y precio
            document.getElementById("configSelectedSizeName").textContent = estadoPedido.talla;
            document.getElementById("configQuantityDisplay").textContent = estadoPedido.cantidad;
            document.getElementById("configTotalPrice").textContent = totalFormateado;
            document.getElementById("modalTotalDisplay").textContent = totalFormateado;

            // Actualizar visores de imagen (Hero, Galería, Configurador)
            const heroImg = document.getElementById("heroProductImage");
            const heroOverlay = document.getElementById("heroPlaceholderOverlay");
            const galleryImg = document.getElementById("galleryMainImage");
            const galleryOverlay = document.getElementById("galleryPlaceholderOverlay");
            const cfgImg = document.getElementById("configPreviewImage");
            const cfgOverlay = document.getElementById("configPlaceholderOverlay");

            if (color.imagen) {
                heroImg.src = color.imagen;
                heroImg.style.display = "block";
                heroOverlay.classList.add("hidden");

                galleryImg.src = color.imagen;
                galleryImg.style.display = "block";
                galleryOverlay.classList.add("hidden");

                cfgImg.src = color.imagen;
                cfgImg.style.display = "block";
                cfgOverlay.classList.add("hidden");
            } else {
                heroImg.style.display = "none";
                heroOverlay.classList.remove("hidden");
                document.getElementById("heroPlaceholderSwatch").style.backgroundColor = color.hex;
                document.getElementById("placeholderColorName").textContent = color.nombre;

                galleryImg.style.display = "none";
                galleryOverlay.classList.remove("hidden");
                document.getElementById("galleryPlaceholderCircle").style.backgroundColor = color.hex;
                document.getElementById("galleryPlaceholderTitle").textContent = `Color ${color.nombre}`;
                document.getElementById("galleryPlaceholderTextColor").textContent = color.nombre;

                cfgImg.style.display = "none";
                cfgOverlay.classList.remove("hidden");
                document.getElementById("configPlaceholderSwatch").style.backgroundColor = color.hex;
                document.getElementById("configPlaceholderLabel").textContent = `Color ${color.nombre}`;
            }

            // Resaltar estado activo en swatches del Hero
            document.querySelectorAll(".hero-swatch").forEach(btn => {
                const activo = btn.dataset.colorId === color.id;
                btn.classList.toggle("ring-2", activo);
                btn.classList.toggle("ring-yerdana-charcoal", activo);
                btn.classList.toggle("scale-110", activo);
            });

            // Resaltar estado activo en píldoras de Galería
            document.querySelectorAll(".gallery-pill").forEach(btn => {
                const activo = btn.dataset.colorId === color.id;
                if (activo) {
                    btn.className = "gallery-pill inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border border-yerdana-charcoal bg-yerdana-charcoal text-white shadow-sm transition-all cursor-pointer";
                } else {
                    btn.className = "gallery-pill inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border border-yerdana-taupe bg-white text-yerdana-charcoal hover:bg-yerdana-sand transition-all cursor-pointer";
                }
            });

            // Resaltar miniaturas de Galería
            document.querySelectorAll(".gallery-thumb").forEach(card => {
                const activo = card.dataset.colorId === color.id;
                card.classList.toggle("border-yerdana-charcoal", activo);
                card.classList.toggle("ring-1", activo);
                card.classList.toggle("ring-yerdana-charcoal", activo);
                card.classList.toggle("border-yerdana-taupe", !activo);
            });

            // Resaltar botones de color en Configurador
            document.querySelectorAll(".cfg-color-btn").forEach(btn => {
                const activo = btn.dataset.colorId === color.id;
                if (activo) {
                    btn.className = "cfg-color-btn flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl border-2 border-yerdana-charcoal bg-yerdana-sand/60 text-xs font-bold text-yerdana-charcoal transition-all cursor-pointer";
                } else {
                    btn.className = "cfg-color-btn flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl border border-yerdana-taupe bg-white text-xs font-medium text-yerdana-muted hover:border-yerdana-goldDark transition-all cursor-pointer";
                }
            });

            // Resaltar botones de talla en Configurador
            document.querySelectorAll(".cfg-size-btn").forEach(btn => {
                const activo = btn.dataset.size === estadoPedido.talla;
                if (activo) {
                    btn.className = "cfg-size-btn py-3 rounded-xl border-2 border-yerdana-charcoal bg-yerdana-charcoal text-white text-sm font-bold transition-all cursor-pointer";
                } else {
                    btn.className = "cfg-size-btn py-3 rounded-xl border border-yerdana-taupe bg-white text-yerdana-charcoal text-sm font-semibold hover:border-yerdana-goldDark transition-all cursor-pointer";
                }
            });

            // Sincronizar selects del Modal
            document.getElementById("modalColorSelect").value = estadoPedido.colorId;
            document.getElementById("modalSizeSelect").value = estadoPedido.talla;
            document.getElementById("modalQuantitySelect").value = String(estadoPedido.cantidad);
        }

        // Abrir y cerrar el formulario modal de compra
        function openOrderModal() {
            actualizarInterfazCompleta();
            document.getElementById("formErrorBox").classList.add("hidden");
            document.getElementById("orderModal").classList.remove("hidden");
            document.body.style.overflow = "hidden";
        }

        function closeOrderModal() {
            document.getElementById("orderModal").classList.add("hidden");
            document.body.style.overflow = "";
        }

        // Cerrar modal con tecla Escape
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closeOrderModal();
        });

        // Procesar formulario y redirigir a WhatsApp con datos completos
        function submitOrderToWhatsApp(event) {
            event.preventDefault();

            const nombre = document.getElementById("customerName").value.trim();
            const telefono = document.getElementById("customerPhone").value.trim();
            const direccion = document.getElementById("customerAddress").value.trim();
            const errorBox = document.getElementById("formErrorBox");

            if (!nombre || !telefono || !direccion) {
                errorBox.classList.remove("hidden");
                return;
            }
            errorBox.classList.add("hidden");

            const color = getColorActual();
            const total = CONFIGURACION_YERDANA.precioUnitario * estadoPedido.cantidad;
            const textoPar = estadoPedido.cantidad === 1 ? "1 par" : `${estadoPedido.cantidad} pares`;

            const mensajeWhatsApp = 
`Hola, quiero realizar un pedido de Calzado Yerdana.

*Producto:* ${CONFIGURACION_YERDANA.producto}
*Precio unitario:* $130.000 COP
*Color:* ${color.nombre}
*Talla:* ${estadoPedido.talla}
*Cantidad:* ${textoPar}
*Total a pagar contraentrega:* ${formatearCOP(total)} COP

*Datos de envío (Envío GRATIS):*
• *Recibe:* ${nombre}
• *Teléfono:* ${telefono}
• *Dirección:* ${direccion}

Entiendo que el envío es gratis y pago contraentrega tan pronto lo tenga en mis manos. ¿Me pueden ayudar con mi pedido?`;

            const urlWhatsApp = `https://wa.me/${CONFIGURACION_YERDANA.whatsappNumero}?text=${encodeURIComponent(mensajeWhatsApp)}`;
            window.open(urlWhatsApp, "_blank", "noopener,noreferrer");
        }
