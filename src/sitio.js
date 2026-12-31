// Interacciones del diseño GXD: cursor, aparición al hacer scroll, pestañas del catálogo,
// filtro del portafolio, menú móvil, galería de la ficha y formulario de contacto.
(function () {
  "use strict";

  // ---------- WhatsApp en otra pestaña, para que el sitio siga abierto ----------
  window.GXD_abrirWA = function (txt) {
    var url = "https://wa.me/" + (window.GXD_WA || "") + "?text=" + encodeURIComponent(txt);
    var w = null;
    try { w = window.open(url, "_blank"); } catch (e) { w = null; }
    if (!w) { window.location.href = url; return; }   // si el navegador bloquea la pestaña nueva
    try { w.opener = null; } catch (e) { /* nada */ }
    var t = document.querySelector("[data-toast]");
    if (t) {
      t.innerHTML = 'Abrimos WhatsApp en otra pestaña con tu mensaje listo. ¿No se abrió? <a href="' + url + '" target="_blank" rel="noopener">Ábrelo aquí</a>';
      t.hidden = false;
      clearTimeout(window.GXD_abrirWA._t);
      window.GXD_abrirWA._t = setTimeout(function () { t.hidden = true; }, 7000);
    }
  };

  // ---------- Errores de formulario junto al campo que falta ----------
  // faltan: [[campo, "texto"], …]. Devuelve true si no falta nada.
  window.GXD_revisar = function (form, faltan) {
    function limpiar(c) {
      c.removeAttribute("aria-invalid"); c.removeAttribute("aria-describedby");
      var p = document.getElementById(c.id + "-falta"); if (p) p.remove();
    }
    form.querySelectorAll("[aria-invalid]").forEach(limpiar);
    faltan.forEach(function (x) {
      var c = x[0], p = document.createElement("p");
      p.className = "campo-falta"; p.id = c.id + "-falta"; p.setAttribute("role", "alert"); p.textContent = x[1];
      c.setAttribute("aria-invalid", "true"); c.setAttribute("aria-describedby", p.id);
      c.insertAdjacentElement("afterend", p);
      c.addEventListener("input", function () { limpiar(c); }, { once: true });
    });
    if (!faltan.length) return true;
    faltan[0][0].focus({ preventScroll: true });
    faltan[0][0].scrollIntoView({ block: "center" });
    return false;
  };

  // ---------- Cursor (solo con mouse) ----------
  var fino = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var cur = document.getElementById("cursor"), ring = document.getElementById("cursorRing");
  if (fino && cur && ring) {
    var mx = -100, my = -100, rx = -100, ry = -100;
    document.addEventListener("mousemove", function (e) { mx = e.clientX; my = e.clientY; cur.style.left = mx + "px"; cur.style.top = my + "px"; });
    (function anim() { rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12; ring.style.left = rx + "px"; ring.style.top = ry + "px"; requestAnimationFrame(anim); })();
    document.addEventListener("mouseover", function (e) { ring.classList.toggle("hover", !!e.target.closest("a, button, input, select, textarea, label")); });
  }

  // ---------- Hero: el logo se imprime capa por capa ----------
  var hp = document.querySelector(".hero-print");
  var quieto = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (hp && !quieto) {
    var capa = hp.querySelector("[data-capa]"), TOTAL = 120, DUR = 3000, INICIO = 300;
    hp.classList.add("imprimiendo");
    var t0 = performance.now();
    (function contar(t) {
      var n = Math.max(0, Math.min(TOTAL, Math.floor(((t - t0 - INICIO) / DUR) * TOTAL)));
      if (capa) capa.textContent = "capa " + String(n).padStart(3, "0") + " / " + TOTAL;
      if (n < TOTAL) requestAnimationFrame(contar);
      else { hp.classList.add("listo"); }
    })(t0);
  }

  // ---------- Aparición al hacer scroll ----------
  var els = document.querySelectorAll(".fade-up");
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } });
    }, { threshold: 0.1 });
    els.forEach(function (el) { obs.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add("visible"); });
  }

  // ---------- Menú móvil ----------
  var tg = document.querySelector(".nav-toggle"), links = document.querySelector(".nav-links");
  if (tg && links) {
    tg.addEventListener("click", function () {
      var abierto = links.classList.toggle("open");
      tg.setAttribute("aria-expanded", String(abierto));
    });
    links.addEventListener("click", function (e) { if (e.target.closest("a")) { links.classList.remove("open"); tg.setAttribute("aria-expanded", "false"); } });
  }

  // ---------- Pestañas del catálogo ----------
  function setTab(id) {
    var btn = document.getElementById(id), panel = document.getElementById("panel-" + id);
    if (!btn || !panel) return;
    document.querySelectorAll(".catalog-tab").forEach(function (t) { t.classList.remove("active"); t.setAttribute("aria-selected", "false"); });
    document.querySelectorAll(".catalog-panel").forEach(function (p) { p.classList.remove("active"); });
    btn.classList.add("active"); btn.setAttribute("aria-selected", "true");
    panel.classList.add("active");
    panel.querySelectorAll(".fade-up:not(.visible)").forEach(function (el) { setTimeout(function () { el.classList.add("visible"); }, 80); });
  }
  document.querySelectorAll(".catalog-tab").forEach(function (t) { t.addEventListener("click", function () { setTab(t.id); }); });
  document.querySelectorAll("[data-set-tab]").forEach(function (a) { a.addEventListener("click", function () { setTab(a.dataset.setTab); }); });
  var h = (location.hash || "").slice(1);
  if (h && document.getElementById("panel-" + h)) setTab(h);

  // ---------- Filtro del portafolio ----------
  var fbtns = document.querySelectorAll(".portfolio-filter .filter-btn");
  fbtns.forEach(function (b) {
    b.addEventListener("click", function () {
      fbtns.forEach(function (x) { x.classList.remove("active"); x.setAttribute("aria-pressed", "false"); });
      b.classList.add("active"); b.setAttribute("aria-pressed", "true");
      var f = b.dataset.f;
      document.querySelectorAll(".portfolio-card").forEach(function (c) { c.hidden = !!f && c.dataset.cat !== f; });
    });
  });

  // ---------- Galería de la ficha ----------
  var foto = document.getElementById("foto");
  document.querySelectorAll(".thumb").forEach(function (b, _, all) {
    b.addEventListener("click", function () {
      if (foto) { foto.srcset = b.dataset.srcset || ""; foto.src = b.dataset.src; if (b.dataset.alt) foto.alt = b.dataset.alt; }
      var ref = document.getElementById("foto-ref");
      if (ref) ref.hidden = !b.hasAttribute("data-ref");
      all.forEach(function (x) { x.setAttribute("aria-current", String(x === b)); });
    });
  });

  // ---------- Copiar número ----------
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.preventDefault();
      var txt = b.dataset.copy, orig = b.textContent;
      function ok(m) { b.textContent = m; setTimeout(function () { b.textContent = orig; }, 1600); }
      try { navigator.clipboard.writeText(txt).then(function () { ok("Copiado"); }, function () { ok(txt); }); } catch (err) { ok(txt); }
    });
  });

  // ---------- Ofertas con fecha de término ----------
  // Si una oferta ya venció (y el sitio aún no se ha vuelto a publicar), se oculta en el navegador.
  var hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  function vencida(iso) { if (!iso) return false; var d = new Date(iso + "T23:59:59"); return d < hoy; }
  document.querySelectorAll("[data-oferta-hasta]").forEach(function (el) {
    if (vencida(el.dataset.ofertaHasta)) {
      var cont = el.closest(".product-card, .prod-info") || el;
      cont.classList.add("oferta-vencida");
    }
  });

  // ---------- Ventana promocional ----------
  var promo = document.querySelector("[data-promo]");
  if (promo) {
    var id = "gxd-promo-" + promo.dataset.promo;
    var desde = promo.dataset.desde ? new Date(promo.dataset.desde + "T00:00:00") : null;
    var hasta = promo.dataset.hasta ? new Date(promo.dataset.hasta + "T23:59:59") : null;
    var ahora = new Date();
    var vigente = (!desde || ahora >= desde) && (!hasta || ahora <= hasta);
    var visto = null;
    try { visto = promo.dataset.frecuencia === "Una vez por día" ? sessionStorage.getItem(id + "-" + ahora.toDateString()) : localStorage.getItem(id); } catch (e) { visto = null; }
    if (promo.dataset.frecuencia === "Cada visita") visto = null;
    if (vigente && !visto) {
      var anterior = null;
      var abrir = function () {
        anterior = document.activeElement;
        promo.hidden = false;
        document.documentElement.classList.add("promo-abierta");
        var b = promo.querySelector(".promo-x"); if (b) b.focus();
      };
      var cerrar = function () {
        promo.hidden = true;
        document.documentElement.classList.remove("promo-abierta");
        try {
          if (promo.dataset.frecuencia === "Una vez por día") sessionStorage.setItem(id + "-" + new Date().toDateString(), "1");
          else localStorage.setItem(id, "1");
        } catch (e) { /* sin almacenamiento: se volverá a mostrar */ }
        if (anterior && anterior.focus) anterior.focus();
      };
      promo.querySelectorAll("[data-promo-cerrar]").forEach(function (b) { b.addEventListener("click", cerrar); });
      var cta = promo.querySelector("[data-promo-cta]"); if (cta) cta.addEventListener("click", function () { setTimeout(cerrar, 50); });
      document.addEventListener("keydown", function (e) {
        if (promo.hidden) return;
        if (e.key === "Escape") cerrar();
        if (e.key === "Tab") {
          var f = promo.querySelectorAll("a, button"); if (!f.length) return;
          var first = f[0], last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      });
      setTimeout(abrir, (Number(promo.dataset.retraso) || 0) * 1000);
    }
  }

  // ---------- Impresión 3D: filtros por tipo, búsqueda y "solo en stock" ----------
  var tienda = document.querySelector("[data-tienda]");
  if (tienda) {
    var chips = document.querySelectorAll(".tienda-bar [data-sub]");
    var buscar = document.querySelector("[data-buscar]");
    var soloStock = document.querySelector("[data-solo-stock]");
    var vacioT = document.querySelector("[data-tienda-vacio]");
    var sub = "";
    var norm = function (t) { return String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); };
    var tarjetas = Array.prototype.slice.call(tienda.querySelectorAll(".product-card"));
    tarjetas.forEach(function (c) { c._q = norm(c.dataset.q); });
    var aplicar = function () {
      var palabras = norm(buscar && buscar.value).split(/\s+/).filter(Boolean), n = 0;
      tarjetas.forEach(function (c) {
        var ok = (!sub || c.dataset.sub === sub) &&
          (!soloStock || !soloStock.checked || c.dataset.stock === "1") &&
          palabras.every(function (w) { return c._q.indexOf(w) !== -1; });
        c.hidden = !ok; if (ok) n++;
      });
      if (vacioT) vacioT.hidden = n > 0;
    };
    var elegir = function (valor) {
      sub = valor;
      chips.forEach(function (b) { var on = b.dataset.sub === valor; b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on)); });
      aplicar();
    };
    chips.forEach(function (b) { b.addEventListener("click", function () { elegir(b.dataset.sub); }); });
    if (buscar) buscar.addEventListener("input", aplicar);
    if (soloStock) soloStock.addEventListener("change", aplicar);
    // /impresion-3d/#f-repuestos-para-autos abre la lista ya filtrada
    var desdeHash = function () {
      var m = (location.hash || "").match(/^#f-(.+)$/);
      if (!m) return;
      var existe = Array.prototype.some.call(chips, function (b) { return b.dataset.sub === m[1]; });
      if (!existe) return;
      elegir(m[1]);
      var sec = document.getElementById("productos"); if (sec) sec.scrollIntoView();
    };
    desdeHash();
    window.addEventListener("hashchange", desdeHash);
  }

  // ---------- Menú de secciones de Impresión 3D: marca la sección visible ----------
  var subLinks = document.querySelectorAll("[data-subnav]");
  if (subLinks.length && "IntersectionObserver" in window) {
    var marcar = function (id) {
      subLinks.forEach(function (a) {
        var on = a.dataset.subnav === id; a.classList.toggle("activo", on);
        if (on && a.scrollIntoView && a.parentNode.scrollWidth > a.parentNode.clientWidth) a.parentNode.scrollTo({ left: a.offsetLeft - 24, behavior: "smooth" });
      });
    };
    var obsS = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) marcar(e.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    subLinks.forEach(function (a) { var sec = document.getElementById(a.dataset.subnav); if (sec) obsS.observe(sec); });
  }

  // ---------- Ficha: color elegido y mensaje de WhatsApp ----------
  var ficha = document.querySelector("[data-producto]");
  if (ficha) {
    var waBtn = ficha.querySelector("[data-wa-producto]");
    var nombreColor = ficha.querySelector("[data-color-nombre]");
    var cantInput = document.getElementById("cant");
    var colorActual = function () { var r = ficha.querySelector('input[name="color"]:checked'); return r ? r.value : ""; };
    var armar = function () {
      var d = ficha.dataset, color = colorActual();
      var oferta = ficha.classList.contains("oferta-vencida") ? "" : d.oferta;
      var l;
      if (d.modo === "avisar") {
        l = ["Hola GXD Garage, quiero que me avisen cuando vuelva a haber stock de: *" + d.titulo + "*"];
        if (color) l.push("• Color: " + color);
        l.push(d.url);
      } else {
        l = [oferta ? "Hola GXD Garage, quiero la oferta: *" + d.titulo + "* (" + oferta + ")" : "Hola GXD Garage, quiero " + (d.modo === "pedir" ? "pedir" : "cotizar") + ": *" + d.titulo + "*"];
        if (color) l.push("• Color: " + color);
        var n = parseInt(cantInput && cantInput.value, 10);
        l.push("• Cantidad: " + (isNaN(n) || n < 1 ? 1 : n));
        l.push(d.url, "", "Detalles:");
      }
      if (waBtn) waBtn.href = "https://wa.me/" + (window.GXD_WA || "") + "?text=" + encodeURIComponent(l.join("\n"));
      if (nombreColor && color) nombreColor.textContent = color;
    };
    ficha.querySelectorAll('input[name="color"]').forEach(function (r) { r.addEventListener("change", armar); });
    if (cantInput) cantInput.addEventListener("input", armar);
    armar();
  }

  // ---------- Repuestos para autos → WhatsApp ----------
  var fa = document.getElementById("auto-form");
  if (fa) {
    fa.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = function (n) { return fa[n].value.trim(); };
      var faltan = [];
      if (!v("marca")) faltan.push([fa.marca, "Escribe la marca del auto."]);
      if (!v("pieza")) faltan.push([fa.pieza, "Cuéntanos qué pieza necesitas."]);
      if (!v("nombre")) faltan.push([fa.nombre, "Escribe tu nombre."]);
      if (!window.GXD_revisar(fa, faltan)) return;
      var auto = [v("marca"), v("modelo"), v("anio")].filter(Boolean).join(" ");
      var tengo = fa.querySelector('input[name="tengo"]:checked');
      var txt = "Hola GXD Garage, necesito fabricar en 3D una pieza plástica para mi auto:\n\n• Auto: " + auto + "\n• Pieza plástica: " + v("pieza") +
        "\n• " + (tengo ? tengo.value : "") + "\n\nMi nombre es " + v("nombre") + ".\n\n📷 Te envío una foto de la pieza con una regla al lado.";
      window.GXD_abrirWA(txt);
    });
  }

  // ---------- Etiquetas personalizadas → WhatsApp ----------
  var fe = document.getElementById("etiquetas-form");
  if (fe) {
    fe.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = function (n) { return fe[n].value.trim(); };
      var marcado = function (n) { var r = fe.querySelector('input[name="' + n + '"]:checked'); return r ? r.value : ""; };
      if (!window.GXD_revisar(fe, v("nombre") ? [] : [[fe.nombre, "Escribe tu nombre."]])) return;
      var l = ["Hola GXD Garage, quiero cotizar etiquetas personalizadas:", "", "• Producto: " + v("producto")];
      if (v("cantidad")) l.push("• Cantidad: " + v("cantidad"));
      if (v("medida")) l.push("• Medida: " + v("medida"));
      l.push("• " + marcado("laminado"), "• " + marcado("diseno"), "", "Mi nombre es " + v("nombre") + ".");
      window.GXD_abrirWA(l.join("\n"));
    });
  }

  // ---------- Formulario de contacto del inicio → WhatsApp ----------
  var f = document.getElementById("contacto-form");
  if (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var n = f.nombre.value.trim(), m = f.mensaje.value.trim(), faltan = [];
      if (!n) faltan.push([f.nombre, "Escribe tu nombre."]);
      if (!m) faltan.push([f.mensaje, "Cuéntanos qué necesitas."]);
      if (!window.GXD_revisar(f, faltan)) return;
      var txt = "Hola GXD Garage, quiero cotizar:\n\n• Servicio: " + (f.servicio.value || "Por definir") +
        "\n• " + f.tengo.value + "\n• Detalle: " + m + "\n\nMi nombre es " + n + ".";
      window.GXD_abrirWA(txt);
    });
  }
})();

