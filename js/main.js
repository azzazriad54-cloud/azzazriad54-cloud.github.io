/* =========================================================
   Riad Azzaz · Portfolio · interactions
   ========================================================= */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var EN = window.I18N_EN || {};
  var FR_UI = window.I18N_FR_UI || {};
  var CASES = window.CASE_STUDIES || [];
  var lang = "fr";
  try { lang = localStorage.getItem("lang") === "en" ? "en" : "fr"; } catch (e) {}

  /* ---------- Helpers ---------- */

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  // Texte bilingue : "texte" ou { fr: "...", en: "..." }
  function tx(value) {
    if (value == null) return "";
    if (typeof value === "string") return value;
    return value[lang] || value.fr || "";
  }

  function ui(key) {
    if (lang === "en" && EN[key]) return EN[key];
    return FR_UI[key] || key;
  }

  function esc(str) {
    return String(str).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  /* ---------- Traduction de la page ---------- */

  var frTexts = new Map();
  var frAlts = new Map();
  $$("[data-i18n]").forEach(function (el) { frTexts.set(el, el.innerHTML); });
  $$("[data-i18n-alt]").forEach(function (el) { frAlts.set(el, el.getAttribute("alt")); });
  var frAria = new Map();
  $$("[data-i18n-aria]").forEach(function (el) { frAria.set(el, el.getAttribute("aria-label")); });
  var frTitle = document.title;

  function applyLang() {
    document.documentElement.lang = lang;
    frTexts.forEach(function (fr, el) {
      var key = el.getAttribute("data-i18n");
      el.innerHTML = lang === "en" && EN[key] ? EN[key] : fr;
    });
    frAlts.forEach(function (fr, el) {
      var key = el.getAttribute("data-i18n-alt");
      el.setAttribute("alt", lang === "en" && EN[key] ? EN[key] : fr);
    });
    frAria.forEach(function (fr, el) {
      var key = el.getAttribute("data-i18n-aria");
      el.setAttribute("aria-label", lang === "en" && EN[key] ? EN[key] : fr);
    });
    document.title = lang === "en" ? "Riad Azzaz · International trade & export development" : frTitle;
    $$(".lang-switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    renderCards();
    if (dialog.open && currentCase) renderDialog(currentCase, currentTab);
    phoneShown && showPhone();
    document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
  }

  $$(".lang-switch button").forEach(function (b) {
    b.addEventListener("click", function () {
      var next = b.getAttribute("data-lang");
      if (next === lang) return;
      lang = next;
      try { localStorage.setItem("lang", lang); } catch (e) {}
      applyLang();
    });
  });

  /* ---------- Cartes d'études de cas ---------- */

  var grid = $("#cases-grid");

  function statusBadge(status) {
    if (status === "simulation") return '<span class="badge badge-sim">' + ui("ui.simulation") + "</span>";
    if (status === "real") return '<span class="badge badge-real">' + ui("ui.real") + "</span>";
    return '<span class="badge">' + ui("ui.upcoming") + "</span>";
  }

  function renderCards() {
    if (!grid) return;
    grid.innerHTML = CASES.map(function (c) {
      if (c.status === "upcoming") {
        return '<article class="case-card upcoming reveal in">' +
          '<div class="case-badges">' + statusBadge(c.status) + "</div>" +
          '<h3 class="case-title">' + esc(tx(c.title)) + "</h3>" +
          '<p class="case-route">' + esc(tx(c.route)) + "</p>" +
          '<p class="case-summary">' + esc(tx(c.summary)) + "</p>" +
          "</article>";
      }
      var tags = (c.tags || []).map(function (t) { return "<li>" + esc(tx(t)) + "</li>"; }).join("");
      var kpis = (c.cardKpis || []).map(function (k) {
        return "<div><strong>" + esc(k.value) + "</strong><span>" + esc(tx(k.label)) + "</span></div>";
      }).join("");
      return '<button type="button" class="case-card' + (c.featured ? " featured" : "") + ' reveal in" data-case="' + esc(c.id) + '">' +
        "<div>" +
          '<div class="case-badges">' + statusBadge(c.status) + (c.year ? '<span class="badge">' + esc(c.year) + "</span>" : "") + "</div>" +
          '<h3 class="case-title">' + esc(tx(c.title)) + "</h3>" +
          '<p class="case-route">' + esc(tx(c.route)) + "</p>" +
          '<p class="case-summary">' + esc(tx(c.summary)) + "</p>" +
          '<ul class="case-tags">' + tags + "</ul>" +
          '<span class="case-open">' + ui("ui.open") + ' <span class="arrow" aria-hidden="true">→</span></span>' +
        "</div>" +
        (kpis ? '<div class="case-kpis">' + kpis + "</div>" : "") +
        "</button>";
    }).join("");
  }

  if (grid) {
    grid.addEventListener("click", function (e) {
      var card = e.target.closest("[data-case]");
      if (card) openCase(card.getAttribute("data-case"));
    });
  }

  /* ---------- Fenêtre de détail ---------- */

  var dialog = $("#case-dialog");
  var dialogContent = $("#case-dialog-content");
  var currentCase = null;
  var currentTab = 0;
  var lastFocus = null;

  function findCase(id) {
    for (var i = 0; i < CASES.length; i++) if (CASES[i].id === id) return CASES[i];
    return null;
  }

  function renderDialog(c, tabIndex) {
    var sections = c.sections || [];
    var tabs = sections.map(function (s, i) {
      return '<button type="button" role="tab" id="tab-' + s.id + '" aria-controls="panel-' + s.id + '" aria-selected="' + (i === tabIndex) + '" tabindex="' + (i === tabIndex ? 0 : -1) + '" data-tab="' + i + '">' + esc(tx(s.tab)) + "</button>";
    }).join("");
    var panels = sections.map(function (s, i) {
      return '<section class="cd-panel' + (i === tabIndex ? " active" : "") + '" role="tabpanel" id="panel-' + s.id + '" aria-labelledby="tab-' + s.id + '" tabindex="0">' + tx(s.html) + "</section>";
    }).join("");

    dialogContent.innerHTML =
      '<header class="cd-header">' +
        '<button type="button" class="cd-close" aria-label="' + ui("ui.close") + '">×</button>' +
        '<div class="case-badges">' + statusBadge(c.status) + (c.year ? '<span class="badge">' + esc(c.year) + "</span>" : "") + "</div>" +
        '<h2 id="case-dialog-title">' + esc(tx(c.title)) + "</h2>" +
        '<p class="cd-subtitle">' + esc(tx(c.route)) + "</p>" +
        (c.disclaimer ? '<p class="cd-disclaimer">' + esc(tx(c.disclaimer)) + "</p>" : "") +
      "</header>" +
      '<nav class="cd-tabs" role="tablist">' + tabs + "</nav>" +
      '<div class="cd-body">' + panels +
        '<div class="cd-footer-nav">' +
          '<button type="button" data-step="-1">' + ui("ui.prev") + "</button>" +
          '<button type="button" data-step="1">' + ui("ui.next") + "</button>" +
        "</div>" +
      "</div>";

    selectTab(tabIndex, false);
  }

  function selectTab(index, focus) {
    var sections = (currentCase && currentCase.sections) || [];
    if (index < 0 || index >= sections.length) return;
    currentTab = index;
    $$(".cd-tabs [role=tab]", dialogContent).forEach(function (t, i) {
      var on = i === index;
      t.setAttribute("aria-selected", String(on));
      t.setAttribute("tabindex", on ? "0" : "-1");
      if (on) {
        if (focus) t.focus();
        t.scrollIntoView({ block: "nearest", inline: "nearest" });
      }
    });
    var panels = $$(".cd-panel", dialogContent);
    panels.forEach(function (p, i) { p.classList.toggle("active", i === index); });
    var prev = $('[data-step="-1"]', dialogContent);
    var next = $('[data-step="1"]', dialogContent);
    if (prev) prev.hidden = index === 0;
    if (next) next.hidden = index === sections.length - 1;
    animatePanel(panels[index]);
  }

  function openCase(id) {
    var c = findCase(id);
    if (!c || !c.sections || !dialog) return;
    lastFocus = document.activeElement;
    currentCase = c;
    renderDialog(c, 0);
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    document.body.classList.add("dialog-open");
    dialogContent.scrollTop = 0;
    if (location.hash !== "#cas-" + id) history.replaceState(null, "", "#cas-" + id);
    var close = $(".cd-close", dialogContent);
    if (close) close.focus();
  }

  function closeCase() {
    if (!dialog.open) return;
    dialog.close();
  }

  if (dialog) {
    dialog.addEventListener("close", function () {
      document.body.classList.remove("dialog-open");
      currentCase = null;
      if (location.hash.indexOf("#cas-") === 0) history.replaceState(null, "", "#etudes-de-cas");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    });

    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) return closeCase(); // clic sur le fond
      if (e.target.closest(".cd-close")) return closeCase();
      var tab = e.target.closest("[data-tab]");
      if (tab) return selectTab(Number(tab.getAttribute("data-tab")), false);
      var step = e.target.closest("[data-step]");
      if (step) {
        selectTab(currentTab + Number(step.getAttribute("data-step")), false);
        var tabs = $(".cd-tabs", dialogContent);
        dialogContent.scrollTo({ top: tabs ? tabs.offsetTop : 0, behavior: reduceMotion ? "auto" : "smooth" });
        return;
      }
      var inner = e.target.closest('a[href^="#"]');
      if (inner) { closeCase(); return; }
      var shot = e.target.closest("[data-full]");
      if (shot) openLightbox(shot.getAttribute("data-full"), $("img", shot).getAttribute("alt"));
    });

    dialog.addEventListener("keydown", function (e) {
      if (!e.target.matches || !e.target.matches("[role=tab]")) return;
      if (e.key === "ArrowRight") { e.preventDefault(); selectTab(currentTab + 1, true); }
      if (e.key === "ArrowLeft") { e.preventDefault(); selectTab(currentTab - 1, true); }
    });
  }

  /* ---------- Animations des chiffres et du pipeline ---------- */

  function formatNumber(n) {
    return lang === "en" ? n.toLocaleString("en-GB") : n.toLocaleString("fr-FR").replace(/ | /g, " ");
  }

  function animatePanel(panel) {
    if (!panel) return;
    $$("[data-count]", panel).forEach(function (el) {
      var target = Number(el.getAttribute("data-count"));
      var suffix = el.getAttribute("data-suffix") || "";
      var isEuro = suffix.indexOf("€") !== -1;
      var render = function (v) {
        var num = formatNumber(Math.round(v));
        el.textContent = isEuro && lang === "en" ? "€" + num : num + suffix;
      };
      if (reduceMotion) return render(target);
      var start = performance.now();
      var dur = 1100;
      (function frame(now) {
        var p = Math.min((now - start) / dur, 1);
        render(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(frame);
      })(start);
    });
    $$(".stage[data-pct]", panel).forEach(function (st, i) {
      var fill = $(".fill", st);
      if (!fill) return;
      fill.style.transition = "none";
      fill.style.height = "0";
      void fill.offsetHeight;
      fill.style.transition = "";
      fill.style.transitionDelay = reduceMotion ? "0s" : i * 0.08 + "s";
      fill.style.height = st.getAttribute("data-pct") + "%";
    });
  }

  /* ---------- Lightbox ---------- */

  var lightbox = $("#lightbox");
  function openLightbox(src, alt) {
    if (!lightbox || typeof lightbox.showModal !== "function") return window.open(src, "_blank");
    var img = $("img", lightbox);
    img.src = src;
    img.alt = alt || "";
    lightbox.showModal();
  }
  if (lightbox) {
    lightbox.addEventListener("click", function () { lightbox.close(); });
  }

  /* ---------- Contact (adresses assemblées ici pour limiter le spam) ---------- */

  var emailUser = "azzazriad54";
  var emailDomain = "gmail.com";
  var emailLink = $("#email-link");
  var emailValue = $("#email-value");
  if (emailLink && emailValue) {
    emailLink.href = "mailto:" + emailUser + "@" + emailDomain;
    emailValue.textContent = emailUser + "@" + emailDomain;
  }

  var phoneParts = ["+33", "6", "28", "47", "40", "99"];
  var phoneBtn = $("#phone-btn");
  var phoneValue = $("#phone-value");
  var phoneShown = false;
  function showPhone() {
    phoneValue.innerHTML = '<a href="tel:' + phoneParts.join("") + '">' + phoneParts.join(" ") + "</a>";
  }
  if (phoneBtn && phoneValue) {
    phoneBtn.addEventListener("click", function () {
      if (phoneShown) return;
      phoneShown = true;
      showPhone();
    });
  }

  /* ---------- Navigation ---------- */

  var header = $(".site-header");
  var menuBtn = $(".menu-toggle");
  var navLinks = $("#nav-links");

  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      var open = menuBtn.getAttribute("aria-expanded") !== "true";
      menuBtn.setAttribute("aria-expanded", String(open));
      navLinks.classList.toggle("open", open);
    });
    navLinks.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        menuBtn.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("open");
      }
    });
  }

  if ("IntersectionObserver" in window) {
    var linkFor = {};
    $$(".nav-links a").forEach(function (a) { linkFor[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        $$(".nav-links a").forEach(function (a) { a.classList.remove("active"); });
        var a = linkFor[en.target.id];
        if (a) a.classList.add("active");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { spy.observe(s); });

    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          reveal.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    $$(".reveal").forEach(function (el, i) {
      if (!el.closest("#cases-grid")) {
        el.style.transitionDelay = Math.min((i % 4) * 0.07, 0.21) + "s";
        reveal.observe(el);
      }
    });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  var year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Démarrage ---------- */

  applyLang();

  // Lien direct vers une étude de cas : .../#cas-world-dates
  if (location.hash.indexOf("#cas-") === 0) openCase(location.hash.slice(5));
})();
