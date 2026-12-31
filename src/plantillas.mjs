// Plantillas HTML del sitio GXD Garage.
// Base visual: el diseño original de GXD (Bebas Neue + DM Mono + Instrument Serif, negro, verde WhatsApp).
// Cada función devuelve un string de HTML. No hay dependencias externas.

// ---------- categorías ----------
// Las tres líneas de servicio del diseño original; son también las pestañas del catálogo.
export const GRUPOS = [
  { nombre: "Impresión 3D", id: "tab-3d", abrev: "3D", ruta: "/impresion-3d/", clave: "3d" },
  { nombre: "Diseño gráfico", id: "tab-design", abrev: "DG", ruta: "/diseno-grafico/", clave: "diseno" },
  { nombre: "Impresión digital", id: "tab-print", abrev: "ID", ruta: "/impresion-digital/", clave: "digital" },
];
// Subcategorías de Impresión 3D (las mismas del panel). El orden define el orden de los filtros.
// Impresión 3D se ordena en tres secciones; el "tipo" (subcategoría) es opcional y sirve para filtros y grupos
export const SECCIONES_3D = [
  { nombre: "Repuestos para autos", etiqueta: "Piezas plásticas para autos", id: "auto-a-medida", num: "01" },
  { nombre: "Productos", id: "productos", num: "02" },
  { nombre: "Hecho a medida", id: "a-medida", num: "03" },
];
const SECCION_POR_TIPO = {
  "Repuestos para autos": "Repuestos para autos", "Accesorios para autos": "Repuestos para autos",
  "Fidgets y juguetes": "Productos", "Lámparas y decoración": "Productos", "Llaveros NFC": "Productos",
  "Hogar y repuestos varios": "Hecho a medida", "Letreros y emblemas": "Hecho a medida", "Figuras y miniaturas": "Hecho a medida", "Prototipos y modelado": "Hecho a medida",
};
export const seccionPorDefecto = (p) => SECCION_POR_TIPO[p.subcategoria] || (p.tipo_venta === "En stock" ? "Productos" : "Hecho a medida");
const seccion3D = (nombre) => SECCIONES_3D.find((x) => x.nombre === nombre) || SECCIONES_3D[2];
export const SUBCATEGORIAS_3D = ["Repuestos para autos", "Accesorios para autos", "Fidgets y juguetes", "Lámparas y decoración", "Hogar y repuestos varios", "Llaveros NFC", "Letreros y emblemas", "Figuras y miniaturas", "Prototipos y modelado"];
// Colores de filamento disponibles en el panel y su muestra en pantalla
export const COLORES = {
  "Negro": "#121212", "Blanco": "#f2f2ee", "Gris": "#8a8a86", "Plateado": "#c4c6c8", "Rojo": "#c62828",
  "Naranjo": "#ef6c00", "Amarillo": "#f9c80e", "Verde": "#2e7d32", "Azul": "#1565c0", "Celeste": "#64b5f6",
  "Morado": "#6a1b9a", "Rosado": "#ec6fa8", "Café": "#6d4c41", "Dorado": "#c9a227", "Madera": "#a47148",
  "Transparente": "linear-gradient(135deg,rgba(255,255,255,.55),rgba(255,255,255,.08))",
  "Multicolor": "conic-gradient(#c62828,#f9c80e,#2e7d32,#1565c0,#6a1b9a,#c62828)",
};
export const urlProducto = (p) => GRUPOS.find((g) => g.nombre === p.categoria)?.ruta + p.slug + "/";
// Materiales con los que trabajamos (familias y variantes)
export const MATERIALES = [
  { familia: "PLA", uso: "Uso general", desc: "Rígido y con muy buen acabado. Para decoración, lámparas, letreros, regalos y piezas de interior.", variantes: ["PLA", "PLA+", "PLA CF"], calor: "Baja (55 a 60 °C)", sol: "Baja", flex: "Rígido", ideal: "Decoración, regalos, prototipos" },
  { familia: "PETG", uso: "Piezas que aguantan", desc: "Más tenaz y resistente a la humedad. Para repuestos que reciben esfuerzo y piezas del auto, como clips y emblemas.", variantes: ["PETG", "PETG+", "PETG CF"], calor: "Media (70 a 80 °C)", sol: "Media", flex: "Algo flexible", ideal: "Repuestos, piezas del auto" },
  { familia: "ABS", uso: "Resistente al calor", desc: "Aguanta más temperatura y se puede lijar y pintar. Para piezas del auto cerca del calor y carcasas técnicas.", variantes: ["ABS", "ABS+", "ABS CF"], calor: "Alta (95 a 100 °C)", sol: "Media", flex: "Algo flexible", ideal: "Piezas que reciben calor" },
  { familia: "ASA", uso: "Exterior y sol", desc: "Resiste el calor y la luz del sol sin ponerse quebradizo. Para piezas exteriores del auto y al aire libre.", variantes: ["ASA", "ASA+"], calor: "Alta (95 a 100 °C)", sol: "Alta", flex: "Algo flexible", ideal: "Exterior y sol" },
  { familia: "TPU", uso: "Flexible", desc: "Se dobla y vuelve a su forma, como la goma. Para topes, juntas, protectores y piezas a presión.", variantes: ["TPU"], calor: "Media", sol: "Media", flex: "Flexible", ideal: "Topes, gomas, juntas" },
];
export const PREGUNTAS_MATERIALES = [
  { pregunta: "¿Cuál es el material de impresión 3D más resistente al calor?", respuesta: "Entre los que usamos, el ABS y el ASA, que se mantienen firmes hasta cerca de los 95 a 100 °C. El PETG llega a unos 70 a 80 °C y el PLA empieza a ablandarse alrededor de los 55 a 60 °C, una temperatura que se alcanza dentro de un auto al sol en verano." },
  { pregunta: "¿Qué filamento sirve para piezas que van al sol?", respuesta: "El ASA, porque además de aguantar el calor resiste la luz ultravioleta sin ponerse quebradizo ni perder el color tan rápido. Es el indicado para piezas exteriores del auto, letreros y piezas al aire libre." },
  { pregunta: "¿Qué significan las versiones + y CF?", respuesta: "Las versiones + (PLA+, PETG+, ABS+ y ASA+) son fórmulas mejoradas, más tenaces y con mejor unión entre capas. Las versiones CF (PLA CF, PETG CF y ABS CF) llevan fibra de carbono: son más rígidas, se deforman menos y tienen un acabado mate que disimula las capas." },
  { pregunta: "¿Se pueden imprimir piezas flexibles en 3D?", respuesta: "Sí, con TPU, un filamento flexible parecido a la goma. Sirve para topes, gomas, juntas, protectores y piezas que calzan a presión." },
  { pregunta: "¿Qué material conviene para un repuesto de auto?", respuesta: "Depende de dónde va. PETG para clips, tapas y piezas que no quedan a pleno sol; ABS para piezas cerca del calor, como el tablero o la calefacción; y ASA para piezas exteriores que pasan todo el día al sol. Si nos cuentas dónde va la pieza, te recomendamos el material." },
  { pregunta: "¿Tengo que saber de materiales para pedir mi pieza?", respuesta: "No. Cuéntanos para qué es y dónde va a estar, y te recomendamos el filamento según el uso real. Escríbenos por WhatsApp o [cotiza en línea](/cotizar/)." },
];
export const CATEGORIAS = GRUPOS.map((g) => g.nombre);
export const CATEGORIAS_BLOG = ["Guías", "Proyectos", "Novedades"];
export const SERVICIOS = ["Repuesto para auto", "Repuesto a medida", "Etiquetas personalizadas", "Impresión 3D", "Lámparas y decoración", "Diseño gráfico", "Impresión digital", "Llaveros NFC", "Otro"];
const grupo = (cat) => GRUPOS.find((g) => g.nombre === cat) || GRUPOS[0];

// ---------- utilidades ----------
export const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
export const fechaLarga = (d) => `${d.getUTCDate()} de ${MESES[d.getUTCMonth()]} de ${d.getUTCFullYear()}`;
export const fechaISO = (d) => d.toISOString().slice(0, 10);
const fechaCorta = (d) => `${String(d.getUTCDate()).padStart(2, "0")}.${String(d.getUTCMonth() + 1).padStart(2, "0")}.${d.getUTCFullYear()}`;
export const pesos = (n) => "$" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
export const slug = (s) =>
  String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const waLink = (sitio, texto) =>
  `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(texto || sitio.mensaje_whatsapp)}`;
const mapa = (sitio) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`${sitio.direccion}, ${sitio.comuna}, Chile`);
const ext = 'target="_blank" rel="noopener"';

let OPC = { mostrarPrecios: false, promo: null, hoy: new Date(), banners: {}, imagenes: {} };
export const fijarOpciones = (o) => { OPC = { ...OPC, ...o }; };
// Atributos de una foto: la original como respaldo y, si existe en src/imagenes.json, versiones WebP
// por ancho (srcset) más width/height para que el navegador reserve el espacio y no salte el diseño.
const foto = (src, sizes = "100vw") => {
  const m = OPC.imagenes[src];
  if (!m) return `src="${esc(src)}"`;
  return `src="${esc(src)}" srcset="${m.webp.map(([w, u]) => `${u} ${w}w`).join(", ")}" sizes="${sizes}" width="${m.w}" height="${m.h}"`;
};
const srcsetDe = (src) => { const m = OPC.imagenes[src]; return m ? m.webp.map(([w, u]) => `${u} ${w}w`).join(", ") : ""; };
let VERSION = "1";
export const fijarVersion = (v) => { VERSION = v; };

// Precio: se muestra si el interruptor general está activo, si el producto lo pide ("Mostrar precio")
// o si es una pieza en stock con precio
export const precioTexto = (p) => {
  if (!(OPC.mostrarPrecios || p.precio_visible || p.tipo_venta === "En stock") || typeof p.precio !== "number" || !(p.precio > 0)) return null;
  return (p.precio_desde ? "Desde " : "") + pesos(p.precio);
};

// Oferta vigente de un producto (se revisa al publicar y otra vez en el navegador del visitante)
export const ofertaDe = (p) => {
  if (!p.oferta_activa || !(p.precio_oferta > 0)) return null;
  if (p.oferta_hasta && p.oferta_hasta < finDelDia(OPC.hoy, -1)) return null;
  return {
    ahora: pesos(p.precio_oferta),
    antes: p.precio > 0 && p.precio > p.precio_oferta ? pesos(p.precio) : null,
    texto: p.oferta_texto || "Oferta",
    detalle: p.oferta_detalle || "",
    hasta: p.oferta_hasta ? fechaISO(p.oferta_hasta) : "",
    hastaLarga: p.oferta_hasta ? fechaLarga(p.oferta_hasta) : "",
  };
};
// Disponibilidad de piezas en stock
export const disponibilidad = (p) => {
  if (p.tipo_venta !== "En stock") return p.categoria === "Impresión 3D" ? { txt: "Hecho a pedido", cls: "pedido" } : null;
  if (!(p.stock > 0)) return { txt: "Agotado", cls: "agotado", agotado: true };
  return { txt: p.stock > 5 ? "Disponible" : `Quedan ${p.stock}`, cls: "ok" };
};
const muestras = (colores, max = 6) => colores.length ? `<span class="swatches" aria-label="Colores: ${esc(colores.join(", "))}">${colores.slice(0, max).map((c) => `<span class="sw" style="background:${COLORES[c] || "#555"}" title="${esc(c)}"></span>`).join("")}${colores.length > max ? `<span class="sw-mas">+${colores.length - max}</span>` : ""}</span>` : "";

function finDelDia(d, dias = 0) { const x = new Date(d); x.setUTCDate(x.getUTCDate() + dias); x.setUTCHours(23, 59, 59, 999); return x; }

// ---------- gráficos ----------
const LOGO_D = "M4839.9,3312.8c-127,110.3-274.9,161.9-440.6,179.4l-1118.1.2-446.1-446-447,445.8-417.8-2.9,652.9-654.9-621-620.3-2.7,259.1-687.3,1.3c-107.3.2-208.1,41.1-286.9,107-85.6,71.6-121.4,177.2-90.5,287.8,46,164.6,191.3,308.1,367.6,322.5,136.9,11.2,266.6.9,401.1,3.8l.7-364.3,295.6-.9-.5,529.6c0,67.8-67.7,134-135.9,132.1-202.1-5.8-393.2,12.3-595.7-5.4-297.9-26.1-545.5-261.2-621-543.2-61.5-229.7,18.7-455.2,199.3-601.1,130.8-105.6,287.4-158.9,458.1-165.5h1084.2c0,.1,446.4,446.2,446.4,446.2l446.2-446,417.8,3.1-652.5,654.7,621,620.3,2.7-259.1,687.4-1.2c107.3-.2,208-41.2,286.8-107.1,85.6-71.6,121.4-177.2,90.5-287.8-46-164.7-191.3-307.9-367.6-322.5-136.8-11.3-266.6-.9-401.1-3.9l-.7,364.5-295.6.9.5-529.7c0-68,67.6-133.9,136-132,202.1,5.8,393.2-12.3,595.8,5.4,300.1,26.3,549.8,264.9,622.6,550.1,55.9,219-15.3,433.2-184.5,580Z";
const logo = (fondo = "#0a0a0a", trazo = "#fff", extra = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 5669.3 5669.3" ${extra} aria-hidden="true"><rect width="5669.3" height="5669.3" fill="${fondo}"/><path fill="${trazo}" d="${LOGO_D}"/></svg>`;
// Solo el trazo del logo, recortado a su tamaño (para el hero "capa por capa")
// isologo GXD solo (para el menú)
const isologo = () => `<svg class="logo-iso" xmlns="http://www.w3.org/2000/svg" viewBox="626 2175 4417 1320" aria-hidden="true" focusable="false"><path fill="currentColor" d="${LOGO_D}"/></svg>`;
const logoTrazo = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="560 2110 4550 1450" aria-hidden="true"><path fill="#fff" d="${LOGO_D}"/></svg>`;
const WA = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.112 1.523 5.837L.057 23.928l6.257-1.439A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.848 0-3.575-.504-5.063-1.383l-.363-.214-3.724.856.883-3.63-.235-.374A9.957 9.957 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>`;
// Íconos de línea: impresora 3D con pieza en capas, pluma de vector con curva y nodos, círculos CMYK
const ICONO = {
  "Impresión 3D": `<svg class="service-icon" viewBox="0 0 48 48" fill="none" stroke="white" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M7 44V5h34v39"/><line x1="7" y1="15" x2="41" y2="15"/><rect x="19" y="12" width="10" height="8" rx="1"/><path d="M22 20h4l-2 3z"/><line x1="24" y1="25" x2="24" y2="27" stroke-dasharray="1 2"/><line x1="19" y1="29" x2="29" y2="29"/><line x1="18" y1="32" x2="30" y2="32"/><line x1="17" y1="35" x2="31" y2="35"/><line x1="16" y1="38" x2="32" y2="38"/><rect x="11" y="40" width="26" height="3" rx="0.5"/></svg>`,
  "Diseño gráfico": `<svg class="service-icon" viewBox="0 0 48 48" fill="none" stroke="white" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><rect x="19" y="4" width="10" height="5" rx="1"/><path d="M19 9l-5 10 10 14 10-14-5-10z"/><line x1="24" y1="33" x2="24" y2="22"/><circle cx="24" cy="20" r="2"/><path d="M6 42C14 31.3 34 31.3 42 42"/><rect x="4" y="40" width="4" height="4" fill="#0a0a0a"/><rect x="40" y="40" width="4" height="4" fill="#0a0a0a"/></svg>`,
  "Impresión digital": `<svg class="service-icon" viewBox="0 0 48 48" fill="none" stroke="white" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><circle cx="18" cy="17" r="10"/><circle cx="30" cy="17" r="10"/><circle cx="24" cy="28" r="10"/></svg>`,
};
// Marcador para productos o artículos sin foto: grilla de taller, ícono de la línea y etiqueta
const marcador = (g, etiqueta, logo = false) => `<div class="ph${logo ? " ph-logo" : ""}" aria-hidden="true"><div class="ph-in">${logo ? logoTrazo() : (ICONO[g.nombre] || "")}<span class="ph-tag">${esc(etiqueta || g.nombre)}</span></div></div>`;

const ICONO_CONTACTO = {
  ig: `<svg class="contact-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
  wa: `<svg class="contact-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M21 12a9 9 0 01-9 9 8.965 8.965 0 01-4.636-1.284L3 21l1.338-4.22A8.953 8.953 0 013 12a9 9 0 019-9 9 9 0 019 9z"/></svg>`,
  pin: `<svg class="contact-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 22s7-6.1 7-12a7 7 0 0 0-14 0c0 5.9 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/></svg>`,
  envio: `<svg class="contact-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 6h11v10H3zM14 9h4l3 3.5V16h-7z"/><circle cx="7" cy="17.5" r="1.8" fill="#0a0a0a"/><circle cx="17" cy="17.5" r="1.8" fill="#0a0a0a"/></svg>`,
};

// ---------- estructura común ----------
// Único script en línea del sitio. build.mjs calcula su hash para la política de seguridad de contenido (CSP).
export const scriptInicial = (sitio) => `document.documentElement.classList.add("js");window.GXD_WA=${JSON.stringify(sitio.whatsapp)};`;

export function layout({ sitio, titulo, descripcion, ruta, imagen, tipo = "website", jsonld = [], actual = "", cuerpo, noindex = false, flotante = true }) {
  const base = sitio.url.replace(/\/$/, "");
  const url = base + ruta;
  const img = base + (imagen || "/brand/compartir.jpg");
  // Google corta los títulos de más de ~60 caracteres: si no cabe el nombre, va solo el título
  const conMarca = ruta === "/" ? `${sitio.nombre} | ${titulo}` : `${titulo} | ${sitio.nombre}`;
  const tituloCompleto = conMarca.length <= 62 ? conMarca : titulo;
  const nav = (href, txt, key) => `<li><a href="${href}"${actual === key ? ' aria-current="page"' : ""}>${txt}</a></li>`;
  return `<!doctype html>
<html lang="es-CL">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(tituloCompleto)}</title>
<meta name="description" content="${esc(descripcion)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${esc(url)}">`}
<meta property="og:type" content="${tipo}">
<meta property="og:site_name" content="${esc(sitio.nombre)}">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descripcion)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(img)}">
<meta property="og:locale" content="es_CL">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0a0a0a">
<link rel="icon" type="image/png" sizes="32x32" href="/brand/favicon-32.png">
<link rel="apple-touch-icon" href="/brand/apple-touch-icon.png">
<link rel="alternate" type="application/rss+xml" title="Blog de ${esc(sitio.nombre)}" href="/blog/rss.xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&family=Montserrat:wght@400;500;600&display=swap">
<link rel="stylesheet" href="/estilos.css?v=${VERSION}">
<script>${scriptInicial(sitio)}</script>
<script src="/sitio.js?v=${VERSION}" defer></script>
<script src="/cotizacion.js?v=${VERSION}" defer></script>
${sitio.google_verificacion ? `<meta name="google-site-verification" content="${esc(sitio.google_verificacion)}">` : ""}
${sitio.cloudflare_analytics ? `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='${JSON.stringify({ token: String(sitio.cloudflare_analytics) }).replace(/'/g, "")}'></script>` : ""}
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`).join("\n")}
</head>
<body data-root="/">
<div class="cursor" id="cursor" aria-hidden="true"></div>
<div class="cursor-ring" id="cursorRing" aria-hidden="true"></div>

<nav aria-label="Principal">
  <a class="nav-logo" href="/" aria-label="${esc(sitio.nombre)}, inicio">${isologo()}</a>
  <ul class="nav-links" id="menu">
    ${GRUPOS.map((g) => nav(g.ruta, g.nombre, g.clave)).join("\n    ")}
    ${nav("/#portafolio", "Portafolio", "portafolio")}
    ${nav("/blog/", "Blog", "blog")}
    ${nav("/#contacto", "Contacto", "contacto")}
    <li class="solo-cel"><a href="/cotizar/"${actual === "cotizar" ? ' aria-current="page"' : ""}>Armar cotización</a></li>
  </ul>
  <div class="nav-right">
    <a href="${waLink(sitio, "Hola GXD Garage, quiero cotizar un proyecto.")}" ${ext} class="nav-wa">${WA}WhatsApp</a>
    <a href="/cotizar/" class="nav-cta"${actual === "cotizar" ? ' aria-current="page"' : ""}>${WA}<span class="cta-txt">Cotizar</span><span class="cot-count" data-cot-count hidden></span></a>
    <button class="nav-toggle" type="button" aria-label="Abrir menú" aria-controls="menu" aria-expanded="false"><span></span></button>
  </div>
</nav>

<main id="contenido">
${cuerpo}
</main>

${pie(sitio)}
${flotante ? `<a class="wa-float" href="${waLink(sitio, "Hola GXD Garage, quiero consultar sobre sus servicios.")}" ${ext} aria-label="Escríbenos por WhatsApp">${WA}</a>` : ""}
<div class="toast" role="status" aria-live="polite" data-toast hidden></div>
${popup(sitio, ruta)}
</body>
</html>`;
}

