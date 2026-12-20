/* ==========================================================================
   CHARADÍA AUTOMOTORES - Configuración y lógica principal
   ========================================================================== */

/**
 * ============================================================================
 * CONFIGURACIÓN (EDITABLE)
 * Modificá estos valores para actualizar teléfonos, horarios, tasa, autos,
 * reseñas y enlaces sin tocar el resto del código.
 * ============================================================================
 */
const CONFIGURACION = {
  nombreNegocio: "Charadía Automotores",
  direccion: "Alsina 245, Gualeguaychú, Entre Ríos (CP 2820)",

  // CONFIRMAR HORARIOS CON EL CLIENTE
  horarios: "Lunes a viernes (mañana y tarde) y sábados por la mañana",

  // Teléfonos y WhatsApp (formato internacional Argentina: 54 9 + código de área + número)
  telefonos: [
    { display: "3446-411366", wa: "5493446411366" },
    { display: "3446-546879", wa: "5493446546879" }
  ],

  instagramHandle: "@charadiaautomotores",
  instagramUrl: "https://www.instagram.com/charadiaautomotores/",

  // Ubicación y reseñas en Google (reemplazar por los enlaces oficiales del perfil de Google)
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Alsina+245,+Gualeguaych%C3%BA,+Entre+R%C3%ADos,+Argentina",
  googleMapsEmbed: "https://www.google.com/maps?q=Alsina+245,+Gualeguaych%C3%BA,+Entre+R%C3%ADos,+Argentina&output=embed",
  googleReviewsUrl: "https://www.google.com/maps/search/?api=1&query=Charad%C3%ADa+Automotores+Gualeguaych%C3%BA",

  // Calculadora de cuotas: Tasa Nominal Anual (%)
  // CONFIRMAR TASA REAL CON EL CLIENTE / BANCO
  tnaAnual: 58,

  // Catálogo de vehículos
  vehiculos: [
    {
      id: 1,
      nombre: "Fiat Argo Drive 1.3",
      anio: 2019,
      kilometraje: "76.000 km",
      condicion: "USADO",
      imagen: "assets/autos/auto-1.jpg"
    },
    {
      id: 2,
      nombre: "Toyota Yaris XS CVT",
      anio: 2026,
      kilometraje: "0km",
      condicion: "0KM",
      imagen: "assets/autos/auto-2.jpg"
    },
    {
      id: 3,
      nombre: "Chevrolet Tracker LT",
      anio: 2026,
      kilometraje: "0km",
      condicion: "0KM",
      imagen: "assets/autos/auto-3.jpg"
    },
    {
      id: 4,
      nombre: "Chevrolet S10 WT",
      anio: 2026,
      kilometraje: "0km",
      condicion: "0KM",
      imagen: "assets/autos/auto-4.jpg"
    }
  ],

  // PLACEHOLDER: Reemplazar estos textos de ejemplo por reseñas REALES de Google
  resenas: [
    {
      nombre: "Cliente de ejemplo #1 (Reemplazar por reseña real)",
      estrellas: 5,
      texto: "Excelente atención y transparencia desde el primer momento. Nos asesoraron con la financiación y retiramos el auto en tiempo y forma.",
      origen: "Reseña de ejemplo · Reemplazar por Google"
    },
    {
      nombre: "Cliente de ejemplo #2 (Reemplazar por reseña real)",
      estrellas: 5,
      texto: "Concesionaria tradicional de Gualeguaychú, gente de palabra. Tomaron mi usado a muy buen valor para pasarme a un 0km.",
      origen: "Reseña de ejemplo · Reemplazar por Google"
    },
    {
      nombre: "Cliente de ejemplo #3 (Reemplazar por reseña real)",
      estrellas: 5,
      texto: "Muy buena predisposición para explicar las cuotas fijas con Banco Entre Ríos. Trámite rápido y súper confiable.",
      origen: "Reseña de ejemplo · Reemplazar por Google"
    },
    {
      nombre: "Cliente de ejemplo #4 (Reemplazar por reseña real)",
      estrellas: 5,
      texto: "Hace años que la familia compra en Charadía. Unidades impecables y seguimiento postventa como corresponde.",
      origen: "Reseña de ejemplo · Reemplazar por Google"
    }
  ]
};

/* ==========================================================================
   UTILIDADES
   ========================================================================== */
