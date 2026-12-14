// app.js — AROCAM Catálogo (178 perfumes, Nechí, Antioquia · 5% OFF en 1 cuota transferencia o efectivo · Máximo 2 cuotas · Fotos en public/lociones/)

const RUTA_JSON = "./data/fragrances_con_imagenes.json";
const RUTA_LOGO = "public/logo.jpg";
const CARPETA_LOCIONES = "public/lociones";
const LIMITE_CATALOGO = 180;
const NUMERO_WHATSAPP = "573117575021";
const NUMERO_CUOTAS_FIJO = 2;

// Rangos de precios oficiales AROCAM
const PRECIOS_POR_CATEGORIA = {
  nicho: 170000,
  arabe: 165000,
  disenador: 155000
};

// Referencias de lanzamiento, casa y comparaciones/dupes (solo para datos curiosos)
const FICHA_CURIOSA_REFERENCIA = {
  "calvin klein ck one": { lanzamiento: "1994", casa: "Calvin Klein", inspiracion: "Creación icónica original unisex que revolucionó los cítricos frescos en los 90" },
  "calvin klein eternity para hombre": { lanzamiento: "1990", casa: "Calvin Klein", inspiracion: "Clásico aromático fougère original de Calvin Klein" },
  "bvlgari aqva pour homme": { lanzamiento: "2005", casa: "Bvlgari", inspiracion: "Clásico marino acuático original de Bvlgari" },
  "louis vuitton ombre nomade": { lanzamiento: "2018", casa: "Louis Vuitton (Nicho/Lujo)", inspiracion: "Alta perfumería de oud, rosa, incienso y frambuesa de Louis Vuitton" },
  "carolina herrera 212": { lanzamiento: "1997 / 1999", casa: "Carolina Herrera", inspiracion: "Clásico urbano moderno de Carolina Herrera" },
  "dior sauvage edp": { lanzamiento: "2018", casa: "Christian Dior", inspiracion: "Versión más cálida y avainillada del ADN Sauvage de Dior" },
  "elixir sauvage de dior": { lanzamiento: "2021", casa: "Christian Dior", inspiracion: "Concentración especiada y amaderada de alta potencia de Dior" },
  "giorgio armani acqua di gio profumo": { lanzamiento: "2015", casa: "Giorgio Armani", inspiracion: "Acqua di Giò clásico con giro de incienso y notas aromáticas" },
  "emporio armani stronger with you intensely": { lanzamiento: "2019", casa: "Emporio Armani", inspiracion: "Versión intensa y dulce especiada de Stronger With You" },
  "chanel allure homme sport": { lanzamiento: "2004", casa: "Chanel", inspiracion: "Clásico deportivo cítrico y cremoso de Chanel" },
  "bleu de chanel": { lanzamiento: "2010", casa: "Chanel", inspiracion: "Referente moderno amaderado aromático de Chanel" },
  "creed aventus": { lanzamiento: "2010", casa: "Creed (Nicho)", inspiracion: "Ícono de perfumería nicho con piña ahumada, abedul y almizcle" },
  "jean paul gaultier le male": { lanzamiento: "1995", casa: "Jean Paul Gaultier", inspiracion: "Clásico de lavanda, menta y vainilla de Jean Paul Gaultier" },
  "jean paul gaultier le male le parfum": { lanzamiento: "2020", casa: "Jean Paul Gaultier", inspiracion: "Versión oscura, especiada y avainillada de Le Male" },
  "paco rabanne invictus": { lanzamiento: "2013", casa: "Rabanne", inspiracion: "Clásico fresco acuático y dulce de Rabanne" },
  "paco rabanne 1 millon": { lanzamiento: "2008", casa: "Rabanne", inspiracion: "Clásico especiado, canela y cuero de Rabanne" },
  "viktor & rolf spicebomb": { lanzamiento: "2012", casa: "Viktor & Rolf", inspiracion: "Bomba especiada de canela, ají y tabaco" },
  "yves saint laurent y edp": { lanzamiento: "2018", casa: "Yves Saint Laurent", inspiracion: "Clásico moderno frutal-aromático y dulce de YSL" },
  "prada paradoxe": { lanzamiento: "2022", casa: "Prada", inspiracion: "Floral ámbar contemporáneo de Prada" },
  "britney spears fantasy": { lanzamiento: "2005", casa: "Britney Spears", inspiracion: "Clásico gourmand dulce y frutal muy popular" },
  "giardini di toscana bianco latte": { lanzamiento: "2023", casa: "Giardini di Toscana (Nicho)", inspiracion: "Ícono nicho de vainilla, caramelo y miel súper cremoso" },
  "lancome la vie est belle": { lanzamiento: "2012", casa: "Lancôme", inspiracion: "Clásico floral dulce con iris y praliné de Lancôme" },
  "lattafa yara": { lanzamiento: "2020", casa: "Lattafa Perfumes (Dubái, EAU)", inspiracion: "A menudo comparado con Van Cleef & Arpels Orchidée Vanille por su dulzura cremosa y avainillada" },
  "lattafa yara tous": { lanzamiento: "2023", casa: "Lattafa Perfumes (Dubái, EAU)", inspiracion: "Perfil tropical propio de Lattafa con mango, coco y jazmín" },
  "lattafa eclaire": { lanzamiento: "2024", casa: "Lattafa Perfumes (Dubái, EAU)", inspiracion: "Muy comparado con Giardini di Toscana Bianco Latte por su perfil de leche, caramelo y vainilla" },
  "lattafa khamrah": { lanzamiento: "2022", casa: "Lattafa Perfumes (Dubái, EAU)", inspiracion: "Frecuentemente puesto junto a Kilian Angels' Share por su vibra especiada y dulce (Khamrah apuesta por dátiles, canela y resinas)" },
  "lattafa khamrah qahwa": { lanzamiento: "2023", casa: "Lattafa Perfumes (Dubái, EAU)", inspiracion: "Variante de Khamrah con toque de café tostado y especias" },
  "lattafa asad": { lanzamiento: "2021", casa: "Lattafa Perfumes (Dubái, EAU)", inspiracion: "Ampliamente comparado con Dior Sauvage Elixir por su perfil especiado, amaderado y cálido" },
  "lattafa badee al oud oud for glory": { lanzamiento: "2020", casa: "Lattafa Perfumes (Dubái, EAU)", inspiracion: "Suele compararse con Initio Oud for Greatness por su acorde de oud, azafrán y maderas" },
  "lattafa qaed al fursan": { lanzamiento: "2022", casa: "Lattafa Perfumes (Dubái, EAU)", inspiracion: "A menudo asociado a un estilo frutal de piña con maderas y resinas" },
  "armaf club de nuit intense man": { lanzamiento: "2015", casa: "Armaf (EAU)", inspiracion: "Muy comparado con Creed Aventus por su salida cítrica/frutal y fondo ahumado amaderado" },
  "armaf club de nuit woman": { lanzamiento: "2014", casa: "Armaf (EAU)", inspiracion: "Suele compararse con Chanel Coco Mademoiselle por su salida cítrica, rosas y pachulí" },
  "afnan 9pm": { lanzamiento: "2020", casa: "Afnan Perfumes (EAU)", inspiracion: "Frecuentemente comparado con Jean Paul Gaultier Ultra Male por su perfil dulce de manzana, canela y vainilla" },
  "rasasi hawas for him": { lanzamiento: "2015", casa: "Rasasi (EAU)", inspiracion: "Estilo fresco acuático, frutal y especiado muy popular con alta proyección" },
  "al haramain amber oud gold edition": { lanzamiento: "2018", casa: "Al Haramain (EAU)", inspiracion: "Suele compararse con Xerjoff Erba Pura por su perfil frutal dulce y almizclado" },
  "orientica amber rouge": { lanzamiento: "2021", casa: "Orientica Premium (EAU)", inspiracion: "Frecuentemente comparado con Maison Francis Kurkdjian Baccarat Rouge 540 por su perfil ambarado y azafranado" }
};