// Ventana promocional (se configura en contenido/promocion.json desde el panel)
function popup(sitio, ruta) {
  const pr = OPC.promo;
  if (!pr || !pr.activa || !pr.titulo) return "";
  if (pr.paginas === "Solo el inicio" && ruta !== "/") return "";
  if (pr.hasta && pr.hasta < finDelDia(OPC.hoy, -1)) return "";
  const id = slug(`${pr.titulo}-${pr.desde ? fechaISO(pr.desde) : ""}-${pr.hasta ? fechaISO(pr.hasta) : ""}`).slice(0, 60);
  const enlace = pr.boton_enlace || "";
  const esWa = !enlace || enlace === "whatsapp";
  const href = esWa ? waLink(sitio, pr.mensaje_whatsapp || `Hola GXD Garage, vi la promoción "${pr.titulo}" en la web.`) : enlace;
  const externo = esWa || /^https?:/.test(href);
  return `<div class="promo" data-promo="${esc(id)}" data-desde="${pr.desde ? fechaISO(pr.desde) : ""}" data-hasta="${pr.hasta ? fechaISO(pr.hasta) : ""}" data-retraso="${Math.max(0, Number(pr.retraso) || 0)}" data-frecuencia="${esc(pr.frecuencia || "Una vez")}" hidden>
  <div class="promo-fondo" data-promo-cerrar></div>
  <div class="promo-caja" role="dialog" aria-modal="true" aria-labelledby="promo-titulo">
    <button class="promo-x" type="button" data-promo-cerrar aria-label="Cerrar promoción">×</button>
    ${pr.imagen ? `<div class="promo-img"><img ${foto(pr.imagen, "(max-width: 900px) 100vw, 50vw")} alt="" loading="lazy" decoding="async"></div>` : ""}
    <div class="promo-cuerpo">
      ${pr.etiqueta ? `<p class="section-label" style="margin:0">// ${esc(pr.etiqueta)}</p>` : ""}
      <h2 class="section-title" id="promo-titulo">${esc(pr.titulo)}${pr.titulo_cursiva ? `<br><em>${esc(pr.titulo_cursiva)}</em>` : ""}</h2>
      ${pr.texto ? `<p class="promo-texto">${esc(pr.texto)}</p>` : ""}
      <div class="hero-actions">
        <a class="${esWa ? "btn-wa" : "btn-primary"}" href="${esc(href)}"${externo ? ` ${ext}` : ""} data-promo-cta>${esWa ? WA : ""}${esc(pr.boton_texto || "Lo quiero")}</a>
        <button class="mini" type="button" data-promo-cerrar>Ahora no</button>
      </div>
      ${pr.hasta ? `<p class="fine">Válida hasta el ${esc(fechaLarga(pr.hasta))}.</p>` : ""}
    </div>
  </div>
</div>`;
}

function pie(sitio) {
  const anio = new Date().getUTCFullYear();
  return `<footer>
  <div class="footer-brand">
    <span class="footer-logo" role="img" aria-label="${esc(sitio.nombre)}">${isologo()}</span>
    <p class="footer-slogan">${esc(sitio.slogan)}.<br>Impresión 3D · Diseño gráfico<br>Impresión digital<br>Taller en ${esc(sitio.comuna)}, ${esc(sitio.region)}</p>
  </div>
  <div class="footer-col">
    <h2>Servicios</h2>
    <ul>${GRUPOS.map((g) => `<li><a href="${g.ruta}">${esc(g.nombre)}</a></li>`).join("")}<li><a href="/impresion-3d/#auto-a-medida">Piezas plásticas para autos</a></li><li><a href="/impresion-3d/laboratorio/">Gradillas de laboratorio</a></li><li><a href="/impresion-3d-talagante/">Impresión 3D en Talagante</a></li></ul>
  </div>
  <div class="footer-col">
    <h2>Sitio</h2>
    <ul>
      <li><a href="/catalogo/">Catálogo completo</a></li>
      <li><a href="/cotizar/">Cotizar</a></li>
      <li><a href="/#portafolio">Portafolio</a></li>
      <li><a href="/blog/">Blog</a></li>
    </ul>
  </div>
  <div class="footer-col">
    <h2>Contacto</h2>
    <ul>
      <li><a href="https://www.instagram.com/${esc(sitio.instagram)}/" ${ext}>Instagram</a></li>
      <li><a href="${waLink(sitio)}" ${ext}>WhatsApp ${esc(sitio.whatsapp_visible)}</a></li>
      <li><a href="${mapa(sitio)}" ${ext}>${esc(sitio.direccion)}, ${esc(sitio.comuna)}</a></li>
    </ul>
  </div>
</footer>
<div class="footer-bottom">
  <span class="footer-copy">© ${anio} ${esc(sitio.nombre)} — ${esc(sitio.comuna)}, ${esc(sitio.region)}, Chile</span>
  <div class="footer-social">
    <a href="https://www.instagram.com/${esc(sitio.instagram)}/" ${ext}>Instagram</a>
    <a href="/#contacto">Contacto</a>
    <a href="/privacidad/">Privacidad</a>
    <a href="/terminos/">Términos</a>
  </div>
</div>`;
}

// ---------- piezas ----------
const migas = (items) =>
  `<ol class="crumbs">${items.map(([t, h]) => `<li>${h ? `<a href="${h}">${esc(t)}</a>` : `<span aria-current="page">${esc(t)}</span>`}</li>`).join("")}</ol>`;
const ldMigas = (sitio, items) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: items.map(([t, h], i) => ({ "@type": "ListItem", position: i + 1, name: t, ...(h ? { item: sitio.url.replace(/\/$/, "") + h } : {}) })),
});
// Encabezado de sección como en el diseño original: "// 01 — etiqueta", título con palabra en cursiva
const cabecera = (label, t1, t2, desc) => `<div class="section-header fade-up">
    <div>
      <p class="section-label">${label}</p>
      <h2 class="section-title">${t1}<br><em>${t2}</em></h2>
    </div>
    ${desc ? `<p class="section-desc">${desc}</p>` : ""}
  </div>`;
const heroInterior = (items, label, t1, t2, desc, extra = "", banner = "") => `<header class="page-hero${banner ? " con-banner" : ""}">
  ${banner ? `<div class="hero-banner" aria-hidden="true"><img ${foto(banner, "100vw")} alt="" fetchpriority="high" decoding="async">${/banner-impresion-3d/.test(banner) ? `<span class="img-ref der">Imagen referencial</span>` : ""}</div>` : ""}
  <div class="hero-grid-lines" aria-hidden="true"></div>
  ${migas(items)}
  <p class="section-label">${label}</p>
  <h1 class="section-title">${t1}${t2 ? `<br><em>${t2}</em>` : ""}</h1>
  ${desc ? `<p class="section-desc">${desc}</p>` : ""}
  ${extra}
</header>`;

export function tarjetaProducto(sitio, p) {
  const g = grupo(p.categoria);
  const img = p.imagenes[0];
  const ref = precioTexto(p);
  const disp = disponibilidad(p);
  const etiqueta = p.subcategoria || p.etiqueta;
  const buscar = [p.titulo, p.resumen, etiqueta, ...(p.compatibilidad || []), ...(p.colores || [])].join(" ").toLowerCase();
  const of = ofertaDe(p);
  const msg = of ? `Hola GXD Garage, quiero la oferta: *${p.titulo}* (${of.texto}, ${of.ahora})\n\nDetalles:` : `Hola GXD Garage, quiero cotizar: *${p.titulo}*\n\nDetalles:`;
  const normal = ref || of || disp?.cls === "ok" || disp?.agotado
    ? `<span class="product-price${ref ? "" : " cot"}${of ? " solo-normal" : ""}">${esc(ref || "A cotizar")}</span>`
    : p.precio_ejemplo ? `<span class="product-price ejemplo"><small>${esc(p.precio_ejemplo.pieza)}</small>${esc(pesos(p.precio_ejemplo.valor))}</span>`
    : `<span class="service-arrow${of ? " solo-normal" : ""}">Ver detalles →</span>`;
  const precio = of
    ? `<span class="product-price oferta solo-oferta">${of.antes ? `<s>${esc(of.antes)}</s>` : ""}${esc(of.ahora)}</span>${normal}`
    : normal;
  return `<article class="product-card fade-up${disp?.agotado ? " is-agotado" : ""}" data-sub="${esc(slug(p.subcategoria || ""))}"${disp?.cls === "ok" ? ' data-stock="1"' : ""} data-q="${esc(buscar)}"${of && of.hasta ? ` data-oferta-hasta="${of.hasta}"` : ""}>
  <a class="product-link" href="${urlProducto(p)}">
    <div class="product-img">${img ? `<img ${foto(img, "(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 33vw")} alt="${esc(p.imagen_alt || `${p.titulo} - ${sitio.nombre}`)}" loading="lazy" decoding="async">${p.imagen_referencial ? `<span class="img-ref">Imagen referencial</span>` : ""}` : marcador(g, etiqueta)}${of ? `<span class="badge-oferta solo-oferta">${esc(of.texto)}</span>` : ""}${disp && disp.cls !== "pedido" ? `<span class="badge-stock ${disp.cls}">${esc(disp.txt)}</span>` : ""}</div>
    <div class="product-body">
      <span class="product-cat">${esc(g.nombre)}${etiqueta ? ` · ${esc(etiqueta)}` : ""}</span>
      <h3 class="product-name">${esc(p.titulo)}</h3>
      ${p.compatibilidad?.length ? `<p class="compat">Para: ${esc(p.compatibilidad.slice(0, 2).join(" · "))}${p.compatibilidad.length > 2 ? " y más" : ""}</p>` : ""}
      <p class="product-desc">${esc(p.resumen)}</p>
      ${muestras(p.colores || [])}
    </div>
  </a>
  <div class="product-footer">
    ${precio}
    <a class="btn-wa-product" href="${waLink(sitio, msg)}" ${ext}>${WA}${disp?.cls === "ok" || ref || of ? "Pedir" : "Cotizar"}</a>
  </div>
</article>`;
}

export function tarjetaPost(a, destacado = false) {
  return `<a class="post-card${destacado ? " post-feature" : ""} fade-up" href="/blog/${a.slug}/">
  <div class="post-card-img">${a.portada ? `<img ${foto(a.portada, "(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 33vw")} alt="" loading="lazy" decoding="async">` : marcador(null, a.categoria, true)}</div>
  <div class="post-card-body">
    <div class="post-meta"><span>// ${esc(a.categoria)}</span><time datetime="${fechaISO(a.fecha)}">${fechaCorta(a.fecha)}</time></div>
    <h3 class="post-title">${esc(a.titulo)}</h3>
    <p class="post-excerpt">${esc(a.descripcion)}</p>
    <span class="service-arrow">Leer artículo →</span>
  </div>
</a>`;
}

function tarjetaPortafolio(w) {
  return `<figure class="portfolio-card fade-up" data-cat="${esc(slug(w.categoria))}" tabindex="0">
  ${w.imagen ? `<img class="portfolio-card-img" ${foto(w.imagen, "(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 33vw")} alt="${esc(w.titulo)}" loading="lazy" decoding="async">${w.imagen_referencial ? `<span class="img-ref">Imagen referencial</span>` : ""}` : `<div class="portfolio-card-content"><div class="p-card-visual">${esc(grupo(w.categoria).abrev)}</div></div>`}
  <figcaption class="portfolio-card-overlay"><div class="p-card-category">${esc(w.categoria)}${w.caso ? " · caso real" : ""}</div><div class="p-card-title">${esc(w.titulo)}</div>${w.caso ? `<div class="p-card-link-txt">Ver el caso →</div>` : ""}</figcaption>
  ${w.caso ? `<a class="p-card-link" href="/casos/${esc(w.slug)}/" aria-label="Ver el caso: ${esc(w.titulo)}"></a>` : ""}
</figure>`;
}

// ---------- casos reales ----------
export function paginaCasos({ sitio, casos }) {
  const items = [["Inicio", "/"], ["Casos reales", null]];
  const cuerpo = `
${heroInterior(items, "// casos reales", "Trabajos que", "salieron del taller", `Cómo resolvimos encargos reales de impresión 3D, diseño e impresión digital en ${esc(zona(sitio))}: qué nos pidieron, cómo lo hicimos y cómo quedó.`)}
<section>
  <div class="portfolio-grid tres">${casos.map(tarjetaPortafolio).join("")}</div>
  <div class="catalog-more"><a href="/cotizar/" class="btn-primary">Cotizar mi proyecto</a></div>
</section>`;
  return layout({
    sitio, ruta: "/casos/", actual: "portafolio", titulo: "Casos reales de impresión 3D y diseño",
    descripcion: `Trabajos reales de ${sitio.nombre}: repuestos, letreros, escudos y etiquetas hechos en nuestro taller en ${sitio.comuna}. Mira cómo los hicimos.`,
    imagen: casos[0]?.imagen, jsonld: [ldMigas(sitio, items), ldLista(sitio, casos.map((c) => ({ titulo: c.titulo, url: `/casos/${c.slug}/` })))], cuerpo,
  });
}

export function paginaCaso({ sitio, c, producto, otros }) {
  const items = [["Inicio", "/"], ["Casos reales", "/casos/"], [c.titulo, null]];
  const base = sitio.url.replace(/\/$/, "");
  const abs = (u) => (u.startsWith("http") ? u : base + u);
  const precio = producto ? precioTexto(producto) : null;
  const ficha = [
    c.cliente && ["Cliente", esc(c.cliente)],
    ["Servicio", `<a href="${grupo(c.categoria).ruta}">${esc(c.categoria)}</a>`],
    c.material && ["Material", esc(c.material)],
    producto && ["Producto", `<a href="${urlProducto(producto)}">${esc(producto.titulo)}</a>${precio ? ` · ${esc(precio)}` : ""}`],
  ].filter(Boolean);
  const fotos = [c.imagen, ...c.galeria].filter(Boolean);
  const ld = {
    "@context": "https://schema.org", "@type": "CreativeWork", name: c.titulo, description: c.resumen, url: `${base}/casos/${c.slug}/`,
    inLanguage: "es-CL", genre: "Caso real", about: c.categoria, ...(fotos.length ? { image: fotos.map(abs) } : {}),
    creator: { "@type": "LocalBusiness", "@id": base + "/#negocio", name: sitio.nombre },
    ...(c.cliente ? { sourceOrganization: { "@type": "Organization", name: c.cliente } } : {}),
  };
  const cuerpo = `
${heroInterior(items, `// caso real · ${esc(c.categoria)}`, esc(c.titulo), "", esc(c.resumen))}
<section style="padding-top:4rem">
  ${c.imagen ? `<div class="article-cover fade-up"><img ${foto(c.imagen, "(max-width: 900px) 100vw, 900px")} alt="${esc(c.titulo)}" decoding="async"></div>` : ""}
  <div class="article-layout">
    <article class="prose">
      <dl class="caso-ficha">${ficha.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
      ${c.html}
      ${c.galeria.length ? `<div class="caso-galeria">${c.galeria.map((g, i) => `<img ${foto(g, "(max-width: 900px) 50vw, 400px")} alt="${esc(c.titulo)}, foto ${i + 2}" loading="lazy" decoding="async">`).join("")}</div>` : ""}
      ${c.video ? `<p><a class="btn-line" href="${esc(c.video)}" ${ext}>Ver el video del proceso →</a></p>` : ""}
    </article>
    <aside class="aside-card">
      <p class="section-label" style="margin:0">// ${esc(sitio.nombre)}</p>
      <h3>¿Necesitas algo así?</h3>
      <p>Cuéntanos qué tienes en mente${c.categoria === "Impresión 3D" ? " y, si es un repuesto, mándanos una foto de la pieza junto a una regla" : ""}. Te respondemos con el diseño, el material y el valor.</p>
      ${producto ? `<a class="btn-primary" href="${urlProducto(producto)}" style="text-align:center">Ver ${esc(producto.titulo)}</a>` : `<a class="btn-primary" href="/cotizar/" style="text-align:center">Cotizar mi proyecto</a>`}
      <a class="btn-wa" href="${waLink(sitio, `Hola GXD Garage, vi el caso "${c.titulo}" y quiero cotizar algo parecido.`)}" ${ext} style="justify-content:center">${WA}WhatsApp</a>
    </aside>
  </div>
</section>
${otros.length ? `<section class="section-alt">
  ${cabecera("// más trabajos", "Otros", "casos reales")}
  <div class="portfolio-grid tres">${otros.map(tarjetaPortafolio).join("")}</div>
</section>` : ""}`;
  return layout({
    sitio, ruta: `/casos/${c.slug}/`, actual: "portafolio", titulo: c.seo_titulo || c.titulo,
    descripcion: c.seo_descripcion || c.resumen, imagen: c.imagen, tipo: "article", jsonld: [ldMigas(sitio, items), ld], cuerpo,
  });
}

const zona = (s) => s.zona || "la Región Metropolitana";
const entrega = (s) => s.entrega || `Envíos a toda ${zona(s)} y a regiones, o retiro coordinado en nuestro taller en ${s.comuna}.`;
// Nombre del sitio para Google (el que aparece sobre el enlace en los resultados)
const ldSitio = (sitio) => ({ "@context": "https://schema.org", "@type": "WebSite", "@id": sitio.url.replace(/\/$/, "") + "/#sitio", name: sitio.nombre, alternateName: ["GXD", "GXD Garage SpA"], url: sitio.url, inLanguage: "es-CL", publisher: { "@id": sitio.url.replace(/\/$/, "") + "/#negocio" } });
// "Lunes a viernes de 10:00 a 19:00" → horario para Google (si el texto no se entiende, no se publica)
const DIAS = { lunes: "Monday", martes: "Tuesday", "miércoles": "Wednesday", miercoles: "Wednesday", jueves: "Thursday", viernes: "Friday", "sábado": "Saturday", sabado: "Saturday", domingo: "Sunday" };
const ORDEN_DIAS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
function horarioLD(txt) {
  const m = String(txt || "").toLowerCase().match(/^(\S+)\s+a\s+(\S+)\s+de\s+(\d{1,2}:\d{2})\s+a\s+(\d{1,2}:\d{2})$/);
  if (!m || !DIAS[m[1]] || !DIAS[m[2]]) return {};
  const i = ORDEN_DIAS.indexOf(DIAS[m[1]]), f = ORDEN_DIAS.indexOf(DIAS[m[2]]);
  if (f < i) return {};
  return { openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ORDEN_DIAS.slice(i, f + 1), opens: m[3].padStart(5, "0"), closes: m[4].padStart(5, "0") }] };
}
const ldNegocio = (sitio) => ({
  "@context": "https://schema.org", "@type": "LocalBusiness", "@id": sitio.url.replace(/\/$/, "") + "/#negocio",
  name: sitio.nombre, description: sitio.descripcion, slogan: sitio.slogan, url: sitio.url,
  image: sitio.url.replace(/\/$/, "") + "/brand/icono-512.png", logo: sitio.url.replace(/\/$/, "") + "/brand/icono-512.png",
  telephone: "+" + sitio.whatsapp,
  ...(sitio.correo ? { email: sitio.correo } : {}),
  ...(sitio.rut ? { legalName: `${sitio.nombre} SpA`, taxID: sitio.rut } : {}),
  address: { "@type": "PostalAddress", streetAddress: sitio.direccion, addressLocality: sitio.comuna, addressRegion: sitio.region, postalCode: sitio.codigo_postal, addressCountry: "CL" },
  areaServed: [{ "@type": "AdministrativeArea", name: "Región Metropolitana de Santiago" }, { "@type": "City", name: sitio.comuna }],
  sameAs: [`https://www.instagram.com/${sitio.instagram}/`, ...(sitio.google_maps ? [sitio.google_maps] : []), ...(sitio.tiktok ? [`https://www.tiktok.com/@${String(sitio.tiktok).replace(/^@/, "")}`] : [])],
  hasMap: sitio.google_maps || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${sitio.nombre}, ${sitio.direccion}, ${sitio.comuna}`)}`,
  priceRange: "$$",
  ...horarioLD(sitio.horario),
  knowsAbout: ["Impresión 3D", "Repuestos plásticos para autos impresos en 3D", "Modelado 3D", "Diseño gráfico", "Identidad visual", "Impresión digital", "Etiquetas personalizadas", "Llaveros NFC"],
  contactPoint: { "@type": "ContactPoint", contactType: "customer service", telephone: "+" + sitio.whatsapp, availableLanguage: "Spanish" },
});