function buildWhatsAppUrl(phoneNumber, message) {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

function formatARS(amount) {
  const rounded = Math.max(0, Math.round(amount));
  return "$ " + rounded.toLocaleString("es-AR");
}

function parseNumericInput(value) {
  const digits = String(value).replace(/\D/g, "");
  return digits ? parseInt(digits, 10) : 0;
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

/* ==========================================================================
   INICIALIZACIÓN GENERAL
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initDynamicLinksAndInfo();
  initHeaderAndMobileMenu();
  renderCatalog();
  initCalculator();
  initReviewsCarousel();
  initScrollReveal();
  initChatbot();
});

/* ==========================================================================
   ENLACES E INFORMACIÓN DINÁMICA DESDE CONFIGURACIÓN
   ========================================================================== */
function initDynamicLinksAndInfo() {
  const primaryWa = CONFIGURACION.telefonos[0].wa;
  const secondaryWa = CONFIGURACION.telefonos[1].wa;

  const generalMsg = "Hola Charadía Automotores, quiero hacer una consulta.";
  const creditMsg = "Hola Charadía Automotores, quiero consultar por financiación y créditos prendarios.";

  document.querySelectorAll(".js-wa-general").forEach((el) => {
    el.href = buildWhatsAppUrl(primaryWa, generalMsg);
  });

  document.querySelectorAll(".js-wa-credit").forEach((el) => {
    el.href = buildWhatsAppUrl(primaryWa, creditMsg);
  });

  document.querySelectorAll(".js-wa-phone1").forEach((el) => {
    el.href = buildWhatsAppUrl(primaryWa, generalMsg);
  });

  document.querySelectorAll(".js-wa-phone2").forEach((el) => {
    el.href = buildWhatsAppUrl(secondaryWa, generalMsg);
  });

  document.querySelectorAll(".js-ig-link").forEach((el) => {
    el.href = CONFIGURACION.instagramUrl;
  });

  document.querySelectorAll(".js-maps-link").forEach((el) => {
    el.href = CONFIGURACION.googleMapsUrl;
  });

  document.querySelectorAll(".js-google-reviews-link").forEach((el) => {
    el.href = CONFIGURACION.googleReviewsUrl;
  });

  const mapIframe = document.getElementById("google-map-iframe");
  if (mapIframe && CONFIGURACION.googleMapsEmbed) {
    mapIframe.src = CONFIGURACION.googleMapsEmbed;
  }

  const locAddress = document.getElementById("loc-address");
  const footerAddress = document.getElementById("footer-address");
  if (locAddress) locAddress.textContent = CONFIGURACION.direccion;
  if (footerAddress) footerAddress.textContent = CONFIGURACION.direccion;

  const locHours = document.getElementById("loc-hours");
  const footerHours = document.getElementById("footer-hours");
  if (locHours) locHours.textContent = CONFIGURACION.horarios;
  if (footerHours) footerHours.textContent = CONFIGURACION.horarios;

  const locPhones = document.getElementById("loc-phones");
  if (locPhones) {
    locPhones.innerHTML = CONFIGURACION.telefonos
      .map(
        (tel) =>
          `<a href="${buildWhatsAppUrl(tel.wa, generalMsg)}" target="_blank" rel="noopener noreferrer">WhatsApp: ${escapeHtml(tel.display)}</a>`
      )
      .join("");
  }

  const footerPhones = document.getElementById("footer-phones");
  if (footerPhones) {
    footerPhones.innerHTML = CONFIGURACION.telefonos
      .map(
        (tel) =>
          `<li><a href="${buildWhatsAppUrl(tel.wa, generalMsg)}" target="_blank" rel="noopener noreferrer">WhatsApp: ${escapeHtml(tel.display)}</a></li>`
      )
      .join("");
  }
}

/* ==========================================================================
   1. HEADER Y MENÚ MÓVIL
   ========================================================================== */
function initHeaderAndMobileMenu() {
  const header = document.getElementById("header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  const updateHeaderScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 36);
  };

  window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  if (!menuToggle || !mobileMenu) return;

  const setMenuOpen = (isOpen) => {
    menuToggle.classList.toggle("is-active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.classList.toggle("is-open", isOpen);
    mobileMenu.setAttribute("aria-hidden", String(!isOpen));
    document.body.classList.toggle("menu-open", isOpen);
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.contains("is-open");
    setMenuOpen(!isOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileMenu.classList.contains("is-open")) {
      setMenuOpen(false);
    }
  });
}

/* ==========================================================================
   3. CATÁLOGO DINÁMICO
   ========================================================================== */
function renderCatalog() {
  const grid = document.getElementById("catalog-grid");
  if (!grid) return;

  const primaryWa = CONFIGURACION.telefonos[0].wa;

  grid.innerHTML = CONFIGURACION.vehiculos
    .map((car) => {
      const isNew = car.condicion.toUpperCase() === "0KM";
      const badgeClass = isNew ? "car-badge--new" : "car-badge--used";
      const waMessage = `Hola Charadía Automotores, quiero consultar por el ${car.nombre} (${car.anio}, ${car.kilometraje}).`;
      const waUrl = buildWhatsAppUrl(primaryWa, waMessage);

      return `
        <article class="car-card reveal">
          <div class="car-media">
            <img
              src="${escapeHtml(car.imagen)}"
              alt="${escapeHtml(car.nombre)} ${car.anio} - ${escapeHtml(car.condicion)}"
              width="1080"
              height="1350"
              loading="lazy"
              onerror="this.parentElement.classList.add('img-placeholder'); this.style.display='none';"
            >
            <div class="car-media-fallback">
              <strong>${escapeHtml(car.nombre)}</strong>
              <span>Foto disponible próximamente</span>
            </div>
            <span class="car-badge ${badgeClass}">${escapeHtml(car.condicion)}</span>
          </div>
          <div class="car-body">
            <h3 class="car-title">${escapeHtml(car.nombre)}</h3>
            <div class="car-meta">
              <span class="car-meta-chip">Año ${car.anio}</span>
              <span class="car-meta-chip">${escapeHtml(car.kilometraje)}</span>
            </div>
            <p class="car-price-label">Consultar precio</p>
            <a
              href="${waUrl}"
              class="btn btn-primary btn-block"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Consultar por ${escapeHtml(car.nombre)} en WhatsApp"
            >
              Consultar
            </a>
          </div>
        </article>
      `;
    })
    .join("");
}

/* ==========================================================================
   5. CALCULADORA DE CUOTAS (SISTEMA FRANCÉS)
   ========================================================================== */
function initCalculator() {
  const priceInput = document.getElementById("calc-price");
  const downInput = document.getElementById("calc-down");
  const downSlider = document.getElementById("calc-down-slider");
  const downPercentEl = document.getElementById("calc-down-percent");
  const pillButtons = document.querySelectorAll(".pill-btn");

  const monthlyEl = document.getElementById("calc-monthly");
  const financedEl = document.getElementById("calc-financed");
  const monthsLabelEl = document.getElementById("calc-months-label");
  const totalEl = document.getElementById("calc-total");
  const waBtn = document.getElementById("calc-wa-btn");

  if (!priceInput || !downInput || !downSlider) return;

  let selectedMonths = 36;
  let lastCalculation = {
    price: 25000000,
    down: 10000000,
    financed: 15000000,
    months: 36,
    monthly: 0,
    total: 0
  };

  function calculateFrenchInstallment(principal, annualRatePercent, months) {
    if (principal <= 0 || months <= 0) {
      return { monthly: 0, total: 0 };
    }
    const monthlyRate = annualRatePercent / 100 / 12;
    if (monthlyRate === 0) {
      const monthly = principal / months;
      return { monthly, total: principal };
    }
    const factor = Math.pow(1 + monthlyRate, months);
    const monthly = (principal * (monthlyRate * factor)) / (factor - 1);
    const total = monthly * months;
    return { monthly, total };
  }

  function updateCalculator(fromSlider = false) {
    const price = parseNumericInput(priceInput.value);
    let down = fromSlider ? parseInt(downSlider.value, 10) : parseNumericInput(downInput.value);

    if (down > price) {
      down = price;
    }

    downSlider.max = String(Math.max(price, 0));
    downSlider.value = String(down);

    if (!fromSlider) {
      downInput.value = down.toLocaleString("es-AR");
    } else {
      downInput.value = down.toLocaleString("es-AR");
    }

    const percent = price > 0 ? Math.round((down / price) * 100) : 0;
    if (downPercentEl) {
      downPercentEl.textContent = `${percent}%`;
    }

    const financed = Math.max(0, price - down);
    const { monthly, total } = calculateFrenchInstallment(
      financed,
      CONFIGURACION.tnaAnual,
      selectedMonths
    );

    if (monthlyEl) monthlyEl.textContent = formatARS(monthly);
    if (financedEl) financedEl.textContent = formatARS(financed);
    if (monthsLabelEl) monthsLabelEl.textContent = `${selectedMonths} cuotas`;
    if (totalEl) totalEl.textContent = formatARS(total);

    lastCalculation = {
      price,
      down,
      financed,
      months: selectedMonths,
      monthly,
      total
    };
  }

  priceInput.addEventListener("input", () => {
    const raw = parseNumericInput(priceInput.value);
    priceInput.value = raw ? raw.toLocaleString("es-AR") : "";
    updateCalculator(false);
  });

  downInput.addEventListener("input", () => {
    const raw = parseNumericInput(downInput.value);
    downInput.value = raw ? raw.toLocaleString("es-AR") : "";
    updateCalculator(false);
  });

  downSlider.addEventListener("input", () => {
    updateCalculator(true);
  });

  pillButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      pillButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      selectedMonths = parseInt(btn.dataset.months, 10) || 36;
      updateCalculator(false);
    });
  });

  if (waBtn) {
    waBtn.addEventListener("click", () => {
      const msg =
        `Hola Charadía Automotores, simulé este plan en la web y quiero consultar:\n` +
        `• Valor del vehículo: ${formatARS(lastCalculation.price)}\n` +
        `• Anticipo: ${formatARS(lastCalculation.down)}\n` +
        `• Monto a financiar: ${formatARS(lastCalculation.financed)}\n` +
        `• Plazo: ${lastCalculation.months} cuotas fijas\n` +
        `• Cuota mensual estimada: ${formatARS(lastCalculation.monthly)}`;

      window.open(buildWhatsAppUrl(CONFIGURACION.telefonos[0].wa, msg), "_blank", "noopener,noreferrer");
    });
  }

  updateCalculator(false);
}

