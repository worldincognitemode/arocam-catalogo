const NUMERO_WHATSAPP = "573117575021";
const RUTA_JSON = "data/fragrances_con_imagenes.json";
const IMAGEN_RESPALDO = "./public/logo.jpg";
const DESCUENTO_TRANSFERENCIA = 0.05;

let todasLasFragancias = [];
let carrito = [];

try {
  carrito = JSON.parse(localStorage.getItem("arocam_carrito") || "[]");
  if (!Array.isArray(carrito)) carrito = [];
} catch (e) {
  carrito = [];
}

let filtroLinea = "Todas";
let filtroGenero = "Todos";
let filtroCasa = "Todas";
let filtroClima = "Todos";
let filtroOcasion = "Todas";
let filtroFamilia = "Todas";
let textoBusqueda = "";

const inputBusqueda = document.getElementById("buscador");
const selectCasa = document.getElementById("selectCasa");
const contenedorCatalogo = document.getElementById("catalogo");
const contadorResultados = document.getElementById("contadorResultados");
const btnLimpiarFiltros = document.getElementById("btnLimpiarFiltros");

const listaCarrito = document.getElementById("listaCarrito");
const metodoPagoSelect = document.getElementById("metodoPago");
const filaSubtotalBase = document.getElementById("filaSubtotalBase");
const subtotalBaseCarrito = document.getElementById("subtotalBaseCarrito");
const filaDescuento = document.getElementById("filaDescuento");
const descuentoCarrito = document.getElementById("descuentoCarrito");
const totalCarritoEl = document.getElementById("totalCarrito");
const notaPagoCarrito = document.getElementById("notaPagoCarrito");
const badgeCarrito = document.getElementById("badgeCarrito");
const badgeCarritoMovil = document.getElementById("badgeCarritoMovil");
const btnEnviarPedidoWa = document.getElementById("btnEnviarPedidoWa");
const btnVaciarCarrito = document.getElementById("btnVaciarCarrito");
const nombreClienteInput = document.getElementById("nombreCliente");
const ciudadClienteInput = document.getElementById("ciudadCliente");