// Política de devoluciones para los datos de productos (según /terminos/):
// productos de catálogo o en stock → 10 días de retracto; hechos a medida o personalizados → sin devolución (queda la garantía legal)
export const politicaDevolucion = (catalogo) => ({
  "@type": "MerchantReturnPolicy", applicableCountry: "CL",
  ...(catalogo
    ? { returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow", merchantReturnDays: 10 }
    : { returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted" }),
  merchantReturnLink: "https://gxdgarage.cl/terminos/",
});

// ---------- inicio ----------
// ---------- marcas que han trabajado con nosotros ----------
function tarjetaCliente(c) {
  const dentro = c.logo
    ? `<img src="${esc(c.logo)}" alt="${esc(c.nombre)}"${c.tamano ? ` width="${c.tamano.w}" height="${c.tamano.h}" style="width:${c.tamano.w}px;height:${c.tamano.h}px"` : ""} loading="lazy" decoding="async">`
    : `<span class="cliente-nombre">${esc(c.nombre)}</span>`;
  const rubro = c.rubro ? `<span class="cliente-rubro">${esc(c.rubro)}</span>` : "";
  const cuerpo = `<span class="cliente-marca">${dentro}</span>${c.logo ? `<span class="cliente-sr">${esc(c.nombre)}</span>` : ""}${rubro}`;
  return `<li class="cliente fade-up">${c.enlace ? `<a href="${esc(c.enlace)}" ${ext}>${cuerpo}</a>` : `<div>${cuerpo}</div>`}</li>`;
}

export function paginaInicio({ sitio, productos, posts, portafolio, clientes = [] }) {
  // en portada solo productos con foto: un cuadro vacío en "Lo más pedido" resta confianza
  const fotosPortada = (sitio.portada_fotos || []).filter((f) => f && f.imagen);
  const conFoto = productos.filter((p) => p.imagenes.length);
  const marcados = conFoto.filter((p) => p.destacado);
  const destacados = (marcados.length ? marcados : conFoto.length ? conFoto : productos).slice(0, 6);
  const marquee = ["Impresión 3D", "Diseño gráfico", "Impresión digital", "Repuestos a medida", "Lámparas", "Prototipos", "Branding", "Llaveros NFC", "Innovación capa por capa"];
  const catsPorta = GRUPOS.map((g) => g.nombre).filter((c) => portafolio.some((w) => w.categoria === c));
  const cuerpo = `
<section id="hero">
  <div class="hero-left">
    <h1 class="hero-tag">Impresión 3D, diseño e impresión digital en ${esc(sitio.comuna)}</h1>
    <p class="hero-title">Creamos<br><em>lo que</em><br>imaginas</p>
    <p class="hero-subtitle">Fabricamos repuestos plásticos que ya no venden, letreros, emblemas y regalos, y diseñamos la gráfica de tu marca. Para toda ${esc(zona(sitio))} y con despacho a regiones.</p>
    <div class="hero-actions">
      <a href="${waLink(sitio, "Hola GXD Garage, quiero cotizar un proyecto.")}" ${ext} class="btn-wa">${WA}Cotizar por WhatsApp</a>
      <a href="/impresion-3d/" class="btn-line">Ver Impresión 3D</a>
    </div>
    <p class="hero-nota">${sitio.respuesta ? `${esc(sitio.respuesta)}<br>` : ""}Trabajos simples ${esc(sitio.plazo_simple)}</p>
  </div>
  <div class="hero-right"${fotosPortada.length ? "" : ' aria-hidden="true"'}>
    <div class="hero-grid-lines" aria-hidden="true"></div>
    ${fotosPortada.length ? `<div class="hero-fotos"${fotosPortada.length > 1 ? ' role="region" aria-roledescription="carrusel" aria-label="Trabajos reales"' : ""}>
      ${fotosPortada.map((f, i) => `<figure class="hf${i ? "" : " activa"}"${fotosPortada.length > 1 ? ` aria-roledescription="foto" aria-label="${i + 1} de ${fotosPortada.length}"` : ""}><img ${foto(f.imagen, "(max-width: 900px) 92vw, 45vw")} alt="${esc(f.texto || "")}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async">${f.texto ? `<figcaption>${f.enlace ? `<a href="${esc(f.enlace)}">${esc(f.texto)} →</a>` : esc(f.texto)}</figcaption>` : ""}<a class="hf-cta" href="${waLink(sitio, `Hola GXD Garage, vi en el sitio "${f.texto || "un trabajo"}" y quiero cotizar algo así.`)}" ${ext}>${WA}Cotizar</a></figure>`).join("")}
      <div class="hp-hud"><span>// trabajos reales · ${esc(sitio.comuna)}</span>${fotosPortada.length > 1 ? `<span class="hf-ctrl"><button type="button" class="hf-btn" data-hf="-1" aria-label="Foto anterior">←</button>${fotosPortada.map((_, i) => `<button type="button" class="hf-dot" data-hf-ir="${i}" aria-label="Ver foto ${i + 1}"${i ? "" : ' aria-current="true"'}></button>`).join("")}<button type="button" class="hf-btn" data-hf="1" aria-label="Foto siguiente">→</button></span>` : `<span>hechos en taller</span>`}</div>
    </div>` : `<div class="hero-print" aria-hidden="true">
      <div class="hp-marco">
        <div class="hp-logo">${logoTrazo()}</div>
        <div class="hp-boquilla"></div>
      </div>
      <div class="hp-hud"><span>// capa por capa</span><span data-capa>capa 120 / 120</span></div>
    </div>`}
  </div>
  <div class="hero-stats">
    <div><div class="stat-num">3</div><div class="stat-label">Servicios</div></div>
    <div><div class="stat-num">12</div><div class="stat-label">Materiales</div></div>
    <div><div class="stat-num">1</div><div class="stat-label">Unidad mínima</div></div>
  </div>
</section>

<div class="marquee-section" aria-hidden="true">
  <div class="marquee-track">${[...marquee, ...marquee].map((m) => `<span class="marquee-item">${esc(m)}</span>`).join("")}</div>
</div>

${clientes.length ? `<section id="clientes" class="clientes-top">
  ${cabecera("// clientes", "Marcas que", "confían en nosotros", "Empresas, instituciones y emprendimientos que ya trabajaron con nuestro taller.")}
  <ul class="clientes-grid" role="list">${clientes.map(tarjetaCliente).join("")}</ul>
</section>
` : ""}
<section id="servicios"${clientes.length ? ' class="section-alt"' : ""}>
  ${cabecera("// 01 — lo que hacemos", "Nuestros", "servicios", "Unimos el diseño gráfico con la tecnología 3D para darte soluciones que no encuentras en tiendas.")}
  <div class="services-grid">
    <article class="service-card fade-up">
      <div class="service-num">01</div>
      ${ICONO["Impresión 3D"]}
      <h3 class="service-name">Impresión 3D</h3>
      <p class="service-desc">Nuestro fuerte: <b>piezas plásticas para autos, fabricadas a medida en 3D</b>. Además, piezas en stock, fidgets, lámparas, prototipos y piezas personalizadas en PLA, PETG, ABS, ASA o TPU.</p>
      <a href="/impresion-3d/" class="service-arrow">Ver Impresión 3D →</a>
    </article>
    <article class="service-card fade-up">
      <div class="service-num">02</div>
      ${ICONO["Diseño gráfico"]}
      <h3 class="service-name">Diseño gráfico</h3>
      <p class="service-desc">Identidad visual, logotipos, packaging y piezas para redes sociales. Diseño estratégico que conecta tu marca con tu audiencia.</p>
      <a href="/diseno-grafico/" class="service-arrow">Ver Diseño gráfico →</a>
    </article>
    <article class="service-card fade-up">
      <div class="service-num">03</div>
      ${ICONO["Impresión digital"]}
      <h3 class="service-name">Impresión digital</h3>
      <p class="service-desc"><b>Etiquetas personalizadas</b> para vinos, cervezas y emprendimientos, además de stickers, vinilos y banners con colores vibrantes y acabados profesionales.</p>
      <a href="/impresion-digital/" class="service-arrow">Ver Impresión digital →</a>
    </article>
  </div>
</section>

<div class="section-divider"></div>

<section id="destacados" class="section-alt">
  ${cabecera("// 02 — destacados", "Lo más", "pedido", "Una selección de lo que hacemos. Cada línea tiene su página con todo el detalle.")}
  <div class="catalog-panel active">${destacados.map((p) => tarjetaProducto(sitio, p)).join("")}</div>
  <div class="catalog-more">${GRUPOS.map((g) => `<a href="${g.ruta}" class="btn-primary">${esc(g.nombre)} →</a>`).join("")}</div>
</section>

<section id="proceso">
  ${cabecera("// 03 — cómo cotizamos", "De tu idea", "a tu mano", "Cada pieza es distinta, por eso cotizamos en dos etapas: primero el diseño, después la impresión.")}
  <div class="services-grid process-grid">
    <article class="service-card fade-up">
      <div class="service-num">01</div>
      <h3 class="service-name">Trae tu pieza o tu idea</h3>
      <p class="service-desc">Si es un repuesto, tráelo como sea que esté: roto, incompleto o en partes. Tenerlo en la mano es lo que más nos ayuda. Si no puedes, envíanos fotos con una regla al lado.</p>
    </article>
    <article class="service-card fade-up">
      <div class="service-num">02</div>
      <h3 class="service-name">Cotizamos el diseño</h3>
      <p class="service-desc">El valor del modelado depende de la complejidad de la pieza. Te mostramos la propuesta antes de imprimir.</p>
    </article>
    <article class="service-card fade-up">
      <div class="service-num">03</div>
      <h3 class="service-name">Imprimimos capa por capa</h3>
      <p class="service-desc">Con el diseño listo, te damos el valor de la impresión según el material, el tamaño y la cantidad, y te la enviamos o la retiras en el taller. Los trabajos simples están listos ${esc(sitio.plazo_simple)}, contados desde que apruebas el diseño.</p>
    </article>
  </div>
</section>

${portafolio.length ? `<div class="section-divider"></div>
<section id="portafolio">
  ${cabecera("// 04 — trabajos", "Nuestro", "portafolio", "Proyectos reales que salieron de nuestro taller.")}
  <div class="portfolio-layout">
    <div class="portfolio-sidebar">
      <p style="font-size:0.78rem;color:var(--dim);line-height:1.9;margin-bottom:2rem;">Escudos, letreros, emblemas y etiquetas que hoy están en manos de nuestros clientes. Filtra por tipo de trabajo.</p>
      ${portafolio.some((w) => w.caso) ? `<p style="margin-bottom:2rem"><a class="btn-line" href="/casos/">Ver casos reales →</a></p>` : ""}
      <div class="portfolio-filter" role="group" aria-label="Filtrar trabajos">
        <button class="filter-btn active" type="button" data-f="" aria-pressed="true">Todo</button>
        ${catsPorta.map((c) => `<button class="filter-btn" type="button" data-f="${esc(slug(c))}" aria-pressed="false">${esc(c)}</button>`).join("")}
      </div>
    </div>
    <div class="portfolio-grid">${portafolio.map(tarjetaPortafolio).join("")}<a class="portfolio-cta" href="/cotizar/"><span class="p-card-category">// tu proyecto</span><span class="portfolio-cta-title">¿El próximo<br><em>es el tuyo?</em></span><span class="portfolio-cta-link">Cotizar sin compromiso →</span></a></div>
  </div>
</section>` : ""}


${posts.length ? `<section id="blog" class="section-alt">
  ${cabecera("// 05 — blog", "Guías y", "novedades", "Respondemos lo que más nos preguntan sobre impresión 3D, materiales y diseño.")}
  <div class="blog-grid">${posts.slice(0, 3).map((a) => tarjetaPost(a)).join("")}</div>
  <div class="catalog-more"><a href="/blog/" class="btn-primary">Ver todos los artículos</a></div>
</section>` : ""}

<section id="contacto"${posts.length ? "" : ' class="section-alt"'}>
  ${cabecera("// 06 — hablemos", "¿Tienes un", "proyecto?", "Cuéntanos tu idea y cotizamos sin compromiso. Te respondemos por WhatsApp.")}
  <div class="contact-layout">
    ${contactoInfo(sitio, `Nuestro taller está en ${esc(sitio.comuna)} y trabajamos con clientes de toda ${esc(zona(sitio))}. Ya sea una pieza única en 3D, la identidad de tu marca o material impreso, en ${esc(sitio.nombre)} lo hacemos realidad.`)}
    ${formContacto(sitio)}
  </div>
</section>`;
  return layout({ sitio, ruta: "/", titulo: `Impresión 3D, diseño e imprenta en ${sitio.comuna}`, descripcion: sitio.descripcion, jsonld: [ldSitio(sitio), ldNegocio(sitio)], cuerpo });
}

// ---------- bloque de repuestos para autos (siempre presente en Impresión 3D) ----------
const EJEMPLOS_AUTO = ["Clips y grapas de tapiz", "Tapas y embellecedores", "Perillas y botones", "Soportes y bases", "Rejillas de ventilación", "Piezas descontinuadas"];
export function bloqueAuto(sitio, compacto = false, piezas = []) {
  const msg = "Hola GXD Garage, necesito fabricar en 3D una pieza plástica para mi auto.\n\n• Marca y modelo:\n• Año:\n• Pieza plástica:\n\n📷 Te envío una foto de la pieza con una regla al lado.";
  if (compacto) return `<section class="strip-sec" aria-labelledby="auto-strip-t">
  <div class="auto-strip fade-up">
  <div class="auto-strip-txt">
    <p class="section-label">// piezas plásticas para autos · impresión 3D</p>
    <h2 class="section-title" id="auto-strip-t">¿Buscas una pieza <em>para tu auto?</em></h2>
    <p>Clips, tapas, perillas o soportes <b>plásticos</b> que ya no venden. Tráenos la pieza original, como sea que esté, o mándanos una foto por WhatsApp con una regla al lado, y la fabricamos en 3D. No vendemos repuestos de tienda, mecánicos ni eléctricos.</p>
  </div>
  <div class="hero-actions">
    <a class="btn-primary" href="/impresion-3d/#auto-a-medida">Cotizar mi pieza</a>
    <a class="btn-wa" href="${waLink(sitio, msg)}" ${ext}>${WA}WhatsApp</a>
  </div>
  </div>
</section>`;
  return `<section id="auto-a-medida" class="auto-block">
  ${cabecera("// 01 — piezas plásticas para autos", "Piezas plásticas", "para tu auto", "Esa pieza plástica que ya no venden o que cuesta encontrar. Tráenos la original, como sea que esté, y la fabricamos en impresión 3D.")}
  <div class="auto-layout">
    <div class="auto-info fade-up">
      <ul class="auto-chips" aria-label="Ejemplos de piezas">${EJEMPLOS_AUTO.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>
      <ol class="cz-steps">
        <li><span><b>Trae la pieza, como sea que esté.</b> Rota, incompleta o en partes: tenerla en la mano es lo que más nos ayuda. Si no puedes, envíanos fotos con una regla al lado.</span></li>
        <li><span><b>Cotizamos el diseño.</b> Su valor depende de la complejidad de la pieza.</span></li>
        <li><span><b>Con el diseño listo,</b> te damos el valor de la impresión según el material y la cantidad.</span></li>
      </ol>
      <p class="fine">Elegimos el material según dónde va la pieza: dentro del auto, al sol o cerca del calor.</p>
      <div class="auto-no" role="note"><b>Solo fabricamos piezas plásticas en 3D.</b> No vendemos repuestos originales ni de tienda, y no hacemos piezas de motor, frenos, suspensión ni partes eléctricas o de metal.</div>
    </div>
    <form class="contact-form auto-form fade-up" id="auto-form" novalidate>
      <div class="form-row tres">
        <div class="form-group"><label for="auto-marca">Marca</label><input id="auto-marca" name="marca" type="text" placeholder="Ej.: Toyota" autocomplete="off"></div>
        <div class="form-group"><label for="auto-modelo">Modelo</label><input id="auto-modelo" name="modelo" type="text" placeholder="Ej.: Yaris" autocomplete="off"></div>
        <div class="form-group"><label for="auto-anio">Año</label><input id="auto-anio" name="anio" type="text" inputmode="numeric" maxlength="4" placeholder="Ej.: 2012" autocomplete="off"></div>
      </div>
      <div class="form-group"><label for="auto-pieza">¿Qué pieza plástica necesitas fabricar?</label><textarea id="auto-pieza" name="pieza" placeholder="Ej.: El clip plástico que sujeta el tapiz de la puerta del conductor. Se quebró y no lo encuentro."></textarea></div>
      <div class="form-group">
        <span class="section-label" id="auto-tengo-l" style="margin-bottom:0.25rem">¿Tienes la pieza original?</span>
        <div class="choices" role="radiogroup" aria-labelledby="auto-tengo-l">
          <label class="choice"><input type="radio" name="tengo" value="Tengo la pieza original (aunque esté rota)" checked>Sí, la tengo</label>
          <label class="choice"><input type="radio" name="tengo" value="Tengo fotos de la pieza">Solo fotos</label>
        </div>
      </div>
      <div class="form-group"><label for="auto-nombre">Tu nombre</label><input id="auto-nombre" name="nombre" type="text" autocomplete="name" placeholder="Tu nombre"></div>
      <button type="submit" class="btn-submit">${WA}Cotizar por WhatsApp</button>
      <p class="form-hint">Después puedes enviar fotos de la pieza en el mismo chat.</p>
    </form>
  </div>
  ${piezas.length ? `<div class="sub-bloque">
    <div class="sub-head"><h3>Piezas para autos</h3><p>Listas para pedir en el color que elijas.</p></div>
    <div class="catalog-panel active">${piezas.map((p) => tarjetaProducto(sitio, p)).join("")}</div>
  </div>` : ""}
</section>`;
}

// ---------- bloque de etiquetas personalizadas (Impresión digital) ----------
const USOS_ETIQUETAS = ["Vinos", "Cervezas artesanales", "Miel y mermeladas", "Cosmética y velas", "Matrimonios y eventos", "Regalos corporativos"];
export function bloqueEtiquetas(sitio) {
  return `<section id="etiquetas" class="auto-block">
  ${cabecera("// destacado — etiquetas personalizadas", "Etiquetas", "para tu producto", "Para tu vino, tu cerveza o tu emprendimiento. Las diseñamos contigo y las imprimimos en papel adhesivo, cortadas a la forma y sin cantidad mínima.")}
  <div class="auto-layout">
    <div class="auto-info fade-up">
      <ul class="auto-chips" aria-label="¿Para qué sirven?">${USOS_ETIQUETAS.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>
      <ul class="spec-list">
        <li>Papel adhesivo de buena calidad</li>
        <li>Corte a la forma de tu etiqueta</li>
        <li>Laminado mate o brillante, para protegerla</li>
        <li>Sin mínimo: desde una unidad</li>
      </ul>
      <ol class="cz-steps">
        <li><span><b>Cuéntanos tu producto.</b> Qué es, el tamaño del envase y cuántas etiquetas necesitas.</span></li>
        <li><span><b>Diseño.</b> Si ya tienes el archivo, lo revisamos. Si no, lo diseñamos: primero cotizamos el diseño.</span></li>
        <li><span><b>Impresión.</b> Con el diseño aprobado te damos el valor de la impresión según medida, cantidad y terminación.</span></li>
      </ol>
    </div>
    <form class="contact-form auto-form fade-up" id="etiquetas-form" novalidate>
      <div class="form-row">
        <div class="form-group"><label for="et-producto">¿Para qué producto?</label>
          <select id="et-producto" name="producto">${["Vino", "Cerveza artesanal", "Miel o mermelada", "Cosmética o velas", "Matrimonio o evento", "Regalo corporativo", "Otro"].map((o) => `<option>${o}</option>`).join("")}</select></div>
        <div class="form-group"><label for="et-cantidad">Cantidad aproximada</label><input id="et-cantidad" name="cantidad" type="text" inputmode="numeric" placeholder="Ej.: 50" autocomplete="off"></div>
      </div>
      <div class="form-group"><label for="et-medida">Medida aproximada de la etiqueta</label><input id="et-medida" name="medida" type="text" placeholder="Ej.: 9 × 12 cm, o el envase: botella de 750 ml" autocomplete="off"></div>
      <div class="form-group">
        <span class="section-label" id="et-lam-l" style="margin-bottom:0.25rem">Laminado</span>
        <div class="choices" role="radiogroup" aria-labelledby="et-lam-l">
          <label class="choice"><input type="radio" name="laminado" value="Laminado mate" checked>Mate</label>
          <label class="choice"><input type="radio" name="laminado" value="Laminado brillante">Brillante</label>
          <label class="choice"><input type="radio" name="laminado" value="Sin laminado">Sin laminado</label>
          <label class="choice"><input type="radio" name="laminado" value="Laminado por definir">No sé todavía</label>
        </div>
      </div>
      <div class="form-group">
        <span class="section-label" id="et-dis-l" style="margin-bottom:0.25rem">¿Tienes el diseño?</span>
        <div class="choices" role="radiogroup" aria-labelledby="et-dis-l">
          <label class="choice"><input type="radio" name="diseno" value="Tengo el diseño listo" checked>Sí, lo tengo</label>
          <label class="choice"><input type="radio" name="diseno" value="Necesito que me diseñen la etiqueta">Necesito diseño</label>
        </div>
      </div>
      <div class="form-group"><label for="et-nombre">Tu nombre</label><input id="et-nombre" name="nombre" type="text" autocomplete="name" placeholder="Tu nombre"></div>
      <button type="submit" class="btn-submit">${WA}Cotizar por WhatsApp</button>
      <p class="form-hint">Después puedes enviar tu logo o una foto del envase en el mismo chat.</p>
    </form>
  </div>
</section>`;
}

// Formulario de contacto (inicio y páginas de servicio) → WhatsApp
const formContacto = (sitio, pre = "") => `<form class="contact-form fade-up" id="contacto-form" novalidate>
      <div class="form-row">
        <div class="form-group"><label for="nombre">Nombre</label><input type="text" id="nombre" name="nombre" placeholder="Tu nombre" autocomplete="name"></div>
        <div class="form-group"><label for="servicio">Servicio</label>
          <select id="servicio" name="servicio"><option value="">Seleccionar servicio...</option>${SERVICIOS.map((s) => `<option${s === pre ? " selected" : ""}>${esc(s)}</option>`).join("")}</select></div>
      </div>
      <div class="form-group"><label for="tengo">¿Qué tienes para partir?</label>
        <select id="tengo" name="tengo">${(pre === "Diseño gráfico" || pre === "Impresión digital"
          ? ["Tengo mi logo o diseño listo", "Tengo referencias o bocetos", "Solo tengo la idea"]
          : ["Tengo la pieza física", "Tengo fotos de referencia", "Tengo un archivo 3D o de diseño", "Solo tengo la idea"]).map((o) => `<option>${o}</option>`).join("")}</select></div>
      <div class="form-group"><label for="mensaje">Mensaje</label><textarea id="mensaje" name="mensaje" placeholder="Cuéntanos sobre tu proyecto..."></textarea></div>
      <button type="submit" class="btn-submit">${WA}Enviar por WhatsApp →</button>
      <p class="form-hint">¿Varios productos? <a href="/cotizar/">Arma tu cotización completa →</a></p>
    </form>`;

const contactoInfo = (sitio, texto) => `<div class="contact-info fade-up">
      <h3>Trabajemos juntos</h3>
      <p>${texto}</p>
      <div class="contact-links">
        <a href="https://www.instagram.com/${esc(sitio.instagram)}/" class="contact-link" ${ext}>${ICONO_CONTACTO.ig}@${esc(sitio.instagram)}</a>
        <a href="${waLink(sitio)}" class="contact-link" ${ext}>${ICONO_CONTACTO.wa}WhatsApp ${esc(sitio.whatsapp_visible)}<span class="mini copy" data-copy="+${esc(sitio.whatsapp)}" role="button" tabindex="0">Copiar</span></a>
        <a href="${mapa(sitio)}" class="contact-link" ${ext}>${ICONO_CONTACTO.pin}${esc(sitio.direccion)}, ${esc(sitio.comuna)}</a>
        <span class="contact-link">${ICONO_CONTACTO.envio}${esc(entrega(sitio))}</span>
      </div>
    </div>`;

const ldLista = (sitio, lista) => ({
  "@context": "https://schema.org", "@type": "ItemList",
  itemListElement: lista.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: sitio.url.replace(/\/$/, "") + (p.url || urlProducto(p)), name: p.titulo })),
});

