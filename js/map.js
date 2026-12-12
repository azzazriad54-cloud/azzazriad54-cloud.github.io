/* =========================================================
   CARTE DU MONDE · globe interactif (d3 + topojson, canvas)
   - glisser pour faire tourner le globe
   - clic sur un pays : zoom sur le pays
   - clic sur un point : zoom sur le pays, puis sur la ville
   Données : js/map-data.js
   ========================================================= */
(function () {
  "use strict";

  var root = document.getElementById("globe");
  if (!root || !window.d3 || !window.topojson || !window.MAP_DATA) return;

  var d3 = window.d3;
  var DATA = window.MAP_DATA;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var canvas = root.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var crumbs = document.getElementById("globe-crumbs");
  var info = document.getElementById("globe-info");
  var placeList = document.getElementById("globe-places");
  var marketList = document.getElementById("globe-markets");
  var loading = root.querySelector(".globe-loading");

  var COLORS = {
    ocean: "#10151b",
    oceanEdge: "rgba(201,164,92,0.35)",
    grid: "rgba(201,164,92,0.07)",
    land: "#232a33",
    landHome: "#3a3424",
    landMarket: "rgba(201,164,92,0.55)",
    landActive: "rgba(227,201,141,0.85)",
    border: "rgba(11,13,16,0.9)",
    borderActive: "#e3c98d",
    dot: "#e3c98d",
    label: "#ece9e2",
    labelSoft: "rgba(236,233,226,0.75)"
  };

  var LEVEL_CITY = 11;
  var DETAIL_K = 4;     // au-delà : carte détaillée (50m)
  var K_MIN = 0.85;
  var K_MAX = 60;

  /* ---------- État ---------- */

  var size = 0, dpr = 1;
  var projection = d3.geoOrthographic().clipAngle(90).precision(0.3);
  var path = d3.geoPath(projection, ctx);
  var graticule = d3.geoGraticule10();
  var sphere = { type: "Sphere" };

  var world110 = null, world50 = null, loading50 = false;
  var base = document.createElement("canvas");   // fond mis en cache (pays, océan)
  var bctx = base.getContext("2d");
  var bpath = d3.geoPath(projection, bctx);
  var baseKey = "";
  var autoRotate = window.matchMedia("(pointer: fine)").matches;
  var view = { lon: 6, lat: 24, k: 1 };    // rotation = [lon, lat]
  var selected = { type: "world" };           // world | country | place | market
  var hover = null;
  var anim = null;
  var lastInteraction = 0;
  var visible = false;
  var pulseT = 0;

  function lang() { return document.documentElement.lang === "en" ? "en" : "fr"; }
  function tx(v) { return v == null ? "" : typeof v === "string" ? v : (v[lang()] || v.fr || ""); }
  function t(fr, en) { return lang() === "en" ? en : fr; }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }

  var homeCountries = {};
  DATA.places.forEach(function (p) { homeCountries[p.country] = true; });

  function countryName(f) {
    var n = DATA.countryNames && DATA.countryNames[f.id];
    return n ? tx(n) : (f.properties && f.properties.name) || "";
  }

  /* ---------- Géométrie ---------- */

  function mainPolygon(f) {
    // Pour un pays en plusieurs morceaux (ex. France + outre-mer), garder le plus grand
    var g = f.geometry;
    if (g.type !== "MultiPolygon") return f;
    var best = null, bestA = -1;
    g.coordinates.forEach(function (c) {
      var poly = { type: "Polygon", coordinates: c };
      var a = d3.geoArea(poly);
      if (a > bestA) { bestA = a; best = poly; }
    });
    return { type: "Feature", geometry: best };
  }

  function countryFocus(f) {
    var m = mainPolygon(f);
    var c = d3.geoCentroid(m);
    var b = d3.geoBounds(m);
    var w = Math.abs(b[1][0] - b[0][0]) * Math.cos(c[1] * Math.PI / 180);
    var h = Math.abs(b[1][1] - b[0][1]);
    var ext = Math.max(w, h, 1.5) * Math.PI / 180;
    var k = Math.max(1.3, Math.min(18, 1.15 / ext));
    return { center: c, k: k };
  }

  // Un jeu de données : pays, terres fusionnées et frontières (1 seul tracé chacun = rapide)
  function buildSet(topo, detailed) {
    var obj = topo.objects.countries;
    var feats = topojson.feature(topo, obj).features;
    var byId = {};
    feats.forEach(function (f) {
      byId[f.id] = f;
      // cercle englobant du pays (centre + rayon), pour ne dessiner que ce qui est à l'écran
      var c = d3.geoCentroid(f);
      var r = 0;
      var polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
      polys.forEach(function (poly) {
        var ring = poly[0];
        for (var i = 0; i < ring.length; i += 3) {
          var d = d3.geoDistance(c, ring[i]);
          if (d > r) r = d;
        }
      });
      f.meta = { c: c, r: r + 0.02 };
    });
    var set = { features: feats, byId: byId };
    if (!detailed) {
      set.land = topojson.merge(topo, obj.geometries);
      set.borders = topojson.mesh(topo, obj, function (a, b) { return a !== b; });
    }
    return set;
  }

  function currentSet() { return (view.k > DETAIL_K && world50) || world110; }
  function features() { var set = currentSet(); return set ? set.features : null; }

  function findCountry(id) {
    var set = currentSet();
    return set ? set.byId[id] || null : null;
  }

  /* ---------- Dessin ---------- */

  function applyView() {
    projection
      .precision(view.k > DETAIL_K ? 1.2 : anim || dragging ? 0.9 : 0.35)
      .scale((size / 2 - 6) * view.k)
      .translate([size / 2, size / 2])
      .rotate([-view.lon, -view.lat]);
  }

  function isVisible(coords) {
    var r = projection.rotate();
    return d3.geoDistance(coords, [-r[0], -r[1]]) < Math.PI / 2 - 0.02;
  }

  function activeCountries() {
    var set = {};
    if (selected.type === "market") selected.item.countries.forEach(function (id) { set[id] = "market"; });
    if (selected.type === "country") set[selected.id] = "active";
    if (selected.type === "place") set[selected.item.country] = "active";
    return set;
  }

  function fillFor(id, act) {
    var a = act[id];
    if (a === "active") return view.k > 10 ? "rgba(201,164,92,0.22)" : "rgba(201,164,92,0.45)";
    if (a === "market") return COLORS.landMarket;
    if (hover && hover.type === "country" && hover.id === id) return "#2f3742";
    if (homeCountries[id]) return COLORS.landHome;
    return null;
  }

  function renderBase(q) {
    var set = currentSet();
    var c = bctx;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, base.width, base.height);
    c.setTransform(q, 0, 0, q, 0, 0);

    c.beginPath(); bpath(sphere);
    var g = c.createRadialGradient(size * 0.4, size * 0.35, size * 0.05, size / 2, size / 2, projection.scale());
    g.addColorStop(0, "#161d25");
    g.addColorStop(1, COLORS.ocean);
    c.fillStyle = g; c.fill();

    c.beginPath(); bpath(graticule);
    c.strokeStyle = COLORS.grid; c.lineWidth = 0.6; c.stroke();

    if (set) {
      var act = activeCountries();
      var lw = view.k > 6 ? 1 : 0.6;
      if (set === world110) {
        // vue du monde : toutes les terres en un seul tracé, puis les pays mis en avant
        c.beginPath(); bpath(set.land); c.fillStyle = COLORS.land; c.fill();
        set.features.forEach(function (f) {
          var col = fillFor(f.id, act);
          if (col) { c.beginPath(); bpath(f); c.fillStyle = col; c.fill(); }
        });
        c.beginPath(); bpath(set.borders);
        c.strokeStyle = COLORS.border; c.lineWidth = lw; c.stroke();
      } else {
        // zoom : on ne dessine que les pays visibles à l'écran
        var center = [view.lon, view.lat];
        var viewR = Math.asin(Math.min(1, 1.5 / view.k));
        var vis = set.features.filter(function (f) {
          return f.meta.r >= Math.PI || d3.geoDistance(center, f.meta.c) < viewR + f.meta.r;
        });
        vis.forEach(function (f) {
          c.beginPath(); bpath(f);
          c.fillStyle = fillFor(f.id, act) || COLORS.land; c.fill();
        });
        c.beginPath(); vis.forEach(function (f) { bpath(f); });
        c.strokeStyle = COLORS.border; c.lineWidth = lw; c.stroke();
      }

      var outline = selected.type === "country" ? findCountry(selected.id) : selected.type === "place" ? findCountry(selected.item.country) : null;
      if (outline) {
        c.beginPath(); bpath(outline);
        c.strokeStyle = COLORS.borderActive; c.lineWidth = 1.4; c.stroke();
      }
    }

    c.beginPath(); bpath(sphere);
    c.strokeStyle = COLORS.oceanEdge; c.lineWidth = 1; c.stroke();
  }

  function draw() {
    if (!size) return;
    applyView();
    var sel = selected.type + (selected.id || (selected.item && selected.item.id) || "");
    // pendant un mouvement, le fond est calculé en résolution normale (plus rapide sur téléphone)
    var q = (anim || dragging) && dpr > 1 ? 1 : dpr;
    var key = [view.lon.toFixed(3), view.lat.toFixed(3), view.k.toFixed(4), size, q, sel,
      hover ? hover.type + hover.id : "", currentSet() === world50 ? 50 : 110].join("|");
    if (key !== baseKey) { renderBase(q); baseKey = key; }
    var src = Math.round(size * q);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(base, 0, 0, src, src, 0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawPlaces();
  }

  function drawPlaces() {
    var fontSize = size < 420 ? 11 : 12.5;
    // zones (ex. Île-de-France) : disque doré discret, visible dès qu'on zoome sur le pays
    if (view.k >= 2.5) {
      var gp = d3.geoPath(projection, ctx);
      DATA.places.forEach(function (p) {
        if (!p.area || !isVisible(p.coords)) return;
        ctx.beginPath(); gp(d3.geoCircle().center(p.coords).radius(p.area)());
        ctx.fillStyle = "rgba(227,201,141,0.14)"; ctx.fill();
        ctx.setLineDash([4, 4]); ctx.strokeStyle = "rgba(227,201,141,0.7)"; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.setLineDash([]);
      });
    }
    DATA.places.forEach(function (p) {
      if (!isVisible(p.coords)) return;
      var xy = projection(p.coords);
      var isSel = selected.type === "place" && selected.item.id === p.id;
      var isHover = hover && hover.type === "place" && hover.id === p.id;
      var r = isSel ? 6.5 : 5;

      // halo animé
      var pr = r + 4 + ((pulseT + p.coords[0] * 0.01) % 1) * 12;
      ctx.beginPath(); ctx.arc(xy[0], xy[1], pr, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(227,201,141," + (0.55 * (1 - ((pulseT + p.coords[0] * 0.01) % 1))).toFixed(3) + ")";
      ctx.lineWidth = 1.2; ctx.stroke();

      ctx.beginPath(); ctx.arc(xy[0], xy[1], r + 2.5, 0, Math.PI * 2);
      ctx.fillStyle = "#0b0d10"; ctx.fill();
      ctx.beginPath(); ctx.arc(xy[0], xy[1], r, 0, Math.PI * 2);
      ctx.fillStyle = COLORS.dot; ctx.fill();

      var showLabel = !p.minor || view.k >= 5 || isSel || isHover;
      if (showLabel) {
        var label = tx(p.name);
        ctx.font = (isSel ? "600 " : "500 ") + (isSel ? fontSize + 2 : fontSize) + "px Inter, system-ui, sans-serif";
        // les lieux principaux à gauche du point, les secondaires à droite
        var side = p.side || (p.minor ? "right" : "left");
        var lw2 = ctx.measureText(label).width;
        var lx = side === "right" ? xy[0] + r + 8 : side === "top" ? xy[0] - lw2 / 2 : xy[0] - lw2 - r - 8;
        var ly = side === "top" ? xy[1] - r - 9 : xy[1] + 4;
        ctx.lineWidth = 4; ctx.strokeStyle = "rgba(11,13,16,0.85)";
        ctx.strokeText(label, lx, ly);
        ctx.fillStyle = isSel || isHover ? COLORS.dot : COLORS.label;
        ctx.fillText(label, lx, ly);
      }
    });
  }

  /* ---------- Animation ---------- */

  function flyTo(center, k, done) {
    var from = { lon: view.lon, lat: view.lat, k: view.k };
    var interp = d3.geoInterpolate([from.lon, from.lat], center);
    var dist = d3.geoDistance([from.lon, from.lat], center);
    var a = Math.log(from.k), b = Math.log(k);
    var mid = Math.min(a, b, Math.log(Math.max(1, 1.4 / (dist + 0.05))));
    var dur = reduceMotion ? 0 : Math.min(1700, 650 + 900 * dist + 140 * Math.abs(a - b));
    if (anim) anim.stop();
    if (k > DETAIL_K) ensure50();
    if (!dur) {
      view.lon = center[0]; view.lat = center[1]; view.k = k;
      draw(); if (done) done();
      return;
    }
    anim = d3.timer(function (elapsed) {
      var tt = Math.min(1, elapsed / dur);
      var e = d3.easeCubicInOut(tt);
      var c = interp(e);
      view.lon = c[0]; view.lat = c[1];
      view.k = Math.exp((1 - e) * (1 - e) * a + 2 * e * (1 - e) * mid + e * e * b);
      draw();
      if (tt >= 1) { anim.stop(); anim = null; if (done) done(); }
    });
  }

  function ensure50() {
    if (world50 || loading50) return;
    loading50 = true;
    d3.json("assets/map/countries-50m.json").then(function (topo) {
      world50 = buildSet(topo, true);
      baseKey = "";
      draw();
    }).catch(function () {});
  }

  // Pulsation des points + rotation lente quand personne n'interagit
  var frame = 0;
  function loop() {
    d3.timer(function (elapsed) {
      if (!visible || !world110) return;
      pulseT = (elapsed / 1800) % 1;
      var idle = Date.now() - lastInteraction > 5000;
      if (autoRotate && !anim && !dragging && selected.type === "world" && idle && !reduceMotion) {
        view.lon += 0.06;
      }
      // au repos, seule la pulsation bouge : 30 images/s suffisent et laissent le défilement fluide
      if (!anim && !dragging) {
        var moving = autoRotate && selected.type === "world" && idle && !reduceMotion;
        frame++;
        if (moving || frame % 2 === 0) draw();
      }
    });
  }

  /* ---------- Sélection ---------- */

  function selectWorld() {
    selected = { type: "world" };
    lastInteraction = Date.now();
    flyTo([view.lon, Math.max(-35, Math.min(35, view.lat))], 1);
    renderPanel();
  }

  function selectCountry(f) {
    var focus = countryFocus(f);
    selected = { type: "country", id: f.id, name: countryName(f) };
    lastInteraction = Date.now();
    flyTo(focus.center, focus.k);
    renderPanel();
  }

  // Un point : d'abord le pays, puis la ville
  function selectPlace(p, direct) {
    var f = findCountry(p.country);
    var atCountry = (selected.type === "country" && selected.id === p.country) ||
                    (selected.type === "place" && selected.item.country === p.country && view.k >= 3);
    lastInteraction = Date.now();
    if (!atCountry && f && !direct) {
      var focus = countryFocus(f);
      selected = { type: "country", id: f.id, name: countryName(f), pending: p.id };
      renderPanel();
      flyTo(focus.center, focus.k);
      return;
    }
    selected = { type: "place", item: p };
    renderPanel();
    flyTo(p.coords, p.zoom || LEVEL_CITY);
  }

  // Depuis la liste : enchaîne pays puis ville automatiquement
  function selectPlaceFromList(p) {
    var f = findCountry(p.country);
    lastInteraction = Date.now();
    if (f && !(selected.type === "place" && selected.item.country === p.country)) {
      var focus = countryFocus(f);
      selected = { type: "country", id: f.id, name: countryName(f), pending: p.id };
      renderPanel();
      flyTo(focus.center, focus.k, function () {
        setTimeout(function () { selected = { type: "place", item: p }; renderPanel(); flyTo(p.coords, p.zoom || LEVEL_CITY); }, reduceMotion ? 0 : 350);
      });
    } else {
      selected = { type: "place", item: p };
      renderPanel();
      flyTo(p.coords, p.zoom || LEVEL_CITY);
    }
  }

  function selectMarket(m) {
    selected = { type: "market", item: m };
    lastInteraction = Date.now();
    flyTo(m.focus, m.zoom);
    renderPanel();
  }

  /* ---------- Panneau ---------- */

  function crumb(label, action, current) {
    return current
      ? '<span aria-current="true">' + esc(label) + "</span>"
      : '<button type="button" data-go="' + action + '">' + esc(label) + "</button>";
  }

  function renderPanel() {
    var world = t("Monde", "World");
    var c = [];
    if (selected.type === "world") c.push(crumb(world, "", true));
    else {
      c.push(crumb(world, "world"));
      if (selected.type === "country") c.push(crumb(selected.name, "", true));
      if (selected.type === "market") c.push(crumb(tx(selected.item.name), "", true));
      if (selected.type === "place") {
        var f = findCountry(selected.item.country);
        c.push(crumb(f ? countryName(f) : "", "country:" + selected.item.country));
        c.push(crumb(tx(selected.item.name), "", true));
      }
    }
    crumbs.innerHTML = c.join('<span class="sep" aria-hidden="true">›</span>');

    var html;
    if (selected.type === "place") {
      var p = selected.item;
      html = '<p class="gi-tag">' + esc(tx(p.tag)) + '</p><h3>' + esc(tx(p.name)) + "</h3><p>" + esc(tx(p.text)) + "</p>";
    } else if (selected.type === "market") {
      var m = selected.item;
      html = '<p class="gi-tag">' + t("Marché qui m'intéresse", "Market I am interested in") + '</p><h3>' + esc(tx(m.name)) + "</h3><p>" + esc(tx(m.text)) + "</p>";
    } else if (selected.type === "country") {
      var places = DATA.places.filter(function (p) { return p.country === selected.id; });
      html = '<p class="gi-tag">' + t("Pays", "Country") + "</p><h3>" + esc(selected.name) + "</h3>" +
        (places.length
          ? "<p>" + t("Cliquez sur un point doré pour zoomer sur la ville :", "Click a gold dot to zoom into the city:") + '</p><div class="gi-actions">' +
            places.map(function (p) { return '<button type="button" class="chip-btn" data-place="' + esc(p.id) + '">' + esc(tx(p.name)) + "</button>"; }).join("") + "</div>"
          : "<p>" + t("Faites glisser pour explorer, ou revenez à la vue du monde.", "Drag to explore, or go back to the world view.") + "</p>");
    } else {
      html = '<p class="gi-tag">' + t("Mode d'emploi", "How it works") + "</p><h3>" + t("Explorez ma carte", "Explore my map") + "</h3><p>" +
        t("Faites glisser le globe pour le tourner. Cliquez sur un pays pour zoomer, puis sur un point doré pour arriver jusqu'à la ville.",
          "Drag the globe to turn it. Click a country to zoom in, then a gold dot to go all the way to the city.") + "</p>";
    }
    info.innerHTML = html;

    $$("button[data-place]", placeList).forEach(function (b) {
      b.setAttribute("aria-pressed", String(selected.type === "place" && selected.item.id === b.getAttribute("data-place")));
    });
    $$("button[data-market]", marketList).forEach(function (b) {
      b.setAttribute("aria-pressed", String(selected.type === "market" && selected.item.id === b.getAttribute("data-market")));
    });
  }

  function $$(sel, r) { return Array.prototype.slice.call((r || document).querySelectorAll(sel)); }

  function renderLists() {
    placeList.innerHTML = DATA.places.map(function (p) {
      return '<li><button type="button" data-place="' + esc(p.id) + '"><span class="gp-dot" aria-hidden="true"></span><span class="gp-name">' + esc(tx(p.name)) + '</span><span class="gp-tag">' + esc(tx(p.tag)) + "</span></button></li>";
    }).join("");
    marketList.innerHTML = DATA.markets.map(function (m) {
      return '<li><button type="button" class="chip-btn" data-market="' + esc(m.id) + '">' + esc(tx(m.name)) + "</button></li>";
    }).join("");
    renderPanel();
  }

  function onPanelClick(e) {
    var b = e.target.closest("button");
    if (!b) return;
    // Sur téléphone, la liste est sous le globe : remonter pour voir le zoom
    if (b.closest(".globe-panel")) {
      var r = canvas.getBoundingClientRect();
      if (r.top < 60 || r.bottom > window.innerHeight) {
        canvas.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      }
    }
    var pid = b.getAttribute("data-place");
    var mid = b.getAttribute("data-market");
    var go = b.getAttribute("data-go");
    if (pid) {
      var p = DATA.places.filter(function (x) { return x.id === pid; })[0];
      if (p) (b.closest("#globe-info") ? selectPlace(p, true) : selectPlaceFromList(p));
    } else if (mid) {
      var m = DATA.markets.filter(function (x) { return x.id === mid; })[0];
      if (m) selectMarket(m);
    } else if (go === "world") {
      selectWorld();
    } else if (go && go.indexOf("country:") === 0) {
      var f = findCountry(go.slice(8));
      if (f) selectCountry(f);
    }
  }
  root.addEventListener("click", function (e) { if (e.target.closest(".globe-panel, .globe-crumbs")) onPanelClick(e); });

  /* ---------- Interactions sur le globe ---------- */

  var dragging = false, down = null, moved = false;

  function pointer(e) {
    var r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  }

  function hitTest(pt) {
    var best = null, bestD = 18;
    DATA.places.forEach(function (p) {
      if (!isVisible(p.coords)) return;
      var xy = projection(p.coords);
      var d = Math.hypot(xy[0] - pt[0], xy[1] - pt[1]);
      if (d < bestD) { bestD = d; best = { type: "place", id: p.id, item: p }; }
    });
    if (best) return best;
    if (Math.hypot(pt[0] - size / 2, pt[1] - size / 2) > projection.scale()) return null;
    var geo = projection.invert(pt);
    if (!geo || !features()) return null;
    var list = features();
    for (var i = 0; i < list.length; i++) {
      if (d3.geoContains(list[i], geo)) return { type: "country", id: list[i].id, item: list[i] };
    }
    return null;
  }

  canvas.addEventListener("pointerdown", function (e) {
    if (e.button !== undefined && e.button !== 0) return;
    down = { pt: pointer(e), lon: view.lon, lat: view.lat, id: e.pointerId, type: e.pointerType };
    moved = false;
    lastInteraction = Date.now();
    if (anim) { anim.stop(); anim = null; }
  });

  canvas.addEventListener("pointermove", function (e) {
    var pt = pointer(e);
    if (down && down.id === e.pointerId) {
      var dx = pt[0] - down.pt[0], dy = pt[1] - down.pt[1];
      if (!moved && Math.hypot(dx, dy) > 5) {
        moved = true; dragging = true;
        try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
        canvas.classList.add("dragging");
      }
      if (moved) {
        var deg = 180 / (Math.PI * projection.scale());
        view.lon = down.lon - dx * deg;
        if (down.type !== "touch") view.lat = Math.max(-80, Math.min(80, down.lat + dy * deg));
        lastInteraction = Date.now();
        draw();
      }
      return;
    }
    if (e.pointerType === "mouse") {
      var h = hitTest(pt);
      var key = h ? h.type + h.id : "";
      if (key !== (hover ? hover.type + hover.id : "")) {
        hover = h;
        canvas.style.cursor = h ? "pointer" : "grab";
        if (!anim) draw();
      }
    }
  });

  function endPointer(e) {
    if (!down || down.id !== e.pointerId) return;
    var wasMoved = moved;
    var pt = pointer(e);
    down = null; dragging = false; moved = false;
    canvas.classList.remove("dragging");
    lastInteraction = Date.now();
    if (wasMoved || e.type === "pointercancel") return;
    var h = hitTest(pt);
    if (!h) return;
    if (h.type === "place") selectPlace(h.item, false);
    else selectCountry(h.item);
  }
  canvas.addEventListener("pointerup", endPointer);
  canvas.addEventListener("pointercancel", endPointer);
  canvas.addEventListener("pointerleave", function () { if (hover) { hover = null; if (!anim) draw(); } });

  // Boutons de zoom
  root.querySelector("[data-zoom='in']").addEventListener("click", function () {
    lastInteraction = Date.now();
    if (selected.type === "world") selected = { type: "free" };
    flyTo([view.lon, view.lat], Math.min(K_MAX, view.k * 2));
  });
  root.querySelector("[data-zoom='out']").addEventListener("click", function () {
    lastInteraction = Date.now();
    var k = view.k / 2;
    if (k <= 1.05) return selectWorld();
    flyTo([view.lon, view.lat], Math.max(K_MIN, k));
  });
  root.querySelector("[data-zoom='reset']").addEventListener("click", selectWorld);

  // Clavier sur le globe : flèches pour tourner, +/- pour zoomer
  canvas.addEventListener("keydown", function (e) {
    var step = 10 / view.k;
    var handled = true;
    if (e.key === "ArrowLeft") view.lon -= step;
    else if (e.key === "ArrowRight") view.lon += step;
    else if (e.key === "ArrowUp") view.lat = Math.min(80, view.lat + step);
    else if (e.key === "ArrowDown") view.lat = Math.max(-80, view.lat - step);
    else if (e.key === "+" || e.key === "=") view.k = Math.min(K_MAX, view.k * 1.5);
    else if (e.key === "-") view.k = Math.max(K_MIN, view.k / 1.5);
    else if (e.key === "Escape" || e.key === "0") return selectWorld();
    else handled = false;
    if (handled) { e.preventDefault(); lastInteraction = Date.now(); if (view.k > DETAIL_K) ensure50(); draw(); }
  });

  /* ---------- Taille, langue, visibilité ---------- */

  function resize() {
    var w = canvas.parentElement.clientWidth;
    if (!w) return;
    size = Math.round(w);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = base.width = Math.round(size * dpr);
    canvas.height = base.height = Math.round(size * dpr);
    baseKey = "";
    canvas.style.width = size + "px";
    canvas.style.height = size + "px";
    draw();
  }
  new ResizeObserver(resize).observe(canvas.parentElement);

  document.addEventListener("langchange", function () {
    if (selected.type === "country") {
      var f = findCountry(selected.id);
      if (f) selected.name = countryName(f);
    }
    renderLists();
    draw();
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
    }).observe(root);
  } else visible = true;

  // Accès pour les tests automatiques
  window.__globe = { view: view, projection: projection, get selected() { return selected; } };

  /* ---------- Chargement ---------- */

  renderLists();
  d3.json("assets/map/countries-110m.json").then(function (topo) {
    world110 = buildSet(topo);
    if (loading) loading.hidden = true;
    resize();
    loop();
    // Précharger les détails pendant que le visiteur regarde, pour que le zoom soit fluide
    var idle = window.requestIdleCallback || function (fn) { return setTimeout(fn, 1500); };
    idle(ensure50, { timeout: 4000 });
  }).catch(function () {
    if (loading) loading.textContent = t("Impossible de charger la carte.", "The map could not be loaded.");
  });
})();