// Mapa estructurado de dupes / equivalencias (ida y vuelta)
const RELACIONES_DUPES = [
  {
    original: "Creed Aventus",
    categoriaOriginal: "Nicho",
    dupes: ["Armaf Club de Nuit Intense Man"],
    resumen: "Salida cítrica/frutal (piña, limón, bergamota) con fondo ahumado y amaderado muy buscado como alternativa accesible."
  },
  {
    original: "Dior Sauvage Elixir",
    categoriaOriginal: "Diseñador",
    dupes: ["Lattafa Asad"],
    resumen: "Perfil especiado, cálido y amaderado con pimienta, especias y fondo dulce/ambarado."
  },
  {
    original: "Giardini di Toscana Bianco Latte",
    categoriaOriginal: "Nicho",
    dupes: ["Lattafa Eclaire"],
    resumen: "Perfil gourmand muy cremoso de leche, caramelo y vainilla."
  },
  {
    original: "Kilian Angels' Share",
    categoriaOriginal: "Nicho",
    dupes: ["Lattafa Khamrah", "Lattafa Khamrah Qahwa"],
    resumen: "Vibra cálida, especiada y dulce; Khamrah va hacia dátiles, canela y praliné, y Qahwa suma café tostado."
  },
  {
    original: "Initio Oud for Greatness",
    categoriaOriginal: "Nicho",
    dupes: ["Lattafa Badee Al Oud (Oud for Glory)"],
    resumen: "Acorde intenso de oud, azafrán y maderas con presencia nocturna."
  },
  {
    original: "Jean Paul Gaultier Ultra Male",
    categoriaOriginal: "Diseñador",
    dupes: ["Afnan 9PM"],
    resumen: "Perfil dulce, especiado y avainillado con manzana, canela y vainilla para noche."
  },
  {
    original: "Chanel Coco Mademoiselle",
    categoriaOriginal: "Diseñador",
    dupes: ["Armaf Club de Nuit Woman"],
    resumen: "Salida cítrica brillante con corazón floral y fondo con cuerpo."
  },
  {
    original: "Xerjoff Erba Pura",
    categoriaOriginal: "Nicho",
    dupes: ["Al Haramain Amber Oud Gold Edition"],
    resumen: "Perfil frutal dulce y almizclado de alta proyección."
  },
  {
    original: "Maison Francis Kurkdjian Baccarat Rouge 540",
    categoriaOriginal: "Nicho",
    dupes: ["Orientica Amber Rouge"],
    resumen: "Acorde ambarado, dulce y azafranado con estela marcada."
  }
];

let catalogoCompleto = [];
let catalogoFiltrado = [];
let seleccion = [];

let filtrosActivos = {
  busqueda: "",
  linea: "Todas",
  genero: "Todos",
  clima: "Todos",
  ocasion: "Todas",
  familia: "Todas",
  casa: "Todas"
};