/* ==========================================================================
   6. CARRUSEL DE OPINIONES / RESEÑAS
   ========================================================================== */
function initReviewsCarousel() {
  const track = document.getElementById("reviews-track");
  const dotsContainer = document.getElementById("reviews-dots");
  const prevBtn = document.getElementById("reviews-prev");
  const nextBtn = document.getElementById("reviews-next");
  const viewport = document.getElementById("reviews-viewport");

  if (!track || !dotsContainer) return;

  track.innerHTML = CONFIGURACION.resenas
    .map((review) => {
      const stars = "★".repeat(Math.min(5, Math.max(1, review.estrellas)));
      return `
        <div class="review-slide">
          <article class="review-card">
            <div class="review-stars" aria-label="${review.estrellas} de 5 estrellas">${stars}</div>
            <p class="review-text">"${escapeHtml(review.texto)}"</p>
            <div>
              <div class="review-author">${escapeHtml(review.nombre)}</div>
              <div class="review-source">${escapeHtml(review.origen)}</div>
            </div>
          </article>
        </div>
      `;
    })
    .join("");

  let currentIndex = 0;

  function getSlidesPerView() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  }

  function getMaxIndex() {
    return Math.max(0, CONFIGURACION.resenas.length - getSlidesPerView());
  }

  function renderDots() {
    const maxIndex = getMaxIndex();
    dotsContainer.innerHTML = "";
    for (let i = 0; i <= maxIndex; i++) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "dot-btn" + (i === currentIndex ? " is-active" : "");
      dot.setAttribute("aria-label", `Ir a reseña ${i + 1}`);
      dot.addEventListener("click", () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }
  }

  function goToSlide(index) {
    const maxIndex = getMaxIndex();
    currentIndex = Math.max(0, Math.min(index, maxIndex));
    const slideWidthPercent = 100 / getSlidesPerView();
    track.style.transform = `translateX(-${currentIndex * slideWidthPercent}%)`;
    renderDots();
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      const maxIndex = getMaxIndex();
      goToSlide(currentIndex <= 0 ? maxIndex : currentIndex - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const maxIndex = getMaxIndex();
      goToSlide(currentIndex >= maxIndex ? 0 : currentIndex + 1);
    });
  }

  // Soporte táctil (swipe) en móvil
  if (viewport) {
    let startX = 0;
    viewport.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
    }, { passive: true });

    viewport.addEventListener("touchend", (e) => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 45) {
        if (diff > 0) {
          goToSlide(currentIndex >= getMaxIndex() ? 0 : currentIndex + 1);
        } else {
          goToSlide(currentIndex <= 0 ? getMaxIndex() : currentIndex - 1);
        }
      }
    }, { passive: true });
  }

  window.addEventListener("resize", () => goToSlide(currentIndex));
  goToSlide(0);
}