function escapeHtml(valor) {
  return String(valor ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function etiquetaClima(clima) {
  const mapa = {
    Verano: "Verano",
    Invierno: "Invierno",
    Primavera: "Primavera",
    Otoño: "Otoño"
  };
  return mapa[clima] || clima || "Versátil";
}

function precioTransferencia(precioBase) {
  const base = Number(precioBase || 0);
  return Math.round(base * (1 - DESCUENTO_TRANSFERENCIA));
}

function esTransferencia() {
  return metodoPagoSelect && metodoPagoSelect.value === "transferencia";
}

function urlPedirFotoWa(perfume) {
  const texto = `Hola *AROCAM*, ¿me podrías enviar foto de *${perfume.name}* (${perfume.brand || "Catálogo"})?`;
  return `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

function configurarFiltros() {
  document.querySelectorAll("[data-linea]").forEach((btn) => {
    btn.addEventListener("click", () => {
      filtroLinea = btn.getAttribute("data-linea");
      filtroCasa = "Todas";
      llenarCasas(todasLasFragancias);
      actualizarBotonesActivos();
      renderizarCatalogo();
    });
  });

  document.querySelectorAll("[data-genero]").forEach((btn) => {
    btn.addEventListener("click", () => {
      filtroGenero = btn.getAttribute("data-genero");
      filtroCasa = "Todas";
      llenarCasas(todasLasFragancias);
      actualizarBotonesActivos();
      renderizarCatalogo();
    });
  });

  document.querySelectorAll("[data-clima]").forEach((btn) => {
    btn.addEventListener("click", () => {
      filtroClima = btn.getAttribute("data-clima");
      actualizarBotonesActivos();
      renderizarCatalogo();
    });
  });

  document.querySelectorAll("[data-ocasion]").forEach((btn) => {
    btn.addEventListener("click", () => {
      filtroOcasion = btn.getAttribute("data-ocasion");
      actualizarBotonesActivos();
      renderizarCatalogo();
    });
  });

  document.querySelectorAll("[data-familia]").forEach((btn) => {
    btn.addEventListener("click", () => {
      filtroFamilia = btn.getAttribute("data-familia");
      actualizarBotonesActivos();
      renderizarCatalogo();
    });
  });

  if (selectCasa) {
    selectCasa.addEventListener("change", (e) => {
      filtroCasa = e.target.value;
      renderizarCatalogo();
    });
  }

  if (inputBusqueda) {
    inputBusqueda.addEventListener("input", (e) => {
      textoBusqueda = e.target.value.trim().toLowerCase();
      renderizarCatalogo();
    });
  }

  if (btnLimpiarFiltros) {
    btnLimpiarFiltros.addEventListener("click", () => {
      filtroLinea = "Todas";
      filtroGenero = "Todos";
      filtroCasa = "Todas";
      filtroClima = "Todos";
      filtroOcasion = "Todas";
      filtroFamilia = "Todas";
      textoBusqueda = "";
      if (inputBusqueda) inputBusqueda.value = "";
      llenarCasas(todasLasFragancias);
      if (selectCasa) selectCasa.value = "Todas";
      actualizarBotonesActivos();
      renderizarCatalogo();
    });
  }

  if (metodoPagoSelect) {
    metodoPagoSelect.addEventListener("change", () => {
      renderizarCarrito();
    });
  }
}

function actualizarBotonesActivos() {
  document.querySelectorAll("[data-linea]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-linea") === filtroLinea);
  });
  document.querySelectorAll("[data-genero]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-genero") === filtroGenero);
  });
  document.querySelectorAll("[data-clima]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-clima") === filtroClima);
  });
  document.querySelectorAll("[data-ocasion]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-ocasion") === filtroOcasion);
  });
  document.querySelectorAll("[data-familia]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-familia") === filtroFamilia);
  });
}

function llenarCasas(fragancias) {
  if (!selectCasa) return;
  const disponibles = fragancias.filter((item) => {
    const coincideLinea =
      filtroLinea === "Todas" ||
      (item.line && item.line.toLowerCase() === filtroLinea.toLowerCase());
    const coincideGenero =
      filtroGenero === "Todos" ||
      (item.gender && item.gender.toLowerCase() === filtroGenero.toLowerCase());
    return coincideLinea && coincideGenero;
  });

  const casasUnicas = [
    ...new Set(disponibles.map((f) => f.brand).filter(Boolean))
  ].sort((a, b) => a.localeCompare(b, "es"));

  if (!casasUnicas.includes(filtroCasa)) {
    filtroCasa = "Todas";
  }

  selectCasa.innerHTML =
    `<option value="Todas">Todas las casas / marcas</option>` +
    casasUnicas.map((casa) => `<option value="${escapeHtml(casa)}">${escapeHtml(casa)}</option>`).join("");
  selectCasa.value = filtroCasa;
}

function abrirDetallePerfume(idPerfume) {
  const p = todasLasFragancias.find((item) => String(item.id) === String(idPerfume));
  if (!p) return;

  const baseNum = Number(p.price || 0);
  const precioCol = baseNum.toLocaleString("es-CO");
  const transfCol = precioTransferencia(baseNum).toLocaleString("es-CO");
  const srcImagen = escapeHtml(p.image || `./images/perfumes/${p.id}.jpg`);
  const idSeguro = escapeHtml(p.id);
  const linkFoto = escapeHtml(urlPedirFotoWa(p));

  const modalTitulo = document.getElementById("modalTitulo");
  const modalCuerpo = document.getElementById("modalCuerpo");
  if (!modalTitulo || !modalCuerpo) return;

  modalTitulo.textContent = p.name || "Fragancia";
  modalCuerpo.innerHTML = `
    <div class="text-center mb-2 p-3 rounded" style="background: #f2f0ea;">
      <img src="${srcImagen}" alt="${escapeHtml(p.name)}" style="max-height: 210px; object-fit: contain;" onerror="this.onerror=null; this.src='${IMAGEN_RESPALDO}';" />
    </div>
    <div class="text-center mb-3">
      <a href="${linkFoto}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-matte-outline">
        <i class="bi bi-camera me-1"></i> Pedir foto por WhatsApp
      </a>
    </div>
    <div class="d-flex flex-wrap gap-2 mb-2">
      <span class="badge bg-dark">${escapeHtml(p.line || "Catálogo")}</span>
      <span class="badge bg-secondary">${escapeHtml(p.gender || "Unisex")}</span>
      <span class="badge bg-light text-dark border">${escapeHtml(p.brand || "Casa")}</span>
      <span class="badge bg-light text-dark border">Clima: ${escapeHtml(etiquetaClima(p.clima))}</span>
    </div>
    <p class="small fw-semibold mb-2">Ocasión ideal: <span class="text-secondary">${escapeHtml(p.ocasion || "Todo uso")} ${p.familia ? `· ${escapeHtml(p.familia)}` : ""}</span></p>
    <p class="small mb-2"><strong>Notas olfativas:</strong> ${escapeHtml(p.notes || "Por consultar")}</p>
    <p class="small text-muted mb-3">${escapeHtml(p.description || "")}</p>
    <div class="d-flex justify-content-between align-items-center pt-3 border-top gap-2">
      <div>
        <div class="price-matte">$${precioCol} COP</div>
        <div class="small text-success fw-semibold">Transferencia (-5%): $${transfCol} COP</div>
      </div>
      <button type="button" class="btn btn-gold-matte px-4" onclick="agregarAlCarrito('${idSeguro}')" data-bs-dismiss="modal">
        <i class="bi bi-bag-plus me-1"></i> Añadir a mi selección
      </button>
    </div>
  `;

  const modalEl = document.getElementById("modalDetallePerfume");
  if (modalEl && window.bootstrap) {
    bootstrap.Modal.getOrCreateInstance(modalEl).show();
  }
}

function renderizarCatalogo() {
  if (!contenedorCatalogo) return;

  const filtradas = todasLasFragancias.filter((item) => {
    const coincideLinea =
      filtroLinea === "Todas" ||
      (item.line && item.line.toLowerCase() === filtroLinea.toLowerCase());

    const coincideGenero =
      filtroGenero === "Todos" ||
      (item.gender && item.gender.toLowerCase() === filtroGenero.toLowerCase());

    const coincideCasa =
      filtroCasa === "Todas" || (item.brand && item.brand === filtroCasa);

    const coincideClima =
      filtroClima === "Todos" ||
      (item.clima && item.clima.toLowerCase() === filtroClima.toLowerCase());

    const coincideOcasion =
      filtroOcasion === "Todas" ||
      (item.ocasion && item.ocasion.toLowerCase() === filtroOcasion.toLowerCase());

    const coincideFamilia =
      filtroFamilia === "Todas" ||
      (item.familia && item.familia.toLowerCase() === filtroFamilia.toLowerCase());

    const textoItem = [
      item.name,
      item.brand,
      item.line,
      item.gender,
      item.notes,
      item.description,
      item.clima,
      item.ocasion,
      item.familia
    ]
      .join(" ")
      .toLowerCase();

    const coincideTexto = !textoBusqueda || textoItem.includes(textoBusqueda);

    return (
      coincideLinea &&
      coincideGenero &&
      coincideCasa &&
      coincideClima &&
      coincideOcasion &&
      coincideFamilia &&
      coincideTexto
    );
  });

  if (contadorResultados) {
    contadorResultados.textContent = `Exhibiendo ${filtradas.length} de ${todasLasFragancias.length} fragancias · 5% OFF transferencia · Contra entrega Valle de Aburrá`;
  }

  if (!filtradas.length) {
    contenedorCatalogo.innerHTML = `
      <div class="col-12">
        <div class="alert alert-light border text-center">
          No encontramos fragancias con esta combinación. Haz clic en <strong>"Restablecer"</strong> para explorar toda la colección.
        </div>
      </div>`;
    return;
  }

  contenedorCatalogo.innerHTML = filtradas
    .map((p) => {
      const idSeguro = escapeHtml(p.id);
      const nombreSeguro = escapeHtml(p.name);
      const marcaSeguro = escapeHtml(p.brand || "");
      const lineaSeguro = escapeHtml(p.line || "Catálogo");
      const generoSeguro = escapeHtml(p.gender || "Unisex");
      const climaSeguro = escapeHtml(etiquetaClima(p.clima));
      const ocasionSeguro = escapeHtml(p.ocasion || "Todo uso");
      const familiaSeguro = p.familia ? ` · ${escapeHtml(p.familia)}` : "";
      const notasSeguro = escapeHtml(p.notes || "Por consultar");
      const descSeguro = escapeHtml(p.description || "");
      const baseNum = Number(p.price || 0);
      const precioCol = baseNum.toLocaleString("es-CO");
      const transfCol = precioTransferencia(baseNum).toLocaleString("es-CO");
      const srcImagen = escapeHtml(p.image || `./images/perfumes/${p.id}.jpg`);
      const linkFoto = escapeHtml(urlPedirFotoWa(p));

      return `
      <div class="col">
        <article class="card h-100 card-perfume">
          <div class="card-img-stage" onclick="abrirDetallePerfume('${idSeguro}')">
            <img
              class="card-img-perfume"
              src="${srcImagen}"
              alt="${nombreSeguro} - ${marcaSeguro}"
              loading="lazy"
              onerror="this.onerror=null; this.src='${IMAGEN_RESPALDO}';"
            />
            <button type="button" class="btn-quick-view" title="Ver ficha completa" aria-label="Ver ficha completa">
              <i class="bi bi-eye"></i>
            </button>
          </div>

          <div class="card-body d-flex flex-column p-3">
            <div class="d-flex justify-content-between align-items-center mb-1">
              <span class="tag-line-matte">${lineaSeguro} · ${generoSeguro}</span>
              <span class="tag-meta-matte">${marcaSeguro}</span>
            </div>

            <h2 class="perfume-title fw-bold mb-2">${nombreSeguro}</h2>

            <div class="d-flex flex-wrap gap-1 mb-2">
              <span class="ocasion-pill-matte">Clima: ${climaSeguro}</span>
              <span class="ocasion-pill-matte">${ocasionSeguro}${familiaSeguro}</span>
            </div>

            <div class="mb-2">
              <a href="${linkFoto}" target="_blank" rel="noopener noreferrer" class="small text-secondary text-decoration-none">
                <i class="bi bi-camera me-1"></i>¿No ves la foto? Pídela por WhatsApp
              </a>
            </div>

            <p class="notes-text mb-2">
              <strong class="text-dark">Notas:</strong> ${notasSeguro}
            </p>
            <p class="desc-text flex-grow-1 mb-3">
              ${descSeguro}
            </p>

            <div class="mt-auto pt-3 border-top">
              <div class="d-flex justify-content-between align-items-baseline mb-1">
                <span class="small text-muted">Valor</span>
                <span class="price-matte">$${precioCol} COP</span>
              </div>
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="small text-success fw-semibold">Transferencia (-5%)</span>
                <span class="small text-success fw-bold">$${transfCol} COP</span>
              </div>
              <button type="button" class="btn btn-gold-matte btn-sm w-100 py-2" onclick="agregarAlCarrito('${idSeguro}')">
                <i class="bi bi-bag-plus me-1"></i> Añadir al carrito
              </button>
            </div>
          </div>
        </article>
      </div>
    `;
    })
    .join("");
}

function guardarCarrito() {
  try {
    localStorage.setItem("arocam_carrito", JSON.stringify(carrito));
  } catch (e) {
    // Ignorar errores de almacenamiento si el navegador los bloquea
  }
  renderizarCarrito();
}

function agregarAlCarrito(idPerfume) {
  const producto = todasLasFragancias.find((p) => String(p.id) === String(idPerfume));
  if (!producto) return;

  const existente = carrito.find((item) => String(item.id) === String(idPerfume));
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      id: producto.id,
      name: producto.name,
      brand: producto.brand,
      price: Number(producto.price || 0),
      cantidad: 1
    });
  }

  guardarCarrito();

  const toastEl = document.getElementById("toastAgregado");
  const toastTexto = document.getElementById("toastTexto");
  if (toastEl && toastTexto && window.bootstrap) {
    toastTexto.textContent = `${producto.name} añadido a tu selección`;
    bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 1800 }).show();
  }
}

function cambiarCantidad(idPerfume, delta) {
  const index = carrito.findIndex((item) => String(item.id) === String(idPerfume));
  if (index === -1) return;

  carrito[index].cantidad += delta;
  if (carrito[index].cantidad <= 0) {
    carrito.splice(index, 1);
  }
  guardarCarrito();
}

function eliminarDelCarrito(idPerfume) {
  carrito = carrito.filter((item) => String(item.id) !== String(idPerfume));
  guardarCarrito();
}

function renderizarCarrito() {
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const subtotalBase = carrito.reduce((acc, item) => acc + Number(item.price || 0) * item.cantidad, 0);
  const usaTransferencia = esTransferencia();
  const montoDescuento = usaTransferencia ? Math.round(subtotalBase * DESCUENTO_TRANSFERENCIA) : 0;
  const totalFinal = subtotalBase - montoDescuento;

  if (badgeCarrito) badgeCarrito.textContent = totalUnidades;
  if (badgeCarritoMovil) badgeCarritoMovil.textContent = totalUnidades;

  if (filaSubtotalBase && subtotalBaseCarrito) {
    filaSubtotalBase.classList.toggle("d-none", !usaTransferencia || carrito.length === 0);
    filaSubtotalBase.classList.toggle("d-flex", usaTransferencia && carrito.length > 0);
    subtotalBaseCarrito.textContent = `$${subtotalBase.toLocaleString("es-CO")} COP`;
  }

  if (filaDescuento && descuentoCarrito) {
    filaDescuento.classList.toggle("d-none", !usaTransferencia || carrito.length === 0);
    filaDescuento.classList.toggle("d-flex", usaTransferencia && carrito.length > 0);
    descuentoCarrito.textContent = `-$${montoDescuento.toLocaleString("es-CO")} COP`;
  }

  if (totalCarritoEl) {
    totalCarritoEl.textContent = `$${totalFinal.toLocaleString("es-CO")} COP`;
  }

  if (notaPagoCarrito) {
    notaPagoCarrito.textContent = usaTransferencia
      ? "Aplicado 5% de descuento por transferencia. Confirma tu comprobante por WhatsApp."
      : "Pago contra entrega en el Valle de Aburrá. Ahorra 5% pagando por transferencia.";
  }

  if (btnEnviarPedidoWa) btnEnviarPedidoWa.disabled = carrito.length === 0;

  if (!listaCarrito) return;

  if (carrito.length === 0) {
    listaCarrito.innerHTML = `<p class="text-muted text-center my-5">Tu selección está vacía. Explora la colección y añade tus fragancias favoritas.</p>`;
    return;
  }

  listaCarrito.innerHTML = carrito
    .map((item) => {
      const idSeguro = escapeHtml(item.id);
      const nombreSeguro = escapeHtml(item.name);
      const marcaSeguro = escapeHtml(item.brand || "");
      const precioUnitario = usaTransferencia ? precioTransferencia(item.price) : Number(item.price || 0);
      const subtotal = (precioUnitario * item.cantidad).toLocaleString("es-CO");

      return `
      <div class="cart-item-matte p-3 mb-2">
        <div class="d-flex justify-content-between align-items-start gap-2">
          <div>
            <div class="fw-bold small">${nombreSeguro}</div>
            <div class="text-muted" style="font-size: 0.76rem;">${marcaSeguro} · $${precioUnitario.toLocaleString("es-CO")} c/u</div>
          </div>
          <button type="button" class="btn btn-sm text-danger p-0" onclick="eliminarDelCarrito('${idSeguro}')" title="Quitar" aria-label="Quitar">
            <i class="bi bi-trash"></i>
          </button>
        </div>
        <div class="d-flex justify-content-between align-items-center mt-2 pt-2 border-top">
          <div class="btn-group btn-group-sm" role="group">
            <button type="button" class="btn btn-matte-outline" onclick="cambiarCantidad('${idSeguro}', -1)">-</button>
            <span class="btn btn-light border disabled text-dark fw-bold">${item.cantidad}</span>
            <button type="button" class="btn btn-matte-outline" onclick="cambiarCantidad('${idSeguro}', 1)">+</button>
          </div>
          <span class="fw-bold small">$${subtotal} COP</span>
        </div>
      </div>
    `;
    })
    .join("");
}

if (btnVaciarCarrito) {
  btnVaciarCarrito.addEventListener("click", () => {
    carrito = [];
    guardarCarrito();
  });
}

if (btnEnviarPedidoWa) {
  btnEnviarPedidoWa.addEventListener("click", () => {
    if (carrito.length === 0) return;

    const nombre = nombreClienteInput ? nombreClienteInput.value.trim() : "";
    const ciudad = ciudadClienteInput ? ciudadClienteInput.value.trim() : "";
    const usaTransferencia = esTransferencia();
    const subtotalBase = carrito.reduce((acc, item) => acc + Number(item.price || 0) * item.cantidad, 0);
    const montoDescuento = usaTransferencia ? Math.round(subtotalBase * DESCUENTO_TRANSFERENCIA) : 0;
    const totalFinal = subtotalBase - montoDescuento;

    const lineasMensaje = [
      "Hola *AROCAM*, deseo solicitar las siguientes fragancias:",
      ""
    ];

    carrito.forEach((item, idx) => {
      const unitario = usaTransferencia ? precioTransferencia(item.price) : Number(item.price || 0);
      const sub = (unitario * item.cantidad).toLocaleString("es-CO");
      lineasMensaje.push(`${idx + 1}. *${item.name}* (${item.brand}) x${item.cantidad} = $${sub} COP`);
    });

    lineasMensaje.push("");
    if (usaTransferencia) {
      lineasMensaje.push(`*Subtotal normal:* $${subtotalBase.toLocaleString("es-CO")} COP`);
      lineasMensaje.push(`*Descuento transferencia (5%):* -$${montoDescuento.toLocaleString("es-CO")} COP`);
      lineasMensaje.push(`*Total con transferencia:* $${totalFinal.toLocaleString("es-CO")} COP`);
      lineasMensaje.push("*Modalidad:* Transferencia (5% OFF)");
    } else {
      lineasMensaje.push(`*Total estimado:* $${totalFinal.toLocaleString("es-CO")} COP`);
      lineasMensaje.push("*Modalidad:* Solo pago contra entrega (Valle de Aburrá)");
    }
    if (nombre) lineasMensaje.push(`*Cliente:* ${nombre}`);
    if (ciudad) lineasMensaje.push(`*Ubicación en Valle de Aburrá:* ${ciudad}`);
    lineasMensaje.push("_Quedo atento para confirmar disponibilidad, foto si la requiero y entrega._");

    const mensajeCodificado = encodeURIComponent(lineasMensaje.join("\n"));
    const urlWa = `https://wa.me/${NUMERO_WHATSAPP}?text=${mensajeCodificado}`;
    window.open(urlWa, "_blank", "noopener,noreferrer");
  });
}

async function iniciarApp() {
  configurarFiltros();
  renderizarCarrito();

  try {
    const res = await fetch(RUTA_JSON);
    if (!res.ok) throw new Error("No se pudo cargar el JSON");
    todasLasFragancias = await res.json();
    llenarCasas(todasLasFragancias);
    actualizarBotonesActivos();
    renderizarCatalogo();
  } catch (err) {
    if (contenedorCatalogo) {
      contenedorCatalogo.innerHTML = `
        <div class="col-12">
          <div class="alert alert-danger text-center">
            Revisa que <strong>${escapeHtml(RUTA_JSON)}</strong> exista. Ejecuta primero <code>python preparar_imagenes.py</code>.
          </div>
        </div>`;
    }
  }
}

iniciarApp();