const portafolioDe = (portafolio, cat, label) => {
  const lista = portafolio.filter((w) => w.categoria === cat);
  return lista.length ? `<section>
  ${cabecera(label, "Salido del", "taller", "Trabajos reales que hicimos para nuestros clientes.")}
  <div class="portfolio-grid tres">${lista.map(tarjetaPortafolio).join("")}</div>
</section>` : "";
};

// ---------- Impresión 3D ----------
export function paginaImpresion3D({ sitio, productos, portafolio, posts = [] }) {
  const g = GRUPOS[0];
  const items = [["Inicio", "/"], [g.nombre, null]];
  const lista = productos.filter((p) => p.categoria === g.nombre);
  const de = (n) => lista.filter((p) => p.seccion === n);
  const autos = de("Repuestos para autos"), prods = de("Productos"), medida = de("Hecho a medida");
  // filtros y buscador solo cuando hay suficientes productos para que sirvan
  const subs = SUBCATEGORIAS_3D.filter((t) => prods.some((p) => p.subcategoria === t));
  const conFiltros = prods.length >= 6 && subs.length >= 2;
  const conBuscador = prods.length >= 8;
  const conStock = prods.some((p) => disponibilidad(p)?.cls === "ok") && prods.some((p) => disponibilidad(p)?.cls !== "ok");
  const marca = medida.filter((p) => p.subcategoria === "Letreros y emblemas");
  const proyecto = medida.filter((p) => p.subcategoria !== "Letreros y emblemas");
  const port = portafolio.filter((w) => w.categoria === g.nombre);
  const secciones = [
    ["Piezas para autos", "auto-a-medida", "01"],
    ...(prods.length ? [["Productos", "productos", "02"]] : []),
    ...(medida.length ? [["Hecho a medida", "a-medida", prods.length ? "03" : "02"]] : []),
    ["Materiales", "materiales", ""],
    ...(port.length ? [["Trabajos", "trabajos", ""]] : []),
  ];
  const grupoMedida = (titulo, desc, arr) => arr.length ? `<div class="sub-bloque">
    <div class="sub-head"><h3>${esc(titulo)}</h3><p>${esc(desc)}</p></div>
    <div class="catalog-panel active">${arr.map((p) => tarjetaProducto(sitio, p)).join("")}</div>
  </div>` : "";
  const cuerpo = `
${heroInterior(items, "// impresión 3d", "Impresión", "3D",
    `Piezas plásticas para autos fabricadas a medida, productos en el color que elijas y piezas hechas a medida para toda ${esc(zona(sitio))}, desde ${esc(sitio.comuna)}. Todo impreso capa por capa y cotizado por WhatsApp.`,
    `<div class="hero-actions" style="margin-top:2.5rem"><a class="btn-primary" href="#auto-a-medida">Repuesto para mi auto</a><a class="btn-line" href="#${prods.length ? "productos" : "a-medida"}">Ver productos</a></div>`, OPC.banners["3d"])}
<div class="subnav" role="navigation" aria-label="Secciones de Impresión 3D">
  <div class="subnav-in">${secciones.map(([t, id, n]) => `<a href="#${id}" data-subnav="${id}">${n ? `<span>${n}</span>` : ""}${esc(t)}</a>`).join("")}<a href="/impresion-3d/laboratorio/">Laboratorio →</a></div>
</div>
${bloqueAuto(sitio, false, autos)}
${prods.length ? `<section id="productos" class="section-alt">
  ${cabecera(`// 02 — productos`, "Elige tu", "color", "Productos listos para pedir. Los que dicen “Disponible” están en stock; el resto lo fabricamos a pedido en el color que elijas.")}
  ${conFiltros || conBuscador || conStock ? `<div class="tienda-bar fade-up">
    ${conFiltros ? `<div class="filter-row chips" role="group" aria-label="Filtrar por tipo de producto">
      <button class="filter-btn active" type="button" data-sub="" aria-pressed="true">Todo <span class="n">${prods.length}</span></button>
      ${subs.map((t) => `<button class="filter-btn" type="button" data-sub="${esc(slug(t))}" aria-pressed="false">${esc(t)} <span class="n">${prods.filter((p) => p.subcategoria === t).length}</span></button>`).join("")}
    </div>` : ""}
    ${conBuscador || conStock ? `<div class="tienda-tools">
      ${conBuscador ? `<div class="form-group tienda-search"><label for="buscar3d">Buscar</label><input id="buscar3d" type="search" placeholder="Lámpara, llavero, fidget..." data-buscar autocomplete="off"></div>` : "<span></span>"}
      ${conStock ? `<label class="choice solo-stock"><input type="checkbox" data-solo-stock>Solo en stock</label>` : ""}
    </div>` : ""}
  </div>` : ""}
  <div class="catalog-panel active" data-tienda>${prods.map((p) => tarjetaProducto(sitio, p)).join("")}</div>
  <p class="cz-vacio tienda-vacio" data-tienda-vacio hidden>No encontramos productos con ese filtro. <a href="#a-medida">Revisa lo que hacemos a medida</a> o escríbenos.</p>
</section>` : ""}
${medida.length ? `<section id="a-medida"${prods.length ? "" : ' class="section-alt"'}>
  ${cabecera(`// ${prods.length ? "03" : "02"} — hecho a medida`, "Hecho", "a medida", "Lo diseñamos y fabricamos para ti. Primero cotizamos el diseño y, con el diseño listo, la impresión.")}
  ${grupoMedida("Para tu marca o institución", "Letreros, emblemas y escudos con tu logo en relieve.", marca)}
  ${grupoMedida("Para tu proyecto", "Modelado, prototipos, figuras y repuestos para el hogar.", proyecto)}
</section>` : ""}
<section id="materiales" class="section-alt">
  ${cabecera("// 12 materiales", "Materiales de", "impresión 3D", "Imprimimos en PLA, PETG, ABS, ASA y TPU, con versiones + y con fibra de carbono. Te recomendamos el filamento según si la pieza recibe calor, sol o esfuerzo, o si tiene que doblarse.")}
  <div class="services-grid materiales-grid">
    ${MATERIALES.map((m) => `<article class="service-card fade-up"><div class="service-num">${esc(m.familia)}</div><h3 class="service-name">${esc(m.uso)}</h3><p class="service-desc">${esc(m.desc)}</p><p class="mat-variantes">${m.variantes.map((v) => `<span>${esc(v)}</span>`).join("")}</p></article>`).join("")}
  </div>
  <div class="mat-extra">
    <div class="mat-col fade-up">
      <h3 class="mat-h">Versiones + y con fibra de carbono</h3>
      <p>Las versiones <b>+</b> (PLA+, PETG+, ABS+ y ASA+) son fórmulas mejoradas, más tenaces y con mejor unión entre capas. Las usamos cuando la pieza necesita un poco más de resistencia sin cambiar de familia.</p>
      <p>Las versiones <b>CF</b> (PLA CF, PETG CF y ABS CF) llevan fibra de carbono. Son más rígidas, se deforman menos y tienen un acabado mate que disimula las capas. Son ideales para piezas técnicas, soportes y repuestos que no se pueden doblar.</p>
    </div>
    <div class="mat-col fade-up">
      <h3 class="mat-h">¿Qué material elijo?</h3>
      <ol class="mat-regla">
        <li><b>Decorativa, regalo o prototipo:</b> PLA.</li>
        <li><b>Tiene que aguantar esfuerzo o humedad:</b> PETG.</li>
        <li><b>Va a recibir calor:</b> ABS.</li>
        <li><b>Va al sol o al aire libre:</b> ASA.</li>
        <li><b>Tiene que doblarse o amortiguar:</b> TPU.</li>
        <li><b>Además tiene que ser más rígida:</b> la versión CF de su familia.</li>
      </ol>
    </div>
  </div>
  <div class="mat-tabla fade-up">
    <table>
      <caption class="sr-only">Comparación de materiales de impresión 3D</caption>
      <thead><tr><th scope="col">Material</th><th scope="col">Resistencia al calor</th><th scope="col">Resistencia al sol</th><th scope="col">Flexibilidad</th><th scope="col">Ideal para</th></tr></thead>
      <tbody>${MATERIALES.map((m) => `<tr><th scope="row">${esc(m.familia)}</th><td>${esc(m.calor)}</td><td>${esc(m.sol)}</td><td>${esc(m.flex)}</td><td>${esc(m.ideal)}</td></tr>`).join("")}</tbody>
    </table>
  </div>
  <h3 class="mat-h fade-up" style="margin-top:4rem">Preguntas sobre materiales</h3>
  <div class="faq-list">${PREGUNTAS_MATERIALES.map((q) => `<details class="faq-item"><summary>${esc(q.pregunta)}</summary><p>${conEnlaces(q.respuesta)}</p></details>`).join("")}</div>
</section>
${port.length ? `<section id="trabajos">
  ${cabecera("// trabajos 3d", "Salido del", "taller", "Trabajos reales que hicimos para nuestros clientes.")}
  <div class="portfolio-grid tres">${port.map(tarjetaPortafolio).join("")}</div>
</section>` : ""}
<section class="section-alt">
  ${cabecera("// ¿algo distinto?", "¿No está", "lo que buscas?", "Lo diseñamos desde cero. Cuéntanos tu idea y te enviamos una propuesta.")}
  <div class="hero-actions fade-up"><a class="btn-primary" href="/cotizar/">Cotizar mi idea</a><a class="btn-wa" href="${waLink(sitio, "Hola GXD Garage, quiero cotizar una impresión 3D.")}" ${ext}>${WA}Escribir por WhatsApp</a></div>
  <p class="fine fade-up" style="margin-top:2rem">¿Estás en la provincia de Talagante o en Melipilla? Mira cómo trabajamos con <a href="/impresion-3d-talagante/">impresión 3D en Talagante y alrededores</a>. ¿Equipas un laboratorio? Revisa nuestras <a href="/impresion-3d/laboratorio/">gradillas de laboratorio impresas en 3D</a>.</p>
</section>`;
  return layout({
    sitio, ruta: g.ruta, actual: g.clave, titulo: "Impresión 3D en la RM: repuestos plásticos y letreros",
    descripcion: `Impresión 3D desde ${sitio.comuna} para toda la RM: repuestos plásticos para autos, emblemas y letreros en 12 materiales, de PLA a ASA. Cotiza por WhatsApp.`,
    jsonld: [ldMigas(sitio, items), ldLista(sitio, lista), ldPreguntas(PREGUNTAS_MATERIALES)], cuerpo,
  });
}