// Oculta el botón flotante de WhatsApp mientras otro botón de WhatsApp (o el pie de página) está en pantalla
(function () {
  var flot = document.querySelector(".wa-float");
  if (!flot || !("IntersectionObserver" in window)) return;
  var visibles = new Set();
  // arriba de la página ya está el botón de WhatsApp del menú: el flotante aparece al bajar
  function actualizar() { flot.classList.toggle("oculto", visibles.size > 0 || window.scrollY < 500); }
  var obs = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) { if (e.isIntersecting) visibles.add(e.target); else visibles.delete(e.target); });
    actualizar();
  }, { threshold: 0.01 });
  window.addEventListener("scroll", actualizar, { passive: true });
  actualizar();
  document.querySelectorAll("main .btn-wa, main .btn-wa-product, main .btn-submit, footer").forEach(function (el) { obs.observe(el); });
})();

// Carrusel de fotos de la portada: avanza solo cada 5 s (se detiene al pasar el mouse o con movimiento reducido)
(function () {
  var caja = document.querySelector(".hero-fotos");
  if (!caja) return;
  var fotos = caja.querySelectorAll(".hf"), puntos = caja.querySelectorAll(".hf-dot");
  if (fotos.length < 2) return;
  var actual = 0, timer = null;
  var quieto = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function ir(n) {
    actual = (n + fotos.length) % fotos.length;
    fotos.forEach(function (f, i) { f.classList.toggle("activa", i === actual); });
    puntos.forEach(function (d, i) { if (i === actual) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current"); });
  }
  function iniciar() { if (!quieto) { parar(); timer = setInterval(function () { ir(actual + 1); }, 5000); } }
  function parar() { if (timer) clearInterval(timer); timer = null; }
  caja.addEventListener("click", function (e) {
    var b = e.target.closest("[data-hf], [data-hf-ir]");
    if (!b) return;
    if (b.hasAttribute("data-hf-ir")) ir(parseInt(b.getAttribute("data-hf-ir"), 10)); else ir(actual + parseInt(b.getAttribute("data-hf"), 10));
    iniciar();
  });
  caja.addEventListener("mouseenter", parar); caja.addEventListener("mouseleave", iniciar);
  caja.addEventListener("focusin", parar); caja.addEventListener("focusout", iniciar);
  iniciar();
})();