/* ==========================================================================
   ANIMACIONES AL SCROLLEAR (IntersectionObserver)
   ========================================================================== */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   CHATBOT GUIADO (SIN BACKEND) + STUB PARA FUTURA IA
   ========================================================================== */
function initChatbot() {
  const toggleBtn = document.getElementById("chatbot-toggle");
  const closeBtn = document.getElementById("chatbot-close");
  const chatWindow = document.getElementById("chatbot-window");
  const messagesEl = document.getElementById("chatbot-messages");
  const optionsEl = document.getElementById("chatbot-options");

  if (!toggleBtn || !chatWindow || !messagesEl || !optionsEl) return;

  let initialized = false;

  const primaryWa = CONFIGURACION.telefonos[0].wa;

  const FLOWS = {
    "Ver autos 0km": {
      text: "Contamos con unidades 0km disponibles como Toyota Yaris XS CVT, Chevrolet Tracker LT y Chevrolet S10 WT. Podés verlas en nuestro catálogo o consultar disponibilidad.",
      actionLabel: "Ir al catálogo",
      actionHref: "#catalogo",
      external: false
    },
    "Autos usados": {
      text: "Tenemos usados seleccionados y revisados, como nuestro Fiat Argo Drive 1.3 (2019 · 76.000 km). También tomamos tu vehículo en parte de pago.",
      actionLabel: "Ver usados en catálogo",
      actionHref: "#catalogo",
      external: false
    },
    "Financiación": {
      text: "Trabajamos con créditos prendarios del Banco Entre Ríos en cuotas fijas y en pesos hasta 60 meses, además de financiación propia. Podés simular tu cuota acá mismo.",
      actionLabel: "Abrir calculadora",
      actionHref: "#calculadora",
      external: false
    },
    "Horarios y ubicación": {
      text: `Estamos en ${CONFIGURACION.direccion}. Horarios: ${CONFIGURACION.horarios}.`,
      actionLabel: "Ver mapa y ubicación",
      actionHref: "#ubicacion",
      external: false
    },
    "Hablar con un asesor": {
      text: "Te conectamos directo con un asesor de Charadía Automotores por WhatsApp para responder todas tus dudas.",
      actionLabel: "Abrir WhatsApp",
      actionHref: buildWhatsAppUrl(primaryWa, "Hola Charadía Automotores, vengo desde el chat de la web y quiero hablar con un asesor."),
      external: true
    }
  };

  function appendMessage(sender, text, actionLabel = "", actionHref = "", external = false) {
    const msgDiv = document.createElement("div");
    msgDiv.className = `chat-msg chat-msg--${sender}`;
    msgDiv.textContent = text;

    if (actionLabel && actionHref) {
      const link = document.createElement("a");
      link.className = "chat-action-btn";
      link.href = actionHref;
      link.textContent = actionLabel;
      if (external) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      } else {
        link.addEventListener("click", () => setOpen(false));
      }
      msgDiv.appendChild(document.createElement("br"));
      msgDiv.appendChild(link);
    }

    messagesEl.appendChild(msgDiv);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function showTypingAndReply(optionKey) {
    const flow = FLOWS[optionKey];
    if (!flow) return;

    const typing = document.createElement("div");
    typing.className = "typing-indicator";
    typing.innerHTML = "<span></span><span></span><span></span>";
    messagesEl.appendChild(typing);
    messagesEl.scrollTop = messagesEl.scrollHeight;

    setTimeout(() => {
      typing.remove();
      appendMessage("bot", flow.text, flow.actionLabel, flow.actionHref, flow.external);
    }, 480);
  }

  function renderOptions() {
    optionsEl.innerHTML = "";
    Object.keys(FLOWS).forEach((key) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chat-option-btn";
      btn.textContent = key;
      btn.addEventListener("click", () => {
        appendMessage("user", key);
        showTypingAndReply(key);
      });
      optionsEl.appendChild(btn);
    });
  }

  function setOpen(isOpen) {
    chatWindow.classList.toggle("is-open", isOpen);
    chatWindow.setAttribute("aria-hidden", String(!isOpen));
    toggleBtn.setAttribute("aria-expanded", String(isOpen));

    if (isOpen && !initialized) {
      initialized = true;
      appendMessage(
        "bot",
        "¡Hola! Bienvenido a Charadía Automotores (desde 1971 en Gualeguaychú). ¿En qué te podemos ayudar hoy?"
      );
      renderOptions();
    }
  }

  toggleBtn.addEventListener("click", () => {
    setOpen(!chatWindow.classList.contains("is-open"));
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => setOpen(false));
  }
}

/**
 * Función preparada para conectar una IA real en el futuro (ej. endpoint propio / API).
 * Por el momento el asistente funciona 100% guiado por botones sin backend.
 */
// async function sendToAI(userMessage) {
//   // Ejemplo futuro:
//   // const response = await fetch("/api/chat", {
//   //   method: "POST",
//   //   headers: { "Content-Type": "application/json" },
//   //   body: JSON.stringify({ message: userMessage })
//   // });
//   // return response.json();
// }