// ---------- Diseño gráfico e Impresión digital ----------
const INFO_GRUPO = {
  "Diseño gráfico": {
    t1: "Diseño", t2: "gráfico",
    desc: "Identidad visual, logotipos, packaging y piezas para redes sociales. Diseño estratégico que conecta tu marca con tu audiencia.",
    seo: "Diseño gráfico en la Región Metropolitana: logos e identidad",
    seoDesc: (s) => `Diseño gráfico en ${zona(s)}, desde ${s.comuna}: logos, identidad visual, tarjetas, packaging y piezas para redes. Cotiza por WhatsApp.`,
    productos: ["Lo que", "diseñamos"],
    pasos: [
      ["Conversamos tu marca", "Qué haces, a quién le vendes y qué referencias te gustan. Si ya tienes logo o colores, partimos de ahí."],
      ["Propuesta y ajustes", "Te mostramos la propuesta y la ajustamos contigo hasta que represente bien a tu marca."],
      ["Archivos listos para usar", "Te entregamos los archivos para redes y para imprimir. Si quieres, también los imprimimos: stickers, tarjetas o letreros 3D."],
    ],
    cruce: { t: "Tu marca, también impresa", d: "Llevamos tu diseño a stickers, vinilos y banners, o a un letrero o emblema en 3D.", links: [["/impresion-digital/", "Impresión digital"], ["/impresion-3d/letrero-3d/", "Letreros 3D"]] },
    contacto: "Cuéntanos sobre tu marca o tu proyecto. Te respondemos por WhatsApp con una propuesta y el valor del diseño.",
  },
  "Impresión digital": {
    t1: "Impresión", t2: "digital",
    desc: "Etiquetas, stickers, vinilos, banners, pendones, tarjetas de presentación, flyers y documentos, con diseño si lo necesitas. Imprimimos en nuestro taller y enviamos a toda la Región Metropolitana y a regiones.",
    seo: "Impresión digital: etiquetas, stickers, vinilos y pendones",
    seoDesc: (s) => `Imprenta digital: etiquetas sin mínimo, stickers, vinilos, pendones, tarjetas, flyers y fotocopias, con diseño si lo necesitas. Envíos a la RM y regiones.`,
    imprenta: true,
    bloque: (s) => bloqueEtiquetas(s),
    productos: ["Lo que", "imprimimos"],
    pasos: [
      ["Envíanos tu diseño o tu idea", "Si ya tienes el archivo, lo revisamos. Si no, lo diseñamos: primero cotizamos el diseño."],
      ["Cotizamos medida y cantidad", "El valor depende del tamaño, el material y la cantidad. Te lo confirmamos antes de imprimir."],
      ["Imprimimos y entregamos", "Te avisamos cuando esté listo y te lo enviamos, a la RM o a regiones, o lo retiras en el taller."],
    ],
    cruce: { t: "¿Aún no tienes diseño?", d: "Creamos tu logo y tus piezas gráficas, y las dejamos listas para imprimir.", links: [["/diseno-grafico/", "Diseño gráfico"], ["/cotizar/", "Cotizar"]] },
    contacto: "Cuéntanos qué necesitas imprimir, la medida aproximada y la cantidad. Te respondemos por WhatsApp.",
  },
};

export function paginaGrupo({ sitio, g, productos, portafolio }) {
  const info = INFO_GRUPO[g.nombre];
  const items = [["Inicio", "/"], [g.nombre, null]];
  const lista = productos.filter((p) => p.categoria === g.nombre);
  const cuerpo = `
${heroInterior(items, info.label || `// ${g.nombre.toLowerCase()}`, info.t1, info.t2, esc(info.desc),
    `<div class="hero-actions" style="margin-top:2.5rem">${info.bloque ? `<a class="btn-primary" href="#etiquetas">Cotizar etiquetas</a><a class="btn-line" href="#productos">Ver servicios</a>` : `<a class="btn-primary" href="#contacto">Cotizar mi proyecto</a><a class="btn-wa" href="${waLink(sitio, `Hola GXD Garage, quiero cotizar ${g.nombre.toLowerCase()}.`)}" ${ext}>${WA}WhatsApp</a>`}</div>`, OPC.banners[g.clave])}
${info.imprenta ? imprentaEnCorto(sitio, productos) : ""}
${info.bloque ? info.bloque(sitio) : ""}
${lista.length ? `<section id="productos" class="section-alt">
  ${cabecera("// servicios", info.productos[0], info.productos[1], "Todo se hace a pedido. Elige lo que necesitas y te respondemos con una propuesta.")}
  <div class="catalog-panel active">${lista.map((p) => tarjetaProducto(sitio, p)).join("")}</div>
</section>` : ""}
<section id="proceso">
  ${cabecera("// cómo trabajamos", "Paso", "a paso")}
  <div class="services-grid process-grid">${info.pasos.map(([t, d], i) => `
    <article class="service-card fade-up"><div class="service-num">0${i + 1}</div><h3 class="service-name">${esc(t)}</h3><p class="service-desc">${esc(d)}</p></article>`).join("")}
  </div>
</section>
${portafolioDe(portafolio, g.nombre, `// trabajos de ${g.nombre.toLowerCase()}`)}
${info.imprenta ? bloquePreguntas(preguntasImprenta(sitio)) : ""}
<section class="strip-sec section-alt">
  <div class="auto-strip fade-up">
    <div class="auto-strip-txt"><p class="section-label">// también hacemos</p><h2 class="section-title">${esc(info.cruce.t)}</h2><p>${esc(info.cruce.d)}</p></div>
    <div class="hero-actions">${info.cruce.links.map(([h, t], i) => `<a class="${i ? "mini" : "btn-primary"}" href="${h}">${esc(t)}${i ? " →" : ""}</a>`).join("")}</div>
  </div>
</section>
<section id="contacto">
  ${cabecera("// hablemos", "¿Tienes un", "proyecto?", "Cotizamos sin compromiso. Te respondemos por WhatsApp.")}
  <div class="contact-layout">
    ${contactoInfo(sitio, esc(info.contacto))}
    ${formContacto(sitio, g.nombre)}
  </div>
</section>`;
  return layout({
    sitio, ruta: g.ruta, actual: g.clave, titulo: info.seo, descripcion: info.seoDesc(sitio),
    jsonld: [ldMigas(sitio, items), ...(lista.length ? [ldLista(sitio, lista)] : []), ...(info.imprenta ? [ldNegocio(sitio), ldPreguntas(preguntasImprenta(sitio))] : [])], cuerpo,
  });
}

// ---------- catálogo completo ----------
export function paginaCatalogo({ sitio, productos }) {
  const items = [["Inicio", "/"], ["Catálogo", null]];
  const grupos = GRUPOS.filter((g) => productos.some((p) => p.categoria === g.nombre));
  const cuerpo = `
${heroInterior(items, "// catálogo completo", "Todo lo", "que hacemos", `Impresión 3D, diseño gráfico e impresión digital para toda ${esc(zona(sitio))}, en una sola página. Agrega lo que te interese a tu cotización o escríbenos directo por WhatsApp.`)}
<section>
  <div class="filter-row" role="navigation" aria-label="Líneas de servicio">
    ${grupos.map((g) => `<a class="filter-btn" href="#${g.id}">${esc(g.nombre)}</a>`).join("")}
  </div>
  ${grupos.map((g, i) => {
    const lista = productos.filter((p) => p.categoria === g.nombre);
    return `<div id="${g.id}" style="scroll-margin-top:110px;${i ? "margin-top:6rem" : ""}">
    <div class="grupo-head"><h2 class="section-label">// 0${i + 1} — ${esc(g.nombre.toLowerCase())}</h2><a class="service-arrow" href="${g.ruta}">Ir a ${esc(g.nombre)} →</a></div>
    <div class="catalog-panel active" style="margin-top:1.5rem">${lista.map((p) => tarjetaProducto(sitio, p)).join("")}</div>
  </div>`;
  }).join("")}
</section>
<section class="section-alt">
  ${cabecera("// a medida", "¿No encuentras", "lo que buscas?", "Lo diseñamos desde cero. Cuéntanos tu idea y te enviamos una propuesta.")}
  <div class="hero-actions fade-up"><a class="btn-primary" href="/cotizar/">Cotizar mi idea</a><a class="btn-wa" href="${waLink(sitio, "Hola GXD Garage, busco algo que no está en el catálogo.")}" ${ext}>${WA}Escribir por WhatsApp</a></div>
</section>`;
  return layout({
    sitio, ruta: "/catalogo/", actual: "catalogo", titulo: "Catálogo de impresión 3D, diseño e impresión digital",
    descripcion: `Catálogo de ${sitio.nombre}: repuestos a medida, impresión 3D, logos, etiquetas, stickers y llaveros NFC para ${zona(sitio)}, desde ${sitio.comuna}.`,
    jsonld: [ldMigas(sitio, items), ldLista(sitio, productos)], cuerpo,
  });
}

// ---------- ficha de producto ----------
const mensajeProducto = (p, url, { color = "", cant = 1, of = null, stock = false } = {}) => {
  const l = [of ? `Hola GXD Garage, quiero la oferta: *${p.titulo}* (${of.texto}, ${of.ahora})` : `Hola GXD Garage, quiero ${stock ? "pedir" : "cotizar"}: *${p.titulo}*`];
  if (color) l.push(`• Color: ${color}`);
  l.push(`• Cantidad: ${cant}`);
  l.push(url, "", "Detalles:");
  return l.join("\n");
};

// precio por mayor (desde N unidades) en piezas no personalizadas
const minMayor = (sitio) => Math.max(2, parseInt(sitio.mayor_minimo, 10) || 12);
const bloqueMayor = (sitio, p) => {
  if (!p.por_mayor) return "";
  const n = minMayor(sitio);
  const msg = `Hola GXD Garage, quiero cotizar por mayor (${n} o más unidades): *${p.titulo}*\n\n• Cantidad:\n• Color:`;
  return `<div class="mayor-box"><span class="product-cat">Precio por mayor</span>
        <p>${p.precio_mayor > 0 ? `Desde ${n} unidades: <b>${esc(pesos(p.precio_mayor))}</b> c/u.` : `Comprando ${n} unidades o más tienes precio por mayor.`} <a href="${waLink(sitio, msg)}" ${ext}>Cotizar por mayor →</a></p>
      </div>`;
};

export function paginaProducto({ sitio, p, relacionados, casos = [] }) {
  const g = grupo(p.categoria);
  const es3D = g.clave === "3d";
  const sec = es3D ? seccion3D(p.seccion) : null;
  const items = [["Inicio", "/"], [g.nombre, g.ruta], ...(sec ? [[sec.etiqueta || sec.nombre, `${g.ruta}#${sec.id}`]] : []), [p.titulo, null]];
  const base = sitio.url.replace(/\/$/, "");
  const abs = (u) => (u.startsWith("http") ? u : base + u);
  const url = base + urlProducto(p);
  const ref = precioTexto(p);
  const of = ofertaDe(p);
  const disp = disponibilidad(p);
  const enStock = disp?.cls === "ok";
  const agotado = disp?.agotado === true;
  const colores = p.colores || [];
  // Productos físicos con precio visible van como Product (Google puede mostrar el precio en los resultados);
  // el diseño y el modelado van como Service. Los hechos a pedido se marcan como "MadeToOrder".
  const esServicio = g.clave === "diseno" || /modelado/i.test(p.slug);
  const disponibilidadLD = agotado ? "https://schema.org/OutOfStock" : p.tipo_venta === "En stock" ? "https://schema.org/InStock" : "https://schema.org/MadeToOrder";
  const vendedor = { "@type": "LocalBusiness", "@id": base + "/#negocio", name: sitio.nombre };
  const offers = of
    ? { "@type": "Offer", priceCurrency: "CLP", price: p.precio_oferta, url, availability: disponibilidadLD, seller: vendedor, ...(of.hasta ? { priceValidUntil: of.hasta } : {}) }
    : ref && p.precio > 0
      ? p.precio_desde
        ? { "@type": "AggregateOffer", priceCurrency: "CLP", lowPrice: p.precio, offerCount: 1, url, availability: disponibilidadLD, seller: vendedor }
        : { "@type": "Offer", priceCurrency: "CLP", price: p.precio, url, availability: disponibilidadLD, seller: vendedor }
      : null;
  if (offers && !esServicio) offers.hasMerchantReturnPolicy = politicaDevolucion(p.tipo_venta === "En stock" || p.catalogo);
  const ldServ = {
    "@context": "https://schema.org", "@type": esServicio ? "Service" : "Product",
    name: p.titulo, description: p.resumen, url,
    ...(!esServicio ? { sku: p.slug, category: p.subcategoria || g.nombre, ...(colores.length || p.color_fijo ? { color: p.color_fijo || colores.join(", ") } : {}), brand: { "@type": "Brand", name: sitio.nombre } }
      : { serviceType: g.nombre, provider: { "@type": "LocalBusiness", "@id": base + "/#negocio", name: sitio.nombre, telephone: "+" + sitio.whatsapp,
        address: { "@type": "PostalAddress", streetAddress: sitio.direccion, addressLocality: sitio.comuna, addressRegion: sitio.region, addressCountry: "CL" } },
        areaServed: [{ "@type": "City", name: sitio.comuna }, { "@type": "AdministrativeArea", name: sitio.region }] }),
    ...(p.imagenes.length ? { image: p.imagenes.map(abs) } : {}),
    ...(offers ? { offers } : {}),
  };
  const esRef = (i) => (p.fotos_referenciales || []).includes(p.imagenes[i]) || (p.imagen_referencial && i === 0);
  const galeria = p.imagenes.length
    ? `<div class="gallery-main"><img id="foto" ${foto(p.imagenes[0], "(max-width: 900px) 100vw, 55vw")} alt="${esc(p.imagen_alt || p.titulo)}" decoding="async">${p.imagenes.some((_, i) => esRef(i)) ? `<span class="img-ref" id="foto-ref"${esRef(0) ? "" : " hidden"}>Imagen referencial</span>` : ""}</div>
       ${p.imagenes.length > 1 ? `<div class="thumbs">${p.imagenes.map((src, i) => `<button class="thumb" type="button" data-src="${esc(src)}" data-srcset="${esc(srcsetDe(src))}" data-alt="${esc(i === 0 ? p.imagen_alt || p.titulo : `${p.titulo}, foto ${i + 1}${esRef(i) ? ", imagen referencial" : ""}`)}"${esRef(i) ? " data-ref" : ""} aria-label="Ver foto ${i + 1}${esRef(i) ? ", imagen referencial" : ""}" aria-current="${i === 0}"><img ${foto(src, "120px")} alt="" loading="lazy" decoding="async"></button>`).join("")}</div>` : ""}`
    : `<div class="gallery-main ph-grande">${marcador(g, p.subcategoria || p.etiqueta)}</div>`;
  const selector = colores.length ? `<fieldset class="color-pick">
        <legend>Color: <b data-color-nombre>${esc(colores[0])}</b>${colores.length > 1 ? ` <span>· ${colores.length} disponibles</span>` : ""}</legend>
        <div class="sw-pick">${colores.map((c, i) => `<label class="swp" title="${esc(c)}"><input type="radio" name="color" value="${esc(c)}"${i === 0 ? " checked" : ""}><span class="swp-c" style="background:${COLORES[c] || "#555"}"></span><span class="sr-only">${esc(c)}</span></label>`).join("")}</div>
      </fieldset>` : "";
  const ruta = urlProducto(p);
  const waMsg = agotado ? `Hola GXD Garage, quiero que me avisen cuando vuelva a haber stock de: *${p.titulo}*${colores.length ? `\n• Color: ${colores[0]}` : ""}\n${url}`
    : mensajeProducto(p, url, { color: colores[0] || "", of, stock: enStock });
  const cuerpo = `