function normalizar(texto) {
  return (texto || "")
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function limpiarVariantesComunes(textoNorm) {
  return textoNorm
    .replace(/\bclb\b/g, "club")
    .replace(/\bcdni\b/g, "club de nuit intense")
    .replace(/\bqawa\b/g, "qahwa")
    .replace(/\bbadee\b/g, "badee al oud")
    .replace(/\s+/g, " ")
    .trim();
}

function convertirNombreAArchivo(nombre = "") {
  return normalizar(nombre)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function formatearCOP(valor) {
  const num = Number(valor) || 0;
  return `$${num.toLocaleString("es-CO")} COP`;
}

function formatearDescuentoUnaCuotaLinea(valorRegular) {
  const descontado = Math.round((Number(valorRegular) || 0) * 0.95);
  return formatearCOP(descontado);
}

function obtenerPrecioPorCategoria(categoria = "") {
  const cat = normalizar(categoria);
  if (cat.includes("nicho")) return PRECIOS_POR_CATEGORIA.nicho;
  if (cat.includes("arab")) return PRECIOS_POR_CATEGORIA.arabe;
  return PRECIOS_POR_CATEGORIA.disenador;
}

function obtenerPrecioPerfume(perfume) {
  const categoria = perfume.line || perfume.linea || perfume.categoria || perfume.category || "Diseñador";
  return obtenerPrecioPorCategoria(categoria);
}

function obtenerNombre(p) {
  return p.name || p.nombre || "Fragancia sin nombre";
}

function obtenerMarca(p) {
  return p.brand || p.casa || "";
}

function obtenerLinea(p) {
  return p.line || p.linea || p.categoria || p.category || "Diseñador";
}

function obtenerCandidatosImagen(p) {
  const candidatos = [];
  const slug = convertirNombreAArchivo(obtenerNombre(p));

  if (slug) {
    candidatos.push(`${CARPETA_LOCIONES}/${slug}.jpg`);
    candidatos.push(`${CARPETA_LOCIONES}/${slug}.png`);
    candidatos.push(`${CARPETA_LOCIONES}/${slug}.webp`);
    candidatos.push(`${CARPETA_LOCIONES}/${slug}.jpeg`);
  }

  const rutaJson = (p.image || p.imagen || "").toString().trim();
  if (rutaJson && !candidatos.includes(rutaJson)) {
    candidatos.push(rutaJson);
  }

  if (!candidatos.includes(RUTA_LOGO)) {
    candidatos.push(RUTA_LOGO);
  }

  return candidatos;
}

function obtenerImagen(p) {
  const candidatos = obtenerCandidatosImagen(p);
  return candidatos[0] || RUTA_LOGO;
}

function aplicarFallbackCascadaImagen(imgElement, candidatos) {
  if (!imgElement || !Array.isArray(candidatos) || candidatos.length === 0) return;
  let indice = 1;
  imgElement.onerror = () => {
    if (indice < candidatos.length) {
      imgElement.src = candidatos[indice];
      indice += 1;
    } else {
      imgElement.onerror = null;
      imgElement.src = RUTA_LOGO;
    }
  };
}

function construirUrlConsultaProducto(nombreBuscado = "") {
  const detalle = nombreBuscado ? ` *${nombreBuscado}*` : "";
  const mensaje =
    `Hola AROCAM, no veo mi producto${detalle} en el catálogo y quiero preguntar por él ` +
    `en el chat de 3117575021 para Nechí, Antioquia. ¿Tienen existencia?`;
  return `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}

function construirUrlConsultaExistencia(nombreProducto = "") {
  const detalle = nombreProducto ? ` de *${nombreProducto}*` : "";
  const mensaje = `Hola AROCAM, quiero preguntar si hay existencia${detalle} al 3117575021 (Nechí, Antioquia).`;
  return `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}

function construirUrlPedirFoto(nombreProducto = "") {
  const mensaje = `Hola AROCAM, ¿no ves la foto? Quiero pedir la foto de *${nombreProducto}* al 3117575021.`;
  return `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}

function poblarCasas() {
  const selectCasa = document.getElementById("selectCasa");
  if (!selectCasa) return;

  const casas = Array.from(
    new Set(catalogoCompleto.map((p) => obtenerMarca(p).trim()).filter(Boolean))
  ).sort((a, b) => a.localeCompare(b, "es"));

  selectCasa.innerHTML = `<option value="Todas">Todas las casas / marcas</option>`;
  casas.forEach((casa) => {
    const opt = document.createElement("option");
    opt.value = casa;
    opt.textContent = casa;
    selectCasa.appendChild(opt);
  });
}

function filtrarCatalogo() {
  const bq = normalizar(filtrosActivos.busqueda);
  const fLinea = normalizar(filtrosActivos.linea);
  const fGenero = normalizar(filtrosActivos.genero);
  const fClima = normalizar(filtrosActivos.clima);
  const fOcasion = normalizar(filtrosActivos.ocasion);
  const fFamilia = normalizar(filtrosActivos.familia);
  const fCasa = normalizar(filtrosActivos.casa);

  catalogoFiltrado = catalogoCompleto.filter((p) => {
    const nombre = obtenerNombre(p);
    const marca = obtenerMarca(p);
    const linea = obtenerLinea(p);
    const genero = p.gender || p.genero || "";
    const clima = p.clima || "";
    const ocasion = p.ocasion || "";
    const familia = p.familia || "";
    const notas = p.notes || p.notas || "";
    const desc = p.description || p.descripcion || "";

    const okBusqueda =
      !bq ||
      normalizar(`${nombre} ${marca} ${linea} ${genero} ${clima} ${ocasion} ${familia} ${notas} ${desc}`).includes(bq);
    const okLinea = fLinea === "todas" || normalizar(linea) === fLinea;
    const okGenero = fGenero === "todos" || normalizar(genero) === fGenero;
    const okClima = fClima === "todos" || normalizar(clima) === fClima;
    const okOcasion = fOcasion === "todas" || normalizar(ocasion) === fOcasion;
    const okFamilia = fFamilia === "todas" || normalizar(familia) === fFamilia;
    const okCasa = fCasa === "todas" || normalizar(marca) === fCasa;

    return okBusqueda && okLinea && okGenero && okClima && okOcasion && okFamilia && okCasa;
  });

  renderizarCatalogo();
}

function mostrarToast(mensaje) {
  const toastEl = document.getElementById("toastAgregado");
  const toastTexto = document.getElementById("toastTexto");
  if (toastTexto) toastTexto.textContent = mensaje;
  if (toastEl && window.bootstrap && window.bootstrap.Toast) {
    const toast = window.bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2200 });
    toast.show();
  }
}

function abrirModalDetalle(perfume) {
  const titulo = document.getElementById("modalTitulo");
  const cuerpo = document.getElementById("modalCuerpo");
  const modalEl = document.getElementById("modalDetallePerfume");
  if (!titulo || !cuerpo || !modalEl) return;

  const nombre = obtenerNombre(perfume);
  const marca = obtenerMarca(perfume);
  const linea = obtenerLinea(perfume);
  const candidatosImg = obtenerCandidatosImagen(perfume);
  const img = candidatosImg[0] || RUTA_LOGO;
  const precio = obtenerPrecioPerfume(perfume);

  titulo.textContent = nombre;
  cuerpo.innerHTML = `
    <div class="rounded-3 border p-3 mb-3 text-center" style="background-color: #F6F0E4; border-color: #D8C394 !important;">
      <div class="small fw-semibold text-secondary mb-2">
        <i class="bi bi-image me-1" style="color: var(--arocam-gold-dark);"></i> Foto de la loción: ${nombre}
      </div>
      <img
        id="imgDetalleLocion"
        src="${img}"
        alt="Foto de ${nombre}"
        class="img-fluid rounded-3 shadow-sm"
        style="max-height: 260px; width: 100%; object-fit: contain; background-color: #FFFDF9;"
      >
      <div class="mt-2">
        <a href="${construirUrlPedirFoto(nombre)}" target="_blank" rel="noopener noreferrer" class="small text-secondary text-decoration-underline">
          ¿Aún no ves la foto real de esta loción? Pídela aquí por WhatsApp
        </a>
      </div>
    </div>

    <p class="small text-muted mb-1"><strong>Casa:</strong> ${marca || "—"} · <strong>Línea:</strong> ${linea || "—"} · <strong>Género:</strong> ${perfume.gender || perfume.genero || "—"}</p>
    <p class="small mb-2">${perfume.description || perfume.descripcion || ""}</p>
    <p class="small mb-2"><strong>Notas:</strong> ${perfume.notes || perfume.notas || "—"}</p>
    <p class="small mb-3"><strong>Familia:</strong> ${perfume.familia || "—"} · <strong>Clima:</strong> ${perfume.clima || "—"} · <strong>Ocasión:</strong> ${perfume.ocasion || "—"}</p>

    <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 border-top pt-3">
      <div>
        <div class="fw-bold fs-6 text-nowrap">${formatearCOP(precio)}</div>
        <div class="small fw-semibold text-transfer-ref">1 cuota transf. / efectivo (-5%): ${formatearDescuentoUnaCuotaLinea(precio)}</div>
      </div>
      <div class="d-flex flex-wrap gap-2">
        <a href="${construirUrlConsultaExistencia(nombre)}" target="_blank" rel="noopener noreferrer" class="btn btn-luxury-outline btn-sm">
          <i class="bi bi-whatsapp me-1"></i> Preguntar existencia
        </a>
        <button type="button" class="btn btn-luxury-gold btn-sm px-3" id="btnAgregarDesdeModal">
          <i class="bi bi-bag-plus me-1"></i> Añadir al carrito
        </button>
      </div>
    </div>
  `;

  aplicarFallbackCascadaImagen(document.getElementById("imgDetalleLocion"), candidatosImg);

  const btnModalAdd = document.getElementById("btnAgregarDesdeModal");
  if (btnModalAdd) {
    btnModalAdd.onclick = () => agregarASeleccion(perfume);
  }

  if (window.bootstrap && window.bootstrap.Modal) {
    const modal = window.bootstrap.Modal.getOrCreateInstance(modalEl);
    modal.show();
  }
}

function agregarASeleccion(perfume) {
  const id = perfume.id ?? obtenerNombre(perfume);
  const existente = seleccion.find((item) => item.id === id);
  if (existente) {
    existente.cantidad += 1;
  } else {
    seleccion.push({
      id,
      name: obtenerNombre(perfume),
      brand: obtenerMarca(perfume),
      line: obtenerLinea(perfume),
      price: obtenerPrecioPerfume(perfume),
      image: obtenerImagen(perfume),
      cantidad: 1
    });
  }
  actualizarSeleccionUI();
  mostrarToast(`Añadido: ${obtenerNombre(perfume)}`);
}

function cambiarCantidad(id, delta) {
  const idx = seleccion.findIndex((item) => item.id === id);
  if (idx === -1) return;
  seleccion[idx].cantidad += delta;
  if (seleccion[idx].cantidad <= 0) {
    seleccion.splice(idx, 1);
  }
  actualizarSeleccionUI();
}

function vaciarSeleccion() {
  seleccion = [];
  actualizarSeleccionUI();
}

function actualizarSeleccionUI() {
  const totalUnidades = seleccion.reduce((acc, item) => acc + item.cantidad, 0);

  const badge1 = document.getElementById("badgeCarrito");
  const badge2 = document.getElementById("badgeCarritoMovil");
  if (badge1) badge1.textContent = totalUnidades;
  if (badge2) badge2.textContent = totalUnidades;

  const listaCarrito = document.getElementById("listaCarrito");
  const btnEnviar = document.getElementById("btnEnviarPedidoWa");
  const metodoPago = document.getElementById("metodoPago");
  const bloqueCuotas = document.getElementById("bloqueCuotas");
  const frecuenciaCuotas = document.getElementById("frecuenciaCuotas");
  const resumenCuotaDetalle = document.getElementById("resumenCuotaDetalle");
  const filaSubtotal = document.getElementById("filaSubtotalBase");
  const filaDescuento = document.getElementById("filaDescuento");
  const etiquetaDescuento = document.getElementById("etiquetaDescuento");
  const subtotalEl = document.getElementById("subtotalBaseCarrito");
  const descuentoEl = document.getElementById("descuentoCarrito");
  const totalEl = document.getElementById("totalCarrito");
  const notaPago = document.getElementById("notaPagoCarrito");

  const modalidad = metodoPago ? metodoPago.value : "transferencia_1_cuota";
  const esUnaCuotaConDescuento =
    modalidad === "transferencia_1_cuota" || modalidad === "efectivo_1_cuota";
  const esCuotas = modalidad === "cuotas";
  const freqTexto = frecuenciaCuotas?.value === "mensual" ? "mensual" : "quincenal";
  const medioUnaCuotaTexto =
    modalidad === "efectivo_1_cuota" ? "efectivo" : "transferencia";

  if (bloqueCuotas) {
    bloqueCuotas.classList.toggle("d-none", !esCuotas);
  }

  if (!listaCarrito) return;

  if (seleccion.length === 0) {
    listaCarrito.innerHTML = `<p class="text-muted text-center my-5">Tu selección está vacía.</p>`;
    if (btnEnviar) btnEnviar.disabled = true;
    if (filaSubtotal) filaSubtotal.classList.add("d-none");
    if (filaDescuento) filaDescuento.classList.add("d-none");
    if (totalEl) totalEl.textContent = "$0 COP";
    if (resumenCuotaDetalle) resumenCuotaDetalle.textContent = "";
    return;
  }

  listaCarrito.innerHTML = seleccion
    .map(
      (item) => `
      <div class="d-flex align-items-center justify-content-between gap-2 border-bottom py-2">
        <div class="d-flex align-items-center gap-2 overflow-hidden">
          <img src="${item.image}" alt="${item.name}" style="width: 44px; height: 44px; object-fit: contain;" onerror="if(this.src!=='${RUTA_LOGO}')this.src='${RUTA_LOGO}'">
          <div class="text-truncate">
            <div class="small fw-semibold text-truncate">${item.name}</div>
            <div class="text-muted" style="font-size: 0.75rem;">${item.brand}${item.line ? " · " + item.line : ""} · ${formatearCOP(item.price)}</div>
          </div>
        </div>
        <div class="d-flex align-items-center gap-1 flex-shrink-0">
          <button type="button" class="btn btn-luxury-outline btn-sm py-0 px-2" data-delta="-1" data-id="${item.id}">-</button>
          <span class="small fw-semibold px-1">${item.cantidad}</span>
          <button type="button" class="btn btn-luxury-outline btn-sm py-0 px-2" data-delta="1" data-id="${item.id}">+</button>
        </div>
      </div>
    `
    )
    .join("");

  listaCarrito.querySelectorAll("button[data-delta]").forEach((btn) => {
    btn.addEventListener("click", () => {
      cambiarCantidad(btn.dataset.id, Number(btn.dataset.delta));
    });
  });

  const subtotal = seleccion.reduce((acc, item) => acc + item.price * item.cantidad, 0);
  const descuento = esUnaCuotaConDescuento ? Math.round(subtotal * 0.05) : 0;
  const total = subtotal - descuento;
  const valorPorCuota = Math.ceil(total / NUMERO_CUOTAS_FIJO);

  if (filaSubtotal && filaDescuento && subtotalEl && descuentoEl) {
    if (esUnaCuotaConDescuento && subtotal > 0) {
      filaSubtotal.classList.remove("d-none");
      filaSubtotal.classList.add("d-flex");
      filaDescuento.classList.remove("d-none");
      filaDescuento.classList.add("d-flex");
      if (etiquetaDescuento) {
        etiquetaDescuento.textContent = `Descuento ${medioUnaCuotaTexto} 1 cuota (5%)`;
      }
      subtotalEl.textContent = formatearCOP(subtotal);
      descuentoEl.textContent = `-${formatearCOP(descuento)}`;
    } else {
      filaSubtotal.classList.add("d-none");
      filaSubtotal.classList.remove("d-flex");
      filaDescuento.classList.add("d-none");
      filaDescuento.classList.remove("d-flex");
    }
  }

  if (totalEl) {
    totalEl.textContent = formatearCOP(total);
  }

  if (resumenCuotaDetalle && esCuotas) {
    resumenCuotaDetalle.textContent = `Plan ${freqTexto} a 2 cuotas: aprox. ${formatearCOP(valorPorCuota)} por abono.`;
  }

  if (notaPago) {
    if (esUnaCuotaConDescuento) {
      notaPago.innerHTML =
        `<strong>Domicilios gratis en Nechí, Antioquia</strong> · 5% OFF aplicado por ${medioUnaCuotaTexto} en 1 sola cuota. Termina de agendar por WhatsApp al <strong>3117575021</strong> y pregunta si hay existencia.`;
    } else {
      notaPago.innerHTML =
        `<strong>Domicilios gratis en Nechí, Antioquia</strong> · Abonos a <strong>2 cuotas (${freqTexto})</strong> sin 5% de descuento. Termina de agendar por WhatsApp al <strong>3117575021</strong> y pregunta si hay existencia.`;
    }
  }

  if (btnEnviar) btnEnviar.disabled = false;
}

function renderizarCatalogo() {
  const contenedor = document.getElementById("catalogo");
  const contador = document.getElementById("contadorResultados");
  if (!contenedor) return;

  const lista = catalogoFiltrado.slice(0, LIMITE_CATALOGO);

  if (contador) {
    contador.textContent = `Mostrando ${lista.length} de ${catalogoCompleto.length} fragancias · Nechí, Antioquia`;
  }

  if (lista.length === 0) {
    contenedor.innerHTML = `
      <div class="col-12 text-center py-5">
        <p class="text-muted mb-2">No se encontraron fragancias con esos filtros.</p>
        <div class="d-flex flex-wrap justify-content-center gap-2">
          <button type="button" class="btn btn-sm btn-luxury-outline" onclick="document.getElementById('btnLimpiarFiltros').click()">Restablecer filtros</button>
          <a href="${construirUrlConsultaProducto(filtrosActivos.busqueda)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-luxury-gold">
            <i class="bi bi-whatsapp me-1"></i> Preguntar por el producto al 3117575021
          </a>
        </div>
      </div>
    `;
    return;
  }

  const fragmento = document.createDocumentFragment();

  lista.forEach((perfume) => {
    const col = document.createElement("div");
    col.className = "col";

    const nombre = obtenerNombre(perfume);
    const marca = obtenerMarca(perfume);
    const linea = obtenerLinea(perfume);
    const genero = perfume.gender || perfume.genero || "";
    const clima = perfume.clima || "";
    const ocasion = perfume.ocasion || "";
    const familia = perfume.familia || "";
    const notas = perfume.notes || perfume.notas || "";
    const desc = perfume.description || perfume.descripcion || "";
    const precio = obtenerPrecioPerfume(perfume);

    const encabezadoMeta = `${linea}${genero ? " · " + genero : ""}`.toUpperCase();
    const etiquetaClima = clima ? `Clima: ${clima}` : "Todo Clima";
    const etiquetaOcasionFamilia = [ocasion, familia].filter(Boolean).join(" · ") || "Colección AROCAM";

    col.innerHTML = `
      <article class="card card-arocam-ref h-100 p-3">
        <div class="d-flex flex-column h-100">
          <div>
            <div class="d-flex justify-content-between align-items-baseline gap-2 mb-1">
              <span class="text-uppercase fw-bold" style="font-size: 0.72rem; letter-spacing: 0.06em; color: var(--arocam-gold-dark);">${encabezadoMeta}</span>
              <span class="small text-secondary text-end text-truncate">${marca}</span>
            </div>

            <h2 class="brand-serif fw-bold fs-4 mb-3 text-dark">${nombre}</h2>

            <div class="d-flex flex-column align-items-start gap-2 mb-3">
              <span class="pill-meta-ref">${etiquetaClima}</span>
              <span class="pill-meta-ref">${etiquetaOcasionFamilia}</span>
            </div>

            <p class="small text-secondary mb-3">
              <i class="bi bi-camera me-1"></i>
              <a href="${construirUrlPedirFoto(nombre)}" target="_blank" rel="noopener noreferrer" class="text-secondary text-decoration-underline">
                ¿No ves la foto? Pídela por WhatsApp
              </a>
            </p>

            <p class="small mb-2 text-dark" style="display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
              <strong>Notas:</strong> ${notas || "—"}
            </p>

            <p class="small text-secondary pb-3 mb-3 border-bottom">
              ${desc || ""}
            </p>
          </div>

          <div class="mt-auto">
            <div class="mb-3">
              <div class="d-flex justify-content-between align-items-baseline gap-2 mb-1">
                <span class="small text-secondary">Valor</span>
                <span class="fs-5 fw-bold text-dark text-nowrap">${formatearCOP(precio)}</span>
              </div>
              <div class="d-flex justify-content-between align-items-center gap-2 text-transfer-ref fw-bold small">
                <span>1 cuota transf. / efectivo (-5%)</span>
                <span class="text-nowrap">${formatearDescuentoUnaCuotaLinea(precio)}</span>
              </div>
            </div>

            <div class="d-flex gap-2">
              <button type="button" class="btn btn-luxury-outline btn-sm px-2 btn-detalle" title="Ver foto y detalle">
                <i class="bi bi-eye"></i>
              </button>
              <button type="button" class="btn btn-luxury-gold btn-sm flex-grow-1 py-2 btn-agregar">
                <i class="bi bi-bag-plus me-1"></i> Añadir al carrito
              </button>
            </div>
          </div>
        </div>
      </article>
    `;

    col.querySelector(".btn-detalle").addEventListener("click", () => abrirModalDetalle(perfume));
    col.querySelector(".btn-agregar").addEventListener("click", () => agregarASeleccion(perfume));

    fragmento.appendChild(col);
  });

  contenedor.innerHTML = "";
  contenedor.appendChild(fragmento);
}

function sincronizarBotonesFiltro(atributo, valor) {
  document.querySelectorAll(`[data-${atributo}]`).forEach((btn) => {
    const valBtn = btn.getAttribute(`data-${atributo}`);
    btn.classList.toggle("active", normalizar(valBtn) === normalizar(valor));
  });
}

function conectarEventos() {
  const buscador = document.getElementById("buscador");
  if (buscador) {
    buscador.addEventListener("input", (e) => {
      filtrosActivos.busqueda = e.target.value;
      filtrarCatalogo();
    });
  }

  const wsNoEstaBtn = document.getElementById("ws-no-esta-btn");
  if (wsNoEstaBtn) {
    wsNoEstaBtn.addEventListener("click", (e) => {
      e.preventDefault();
      window.open(construirUrlConsultaProducto(filtrosActivos.busqueda), "_blank", "noopener,noreferrer");
    });
  }

  ["linea", "genero", "clima", "ocasion", "familia"].forEach((campo) => {
    document.querySelectorAll(`[data-${campo}]`).forEach((btn) => {
      btn.addEventListener("click", () => {
        const valor = btn.getAttribute(`data-${campo}`);
        filtrosActivos[campo] = valor;
        sincronizarBotonesFiltro(campo, valor);
        filtrarCatalogo();
      });
    });
  });

  const selectCasa = document.getElementById("selectCasa");
  if (selectCasa) {
    selectCasa.addEventListener("change", (e) => {
      filtrosActivos.casa = e.target.value;
      filtrarCatalogo();
    });
  }

  const btnLimpiar = document.getElementById("btnLimpiarFiltros");
  if (btnLimpiar) {
    btnLimpiar.addEventListener("click", () => {
      filtrosActivos = {
        busqueda: "",
        linea: "Todas",
        genero: "Todos",
        clima: "Todos",
        ocasion: "Todas",
        familia: "Todas",
        casa: "Todas"
      };
      if (buscador) buscador.value = "";
      if (selectCasa) selectCasa.value = "Todas";
      sincronizarBotonesFiltro("linea", "Todas");
      sincronizarBotonesFiltro("genero", "Todos");
      sincronizarBotonesFiltro("clima", "Todos");
      sincronizarBotonesFiltro("ocasion", "Todas");
      sincronizarBotonesFiltro("familia", "Todas");
      filtrarCatalogo();
    });
  }

  const metodoPago = document.getElementById("metodoPago");
  const frecuenciaCuotas = document.getElementById("frecuenciaCuotas");

  if (metodoPago) metodoPago.addEventListener("change", actualizarSeleccionUI);
  if (frecuenciaCuotas) frecuenciaCuotas.addEventListener("change", actualizarSeleccionUI);

  const btnVaciar = document.getElementById("btnVaciarCarrito");
  if (btnVaciar) {
    btnVaciar.addEventListener("click", vaciarSeleccion);
  }

  const btnEnviarWa = document.getElementById("btnEnviarPedidoWa");
  if (btnEnviarWa) {
    btnEnviarWa.addEventListener("click", () => {
      if (seleccion.length === 0) return;
      const nombre = (document.getElementById("nombreCliente")?.value || "").trim();
      const ciudad = (document.getElementById("ciudadCliente")?.value || "").trim();
      const modalidad = metodoPago?.value || "transferencia_1_cuota";
      const esUnaCuotaConDescuento =
        modalidad === "transferencia_1_cuota" || modalidad === "efectivo_1_cuota";
      const esCuotas = modalidad === "cuotas";
      const freqTexto = frecuenciaCuotas?.value === "mensual" ? "Mensual" : "Quincenal";

      let modalidadTexto = "Transferencia en 1 sola cuota (5% OFF)";
      if (esCuotas) {
        modalidadTexto = `Abonos a 2 cuotas (${freqTexto})`;
      } else if (modalidad === "efectivo_1_cuota") {
        modalidadTexto = "Efectivo en 1 sola cuota al recibir en Nechí (5% OFF)";
      }

      const subtotal = seleccion.reduce((acc, item) => acc + item.price * item.cantidad, 0);
      const descuento = esUnaCuotaConDescuento ? Math.round(subtotal * 0.05) : 0;
      const totalEstimado = subtotal - descuento;
      const valorCuota = Math.ceil(totalEstimado / NUMERO_CUOTAS_FIJO);

      const itemsTexto = seleccion
        .map(
          (i, idx) =>
            `${idx + 1}. ${i.name} (${i.brand || "—"} · ${i.line || "Diseñador"}) x${i.cantidad} — ${formatearCOP(i.price * i.cantidad)}`
        )
        .join("\n");

      const lineasPago = [
        `• Subtotal normal: ${formatearCOP(subtotal)}`,
        `• Modalidad de pago: ${modalidadTexto}`,
        `• Descuento 1 cuota (5%): -${formatearCOP(descuento)}`
      ];

      if (esCuotas) {
        lineasPago.push(`• Frecuencia de abono: ${freqTexto}`);
        lineasPago.push(`• Plazo: 2 cuotas`);
        lineasPago.push(`• Valor aprox. por cuota: ${formatearCOP(valorPorCuota)}`);
      }

      lineasPago.push(`• Envío: Domicilios gratis en Nechí, Antioquia`);
      lineasPago.push(`• Total estimado: ${formatearCOP(totalEstimado)}`);

      const mensaje = [
        "Hola AROCAM, quiero terminar de agendar mi pedido por WhatsApp al 3117575021 (Nechí, Antioquia):",
        "",
        itemsTexto,
        "",
        ...lineasPago,
        `• Nombre: ${nombre || "Por confirmar"}`,
        `• Barrio o sector en Nechí, Antioquia: ${ciudad || "Por confirmar"}`,
        "",
        "Por favor confírmenme si hay existencia para terminar de agendar."
      ].join("\n");

      const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }
}

function buscarPerfumesPorConsulta(textoNormalizado) {
  const limpio = limpiarVariantesComunes(textoNormalizado);
  const palabrasIgnoradas = new Set([
    "dato", "curioso", "curiosidad", "trivia", "sabias", "que", "cual", "cuales",
    "notas", "nota", "huele", "aroma", "clima", "calor", "frio", "noche", "dia",
    "ocasion", "ocasiones", "familia", "olfativa", "genero", "hombre", "mujer",
    "unisex", "precio", "precios", "cuesta", "valen", "cuanto", "hay", "tienen",
    "stock", "existencia", "perfume", "perfumes", "locion", "fragancia", "para",
    "como", "donde", "nechi", "efectivo", "transferencia", "cuota", "cuotas",
    "descuento", "domicilio", "envio", "dame", "quiero", "saber", "sobre", "dupe",
    "inspirado", "parece", "parecido", "alternativa", "equivalente", "similar", "clon",
    "salio", "creo", "creacion", "lanzamiento", "casa", "marca",
    "del", "de", "la", "el", "los", "las", "un", "una"
  ]);

  const tokens = limpio
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 2 && !palabrasIgnoradas.has(w));

  if (tokens.length === 0) return [];

  const puntuados = catalogoCompleto
    .map((p) => {
      const nombreNorm = normalizar(obtenerNombre(p));
      const marcaNorm = normalizar(obtenerMarca(p));
      const lineaNorm = normalizar(obtenerLinea(p));
      const todoNorm = normalizar(
        `${obtenerNombre(p)} ${obtenerMarca(p)} ${obtenerLinea(p)} ${p.gender || p.genero || ""} ${p.clima || ""} ${p.ocasion || ""} ${p.familia || ""} ${p.notes || p.notas || ""}`
      );

      let score = 0;
      tokens.forEach((t) => {
        if (nombreNorm.includes(t)) score += 6;
        if (marcaNorm.includes(t)) score += 4;
        if (lineaNorm.includes(t)) score += 2;
        if (todoNorm.includes(t)) score += 1;
      });

      return { perfume: p, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return puntuados.map((item) => item.perfume);
}

function buscarEnCatalogoPorNombreAproximado(nombreBuscado) {
  const objetivo = normalizar(nombreBuscado);
  if (!objetivo) return null;

  const exacto = catalogoCompleto.find((p) => normalizar(obtenerNombre(p)).includes(objetivo));
  if (exacto) return exacto;

  const palabras = objetivo.split(/\s+/).filter((w) => w.length >= 3);
  if (palabras.length === 0) return null;

  let mejor = null;
  let mejorScore = 0;
  for (const p of catalogoCompleto) {
    const n = normalizar(obtenerNombre(p));
    let score = 0;
    for (const w of palabras) {
      if (n.includes(w)) score += 1;
    }
    if (score > mejorScore) {
      mejorScore = score;
      mejor = p;
    }
  }
  return mejorScore >= Math.min(2, palabras.length) ? mejor : null;
}

function responderConsultaDupe(preguntaTexto) {
  const q = limpiarVariantesComunes(normalizar(preguntaTexto));
  const mencionaDupe =
    q.includes("dupe") ||
    q.includes("inspirado") ||
    q.includes("parece") ||
    q.includes("parecido") ||
    q.includes("alternativa") ||
    q.includes("equivalente") ||
    q.includes("similar") ||
    q.includes("clon");

  if (!mencionaDupe) return null;

  for (const rel of RELACIONES_DUPES) {
    const origNorm = normalizar(rel.original);
    const dupesNorm = rel.dupes.map((d) => normalizar(d));

    const matchOriginal =
      q.includes(origNorm) ||
      origNorm.split(/\s+/).filter((w) => w.length >= 4).every((w) => q.includes(w));

    const matchDupe = dupesNorm.some(
      (dNorm) =>
        q.includes(dNorm) ||
        dNorm
          .replace(/\(.*?\)/g, "")
          .trim()
          .split(/\s+/)
          .filter((w) => w.length >= 3)
          .every((w) => q.includes(w))
    );

    if (matchOriginal || matchDupe) {
      const fichasCatalogo = rel.dupes.map((nombreDupe) => ({
        nombre: nombreDupe,
        perfume: buscarEnCatalogoPorNombreAproximado(nombreDupe)
      }));

      const itemsHtml = fichasCatalogo
        .map(({ nombre, perfume }) => {
          if (perfume) {
            const precio = obtenerPrecioPerfume(perfume);
            const waUrl = construirUrlConsultaExistencia(obtenerNombre(perfume));
            return `• <strong>${obtenerNombre(perfume)}</strong> (${obtenerLinea(perfume)}) — <strong>${formatearCOP(precio)}</strong> (1 cuota transf./efectivo 5% OFF: <span class="text-transfer-ref">${formatearDescuentoUnaCuotaLinea(precio)}</span>) · <a href="${waUrl}" target="_blank" rel="noopener noreferrer">Consultar existencia</a>`;
          }
          const waUrl = construirUrlConsultaProducto(nombre);
          return `• <strong>${nombre}</strong> — <a href="${waUrl}" target="_blank" rel="noopener noreferrer">Preguntar disponibilidad al 3117575021</a>`;
        })
        .join("<br>");

      return `
        <strong>Comparación / Dupe:</strong><br>
        • <strong>Referencia:</strong> ${rel.original} (${rel.categoriaOriginal})<br>
        • <strong>Alternativa / Dupe en catálogo:</strong><br>${itemsHtml}<br>
        • <strong>Por qué se comparan:</strong> ${rel.resumen}
      `;
    }
  }

  return null;
}

function obtenerReferenciaCuriosa(perfume) {
  const nombreNorm = normalizar(obtenerNombre(perfume));
  const claves = Object.keys(FICHA_CURIOSA_REFERENCIA).sort((a, b) => b.length - a.length);
  for (const clave of claves) {
    if (nombreNorm.includes(clave)) {
      return FICHA_CURIOSA_REFERENCIA[clave];
    }
  }
  return null;
}

function generarDatoCuriosoPerfume(perfume) {
  const datoDirecto =
    perfume.dato_curioso || perfume.datoCurioso || perfume.curiosidad || perfume.trivia || "";
  if (datoDirecto && datoDirecto.toString().trim()) {
    return datoDirecto.toString().trim();
  }

  const nombre = obtenerNombre(perfume);
  const marca = obtenerMarca(perfume) || "su casa perfumista";
  const linea = obtenerLinea(perfume);
  const notas = (perfume.notes || perfume.notas || "").toString().trim();
  const clima = (perfume.clima || "").toString().trim();
  const ocasion = (perfume.ocasion || "").toString().trim();
  const familia = (perfume.familia || "").toString().trim();
  const ref = obtenerReferenciaCuriosa(perfume);

  const partes = [];
  if (ref) {
    partes.push(`Pertenece a <strong>${ref.casa}</strong> y su lanzamiento de referencia fue en <strong>${ref.lanzamiento}</strong> dentro de la línea <strong>${linea}</strong>.`);
    partes.push(`<strong>Dupe / comparación:</strong> ${ref.inspiracion}.`);
  } else {
    partes.push(`Pertenece a la casa <strong>${marca}</strong> en la línea <strong>${linea}</strong>.`);
    if (normalizar(linea).includes("arab")) {
      partes.push(`<strong>Dupe / estilo árabe:</strong> las casas árabes suelen reinterpretar ADN dulces, especiados, ambarados o frutales intensos con gran proyección y fijación.`);
    } else if (normalizar(linea).includes("nicho")) {
      partes.push(`<strong>Estilo nicho:</strong> suele priorizar mezclas más artísticas y concentradas que las fragancias comerciales convencionales.`);
    } else {
      partes.push(`<strong>Estilo diseñador:</strong> busca equilibrio, versatilidad y fácil recordación para el día a día o salidas.`);
    }
  }

  if (notas) {
    partes.push(`<strong>Notas clave:</strong> ${notas}.`);
  }
  if (clima || ocasion || familia) {
    partes.push(
      `<strong>Momento ideal:</strong> familia <strong>${familia || "variada"}</strong>, pensado para <strong>${clima || "todo clima"}</strong> y <strong>${ocasion || "uso versátil"}</strong>.`
    );
  }

  return `<strong>Dato de ${nombre}:</strong><br>${partes.join("<br>")}`;
}

function obtenerRespuestaFaq(q) {
  if (
    q.includes("preguntas frecuentes") ||
    q.includes("faq") ||
    q.includes("ayuda") ||
    q.includes("menu") ||
    q.includes("que puedes hacer")
  ) {
    return `
      <strong>Preguntas Frecuentes — AROCAM (Nechí, Antioquia):</strong><br>
      • <strong>Precios:</strong> Diseñador <strong>$155.000 COP</strong> · Árabe <strong>$165.000 COP</strong> · Nicho <strong>$170.000 COP</strong>.<br>
      • <strong>5% de descuento:</strong> Aplica pagando en <strong>1 sola cuota</strong> por transferencia o efectivo.<br>
      • <strong>Cuotas:</strong> Máximo a <strong>2 cuotas</strong> (quincenal o mensual), sin el descuento del 5%.<br>
      • <strong>Domicilios:</strong> Gratis en <strong>Nechí, Antioquia</strong>. Confirma existencias por WhatsApp al <strong>3117575021</strong>.<br>
      • <strong>Datos curiosos y dupes:</strong> Escribe por ejemplo <em>"dupe de Creed Aventus"</em>, <em>"dato curioso de Khamrah"</em> o <em>"cuándo salió Yara"</em>.
    `;
  }

  if (q.includes("precio") || q.includes("cuesta") || q.includes("valen") || q.includes("cuanto")) {
    return `
      En AROCAM manejamos 3 líneas:<br>
      • <strong>Diseñador:</strong> $155.000 COP (1 cuota transf./efectivo -5%: <strong>$147.250 COP</strong>)<br>
      • <strong>Árabe:</strong> $165.000 COP (1 cuota transf./efectivo -5%: <strong>$156.750 COP</strong>)<br>
      • <strong>Nicho:</strong> $170.000 COP (1 cuota transf./efectivo -5%: <strong>$161.500 COP</strong>)<br>
      Domicilios gratis en Nechí, Antioquia.
    `;
  }

  if (q.includes("cuota") || q.includes("descuento") || q.includes("efectivo") || q.includes("transferencia") || q.includes("pago")) {
    return `
      • <strong>1 sola cuota (transferencia o efectivo):</strong> tienes <strong>5% de descuento</strong>.<br>
      • <strong>2 cuotas (quincenal o mensual):</strong> es el plazo máximo permitido y no lleva el 5% de descuento.<br>
      Puedes simularlo directo en el carrito antes de enviar tu pedido.
    `;
  }

  if (q.includes("domicilio") || q.includes("envio") || q.includes("nechi") || q.includes("existencia") || q.includes("stock") || q.includes("whatsapp")) {
    return `
      Los <strong>domicilios son gratis en Nechí, Antioquia</strong>. Como la rotación cambia, confirma siempre la disponibilidad escribiendo al WhatsApp <strong>3117575021</strong>.
    `;
  }

  return null;
}

function responderPreguntaBot(preguntaTexto) {
  const respuestaDupe = responderConsultaDupe(preguntaTexto);
  if (respuestaDupe) {
    return respuestaDupe;
  }

  const q = limpiarVariantesComunes(normalizar(preguntaTexto));
  const queryActual = filtrosActivos.busqueda.trim();
  const coincidencias = buscarPerfumesPorConsulta(q);
  const perfumeObjetivo = coincidencias[0] || null;

  const respuestaFaq = obtenerRespuestaFaq(q);
  if (respuestaFaq && !perfumeObjetivo) {
    return respuestaFaq;
  }

  const pideCuriosoODupe =
    q.includes("dato curioso") ||
    q.includes("curiosidad") ||
    q.includes("trivia") ||
    q.includes("sabias") ||
    q.includes("dupe") ||
    q.includes("inspirado") ||
    q.includes("parece") ||
    q.includes("salio") ||
    q.includes("creo") ||
    q.includes("creacion") ||
    q.includes("lanzamiento") ||
    q.includes("casa");

  const pideNotas =
    q.includes("nota") ||
    q.includes("notas") ||
    q.includes("huele") ||
    q.includes("aroma") ||
    q.includes("acorde");

  const pideClimaYOvasion =
    q.includes("clima") ||
    q.includes("calor") ||
    q.includes("frio") ||
    q.includes("noche") ||
    q.includes("dia") ||
    q.includes("ocasion") ||
    q.includes("familia") ||
    q.includes("genero");

  if (pideCuriosoODupe) {
    if (perfumeObjetivo) {
      const precio = obtenerPrecioPerfume(perfumeObjetivo);
      const waUrl = construirUrlConsultaExistencia(obtenerNombre(perfumeObjetivo));
      return `${generarDatoCuriosoPerfume(perfumeObjetivo)}<br><strong>Valor:</strong> ${formatearCOP(precio)} (1 cuota transf./efectivo 5% OFF: <span class="text-transfer-ref">${formatearDescuentoUnaCuotaLinea(precio)}</span>). <a href="${waUrl}" target="_blank" rel="noopener noreferrer">Consultar existencia al 3117575021</a>.`;
    }
    if (catalogoCompleto.length > 0) {
      const aleatorio = catalogoCompleto[Math.floor(Math.random() * catalogoCompleto.length)];
      const precio = obtenerPrecioPerfume(aleatorio);
      const waUrl = construirUrlConsultaExistencia(obtenerNombre(aleatorio));
      return `${generarDatoCuriosoPerfume(aleatorio)}<br><strong>Valor:</strong> ${formatearCOP(precio)} (1 cuota transf./efectivo 5% OFF: <span class="text-transfer-ref">${formatearDescuentoUnaCuotaLinea(precio)}</span>). <a href="${waUrl}" target="_blank" rel="noopener noreferrer">Consultar existencia al 3117575021</a>.`;
    }
    return `Dime el nombre de un perfume del catálogo (por ejemplo: <em>"dupe de Creed Aventus"</em>, <em>"dato curioso de Khamrah"</em> o <em>"cuándo salió Yara"</em>) y te doy su ficha curiosa.<br><br>Si no está en el catálogo, consúltalo al <a href="${construirUrlConsultaProducto(queryActual)}" target="_blank" rel="noopener noreferrer">WhatsApp 3117575021</a>.`;
  }

  if ((pideNotas || pideClimaYOvasion) && perfumeObjetivo) {
    const p = perfumeObjetivo;
    const nombre = obtenerNombre(p);
    const notas = p.notes || p.notas || "No especificadas en ficha";
    const clima = p.clima || "Todo clima";
    const ocasion = p.ocasion || "Uso versátil";
    const familia = p.familia || "Colección AROCAM";
    const genero = p.gender || p.genero || "—";
    const precio = obtenerPrecioPerfume(p);
    const waUrl = construirUrlConsultaExistencia(nombre);

    return `<strong>${nombre}</strong> (${obtenerMarca(p) || "—"} · ${obtenerLinea(p)} · ${genero}):<br>• <strong>Notas:</strong> ${notas}<br>• <strong>Familia olfativa:</strong> ${familia}<br>• <strong>Clima y ocasión:</strong> ${clima} · ${ocasion}<br>• <strong>Valor:</strong> <strong>${formatearCOP(precio)}</strong> (1 cuota transf./efectivo 5% OFF: <span class="text-transfer-ref">${formatearDescuentoUnaCuotaLinea(precio)}</span>). <a href="${waUrl}" target="_blank" rel="noopener noreferrer">Preguntar existencia</a>.`;
  }

  if (coincidencias.length > 0) {
    const resumen = coincidencias
      .slice(0, 3)
      .map((p) => {
        const precio = obtenerPrecioPerfume(p);
        return `• <strong>${obtenerNombre(p)}</strong> (${obtenerLinea(p)}) — <strong>${formatearCOP(precio)}</strong>`;
      })
      .join("<br>");
    return `${generarDatoCuriosoPerfume(perfumeObjetivo)}<br><br>También encontré:<br>${resumen}<br><br><a href="${construirUrlConsultaProducto(queryActual)}" target="_blank" rel="noopener noreferrer">Consultar al 3117575021</a>.`;
  }

  if (respuestaFaq) {
    return respuestaFaq;
  }

  return `¡Hola! Pregúntame por <strong>precios</strong>, <strong>cuotas / 5% OFF</strong>, <strong>domicilios en Nechí</strong> o escribe <em>"dupe de ..."</em> / <em>"dato curioso de ..."</em> con el nombre de cualquier perfume.<br><br>También puedes escribir directo al <a href="${construirUrlConsultaProducto(queryActual)}" target="_blank" rel="noopener noreferrer">WhatsApp 3117575021</a>.`;
}

function conectarAsistenteChat() {
  const toggleBtn = document.getElementById("btnAbrirBotArocam");
  const panelChat = document.getElementById("panelBotArocam");
  const cerrarBtn = document.getElementById("btnCerrarBotArocam");
  const formChat = document.getElementById("formBotArocam");
  const inputChat = document.getElementById("inputBotArocam");
  const mensajesChat = document.getElementById("mensajesBotArocam");

  if (!toggleBtn || !panelChat || !formChat || !inputChat || !mensajesChat) return;

  const abrirPanel = () => {
    panelChat.classList.add("open");
    setTimeout(() => inputChat.focus(), 50);
  };

  const cerrarPanel = () => {
    panelChat.classList.remove("open");
  };

  toggleBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (panelChat.classList.contains("open")) {
      cerrarPanel();
    } else {
      abrirPanel();
    }
  });

  if (cerrarBtn) {
    cerrarBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      cerrarPanel();
    });
  }

  const enviarMensajeAlChat = (texto) => {
    const limpio = (texto || "").trim();
    if (!limpio) return;

    const burbujaUsuario = document.createElement("div");
    burbujaUsuario.className = "bot-burbuja-user";
    burbujaUsuario.textContent = limpio;
    mensajesChat.appendChild(burbujaUsuario);

    const respuestaHtml = responderPreguntaBot(limpio);
    const burbujaBot = document.createElement("div");
    burbujaBot.className = "bot-burbuja-bot";
    burbujaBot.innerHTML = respuestaHtml;
    mensajesChat.appendChild(burbujaBot);

    inputChat.value = "";
    mensajesChat.scrollTop = mensajesChat.scrollHeight;
  };

  panelChat.querySelectorAll(".bot-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const preguntaChip = chip.getAttribute("data-pregunta") || chip.textContent;
      enviarMensajeAlChat(preguntaChip);
    });
  });

  if (mensajesChat.children.length === 0) {
    const bienvenida = document.createElement("div");
    bienvenida.className = "bot-burbuja-bot";
    bienvenida.innerHTML = obtenerRespuestaFaq("preguntas frecuentes");
    mensajesChat.appendChild(bienvenida);
  }

  formChat.addEventListener("submit", (e) => {
    e.preventDefault();
    enviarMensajeAlChat(inputChat.value);
  });
}

async function iniciarCatalogo() {
  conectarEventos();
  conectarAsistenteChat();
  actualizarSeleccionUI();

  try {
    const resp = await fetch(RUTA_JSON, { cache: "no-store" });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    catalogoCompleto = Array.isArray(data) ? data : data.perfumes || data.fragrances || [];
    catalogoFiltrado = [...catalogoCompleto];
    poblarCasas();
    renderizarCatalogo();
  } catch (err) {
    const contenedor = document.getElementById("catalogo");
    if (contenedor) {
      contenedor.innerHTML = `
        <div class="col-12 text-center py-5">
          <p class="text-danger mb-2">No se pudo cargar el catálogo (${err.message}).</p>
          <p class="small text-muted">Verifica que el archivo <code>${RUTA_JSON}</code> exista y esté abierto mediante un servidor local (como Live Server).</p>
        </div>
      `;
    }
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciarCatalogo);
} else {
  iniciarCatalogo();
}