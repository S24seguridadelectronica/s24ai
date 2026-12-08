window.tailwind = window.tailwind || {};
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        sec: {
                            obsidian: '#0B1120',
                            navy: '#0F172A',
                            slateDark: '#1E293B',
                            light: '#F8FAFC',
                            border: '#E2E8F0',
                            muted: '#475569',
                            blue: '#0284C7',
                            sky: '#0EA5E9',
                            emerald: '#10B981',
                            emeraldDark: '#059669'
                        }
                    },
                    fontFamily: {
                        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
                    },
                    boxShadow: {
                        'tech': '0 20px 45px -12px rgba(11, 17, 32, 0.14)',
                        'glow': '0 0 38px rgba(14, 165, 233, 0.25)',
                        'card': '0 4px 20px -2px rgba(15, 23, 42, 0.05)'
                    }
                }
            }
        }

/** Datos comerciales y rutas de imágenes de la landing EZVIZ H3c 3K. */
const CONFIGURACION_H3C = {
    producto: "Cámara de Seguridad EZVIZ H3c 3K",
    modelo: "CS-H3c-R100-1J5WKFL",
    precioUnitario: 228000,
    whatsappNumero: "573046615865",
    rutaBaseImagenes: "imagenes/1080x1350 h3c/",
    rutaImagenesPanoramicas: "imagenes/imagenes_panoramicas/",
    imagenes: {
        hero: "3.webp",
        lente: "11.webp",
        macroLente: "4.webp",
        visionNocturna: "12.webp",
        estructura: "10.webp",
        altavoz: "8.webp",
        microSd: "9.webp",
        wifi: "13.webp",
        instalacionFinal: "14.webp",
        escenarioHogar: "hogarreel.webp",
        escenarioNegocio: "tiendareel.webp",
        escenarioAccesoVehicular: "entrada parqueaderoreel.webp"
    },
    imagenesPanoramicas: {
        escenarioHogar: "hogar.webp",
        escenarioNegocio: "tienda.webp",
        escenarioAccesoVehicular: "entrada parqueadero.webp"
    }
};