<header class="page-hero" style="padding-bottom:2rem">${migas(items)}</header>
<section style="padding-top:4rem">
  <div class="prod-detail">
    <div class="fade-up">${galeria}</div>
    <div class="prod-info" data-producto data-titulo="${esc(p.titulo)}" data-url="${esc(url)}" data-oferta="${of ? esc(`${of.texto}, ${of.ahora}`) : ""}" data-modo="${agotado ? "avisar" : enStock ? "pedir" : "cotizar"}">
      <span class="product-cat">${esc(g.nombre)}${p.subcategoria || p.etiqueta ? ` · ${esc(p.subcategoria || p.etiqueta)}` : ""}</span>
      <h1 class="section-title">${esc(p.titulo)}</h1>
      ${disp ? `<p class="estado ${disp.cls}"><span class="dot"></span>${esc(disp.txt)}${disp.cls === "pedido" && colores.length ? " · lo fabricamos en el color que elijas" : ""}</p>` : ""}
      ${p.resumen ? `<p class="lead">${esc(p.resumen)}</p>` : ""}
      ${p.compatibilidad?.length ? `<div class="compat-box"><span class="product-cat">Compatible con</span><ul>${p.compatibilidad.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></div>` : ""}
      ${of ? `<div class="offer-box solo-oferta"${of.hasta ? ` data-oferta-hasta="${of.hasta}"` : ""}>
        <span class="badge-oferta">${esc(of.texto)}</span>
        <p class="ref-price">${of.antes ? `<s>${esc(of.antes)}</s>` : ""}${esc(of.ahora)}</p>
        ${of.detalle ? `<p class="lead">${esc(of.detalle)}</p>` : ""}
        ${of.hastaLarga ? `<p class="fine">Válida hasta el ${esc(of.hastaLarga)}.</p>` : ""}
      </div>` : ""}
      ${ref ? `<p class="ref-price${of ? " solo-normal" : ""}"><small>${enStock || agotado || p.precio_fijo ? "Precio" : "Valor de referencia"}</small>${esc(ref)}</p>` : ""}
      ${!ref && p.precio_ejemplo ? `<p class="ref-price"><small>Valor de referencia · ${esc(p.precio_ejemplo.pieza)}</small>${esc(pesos(p.precio_ejemplo.valor))}</p>${p.precio_ejemplo.color ? `<p class="color-fijo"><span class="product-cat">Color</span> ${esc(p.precio_ejemplo.color)}</p>` : ""}` : ""}
      ${p.color_fijo ? `<p class="color-fijo"><span class="product-cat">Color</span> ${esc(p.color_fijo)}</p>` : ""}
      ${bloqueMayor(sitio, p)}
      ${selector}
      <div class="quote-box">
        ${agotado ? `<p class="agotado-txt">Por ahora no nos queda stock. Te avisamos cuando vuelva, o lo fabricamos a pedido.</p>`
          : `<div class="form-group"><label for="cant">Cantidad</label><input id="cant" type="number" min="1" max="${enStock ? p.stock : 9999}" value="1" inputmode="numeric"></div>
        <button class="btn-primary" type="button" data-add data-slug="${esc(p.slug)}" data-titulo="${esc(p.titulo)}" data-url="${esc(ruta.slice(1))}">Agregar a mi cotización</button>`}
      </div>
      <p class="added" data-added hidden>Agregado a tu cotización. <a href="/cotizar/">Ver mi cotización →</a></p>
      <a class="btn-wa" style="align-self:flex-start" data-wa-producto href="${waLink(sitio, waMsg)}" ${ext}>${WA}${agotado ? "Avísame cuando vuelva" : of ? "Pedir esta oferta por WhatsApp" : enStock ? "Pedir por WhatsApp" : "Cotizar directo por WhatsApp"}</a>
      ${p.detalles.length ? `<ul class="spec-list">${p.detalles.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>` : ""}
      <p class="entrega-linea">${ICONO_CONTACTO.envio}<span>${esc(entrega(sitio))}</span></p>
      <p class="fine">${enStock || agotado ? "Coordinamos el pago y el envío o retiro por WhatsApp. Los colores pueden variar levemente con respecto a la foto."
        : p.precio_fijo ? "Se fabrica a pedido. Te confirmamos el plazo y el envío por WhatsApp." : "Cada pieza se fabrica a pedido. El valor depende de la complejidad del diseño, el tamaño, el material y la cantidad, y te lo confirmamos en la cotización."}</p>
    </div>
  </div>
  ${p.html.trim() ? `<div class="prose fade-up" style="margin-top:6rem">${p.html}</div>` : ""}
</section>
${casos.length ? `<section>
  ${cabecera("// casos reales", "Así quedó en", "trabajos reales", "Encargos que hicimos para nuestros clientes con este producto.")}
  <div class="portfolio-grid tres">${casos.map(tarjetaPortafolio).join("")}</div>
</section>` : ""}
${p.preguntas.length ? bloquePreguntas(p.preguntas) : ""}
${es3D ? bloqueAuto(sitio, true) : ""}
${relacionados.length ? `<section class="section-alt">
  ${cabecera("// también te puede servir", "Más de", esc(g.nombre))}
  <div class="catalog-panel active">${relacionados.map((r) => tarjetaProducto(sitio, r)).join("")}</div>
  <div class="catalog-more"><a href="${g.ruta}" class="btn-primary">Ver todo ${esc(g.nombre)}</a></div>
</section>` : ""}`;
  return layout({
    sitio, ruta, actual: g.clave, titulo: p.seo_titulo || p.titulo,
    descripcion: p.seo_descripcion || p.resumen || `${p.titulo} hecho a pedido por ${sitio.nombre} para ${zona(sitio)}, desde ${sitio.comuna}. Cotiza por WhatsApp.`,
    imagen: p.imagenes[0], jsonld: [ldMigas(sitio, items), ldServ, ...(p.preguntas.length ? [ldPreguntas(p.preguntas)] : [])], cuerpo,
  });
}

// ---------- preguntas frecuentes ----------
const textoPlano = (t) => String(t).replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*?([^*]+)\*\*?/g, "$1");
const conEnlaces = (t) => esc(t).replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '<a href="$2">$1</a>');
export const ldPreguntas = (qs) => ({
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: qs.map((q) => ({ "@type": "Question", name: q.pregunta, acceptedAnswer: { "@type": "Answer", text: textoPlano(q.respuesta) } })),
});
const bloquePreguntas = (qs, titulo = ["Preguntas", "frecuentes"]) => `<section class="faq-section">
  ${cabecera("// preguntas frecuentes", titulo[0], titulo[1])}
  <div class="faq-list">${qs.map((q) => `<details class="faq-item"><summary>${esc(q.pregunta)}</summary><p>${conEnlaces(q.respuesta)}</p></details>`).join("")}</div>
</section>`;

// ---------- página local: impresión 3D en Talagante y alrededores ----------
export function paginaLocal({ sitio, productos, portafolio }) {
  const items = [["Inicio", "/"], ["Impresión 3D", "/impresion-3d/"], ["Talagante y alrededores", null]];
  const orden = ["repuesto-a-medida", "emblemas-para-autos", "escudos-institucionales", "letrero-3d", "prototipos-y-maquetas", "lampara-3d"];
  const destacados = orden.map((s) => productos.find((p) => p.slug === s)).filter((p) => p && p.imagenes.length);
  const port = portafolio.filter((w) => w.categoria === "Impresión 3D").slice(0, 3);
  const zonas = [
    ["Talagante", `Nuestro taller está aquí. Puedes traer la pieza y retirar tu pedido coordinando antes por WhatsApp.`],
    ["Peñaflor y Padre Hurtado", "Retiro coordinado en el taller de Talagante o envío a domicilio."],
    ["El Monte e Isla de Maipo", "Retiro coordinado en el taller o envío a domicilio."],
    ["Melipilla y Curacaví", "Envío a domicilio o retiro coordinado en Talagante."],
    ["Maipú y el resto de Santiago", "Envío a domicilio en toda la Región Metropolitana."],
    ["Regiones", "Envío por courier. Para repuestos, nos mandas fotos con una regla al lado."],
  ];
  const preguntas = [
    { pregunta: "¿Dónde está el taller de impresión 3D?", respuesta: `En ${sitio.direccion}, ${sitio.comuna}. Atendemos ${sitio.horario.charAt(0).toLowerCase() + sitio.horario.slice(1)}, con retiro coordinado: escríbenos por WhatsApp antes de venir.` },
    { pregunta: "¿Hacen envíos fuera de Talagante?", respuesta: entrega(sitio) },
    { pregunta: "¿Qué se puede imprimir en 3D?", respuesta: "Repuestos plásticos que ya no se venden, emblemas para autos, letreros con tu logo, escudos institucionales, prototipos, maquetas, figuras y lámparas. Si es una pieza plástica y cabe en la impresora, lo más probable es que se pueda hacer." },
    { pregunta: "¿Cuánto cuesta imprimir una pieza en 3D?", respuesta: "Depende de la pieza. Primero cotizamos el diseño, que varía según la complejidad, y con el diseño listo cotizamos la impresión según el material, el tamaño y la cantidad. Algunos productos tienen precio publicado en su ficha." },
    { pregunta: "¿Qué material conviene para mi pieza?", respuesta: "PLA para decoración y piezas de interior, PETG para piezas que soportan esfuerzo o humedad, ABS para piezas que reciben calor, ASA para piezas al sol o al aire libre y TPU para piezas flexibles. Lo explicamos en la [sección de materiales](/impresion-3d/#materiales)." },
    { pregunta: "Se me rompió una pieza, ¿qué hago?", respuesta: "Tráela al taller como sea que esté, aunque esté rota o incompleta. Si no puedes venir, mándanos fotos de frente, de lado y desde arriba, con una regla o una moneda al lado. Más detalles en [cómo pedir un repuesto impreso en 3D](/blog/como-pedir-un-repuesto-impreso-en-3d/)." },
  ];
  const cuerpo = `
${heroInterior(items, "// impresión 3d en talagante", "Impresión 3D", "en Talagante",
    `Taller de impresión 3D en ${esc(sitio.comuna)} para Peñaflor, Padre Hurtado, El Monte, Isla de Maipo, Melipilla y toda la Región Metropolitana. Repuestos que ya no venden, emblemas, letreros, escudos y prototipos, cotizados por WhatsApp.`,
    `<div class="hero-actions" style="margin-top:2.5rem"><a class="btn-wa" href="${waLink(sitio, "Hola GXD Garage, estoy en la zona de Talagante y quiero cotizar una impresión 3D.")}" ${ext}>${WA}Cotizar por WhatsApp</a><a class="btn-line" href="/impresion-3d/">Ver impresión 3D</a></div>`)}
<section>
  ${cabecera("// cerca de ti", "Sin ir", "a Santiago", `Si vives en la provincia de ${esc(sitio.comuna)} o en Melipilla, puedes imprimir una pieza en 3D sin cruzar la ciudad. Traes la pieza al taller, conversamos qué necesitas y coordinamos la entrega.`)}
  <div class="zona-grid fade-up">${zonas.map(([t, d]) => `<div class="zona-item"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join("")}</div>
</section>
${destacados.length ? `<section class="section-alt">
  ${cabecera("// lo que más nos piden", "¿Qué imprimimos", "en el taller?", "Piezas a medida y productos que fabricamos para clientes de la zona y de toda la región.")}
  <div class="catalog-panel active">${destacados.map((p) => tarjetaProducto(sitio, p)).join("")}</div>
  <div class="catalog-more"><a href="/impresion-3d/" class="btn-primary">Ver todo Impresión 3D</a></div>
</section>` : ""}
<section>
  ${cabecera("// cómo funciona", "De la pieza rota", "a la nueva", "El mismo proceso para un repuesto, un emblema o un prototipo.")}
  <div class="services-grid">
    <article class="service-card fade-up"><div class="service-num">01</div><h3 class="service-name">Trae la pieza o una foto</h3><p class="service-desc">La pieza original, aunque esté rota, o fotos con una regla al lado. Si es un logo o una idea, nos mandas lo que tengas.</p></article>
    <article class="service-card fade-up"><div class="service-num">02</div><h3 class="service-name">Cotizamos y diseñamos</h3><p class="service-desc">Primero el diseño, según la complejidad. Con el diseño listo, la impresión según material, tamaño y cantidad.</p></article>
    <article class="service-card fade-up"><div class="service-num">03</div><h3 class="service-name">Imprimimos y entregamos</h3><p class="service-desc">Retiras en el taller de ${esc(sitio.comuna)} coordinando antes, o te lo enviamos a domicilio.</p></article>
  </div>
</section>
${port.length ? `<section class="section-alt">
  ${cabecera("// trabajos", "Salido del", "taller", "Algunos trabajos reales que hicimos en impresión 3D.")}
  <div class="portfolio-grid tres">${port.map(tarjetaPortafolio).join("")}</div>
</section>` : ""}
${bloquePreguntas(preguntas)}
<section class="section-alt">
  ${cabecera("// cotiza", "¿Tienes una pieza", "en mente?", "Escríbenos con una foto y te respondemos con el siguiente paso.")}
  <div class="hero-actions fade-up"><a class="btn-primary" href="/cotizar/">Cotizar mi idea</a><a class="btn-wa" href="${waLink(sitio, "Hola GXD Garage, quiero cotizar una impresión 3D.")}" ${ext}>${WA}Escribir por WhatsApp</a></div>
  <p class="fine fade-up" style="margin-top:2rem">¿Necesitas etiquetas, stickers o un pendón? También somos <a href="/impresion-digital/">imprenta digital</a>.</p>
</section>`;
  return layout({
    sitio, ruta: "/impresion-3d-talagante/", actual: "3d",
    titulo: `Impresión 3D en ${sitio.comuna}, Peñaflor y Melipilla`,
    descripcion: `Taller de impresión 3D en ${sitio.comuna}: repuestos, emblemas, letreros y prototipos para Peñaflor, Padre Hurtado, Isla de Maipo y Melipilla. Cotiza por WhatsApp.`,
    jsonld: [ldMigas(sitio, items), ldNegocio(sitio), ldPreguntas(preguntas)], cuerpo,
  });
}

// ---------- Impresión digital como imprenta en Talagante (contenido SEO de /impresion-digital/) ----------
// Responde a quien busca "imprenta talagante": qué imprimimos, qué no, dónde estamos y cómo cotizar.
const preguntasImprenta = (sitio) => [
  { pregunta: "¿Dónde está la imprenta?", respuesta: `Nuestro taller está en ${sitio.direccion}, ${sitio.comuna}, ${sitio.region}. Atendemos ${sitio.horario.charAt(0).toLowerCase() + sitio.horario.slice(1)}, con retiro coordinado por WhatsApp, y enviamos a toda la Región Metropolitana y a regiones.` },
  { pregunta: "¿Imprimen sin cantidad mínima?", respuesta: "Las etiquetas personalizadas, sí: las imprimimos desde una unidad, así que puedes pedir unas pocas para una prueba, un regalo o un evento. Para los demás productos, cuéntanos la cantidad y te cotizamos." },
  { pregunta: "¿Cuánto cuesta imprimir etiquetas o stickers?", respuesta: "Depende de la medida, el material, la terminación y la cantidad. Si necesitas diseño, primero cotizamos el diseño y, con el diseño aprobado, la impresión. Te confirmamos el valor antes de imprimir." },
  { pregunta: "¿Qué archivo tengo que enviar?", respuesta: "Idealmente un PDF o el archivo original del programa de diseño (Illustrator, por ejemplo). Si es una imagen, que tenga buena resolución. Lo revisamos antes de imprimir para que salga bien. Más detalles en la guía de [etiquetas para vino y cerveza](/blog/etiquetas-personalizadas-para-vino-y-cerveza/)." },
  { pregunta: "¿Pueden diseñar mi etiqueta o mi logo?", respuesta: "Sí. Diseñamos etiquetas, stickers, logos e identidad visual, y los dejamos listos para imprimir. El diseño se cotiza aparte. Ver [diseño gráfico](/diseno-grafico/)." },
  { pregunta: "¿Imprimen tarjetas de presentación y flyers?", respuesta: "Sí. Los diseñamos e imprimimos, o imprimimos el diseño que ya tienes; lo revisamos antes para que salga bien. Ver [tarjetas de presentación](/diseno-grafico/tarjetas-de-presentacion/)." },
  { pregunta: "¿Hacen fotocopias o imprimen documentos?", respuesta: "Sí. También imprimimos documentos y trabajos y hacemos fotocopias. Mándanos el archivo por WhatsApp y coordinamos la impresión y el retiro." },
  { pregunta: "¿Hacen envíos a regiones?", respuesta: entrega(sitio) },
  { pregunta: "¿Emiten factura?", respuesta: "Sí. Indícalo al cotizar y te enviamos el valor neto y con IVA." },
];
const imprentaEnCorto = (sitio, productos) => {
  const enlace = (slug, txt) => { const p = productos.find((x) => x.slug === slug); return p ? `<a href="${urlProducto(p)}">${esc(txt)}</a>` : esc(txt); };
  const guia = [
    ["Etiquetas para vino, cerveza, miel, cosmética o tu emprendimiento", enlace("etiquetas-personalizadas", "Etiquetas personalizadas"), "Papel adhesivo, cortadas a la forma, con laminado mate o brillante. Sin mínimo, desde una unidad."],
    ["Stickers con tu logo para productos, empaques o regalos", enlace("stickers-personalizados", "Stickers personalizados"), "En la forma y el tamaño que necesites."],
    ["Rotular una vitrina, un vehículo de trabajo o una pared", enlace("vinilo-adhesivo", "Vinilo adhesivo"), "Cortado o impreso. Mándanos una foto de la superficie con sus medidas."],
    ["Una feria, un evento o la entrada de tu local", enlace("banners-y-pendones", "Banners y pendones"), "En la medida que necesites, con tu marca."],
    ["Tarjetas de presentación para ti o tu negocio", enlace("tarjetas-de-presentacion", "Tarjetas de presentación"), "Las diseñamos e imprimimos. También en versión digital para compartir por WhatsApp."],
    ["Flyers o volantes para promocionar tu negocio o tu evento", "Flyers y volantes", "Los diseñamos e imprimimos, o imprimimos el diseño que ya tienes."],
    ["Documentos, trabajos o fotocopias", "Impresión de documentos", "Mándanos el archivo por WhatsApp y coordinamos la impresión y el retiro."],
    ["Un letrero con volumen para el mesón o la vitrina", enlace("letrero-3d", "Letrero 3D"), "Tu logo en relieve, impreso en 3D en el mismo taller."],
    ["Todavía no tienes diseño o logo", `<a href="/diseno-grafico/">Diseño gráfico</a>`, "Lo diseñamos y lo dejamos listo para imprimir. El diseño se cotiza aparte."],
  ];
  return `<section id="que-imprimimos">
  ${cabecera("// en corto", "¿Qué", "imprimimos?", `${esc(sitio.nombre)} es una imprenta digital y taller de impresión 3D. Imprimimos etiquetas adhesivas (sin cantidad mínima), stickers, vinilo adhesivo para vitrinas y vehículos, banners y pendones, tarjetas de presentación, flyers, documentos y fotocopias. Si no tienes el diseño, lo hacemos. Imprimimos en nuestro taller de ${esc(sitio.comuna)} y enviamos a toda la Región Metropolitana y a regiones.`)}
  <div class="mat-tabla lab-tabla imp-tabla fade-up">
    <table>
      <caption class="sr-only">Qué producto de impresión conviene para cada necesidad</caption>
      <thead><tr><th scope="col">Lo que necesitas</th><th scope="col">Producto</th><th scope="col">Lo que conviene saber</th></tr></thead>
      <tbody>${guia.map(([n, p, d]) => `<tr><th scope="row">${esc(n)}</th><td>${p}</td><td>${esc(d)}</td></tr>`).join("")}</tbody>
    </table>
  </div>
  <div class="mat-extra">
    <div class="mat-col fade-up">
      <h3 class="mat-h">¿Por qué imprimir con nosotros?</h3>
      <ol class="mat-regla">
        <li><b>Diseño e impresión en un solo lugar:</b> si no tienes el archivo, lo hacemos y lo dejamos listo para imprimir.</li>
        <li><b>Etiquetas sin mínimo:</b> desde una unidad, para probar tu producto antes de pedir más.</li>
        <li><b>Revisamos tu archivo:</b> antes de imprimir, para que los colores y los bordes salgan bien.</li>
        <li><b>Envíos a la RM y regiones:</b> o retiro coordinado en el taller.</li>
      </ol>
    </div>
    <div class="mat-col fade-up">
      <h3 class="mat-h">¿Y si necesito algo con volumen?</h3>
      <p>Letreros con tu logo en relieve, emblemas, escudos y piezas a medida los hacemos en el mismo taller con <a href="/impresion-3d/">impresión 3D</a>. Puedes cotizar todo junto: las etiquetas, las tarjetas y el letrero de tu marca.</p>
    </div>
  </div>
</section>`;
};

// ---------- línea laboratorio: gradillas y accesorios impresos en 3D ----------
const GUIA_LAB = [
  ["Microtubos tipo Eppendorf (0,2 · 0,6 · 1,5 · 2 mL)", ["03", "06", "05"]],
  ["Microtubos en baño de hielo", ["08"]],
  ["Tubos cónicos tipo Falcon de 15 mL", ["06", "05", "12"]],
  ["Tubos cónicos tipo Falcon de 50 mL", ["04", "05", "06", "13", "01"]],
  ["Tubos tipo Eppendorf de 5 mL", ["10"]],
  ["Tubos de ensayo y material de vidrio (secado)", ["02"]],
  ["Micropipetas", ["11"]],
  ["Hojas de bisturí N°4", ["07"]],
  ["Abrir microtubos sin tocar la tapa", ["09"]],
];
const clp = (n) => "$" + Number(n).toLocaleString("es-CL").replace(/,/g, ".");
export function paginaLaboratorio({ sitio, lab }) {
  const ruta = "/impresion-3d/laboratorio/";
  const base = sitio.url.replace(/\/$/, "");
  const items = [["Inicio", "/"], ["Impresión 3D", "/impresion-3d/"], ["Laboratorio", null]];
  const prods = lab.productos;
  const precios = lab.mostrar_precios !== false;
  const msgBase = "Hola GXD Garage, vengo del catálogo de laboratorio y quiero cotizar";
  const desde = (x) => Math.min(...x.precios.map((q) => q.con_iva));
  const grupos = [...new Set(prods.map((x) => x.grupo))];
  const tarjeta = (x) => `<article class="product-card lab-card fade-up" id="ref-${x.ref}" data-sub="${esc(slug(x.grupo))}" data-q="${esc([x.ref, x.nombre, x.grupo, x.para, x.descripcion].join(" ").toLowerCase())}">
  <div class="product-img lab-img"><img ${foto(x.imagen, "(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 33vw")} alt="Render de referencia: ${esc(x.nombre)}, impresión 3D para ${esc(x.para)}" loading="lazy" decoding="async"><span class="lab-ref">REF ${x.ref}</span></div>
  <div class="product-body">
    <span class="product-cat">${esc(x.grupo)} · REF ${x.ref}</span>
    <h3 class="product-name">${esc(x.nombre)}</h3>
    <p class="product-desc">${esc(x.descripcion)}</p>
    <dl class="lab-spec"><dt>Para</dt><dd>${esc(x.para)}</dd><dt>Medidas</dt><dd>${esc(x.medidas)}</dd><dt>Incluye</dt><dd>${esc(x.incluye)}</dd><dt>Material</dt><dd>${esc(x.material)}</dd></dl>
    <p class="lab-nota">Imagen de referencia · color a elección</p>
  </div>
  <div class="product-footer">
    ${precios ? `<span class="product-price">${clp(desde(x))}<small> c/IVA</small></span>` : `<span class="product-price cot">A cotizar</span>`}
    <a class="btn-wa-product" href="${waLink(sitio, `${msgBase}: *REF ${x.ref} ${x.nombre}*\n\nCantidad:\nMaterial (PLA o PETG):`)}" ${ext}>${WA}Pedir</a>
  </div>
</article>`;
  const rango = (f) => { const v = prods.filter(f).map(desde); return v.length ? [Math.min(...v), Math.max(...v)] : null; };
  const rG = rango((x) => x.grupo === "Gradillas");
  const preguntas = [
    { pregunta: "¿Dónde comprar gradillas de laboratorio en Santiago?", respuesta: `${sitio.nombre} fabrica gradillas, racks y soportes de laboratorio impresos en 3D en su taller de ${sitio.comuna}, ${sitio.region}. Se cotizan por WhatsApp con la referencia del catálogo. ${entrega(sitio)}` },
    ...(precios && rG ? [{ pregunta: "¿Cuánto cuesta una gradilla de laboratorio impresa en 3D?", respuesta: `En PLA, las gradillas van de ${clp(rG[0])} a ${clp(rG[1])} con IVA, los soportes individuales para tubos cónicos desde ${clp(Math.min(...prods.map(desde)))} y el secador de material de vidrio ${clp(desde(prods.find((x) => x.ref === "02") || prods[0]))}. En PETG cuestan un poco más. Todos los precios, con y sin IVA, están en la [tabla de precios](#precios-lab).` }] : []),
    { pregunta: "¿Sirven para tubos tipo Eppendorf y Falcon de otras marcas?", respuesta: "Están pensadas para microtubos tipo Eppendorf (0,2; 0,6; 1,5 y 2 mL) y tubos cónicos tipo Falcon (15 y 50 mL) de medidas estándar. Si tus tubos son de otra marca con un diámetro distinto, mándanos la medida y te decimos si calzan o la ajustamos." },
    { pregunta: "¿Las gradillas impresas en 3D se pueden autoclavar?", respuesta: "No. Ninguna pieza impresa en FDM soporta el autoclave a 121 °C, y no salen estériles. Como referencia, el PLA se ablanda sobre unos 55 °C, el PETG aguanta uso continuo hasta unos 70 °C y el ABS+ hasta unos 85 °C. Se limpian con agua y detergente suave o con alcohol al 70 %." },
    { pregunta: "¿Qué material conviene para el laboratorio?", respuesta: "PETG para racks que van al hielo, piezas que se lavan seguido y uso intensivo: es más tenaz que el PLA y resiste mejor alcoholes, soluciones acuosas y ácidos y bases diluidos. PLA para gradillas de mesón a temperatura ambiente; es el más económico. ABS+ para herramientas de uso diario, como los abridores de microtubos." },
    { pregunta: "¿Puedo comprar con factura?", respuesta: "Sí. El catálogo muestra cada precio con IVA y neto (sin IVA), para que puedas cotizar con factura. Indícalo al escribirnos." },
    { pregunta: "¿De qué colores las hacen?", respuesta: "Depende del stock de filamento del momento. Al cotizar te decimos qué colores hay. Las imágenes muestran cada pieza en un tono claro solo para que se vean los detalles." },
    { pregunta: "¿Hacen gradillas a medida?", respuesta: "Sí. Si tu tubo, tu equipo o tu mesón necesitan otra medida, mándanos las medidas o una foto y te cotizamos primero el diseño y después la impresión. Ver también [cómo cotizamos](/cotizar/)." },
    { pregunta: "¿Cuánto demoran?", respuesta: "Fabricamos cada pieza a pedido. El plazo se confirma en la cotización, según la cantidad y el material." },
    { pregunta: "¿Hacen envíos?", respuesta: entrega(sitio) },
    { pregunta: "¿Tienen precio por mayor?", respuesta: "Sí. Si necesitas varias unidades del mismo producto o equipar un laboratorio completo, pídenos precio por mayor al cotizar. Los soportes para tubos Falcon tienen además precio por lote de 4, 6 y 8 unidades." },
  ];
  const tabla = `<div class="mat-tabla lab-tabla fade-up">
    <table>
      <caption class="sr-only">Precios de las gradillas y accesorios de laboratorio impresos en 3D</caption>
      <thead><tr><th scope="col">REF</th><th scope="col">Producto</th><th scope="col">Para</th><th scope="col">Medidas aprox.</th><th scope="col">Material base c/IVA</th><th scope="col">PETG c/IVA</th></tr></thead>
      <tbody>${prods.map((x) => { const b = x.precios[0], g = x.precios.find((q) => q.material === "PETG"); return `<tr><th scope="row"><a href="#ref-${x.ref}">${x.ref}</a></th><td>${esc(x.nombre)}</td><td>${esc(x.para)}</td><td>${esc(x.medidas)}</td><td>${clp(b.con_iva)} <span class="lab-neto">${esc(b.material)} · neto ${clp(b.neto)}</span></td><td>${g ? `${clp(g.con_iva)} <span class="lab-neto">neto ${clp(g.neto)}</span>` : "—"}</td></tr>`; }).join("")}</tbody>
    </table>
  </div>
  <p class="fine fade-up" style="margin-top:1.5rem">Precios por unidad en pesos chilenos, vigentes hasta el ${esc(lab.vigencia)} o hasta nuevo aviso. Soportes Falcon (REF 12 y 13) por lote en PLA: 4 u. ${clp(6990)}, 6 u. ${clp(9990)} y 8 u. ${clp(11990)}, con IVA. Medidas aproximadas (±1 mm).</p>`;
  const cuerpo = `
${heroInterior(items, "// línea laboratorio", "Gradillas de laboratorio", "impresas en 3D",
    `Gradillas, racks, soportes y accesorios para tubos Eppendorf y Falcon, impresos en 3D en nuestro taller de ${esc(sitio.comuna)}. 13 productos en PLA o PETG, ${precios ? "con precio con y sin IVA, " : ""}y despacho a toda ${esc(zona(sitio))} y regiones.`,
    `<div class="hero-actions" style="margin-top:2.5rem"><a class="btn-primary" href="${lab.pdf}" download>Descargar catálogo PDF</a><a class="btn-wa" href="${waLink(sitio, msgBase + ".")}" ${ext}>${WA}Cotizar por WhatsApp</a></div>`)}
<section>
  ${cabecera("// en corto", "¿Qué fabricamos", "para tu laboratorio?", `${esc(sitio.nombre)} fabrica en ${esc(sitio.comuna)} gradillas para microtubos (tipo Eppendorf de 0,2 a 2 mL), gradillas para tubos cónicos de centrífuga (tipo Falcon de 15 y 50 mL), racks para baño de hielo, soportes, cajas y herramientas, impresos en 3D en PLA o PETG${precios ? `, desde ${clp(Math.min(...prods.map(desde)))} con IVA` : ""}. Cada pieza se hace a pedido: escríbenos con la referencia (REF) y la cantidad, y te confirmamos color, plazo y total.`)}
  <div class="zona-grid fade-up">
    <div class="zona-item"><h3>13 productos</h3><p>Gradillas, racks para hielo, secador de material de vidrio, soportes, cajas y herramientas.</p></div>
    <div class="zona-item"><h3>PLA o PETG</h3><p>Cada producto en su material base y en PETG, más tenaz y resistente a lavados y frío.</p></div>
    <div class="zona-item"><h3>Con factura</h3><p>Precios con IVA y neto${precios ? "" : " al cotizar"}. Precio por mayor si equipas un laboratorio completo.</p></div>
    <div class="zona-item"><h3>No estériles</h3><p>No son autoclavables ni reemplazan al plástico inyectado de grado laboratorio. Ver <a href="#materiales-lab">materiales</a>.</p></div>
  </div>
</section>
<section id="guia-lab">
  ${cabecera("// guía rápida", "¿Qué gradilla", "necesito?", "Busca tu tubo y mira qué referencias le sirven.")}
  <div class="mat-tabla lab-tabla fade-up">
    <table>
      <caption class="sr-only">Qué gradilla o soporte sirve para cada tipo de tubo</caption>
      <thead><tr><th scope="col">Tu tubo o uso</th><th scope="col">Referencias</th></tr></thead>
      <tbody>${GUIA_LAB.map(([t, refs]) => `<tr><th scope="row">${esc(t)}</th><td>${refs.filter((r) => prods.some((x) => x.ref === r)).map((r) => `<a href="#ref-${r}">REF ${r}</a> ${esc(prods.find((x) => x.ref === r).nombre)}`).join("<br>")}</td></tr>`).join("")}</tbody>
    </table>
  </div>
  <div class="mat-extra">
    <div class="mat-col fade-up">
      <h3 class="mat-h">¿Por qué una gradilla impresa en 3D?</h3>
      <ol class="mat-regla">
        <li><b>Varios formatos en una pieza:</b> microtubos y tubos cónicos juntos, como en la REF 05 y la REF 06.</li>
        <li><b>A la medida:</b> la adaptamos a tu tubo, tu equipo o el espacio de tu mesón.</li>
        <li><b>Por colores:</b> puedes separar procesos o usuarios por color, según el stock del momento.</li>
        <li><b>Hecha en Chile:</b> fabricada en ${esc(sitio.comuna)}, sin esperar una importación.</li>
      </ol>
    </div>
    <div class="mat-col fade-up">
      <h3 class="mat-h">¿Cuándo no conviene?</h3>
      <p>Si la gradilla tiene que ir al autoclave, ser estéril o usarse con solventes orgánicos fuertes, conviene una de polipropileno inyectado de grado laboratorio. Las nuestras son para el mesón, el hielo y el orden del día a día. Lo explicamos en <a href="#materiales-lab">materiales</a>.</p>
      <p class="fine" style="margin-top:1rem">Eppendorf y Falcon son marcas de sus respectivos dueños. Nuestras piezas están pensadas para tubos de esos formatos; no son productos de esas marcas.</p>
    </div>
  </div>
</section>
<section id="productos-lab" class="section-alt">
  ${cabecera("// 13 productos", "Catálogo", "laboratorio", "Imágenes de referencia: cada pieza se imprime en el color que esté disponible al cotizar.")}
  <div class="tienda-bar fade-up">
    <div class="filter-row chips" role="group" aria-label="Filtrar por tipo de producto">
      <button class="filter-btn active" type="button" data-sub="" aria-pressed="true">Todo <span class="n">${prods.length}</span></button>
      ${grupos.map((g) => `<button class="filter-btn" type="button" data-sub="${esc(slug(g))}" aria-pressed="false">${esc(g)} <span class="n">${prods.filter((x) => x.grupo === g).length}</span></button>`).join("")}
    </div>
  </div>
  <div class="catalog-panel active" data-tienda>${prods.map(tarjeta).join("")}</div>
</section>
${precios ? `<section id="precios-lab">
  ${cabecera("// tabla de precios", "Precios", "con y sin IVA", "Los 13 productos en una tabla, por referencia.")}
  ${tabla}
</section>` : ""}
<section id="materiales-lab" class="section-alt">
  ${cabecera("// materiales", "Qué material", "elegir", "Todo se imprime en FDM, capa por capa. Así se comportan en el laboratorio los tres materiales de la línea.")}
  <div class="services-grid">
    <article class="service-card fade-up"><div class="service-num">PLA</div><h3 class="service-name">Base</h3><p class="service-desc">Rígido, con muy buen detalle y el más económico. Se ablanda sobre unos 55 °C: lejos de baños termorregulados y estufas. Ideal para gradillas de mesón a temperatura ambiente.</p></article>
    <article class="service-card fade-up"><div class="service-num">PETG</div><h3 class="service-name">Recomendado</h3><p class="service-desc">Más tenaz y con mejor resistencia química. Uso continuo hasta unos 70 °C y no se vuelve tan frágil en hielo ni con lavados frecuentes. Ideal para racks para hielo y uso intensivo.</p></article>
    <article class="service-card fade-up"><div class="service-num">ABS+</div><h3 class="service-name">Herramientas</h3><p class="service-desc">Tenaz, aguanta golpes y esfuerzo repetido. Uso hasta unos 85 °C. Lo atacan la acetona y otros solventes. Ideal para los abridores de microtubos.</p></article>
  </div>
  <p class="fine fade-up" style="margin-top:2rem"><b>Lo que no hacemos:</b> piezas estériles, autoclavables a 121 °C o para uso con solventes orgánicos fuertes (acetona, cloroformo, diclorometano) sin consultarlo antes. Para otros materiales técnicos, mira los <a href="/impresion-3d/#materiales">materiales de impresión 3D</a>.</p>
</section>
${bloquePreguntas(preguntas)}
<section class="section-alt">
  ${cabecera("// a medida", "¿No está", "lo que buscas?", "Diseñamos gradillas y soportes para tus tubos, tu equipo o el espacio de tu mesón. Mándanos las medidas o una foto.")}
  <div class="hero-actions fade-up"><a class="btn-wa" href="${waLink(sitio, "Hola GXD Garage, necesito una gradilla o soporte de laboratorio a medida.")}" ${ext}>${WA}Cotizar a medida</a><a class="btn-line" href="${lab.pdf}" download>Descargar catálogo PDF</a></div>
</section>`;
  const ldProductos = {
    "@context": "https://schema.org", "@type": "ItemList", name: "Gradillas y accesorios de laboratorio impresos en 3D",
    itemListElement: prods.map((x, i) => ({
      "@type": "ListItem", position: i + 1,
      item: {
        "@type": "Product", name: x.nombre, sku: `GXD-LAB-${x.ref}`, description: `${x.descripcion} Para: ${x.para}. Medidas aprox.: ${x.medidas}.`,
        image: base + x.imagen, brand: { "@type": "Brand", name: sitio.nombre }, url: `${base}${ruta}#ref-${x.ref}`,
        ...(precios ? { offers: { "@type": "Offer", priceCurrency: "CLP", price: desde(x), ...(lab.vigencia_desde ? { validFrom: lab.vigencia_desde } : {}), priceValidUntil: "2027-03-31", availability: "https://schema.org/MadeToOrder", seller: { "@id": base + "/#negocio" }, hasMerchantReturnPolicy: politicaDevolucion(true) } } : {}),
      },
    })),
  };
  return layout({
    sitio, ruta, actual: "3d", imagen: "/media/lab-compartir.jpg",
    titulo: "Gradillas de laboratorio impresas en 3D",
    descripcion: `Gradillas para microtubos y tubos Falcon, racks y soportes de laboratorio impresos en 3D en ${sitio.comuna}. 13 productos en PLA o PETG${precios ? `, desde ${clp(Math.min(...prods.map(desde)))}` : ""}.`,
    jsonld: [ldMigas(sitio, items), ldProductos, ldPreguntas(preguntas)], cuerpo,
  });
}

// ---------- cotizar ----------
export function paginaCotizar({ sitio }) {
  const items = [["Inicio", "/"], ["Cotizar", null]];
  const cuerpo = `
${heroInterior(items, "// cotizar", "Cotiza tu", "idea", "Cuéntanos qué necesitas y armamos tu mensaje de WhatsApp. Con dos datos basta.")}
<section class="sec-cotizar">
  <form class="cotizador" id="cotizador" novalidate>
    <div class="cz-main">
      <fieldset class="cz-block" id="cz-productos" hidden>
        <legend>Productos en tu cotización</legend>
        <ul class="cz-lista" id="cz-lista"></ul>
      </fieldset>
      <div class="cz-block">
        <div class="form-group"><label for="cz-detalle" id="cz-detalle-l">¿Qué necesitas?</label>
          <textarea id="cz-detalle" name="detalle" placeholder="Ej.: Se me rompió la perilla de la cocina y ya no la venden. Necesito 2."></textarea></div>
        <div class="form-group"><label for="cz-nombre">Tu nombre</label><input id="cz-nombre" name="nombre" type="text" autocomplete="name" placeholder="Ej.: Camila"></div>
        <details class="cz-mas">
          <summary>Agregar más detalles (opcional)</summary>
          <div class="cz-mas-in">
            <div class="form-group"><label for="cz-servicio">Tipo de trabajo</label>
              <select id="cz-servicio" name="servicio"><option value="">Por definir</option>${SERVICIOS.map((s) => `<option>${esc(s)}</option>`).join("")}</select></div>
            <div class="form-group">
              <span class="section-label" id="cz-tengo-l" style="margin-bottom:0.25rem">¿Qué tienes para partir?</span>
              <div class="choices" role="radiogroup" aria-labelledby="cz-tengo-l">
                <label class="choice"><input type="radio" name="tengo" value="Tengo la pieza física">La pieza física</label>
                <label class="choice"><input type="radio" name="tengo" value="Tengo fotos de referencia">Fotos de referencia</label>
                <label class="choice"><input type="radio" name="tengo" value="Tengo un archivo 3D o de diseño">Un archivo 3D o de diseño</label>
                <label class="choice"><input type="radio" name="tengo" value="Solo tengo la idea">Solo la idea</label>
              </div>
            </div>
            <div class="form-group"><label for="cz-plazo">¿Para cuándo lo necesitas?</label>
              <select id="cz-plazo" name="plazo"><option value="">Por definir</option><option>Sin apuro</option><option>Dentro de las próximas 2 semanas</option><option>Para una fecha específica</option></select></div>
            <div class="form-row">
              <div class="form-group"><label for="cz-entrega">Entrega</label>
                <select id="cz-entrega" name="entrega"><option value="">Por definir</option><option>Envío a domicilio</option><option>Retiro en el taller (${esc(sitio.comuna)})</option></select></div>
              <div class="form-group"><label for="cz-comuna">Comuna</label><input id="cz-comuna" name="comuna" type="text" autocomplete="address-level2" placeholder="Ej.: Maipú"></div>
            </div>
          </div>
        </details>
        <button class="btn-submit" type="submit">${WA}Enviar por WhatsApp →</button>
        ${sitio.respuesta ? `<p class="cz-respuesta">${esc(sitio.respuesta)}.</p>` : ""}
        <p class="fine">Se abre WhatsApp con tu mensaje listo y ahí mismo puedes mandar fotos. Usamos tus datos solo para cotizar y atender tu pedido: ver <a href="/privacidad/">política de privacidad</a> y <a href="/terminos/">términos y condiciones</a>.</p>
        <details class="cz-copy">
          <summary>¿No se abrió WhatsApp?</summary>
          <p>Copia el mensaje y envíalo al ${esc(sitio.whatsapp_visible)}.</p>
          <button class="mini" type="button" id="cz-copiar">Copiar mensaje</button>
        </details>
        <p class="cz-vacio" id="cz-vacio">¿Prefieres elegir del catálogo? Mira <a href="/impresion-3d/">Impresión 3D</a>, <a href="/diseno-grafico/">Diseño gráfico</a> o <a href="/impresion-digital/">Impresión digital</a>.</p>
      </div>
    </div>
    <aside class="cz-side">
      <h2>Así cotizamos</h2>
      <ol class="cz-steps">
        <li><span><b>Revisamos tu idea.</b> Si es un repuesto, lo mejor es traer la pieza, como sea que esté.</span></li>
        <li><span><b>Cotizamos el diseño.</b> Su valor depende de la complejidad de la pieza.</span></li>
        <li><span><b>Con el diseño listo,</b> te damos el valor de la impresión según material y cantidad.</span></li>
        <li><span><b>Fabricamos.</b> Los trabajos simples están listos ${esc(sitio.plazo_simple)}, contados desde que apruebas el diseño.</span></li>
      </ol>
    </aside>
  </form>
</section>`;
  return layout({
    sitio, ruta: "/cotizar/", actual: "cotizar", titulo: "Cotiza tu proyecto de impresión 3D o diseño",
    descripcion: `Cotiza repuestos a medida, impresión 3D, diseño gráfico, etiquetas y llaveros NFC con ${sitio.nombre}. Arma tu solicitud y envíala por WhatsApp.`,
    jsonld: [ldMigas(sitio, items)], cuerpo, flotante: false,
  });
}

// ---------- blog ----------
const INTRO_CAT = {
  "Guías": "Respuestas prácticas sobre materiales, repuestos, diseño y cómo pedir tu pieza.",
  "Proyectos": "Trabajos reales que salieron del taller: el encargo, el proceso y el resultado.",
  "Novedades": "Lo nuevo en GXD Garage: productos, eventos, promociones y lo que estamos probando.",
};
export const rutaCat = (c) => `/blog/categoria/${slug(c)}/`;

export function paginaBlog({ sitio, posts, categorias, cat = null }) {
  const lista = cat ? posts.filter((a) => a.categoria === cat) : posts;
  const items = cat ? [["Inicio", "/"], ["Blog", "/blog/"], [cat, null]] : [["Inicio", "/"], ["Blog", null]];
  const [primero, ...resto] = lista;
  const cuerpo = `
${heroInterior(items, cat ? "// blog — categoría" : "// blog", cat ? esc(cat) : "Guías y", cat ? "" : "novedades",
    cat ? esc(INTRO_CAT[cat] || "") : "Guías, proyectos y novedades sobre impresión 3D, materiales, diseño y cómo sacarle partido a tu marca.")}
<section>
  <div class="filter-row" role="navigation" aria-label="Categorías del blog">
    <a class="filter-btn" href="/blog/"${!cat ? ' aria-current="page"' : ""}>Todo</a>
    ${categorias.map((c) => `<a class="filter-btn" href="${rutaCat(c)}"${cat === c ? ' aria-current="page"' : ""}>${esc(c)}</a>`).join("")}
  </div>
  <h2 class="sr-only">${cat ? `Artículos de ${esc(cat)}` : "Todos los artículos"}</h2>
  ${primero ? tarjetaPost(primero, true) : `<p class="cz-vacio">Pronto publicaremos el primer artículo${cat ? " en esta categoría" : ""}.</p>`}
  ${resto.length ? `<div class="blog-grid">${resto.map((a) => tarjetaPost(a)).join("")}</div>` : ""}
</section>`;
  return layout({
    sitio, ruta: cat ? rutaCat(cat) : "/blog/", actual: "blog",
    titulo: cat ? `${cat} sobre impresión 3D y diseño` : "Blog de impresión 3D y diseño",
    descripcion: cat ? `${INTRO_CAT[cat] || ""} Blog de ${sitio.nombre}, impresión 3D y diseño en ${zona(sitio)}.`.trim()
      : `Guías, proyectos y novedades de ${sitio.nombre} sobre impresión 3D, materiales como PLA, PETG, ABS, ASA y TPU, repuestos a medida, lámparas y diseño para tu marca.`,
    jsonld: [ldMigas(sitio, items)], cuerpo, noindex: !lista.length,
  });
}

export function paginaPost({ sitio, a, otros }) {
  const items = [["Inicio", "/"], ["Blog", "/blog/"], [a.categoria, rutaCat(a.categoria)], [a.titulo, null]];
  const base = sitio.url.replace(/\/$/, "");
  const abs = (u) => (u.startsWith("http") ? u : base + u);
  const ldPost = {
    "@context": "https://schema.org", "@type": "BlogPosting",
    headline: a.titulo, description: a.descripcion,
    datePublished: fechaISO(a.fecha), dateModified: fechaISO(a.actualizado || a.fecha),
    author: { "@type": "Organization", name: sitio.nombre, url: sitio.url },
    publisher: { "@type": "Organization", name: sitio.nombre, logo: { "@type": "ImageObject", url: abs("/brand/icono-512.png") } },
    mainEntityOfPage: `${base}/blog/${a.slug}/`, image: abs(a.portada || "/brand/compartir.jpg"),
    articleSection: a.categoria, inLanguage: "es-CL",
  };
  const cuerpo = `
<header class="page-hero">
  <div class="hero-grid-lines" aria-hidden="true"></div>
  ${migas(items)}
  <div class="post-meta" style="margin-bottom:1.5rem"><a href="${rutaCat(a.categoria)}" style="text-decoration:none">// ${esc(a.categoria)}</a><time datetime="${fechaISO(a.fecha)}">${fechaLarga(a.fecha)}</time><span>${a.minutos} min de lectura</span></div>
  <h1 class="section-title" style="max-width:20ch">${esc(a.titulo)}</h1>
  ${a.descripcion ? `<p class="section-desc">${esc(a.descripcion)}</p>` : ""}
</header>
<section style="padding-top:4rem">
  ${a.portada ? `<div class="article-cover fade-up"><img ${foto(a.portada, "(max-width: 900px) 100vw, 900px")} alt="${esc(a.titulo)}" decoding="async"></div>` : ""}
  <div class="article-layout">
    <article class="prose">${a.html}</article>
    <aside class="aside-card">
      <p class="section-label" style="margin:0">// ${esc(sitio.nombre)}</p>
      <h3>¿Tienes una pieza o una idea en mente?</h3>
      <p>Cuéntanos qué necesitas y te ayudamos a definir el diseño, el material y el valor.</p>
      <a class="btn-primary" href="/cotizar/" style="text-align:center">Cotizar mi idea</a>
      <a class="btn-wa" href="${waLink(sitio, `Hola GXD Garage, leí "${a.titulo}" y quiero cotizar.`)}" ${ext} style="justify-content:center">${WA}WhatsApp</a>
    </aside>
  </div>
</section>
${a.preguntas?.length ? bloquePreguntas(a.preguntas) : ""}
${otros.length ? `<section class="section-alt">
  ${cabecera("// sigue leyendo", "Más", "artículos")}
  <div class="blog-grid">${otros.map((o) => tarjetaPost(o)).join("")}</div>
</section>` : ""}`;
  return layout({
    sitio, ruta: `/blog/${a.slug}/`, actual: "blog", titulo: a.seo_titulo || a.titulo, descripcion: a.seo_descripcion || a.descripcion,
    imagen: a.portada, tipo: "article", jsonld: [ldMigas(sitio, items), ldPost, ...(a.preguntas?.length ? [ldPreguntas(a.preguntas)] : [])], cuerpo,
  });
}

export function rss({ sitio, posts }) {
  const base = sitio.url.replace(/\/$/, "");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${esc(sitio.nombre)} · Blog</title>
<link>${base}/blog/</link>
<atom:link href="${base}/blog/rss.xml" rel="self" type="application/rss+xml"/>
<description>${esc(sitio.descripcion)}</description>
<language>es-cl</language>
${posts.slice(0, 30).map((a) => `<item>
<title>${esc(a.titulo)}</title>
<link>${base}/blog/${a.slug}/</link>
<guid>${base}/blog/${a.slug}/</guid>
<category>${esc(a.categoria)}</category>
<pubDate>${a.fecha.toUTCString()}</pubDate>
<description>${esc(a.descripcion)}</description>
</item>`).join("\n")}
</channel>
</rss>
`;
}

// ---------- enlaces para la bio de Instagram y TikTok ----------
// Cada red tiene su página y sus mensajes de WhatsApp: así se sabe de dónde llega cada consulta.
export function paginaEnlaces({ sitio, red }) {
  const utm = (u) => `${u}${u.includes("?") ? "&" : "?"}utm_source=${red.clave}&utm_medium=bio`;
  const enlaces = [
    ["Cotizar por WhatsApp", waLink(sitio, `Hola GXD Garage, vengo de ${red.nombre} y quiero cotizar.`), true, true],
    ["Repuesto para mi auto", waLink(sitio, `Hola GXD Garage, vengo de ${red.nombre}. Necesito un repuesto para mi auto.\n\n• Marca y modelo:\n• Año:\n• Pieza:\n\n📷 Te envío una foto de la pieza con una regla al lado.`), true, true],
    ["Productos y precios", utm("/catalogo/")],
    ["Casos reales", utm("/casos/")],
    ["¿Qué material elijo?", utm("/impresion-3d/") + "#materiales"],
    ["Diseño gráfico", utm("/diseno-grafico/")],
    ["Etiquetas e impresión digital", utm("/impresion-digital/")],
  ];
  const cuerpo = `
<section class="enlaces">
  <a class="enlaces-logo" href="${utm("/")}" aria-label="${esc(sitio.nombre)}">${isologo()}</a>
  <p class="section-label" style="text-align:center">${esc(sitio.slogan)}</p>
  <p class="enlaces-sub">Impresión 3D, diseño gráfico e impresión digital · Taller en ${esc(sitio.comuna)} · Despachos a regiones</p>
  <ul class="enlaces-lista">${enlaces.map(([t, h, wa, nueva]) => `<li><a class="${wa ? "btn-wa" : "btn-line"}" href="${esc(h)}"${nueva ? ` ${ext}` : ""}>${wa ? WA : ""}${esc(t)}</a></li>`).join("")}</ul>
</section>`;
  return layout({ sitio, ruta: `/${red.clave}/`, titulo: `${sitio.nombre} en ${red.nombre}`, descripcion: sitio.descripcion, cuerpo, noindex: true, flotante: false });
}

// ---------- páginas legales (política de privacidad) ----------
export function paginaLegal({ sitio, ruta, titulo, descripcion, actualizado, html }) {
  const items = [["Inicio", "/"], [titulo, null]];
  const cuerpo = `
${heroInterior(items, "// legal", esc(titulo), "", actualizado ? `Última actualización: ${esc(fechaLarga(actualizado))}.` : "")}
<section style="padding-top:4rem">
  <article class="prose legal">${html}</article>
</section>`;
  return layout({ sitio, ruta, titulo, descripcion, jsonld: [ldMigas(sitio, items)], cuerpo });
}

export function pagina404({ sitio }) {
  const cuerpo = `
<section class="nf">
  <p class="section-label">// error 404</p>
  <h1 class="hero-title">Esta página<br><em>no</em><br>existe</h1>
  <p class="hero-subtitle" style="margin-bottom:0">Puede que el enlace esté mal escrito o que el contenido se haya movido.</p>
  <div class="hero-actions"><a class="btn-primary" href="/">Volver al inicio</a><a class="btn-wa" href="/impresion-3d/">${WA}Ver Impresión 3D</a></div>
</section>`;
  return layout({ sitio, ruta: "/404", titulo: "Página no encontrada", descripcion: "Esta página no existe o se movió. Vuelve al inicio de GXD Garage para ver impresión 3D, diseño e impresión digital.", cuerpo, noindex: true });
}
