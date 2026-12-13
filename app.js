(function () {
  const GEOM = window.SZCZYRK_GEOMETRY;
  const W = GEOM.imageWidth;
  const H = GEOM.imageHeight;
  const MAX_ZOOM = 4.6;

  // Słownik wielojęzyczny UI (dane tras i wyciągów dociągają się osobno z ?lang=)
  const I18N = {
    pl: {
      appTitle: "Szczyrk Mountain Resort — Interaktywna Mapa",
      season: "Zima 2026/27",
      openLifts: "Wyciągi",
      openSlopes: "Trasy",
      filterAll: "Wszystkie",
      filterOpen: "Tylko czynne",
      filterNight: "Wieczorna",
      cameras: "Kamery",
      calibrate: "Kalibruj",
      mapHint: "Najedź na trasę lub wyciąg, aby zobaczyć warunki · Kliknij kamerę na żywo",
      railLegend: "Legenda",
      railList: "Lista",
      railCams: "Kamery",
      drawerLegend: "Legenda mapy",
      drawerList: "Trasy i wyciągi",
      drawerCams: "Kamery na żywo",
      tabSlopes: "Trasy",
      tabLifts: "Wyciągi",
      open: "Czynne",
      closed: "Nieczynne",
      length: "Długość",
      elevation: "Przewyższenie",
      stations: "Stacje",
      startEnd: "Start → Cel",
      capacity: "Przepustowość",
      snow: "Śnieg",
      nightSki: "🌙 Jazda wieczorna",
      liveCam: "Kamera na żywo",
      openExternal: "Otwórz na szczyrkowski.pl ↗",
      sourceLive: "live API",
      sourceSnap: "zrzut API (13.12.2026)",
      liftTypes: { vl3: "Gondola", vl2: "Kanapa", vl1: "Orczyk" },
      condLabels: { 3: "Bardzo dobre", 2: "Dobre", 1: "Ograniczone", 0: "Brak / nieodpowiednie" },
      legRoutes: "Trasy i wyciągi",
      legEasy: "Trasa łatwa (czynna)",
      legMedium: "Trasa umiarkowana (czynna)",
      legHard: "Trasa trudna (czynna)",
      legLiftOpen: "Wyciąg / kolej (czynne)",
      legClosed: "Trasa lub wyciąg nieczynne",
      legSnow: "Warunki śniegowe",
      legCam: "Kamera online (kliknij podgląd)",
      calTitle: "Tryb kalibracji geometrii",
      calDesc: "Wybierz element. Przeciągaj żółte punkty lub kliknij mapę, aby dodać punkt.",
      calUndo: "Cofnij",
      calClear: "Wyczyść",
      calCopy: "Kopiuj routes.js"
    },
    en: {
      appTitle: "Szczyrk Mountain Resort — Interactive Map",
      season: "Winter 2026/27",
      openLifts: "Lifts",
      openSlopes: "Slopes",
      filterAll: "All",
      filterOpen: "Open only",
      filterNight: "Night ski",
      cameras: "Webcams",
      calibrate: "Calibrate",
      mapHint: "Hover a slope or lift for conditions · Click a camera for live view",
      railLegend: "Legend",
      railList: "List",
      railCams: "Cams",
      drawerLegend: "Map legend",
      drawerList: "Slopes & Lifts",
      drawerCams: "Live webcams",
      tabSlopes: "Slopes",
      tabLifts: "Lifts",
      open: "Open",
      closed: "Closed",
      length: "Length",
      elevation: "Elevation",
      stations: "Stations",
      startEnd: "Top → Base",
      capacity: "Capacity",
      snow: "Snow",
      nightSki: "🌙 Night skiing",
      liveCam: "Live webcam",
      openExternal: "Open on szczyrkowski.pl ↗",
      sourceLive: "live API",
      sourceSnap: "API snapshot (13.12.2026)",
      liftTypes: { vl3: "Gondola", vl2: "Chairlift", vl1: "Drag lift" },
      condLabels: { 3: "Very good", 2: "Good", 1: "Limited", 0: "Unsuitable / none" },
      legRoutes: "Slopes & Lifts",
      legEasy: "Easy slope (open)",
      legMedium: "Medium slope (open)",
      legHard: "Difficult slope (open)",
      legLiftOpen: "Lift / Gondola (open)",
      legClosed: "Closed slope or lift",
      legSnow: "Snow conditions",
      legCam: "Live webcam (click to view)",
      calTitle: "Geometry calibration",
      calDesc: "Select item. Drag yellow handles or click map to append a vertex.",
      calUndo: "Undo",
      calClear: "Clear",
      calCopy: "Copy routes.js"
    },
    sk: {
      appTitle: "Szczyrk Mountain Resort — Interaktívna mapa",
      season: "Zima 2026/27",
      openLifts: "Lanovky",
      openSlopes: "Zjazdovky",
      filterAll: "Všetky",
      filterOpen: "Len v prevádzke",
      filterNight: "Večerné",
      cameras: "Kamery",
      calibrate: "Kalibrovať",
      mapHint: "Prejdite na trasu alebo lanovku pre podmienky · Kliknite na kameru",
      railLegend: "Legenda",
      railList: "Zoznam",
      railCams: "Kamery",
      drawerLegend: "Legenda mapy",
      drawerList: "Zjazdovky a lanovky",
      drawerCams: "Webkamery naživo",
      tabSlopes: "Zjazdovky",
      tabLifts: "Lanovky",
      open: "V prevádzke",
      closed: "Mimo prevádzky",
      length: "Dĺžka",
      elevation: "Prevýšenie",
      stations: "Stanice",
      startEnd: "Štart → Cieľ",
      capacity: "Kapacita",
      snow: "Sneh",
      nightSki: "🌙 Večerné lyžovanie",
      liveCam: "Kamera naživo",
      openExternal: "Otvoriť na szczyrkowski.pl ↗",
      sourceLive: "live API",
      sourceSnap: "záloha API (13.12.2026)",
      liftTypes: { vl3: "Kabínková lanovka", vl2: "Sedačková lanovka", vl1: "Vlek" },
      condLabels: { 3: "Veľmi dobré", 2: "Dobré", 1: "Obmedzené", 0: "Nevhodné" },
      legRoutes: "Zjazdovky a lanovky",
      legEasy: "Ľahká zjazdovka (otvorená)",
      legMedium: "Stredná zjazdovka (otvorená)",
      legHard: "Ťažká zjazdovka (otvorená)",
      legLiftOpen: "Lanovka / vlek (v prevádzke)",
      legClosed: "Zatvorená trasa alebo lanovka",
      legSnow: "Snehové podmienky",
      legCam: "Webkamera (kliknite pre náhľad)",
      calTitle: "Kalibrácia geometrie",
      calDesc: "Vyberte prvok. Ťahajte žlté body alebo kliknite na mapu.",
      calUndo: "Späť",
      calClear: "Vymazať",
      calCopy: "Kopírovať routes.js"
    },
    cs: {
      appTitle: "Szczyrk Mountain Resort — Interaktivní mapa",
      season: "Zima 2026/27",
      openLifts: "Lanovky",
      openSlopes: "Sjezdovky",
      filterAll: "Všechny",
      filterOpen: "Jen v provozu",
      filterNight: "Večerní",
      cameras: "Kamery",
      calibrate: "Kalibrovat",
      mapHint: "Najeďte na trasu nebo lanovku pro podmínky · Klikněte na kameru",
      railLegend: "Legenda",
      railList: "Seznam",
      railCams: "Kamery",
      drawerLegend: "Legenda mapy",
      drawerList: "Sjezdovky a lanovky",
      drawerCams: "Webkamery živě",
      tabSlopes: "Sjezdovky",
      tabLifts: "Lanovky",
      open: "V provozu",
      closed: "Mimo provoz",
      length: "Délka",
      elevation: "Převýšení",
      stations: "Stanice",
      startEnd: "Start → Cíl",
      capacity: "Kapacita",
      snow: "Sníh",
      nightSki: "🌙 Večerní lyžování",
      liveCam: "Webkamera živě",
      openExternal: "Otevřít na szczyrkowski.pl ↗",
      sourceLive: "live API",
      sourceSnap: "záloha API (13.12.2026)",
      liftTypes: { vl3: "Kabinová lanovka", vl2: "Sedačková lanovka", vl1: "Vlek" },
      condLabels: { 3: "Velmi dobré", 2: "Dobré", 1: "Omezené", 0: "Nevhodné" },
      legRoutes: "Sjezdovky a lanovky",
      legEasy: "Lehká sjezdovka (otevřená)",
      legMedium: "Střední sjezdovka (otevřená)",
      legHard: "Těžká sjezdovka (otevřená)",
      legLiftOpen: "Lanovka / vlek (v provozu)",
      legClosed: "Uzavřená trasa nebo lanovka",
      legSnow: "Sněhové podmínky",
      legCam: "Webkamera (klikněte pro náhled)",
      calTitle: "Kalibrace geometrie",
      calDesc: "Vyberte prvek. Přetahujte žluté body nebo klikněte na mapu.",
      calUndo: "Zpět",
      calClear: "Smazat",
      calCopy: "Kopírovat routes.js"
    }
  };

  let currentLang = "pl";
  const t = (key) => (I18N[currentLang] && I18N[currentLang][key]) || I18N.pl[key] || key;

  // 1. Inicjalizacja Leaflet
  const map = L.map("map", {
    minZoom: -1,
    maxZoom: MAX_ZOOM,
    zoomSnap: 0.1,
    center: [0, 0],
    zoom: 1,
    crs: L.CRS.Simple,
  });

  const southWest = map.unproject([0, H], MAX_ZOOM - 1);
  const northEast = map.unproject([W, 0], MAX_ZOOM - 1);
  const bounds = new L.LatLngBounds(southWest, northEast);

  L.imageOverlay("assets/mapa_zima.jpg", bounds).addTo(map);
  map.setMaxBounds(bounds.pad(0.05));
  map.fitBounds(bounds);

  // Subtelne przyciski Resetuj widok i Pełny ekran pod + / -
  const ExtraControls = L.Control.extend({
    options: { position: "topleft" },
    onAdd() {
      const container = L.DomUtil.create("div", "leaflet-bar leaflet-control leaflet-control-extra");
      const resetBtn = L.DomUtil.create("a", "", container);
      resetBtn.href = "#";
      resetBtn.title = "Reset zoom";
      resetBtn.innerHTML = "⌖";
      const fsBtn = L.DomUtil.create("a", "", container);
      fsBtn.href = "#";
      fsBtn.title = "Fullscreen";
      fsBtn.innerHTML = "⛶";

      L.DomEvent.disableClickPropagation(container);
      L.DomEvent.on(resetBtn, "click", (e) => {
        L.DomEvent.preventDefault(e);
        map.fitBounds(bounds);
      });
      L.DomEvent.on(fsBtn, "click", (e) => {
        L.DomEvent.preventDefault(e);
        const root = document.documentElement;
        if (!document.fullscreenElement) root.requestFullscreen?.();
        else document.exitFullscreen?.();
      });
      return container;
    },
  });
  new ExtraControls().addTo(map);

  const pxToLatLng = (pt) => map.unproject([pt[0], pt[1]], MAX_ZOOM - 1);
  const latLngToPx = (ll) => {
    const p = map.project(ll, MAX_ZOOM - 1);
    return [Math.round(p.x), Math.round(p.y)];
  };

  // 2. Parsery tabel HTML z laravel.szczyrkowski.pl
  function parseLiftsHTML(html) {
    const doc = new DOMParser().parseFromString(html, "text/html");
    return Array.from(doc.querySelectorAll("tbody tr")).map((tr) => {
      const tds = tr.querySelectorAll("td");
      const statusImg = tds[0]?.querySelector("img");
      const typeImg = tds[1]?.querySelector("img");
      const typeSrc = typeImg?.getAttribute("src") || "";
      const typeKey = typeSrc.includes("vl3") ? "vl3" : typeSrc.includes("vl2") ? "vl2" : "vl1";
      const open = (statusImg?.getAttribute("src") || "").includes("prev1");
      return {
        kind: "lift",
        id: tr.id,
        open,
        typeKey,
        code: (tds[2]?.textContent || "").trim(),
        name: (tds[3]?.textContent || "").trim(),
        length_m: parseInt(tds[4]?.textContent || "0", 10) || 0,
        elevation_m: parseInt(tds[5]?.textContent || "0", 10) || 0,
        bottom_m: parseInt(tds[6]?.textContent || "0", 10) || 0,
        top_m: parseInt(tds[7]?.textContent || "0", 10) || 0,
        capacity: parseInt(tds[8]?.textContent || "0", 10) || 0,
      };
    });
  }

  function parseSlopesHTML(html) {
    const doc = new DOMParser().parseFromString(html, "text/html");
    return Array.from(doc.querySelectorAll("tbody tr")).map((tr) => {
      const tds = tr.querySelectorAll("td");
      const statusImg = tds[0]?.querySelector("img");
      const diffImg = tds[1]?.querySelector("img");
      const diffSrc = diffImg?.getAttribute("src") || "";
      const diffKey = diffSrc.includes("xobtiaz3") ? "hard" : diffSrc.includes("xobtiaz2") ? "medium" : "easy";
      const nightImg = tds[4]?.querySelector("img");
      const condImg = tds[5]?.querySelector("img");
      const condSrc = condImg?.getAttribute("src") || "";
      // snow_1 = 3 śnieżynki, snow_2 = 2, snow_3 = 1, snow_4 = 0
      const snowScore = condSrc.includes("snow_1") ? 3 : condSrc.includes("snow_2") ? 2 : condSrc.includes("snow_3") ? 1 : 0;
      const open = (statusImg?.getAttribute("src") || "").includes("prev1");
      return {
        kind: "slope",
        id: tr.id,
        open,
        diffKey,
        difficulty: diffImg?.getAttribute("title") || "",
        code: (tds[2]?.textContent || "").trim(),
        name: (tds[3]?.textContent || "").trim(),
        night_ski: Boolean(nightImg),
        snowScore,
        conditions: condImg?.getAttribute("title") || "",
        snow_cm: parseInt(tds[6]?.textContent || "0", 10) || 0,
        length_m: parseInt(tds[7]?.textContent || "0", 10) || 0,
        elevation_m: parseInt(tds[8]?.textContent || "0", 10) || 0,
        start_m: parseInt(tds[9]?.textContent || "0", 10) || 0,
        end_m: parseInt(tds[10]?.textContent || "0", 10) || 0,
      };
    });
  }

  const fmtNum = (n) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");

  function renderSnowflakes(score, lightBg = false) {
    if (score <= 0) {
      return `<span class="snowflakes ${lightBg ? "dark-bg" : ""}" title="${t("condLabels")[0]}"><span class="sf-off">—</span></span>`;
    }
    const color = lightBg ? "#0284c7" : "#38bdf8";
    return `<span class="snowflakes" style="color:${color}" title="${t("condLabels")[score]}">${"❄".repeat(score)}</span>`;
  }

  function routeColor(item, ignoreClosed = false) {
    if (!item.open && !ignoreClosed) return "#64748b";
    if (item.kind === "lift") return "#059669";
    if (item.diffKey === "hard") return "#111827";
    if (item.diffKey === "medium") return "#dc2626";
    return "#0284c7";
  }

  function badgeClass(item) {
    if (item.kind === "lift") return "lift";
    return item.diffKey === "hard" ? "diff-hard" : item.diffKey === "medium" ? "diff-medium" : "diff-easy";
  }

  // Lekki, minimalistyczny tooltip na hover
  function buildMiniTooltipHTML(item) {
    const dot = `<span class="status-dot ${item.open ? "open" : "closed"}"></span>`;
    if (item.kind === "lift") {
      const ltype = t("liftTypes")[item.typeKey] || item.typeKey;
      return `
        <div class="mini-tip">
          <div class="mini-tip-top">${dot} <span>${item.code}</span> · <span>${item.name}</span></div>
          <div class="mini-tip-sub">
            <span>${ltype}</span> · <span>${fmtNum(item.length_m)} m</span> · <span>${item.bottom_m}→${item.top_m} m</span>
          </div>
        </div>
      `;
    }
    const snowPart = item.open
      ? `${renderSnowflakes(item.snowScore)} <span>${item.snow_cm > 0 ? item.snow_cm + " cm" : ""}</span>`
      : `${renderSnowflakes(0)} <span>${t("closed")}</span>`;
    return `
      <div class="mini-tip">
        <div class="mini-tip-top">${dot} <span>${item.code}</span> · <span>${item.name}</span>${item.night_ski ? " <span>🌙</span>" : ""}</div>
        <div class="mini-tip-sub">
          ${snowPart} · <span>${fmtNum(item.length_m)} m</span>
        </div>
      </div>
    `;
  }

  // Pełniejsza (ale nadal zwarta) karta po kliknięciu
  function buildClickPopupHTML(item) {
    const statusText = item.open ? t("open") : t("closed");
    const statusCls = item.open ? "open" : "closed";

    if (item.kind === "lift") {
      const ltype = t("liftTypes")[item.typeKey] || item.typeKey;
      return `
        <div class="ski-card">
          <div class="ski-card-head">
            <span class="code-badge lift">${item.code}</span>
            <div>
              <div class="ski-card-title">${item.name}</div>
              <div class="ski-card-sub">${ltype}</div>
            </div>
          </div>
          <div class="ski-card-body">
            <div class="cond-row ${statusCls}">
              <span>${ltype}</span>
              <span class="status-pill-inline ${statusCls}">${statusText}</span>
            </div>
            <div class="metrics-compact">
              <div class="metric-cell"><div class="metric-k">${t("length")}</div><div class="metric-v">${fmtNum(item.length_m)} m</div></div>
              <div class="metric-cell"><div class="metric-k">${t("elevation")}</div><div class="metric-v">${fmtNum(item.elevation_m)} m</div></div>
              <div class="metric-cell"><div class="metric-k">${t("stations")}</div><div class="metric-v">${item.bottom_m}→${item.top_m} m</div></div>
              <div class="metric-cell"><div class="metric-k">${t("capacity")}</div><div class="metric-v">${fmtNum(item.capacity)}/h</div></div>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="ski-card">
        <div class="ski-card-head">
          <span class="code-badge ${badgeClass(item)}">${item.code}</span>
          <div>
            <div class="ski-card-title">${item.name}</div>
            <div class="ski-card-sub">${item.difficulty}</div>
          </div>
        </div>
        <div class="ski-card-body">
          <div class="cond-row ${statusCls}">
            <span>${renderSnowflakes(item.open ? item.snowScore : 0, true)} ${item.snow_cm > 0 ? `<strong>${item.snow_cm} cm</strong>` : ""}</span>
            <span class="status-pill-inline ${statusCls}">${statusText}</span>
          </div>
          <div class="metrics-compact">
            <div class="metric-cell"><div class="metric-k">${t("length")}</div><div class="metric-v">${fmtNum(item.length_m)} m</div></div>
            <div class="metric-cell"><div class="metric-k">${t("elevation")}</div><div class="metric-v">${fmtNum(item.elevation_m)} m</div></div>
            <div class="metric-cell"><div class="metric-k">${t("startEnd")}</div><div class="metric-v">${item.start_m}→${item.end_m} m</div></div>
            <div class="metric-cell"><div class="metric-k">${t("snow")}</div><div class="metric-v">${item.open ? t("condLabels")[item.snowScore] : "—"}</div></div>
          </div>
          ${item.night_ski ? `<div class="night-tag">${t("nightSki")}</div>` : ""}
        </div>
      </div>
    `;
  }

  // Punkt wzdłuż polilinii na ułamku frac (0..1), aby omijać napisy na mapie
  function pointAlongLine(pts, frac = 0.5) {
    if (!pts.length) return [0, 0];
    if (pts.length === 1) return pts[0];
    let total = 0;
    const segs = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const dx = pts[i + 1][0] - pts[i][0];
      const dy = pts[i + 1][1] - pts[i][1];
      const d = Math.hypot(dx, dy);
      segs.push(d);
      total += d;
    }
    const target = total * frac;
    let acc = 0;
    for (let i = 0; i < segs.length; i++) {
      if (acc + segs[i] >= target && segs[i] > 0) {
        const localT = (target - acc) / segs[i];
        return [
          Math.round(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * localT),
          Math.round(pts[i][1] + (pts[i + 1][1] - pts[i][1]) * localT),
        ];
      }
      acc += segs[i];
    }
    return pts[Math.floor(pts.length / 2)];
  }

  // 3. Stan aplikacji
  let liftsData = [];
  let slopesData = [];
  let showCameras = true;
  let openOnlyMode = false;
  let activeDrawerPane = null; // null (domyślnie zwinięty!) | "legend" | "list" | "cams"
  let activeListTab = "slopes";
  let calibrateMode = false;
  let selectedCalKey = null;
  let lastSourceLive = false;
  const isAdmin = new URLSearchParams(window.location.search).get("admin") === "1";

  const overlayGroup = L.layerGroup().addTo(map);
  const cameraGroup = L.layerGroup().addTo(map);
  const editGroup = L.layerGroup().addTo(map);
  const layerMap = new Map();
  let activeTouchKey = null;
  const isTouchDevice = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  // Jeden wspólny tooltip na całą mapę — gwarantuje, że nigdy nie pojawią się dwa naraz
  const sharedTooltip = L.tooltip({
    direction: "top",
    offset: [0, -14],
    className: "ski-tooltip",
    opacity: 1,
    interactive: false,
  });

  function showTooltipAt(latlng, html) {
    sharedTooltip.setLatLng(latlng).setContent(html);
    if (!map.hasLayer(sharedTooltip)) sharedTooltip.addTo(map);
  }

  function hideTooltip() {
    if (map.hasLayer(sharedTooltip)) map.removeLayer(sharedTooltip);
  }

  function clearTouchTooltip() {
    if (activeTouchKey) {
      const prev = layerMap.get(activeTouchKey);
      if (prev) prev.unhighlight();
      activeTouchKey = null;
    }
    hideTooltip();
  }

  map.on("click", () => {
    if (calibrateMode) return;
    clearTouchTooltip();
  });

  function renderMapLayers() {
    overlayGroup.clearLayers();
    layerMap.clear();
    clearTouchTooltip();

    [...slopesData, ...liftsData].forEach((item) => {
      const pts = item.kind === "lift" ? GEOM.lifts[item.code] : GEOM.slopes[item.code];
      if (!pts || pts.length < 2) return;

      const key = `${item.kind}:${item.code}`;
      const latlngs = pts.map(pxToLatLng);
      const isOpen = item.open;
      const isLift = item.kind === "lift";
      const dimmed = openOnlyMode && !isOpen;
      const glowColor = isLift ? "#22c55e" : routeColor(item, true);

      // Zero dublowania kolorowych linii na trasach!
      // - Czynne wyciągi: jadące w górę czarne kropeczki (z delikatną białą obwódką, żeby były czytelne na każdym zoomie).
      // - Trasy i nieczynne wyciągi: niewidoczna w spoczynku, po najechaniu miękka poświata.
      let liftHaloLine = null;
      if (isLift && isOpen && !dimmed) {
        liftHaloLine = L.polyline(latlngs, {
          color: "#ffffff",
          weight: 7.5,
          opacity: 0.9,
          dashArray: "0.1 18",
          className: "lift-dots",
          lineCap: "round",
          interactive: false,
        }).addTo(overlayGroup);
      }

      const baseStyle = () => {
        if (isLift && isOpen && !dimmed) {
          return {
            color: "#0f172a",
            weight: 4.5,
            opacity: 0.95,
            dashArray: "0.1 18",
          };
        }
        if (openOnlyMode && isOpen) {
          return {
            color: glowColor,
            weight: 7,
            opacity: 0.35,
            dashArray: null,
          };
        }
        return {
          color: glowColor,
          weight: 6,
          opacity: 0,
          dashArray: null,
        };
      };

      const visibleLine = L.polyline(latlngs, {
        ...baseStyle(),
        className: isOpen && isLift ? "lift-dots" : "",
        lineCap: "round",
        lineJoin: "round",
        interactive: false,
      }).addTo(overlayGroup);

      const hitLine = L.polyline(latlngs, {
        color: "#000",
        weight: 22,
        opacity: 0,
        interactive: !calibrateMode && !dimmed,
      }).addTo(overlayGroup);

      const tipHTML = buildMiniTooltipHTML(item);

      // Sama czysta kropka statusu (zielona/czerwona) — zero dublowania numerów z oryginalnej mapy!
      const anchorFrac = (GEOM.pinAnchors && GEOM.pinAnchors[key]) ?? 0.5;
      const pinPos = pointAlongLine(pts, anchorFrac);
      const pinLatLng = pxToLatLng(pinPos);

      const icon = L.divIcon({
        className: "",
        html: `<div class="status-pin ${isOpen ? "open" : "closed"}" style="${dimmed ? "display:none;" : ""}"></div>`,
        iconSize: [0, 0],
      });

      const marker = L.marker(pinLatLng, {
        icon,
        interactive: !calibrateMode && !dimmed,
        keyboard: false,
      }).addTo(overlayGroup);

      const highlight = () => {
        if (isLift && isOpen) {
          if (liftHaloLine) liftHaloLine.setStyle({ color: "#4ade80", weight: 9, opacity: 0.95 });
          visibleLine.setStyle({ color: "#0f172a", weight: 5.5, opacity: 1, dashArray: "0.1 18" });
        } else {
          visibleLine.setStyle({
            color: glowColor,
            weight: isLift ? 5 : 9,
            opacity: isLift ? 0.5 : 0.42,
            dashArray: null,
          });
        }
        marker.getElement()?.querySelector(".status-pin")?.classList.add("highlighted");
      };
      const unhighlight = () => {
        if (liftHaloLine) liftHaloLine.setStyle({ color: "#ffffff", weight: 7.5, opacity: 0.9 });
        visibleLine.setStyle(baseStyle());
        marker.getElement()?.querySelector(".status-pin")?.classList.remove("highlighted");
      };

      const onHover = (e) => {
        if (isTouchDevice || activeTouchKey) return;
        highlight();
        showTooltipAt(e.latlng || pinLatLng, tipHTML);
      };
      const onHoverMove = (e) => {
        if (isTouchDevice || activeTouchKey) return;
        showTooltipAt(e.latlng, tipHTML);
      };
      const onHoverOut = () => {
        if (isTouchDevice || activeTouchKey) return;
        unhighlight();
        hideTooltip();
      };

      const onTap = (e) => {
        L.DomEvent.stopPropagation(e);
        if (activeTouchKey === key) {
          clearTouchTooltip();
          return;
        }
        clearTouchTooltip();
        activeTouchKey = key;
        highlight();
        showTooltipAt(e.latlng || pinLatLng, tipHTML);
      };

      hitLine.on("mouseover", onHover);
      hitLine.on("mousemove", onHoverMove);
      hitLine.on("mouseout", onHoverOut);
      hitLine.on("click", onTap);

      marker.on("mouseover", () => {
        if (isTouchDevice || activeTouchKey) return;
        highlight();
        showTooltipAt(pinLatLng, tipHTML);
      });
      marker.on("mouseout", onHoverOut);
      marker.on("click", onTap);

      layerMap.set(key, { item, visibleLine, hitLine, marker, pinLatLng, tipHTML, highlight, unhighlight });
    });
  }

  function renderCameras() {
    cameraGroup.clearLayers();
    if (!showCameras || calibrateMode) return;

    const camSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>`;

    (GEOM.cameras || []).forEach((cam) => {
      const icon = L.divIcon({
        className: "",
        html: `<div class="cam-pin">${camSvg}</div>`,
        iconSize: [0, 0],
      });
      const m = L.marker(pxToLatLng(cam.pos), { icon }).addTo(cameraGroup);
      m.bindTooltip(
        `<div class="mini-tip"><div class="mini-tip-top">📷 ${cam.name}</div><div class="mini-tip-sub">${cam.alt} · ${t("liveCam")}</div></div>`,
        { direction: "top", offset: [0, -16], className: "ski-tooltip", opacity: 1 }
      );
      m.on("click", () => openCameraModal(cam));
    });
  }

  // Modal kamery na żywo
  function openCameraModal(cam) {
    document.getElementById("camModalTitle").textContent = cam.name;
    document.getElementById("camModalSub").textContent = `${cam.alt} · ${t("liveCam")}`;
    document.getElementById("camModalExt").href = cam.page;
    document.getElementById("camModalIframe").src = cam.embed;
    document.getElementById("camModalBackdrop").hidden = false;
  }

  function closeCameraModal() {
    document.getElementById("camModalBackdrop").hidden = true;
    document.getElementById("camModalIframe").src = "about:blank";
  }

  document.getElementById("camModalCloseBtn").addEventListener("click", closeCameraModal);
  document.getElementById("camModalBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "camModalBackdrop") closeCameraModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCameraModal();
  });

  // 4. Zwijany panel boczny (Legenda / Lista / Kamery)
  function renderDrawer() {
    const shell = document.getElementById("drawerShell");
    const titleEl = document.getElementById("drawerTitle");
    const bodyEl = document.getElementById("drawerBody");

    document.querySelectorAll(".rail-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.pane === activeDrawerPane);
    });

    if (!activeDrawerPane) {
      shell.classList.remove("open");
      setTimeout(() => map.invalidateSize(), 220);
      return;
    }

    shell.classList.add("open");
    setTimeout(() => map.invalidateSize(), 220);

    if (activeDrawerPane === "legend") {
      titleEl.textContent = t("drawerLegend");
      bodyEl.innerHTML = `
        <div class="legend-section">
          <h5>${t("legRoutes")}</h5>
          <div class="legend-row"><span class="status-dot open" style="width:11px;height:11px;border:2px solid #fff;box-shadow:0 0 0 1px #cbd5e1;"></span><span>${t("open")}</span></div>
          <div class="legend-row"><span class="status-dot closed" style="width:11px;height:11px;border:2px solid #fff;box-shadow:0 0 0 1px #cbd5e1;"></span><span>${t("closed")}</span></div>
          <div class="legend-row"><span class="legend-line lift-open"></span><span>${t("legLiftOpen")}</span></div>
        </div>
        <div class="legend-section">
          <h5>${t("legSnow")}</h5>
          <div class="legend-row">${renderSnowflakes(3, true)}<span>${t("condLabels")[3]}</span></div>
          <div class="legend-row">${renderSnowflakes(2, true)}<span>${t("condLabels")[2]}</span></div>
          <div class="legend-row">${renderSnowflakes(1, true)}<span>${t("condLabels")[1]}</span></div>
          <div class="legend-row">${renderSnowflakes(0, true)}<span>${t("condLabels")[0]}</span></div>
        </div>
        <div class="legend-section">
          <h5>${t("cameras")}</h5>
          <div class="legend-row">
            <span style="display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;background:#0f2238;color:#fbbf24;font-size:11px;">📷</span>
            <span>${t("legCam")}</span>
          </div>
        </div>
      `;
      return;
    }

    if (activeDrawerPane === "cams") {
      titleEl.textContent = `${t("drawerCams")} (${GEOM.cameras.length})`;
      bodyEl.innerHTML = "";
      const camSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>`;
      GEOM.cameras.forEach((cam) => {
        const row = document.createElement("div");
        row.className = "cam-row";
        row.innerHTML = `
          <div class="cam-row-icon">${camSvg}</div>
          <div class="item-info">
            <div class="item-name">${cam.name}</div>
            <div class="item-meta">${cam.alt} · ${t("liveCam")}</div>
          </div>
        `;
        row.addEventListener("click", () => {
          map.flyTo(pxToLatLng(cam.pos), 2.2, { duration: 0.45 });
          openCameraModal(cam);
        });
        bodyEl.appendChild(row);
      });
      return;
    }

    // Pane: list
    titleEl.textContent = t("drawerList");

    bodyEl.innerHTML = `
      <div class="sub-tabs">
        <button class="sub-tab ${activeListTab === "slopes" ? "active" : ""}" data-sub="slopes">${t("tabSlopes")} (${slopesData.length})</button>
        <button class="sub-tab ${activeListTab === "lifts" ? "active" : ""}" data-sub="lifts">${t("tabLifts")} (${liftsData.length})</button>
      </div>
      <div id="drawerListItems"></div>
    `;

    bodyEl.querySelectorAll(".sub-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeListTab = btn.dataset.sub;
        renderDrawer();
      });
    });

    const container = bodyEl.querySelector("#drawerListItems");
    const list = activeListTab === "slopes" ? slopesData : liftsData;

    list.forEach((item) => {
      const row = document.createElement("div");
      row.className = `item-row ${item.open ? "" : "closed-row"}`;
      const meta =
        item.kind === "lift"
          ? `${t("liftTypes")[item.typeKey]} · ${fmtNum(item.length_m)} m`
          : `${renderSnowflakes(item.open ? item.snowScore : 0, true)}${item.snow_cm ? ` · ${item.snow_cm} cm` : ""} · ${fmtNum(item.length_m)} m`;

      row.innerHTML = `
        <span class="status-dot ${item.open ? "open" : "closed"}"></span>
        <span class="code-badge ${badgeClass(item)}">${item.code}</span>
        <div class="item-info">
          <div class="item-name">${item.name}</div>
          <div class="item-meta">${meta}</div>
        </div>
      `;

      const key = `${item.kind}:${item.code}`;
      row.addEventListener("mouseenter", () => layerMap.get(key)?.highlight());
      row.addEventListener("mouseleave", () => layerMap.get(key)?.unhighlight());
      row.addEventListener("click", () => {
        const entry = layerMap.get(key);
        if (!entry) return;
        map.flyToBounds(entry.visibleLine.getBounds().pad(0.6), { maxZoom: 2.5, duration: 0.45 });
        setTimeout(() => {
          clearTouchTooltip();
          activeTouchKey = key;
          entry.highlight();
          showTooltipAt(entry.pinLatLng, entry.tipHTML);
        }, 350);
      });
      container.appendChild(row);
    });
  }

  function applyStaticTranslations() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.getElementById("dataSourceText").textContent = lastSourceLive ? t("sourceLive") : t("sourceSnap");
  }

  function updateStats() {
    const openLifts = liftsData.filter((x) => x.open).length;
    const openSlopes = slopesData.filter((x) => x.open).length;
    document.getElementById("statLifts").textContent = `${openLifts} / ${liftsData.length}`;
    document.getElementById("statSlopes").textContent = `${openSlopes} / ${slopesData.length}`;
  }

  // 5. Tryb kalibracji
  function populateCalibrateSelect() {
    const sel = document.getElementById("calibrateSelect");
    sel.innerHTML = "";
    const addOpt = (val, label) => {
      const o = document.createElement("option");
      o.value = val;
      o.textContent = label;
      sel.appendChild(o);
    };
    liftsData.forEach((l) => addOpt(`lift:${l.code}`, `${l.code} — ${l.name}`));
    slopesData.forEach((s) => addOpt(`slope:${s.code}`, `${s.code} — ${s.name}`));
    selectedCalKey = sel.value;
  }

  function getPtsForKey(key) {
    const [kind, code] = key.split(":");
    return kind === "lift" ? GEOM.lifts[code] : GEOM.slopes[code];
  }

  function renderCalibrationHandles() {
    editGroup.clearLayers();
    if (!calibrateMode || !selectedCalKey) return;
    const pts = getPtsForKey(selectedCalKey) || [];
    if (pts.length >= 2) {
      L.polyline(pts.map(pxToLatLng), { color: "#facc15", weight: 4 }).addTo(editGroup);
    }
    pts.forEach((pt, idx) => {
      const m = L.marker(pxToLatLng(pt), {
        draggable: true,
        icon: L.divIcon({
          className: "",
          html: `<div style="width:13px;height:13px;border-radius:50%;background:#facc15;border:2px solid #0f172a;transform:translate(-50%,-50%);cursor:grab;"></div>`,
          iconSize: [0, 0],
        }),
      }).addTo(editGroup);
      m.on("dragend", () => {
        pts[idx] = latLngToPx(m.getLatLng());
        renderMapLayers();
        renderCalibrationHandles();
      });
    });
  }

  map.on("click", (e) => {
    if (!calibrateMode || !selectedCalKey) return;
    getPtsForKey(selectedCalKey).push(latLngToPx(e.latlng));
    renderMapLayers();
    renderCalibrationHandles();
  });

  // 6. Zdarzenia UI
  const calBtn = document.getElementById("toggleCalibrateBtn");
  if (isAdmin) calBtn.hidden = false;

  function setCalibrateMode(enabled) {
    calibrateMode = enabled;
    calBtn.hidden = !enabled && !isAdmin;
    calBtn.classList.toggle("active", calibrateMode);
    document.getElementById("calibratePanel").classList.toggle("visible", calibrateMode);
    document.getElementById("mapHint").style.display = calibrateMode ? "none" : "block";
    renderMapLayers();
    renderCameras();
    renderCalibrationHandles();
  }

  document.addEventListener("keydown", (e) => {
    if (e.shiftKey && e.key.toLowerCase() === "e") {
      setCalibrateMode(!calibrateMode);
    }
  });

  document.getElementById("toggleCamsBtn").addEventListener("click", (e) => {
    showCameras = !showCameras;
    e.currentTarget.classList.toggle("active", showCameras);
    renderCameras();
  });

  // Kliknięcie liczników w górnym pasku przełącza widok "tylko czynne" bez dodatkowych przycisków
  document.querySelectorAll(".stat-chip").forEach((chip) => {
    chip.title = "Kliknij, aby pokazać tylko czynne";
    chip.addEventListener("click", () => {
      openOnlyMode = !openOnlyMode;
      document.querySelectorAll(".stat-chip").forEach((c) => c.classList.toggle("active-filter", openOnlyMode));
      renderMapLayers();
    });
  });

  document.querySelectorAll(".rail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeDrawerPane = activeDrawerPane === btn.dataset.pane ? null : btn.dataset.pane;
      renderDrawer();
    });
  });

  document.getElementById("drawerCloseBtn").addEventListener("click", () => {
    activeDrawerPane = null;
    renderDrawer();
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      if (lang === currentLang) return;
      currentLang = lang;
      document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
      document.documentElement.lang = lang;
      applyStaticTranslations();
      loadData(lang);
    });
  });

  calBtn.addEventListener("click", () => setCalibrateMode(!calibrateMode));

  document.getElementById("calibrateSelect").addEventListener("change", (e) => {
    selectedCalKey = e.target.value;
    renderCalibrationHandles();
  });

  document.getElementById("calibrateUndoBtn").addEventListener("click", () => {
    const pts = getPtsForKey(selectedCalKey);
    if (pts?.length) {
      pts.pop();
      renderMapLayers();
      renderCalibrationHandles();
    }
  });

  document.getElementById("calibrateClearBtn").addEventListener("click", () => {
    const pts = getPtsForKey(selectedCalKey);
    if (pts) {
      pts.length = 0;
      renderMapLayers();
      renderCalibrationHandles();
    }
  });

  document.getElementById("calibrateCopyBtn").addEventListener("click", async () => {
    const text = `window.SZCZYRK_GEOMETRY = ${JSON.stringify(GEOM, null, 2)};\n`;
    await navigator.clipboard.writeText(text);
    const btn = document.getElementById("calibrateCopyBtn");
    btn.textContent = "✓";
    setTimeout(() => (btn.textContent = t("calCopy")), 1200);
  });

  // 7. Ładowanie danych w wybranym języku
  async function loadData(lang = "pl") {
    let liftsHTML = "";
    let slopesHTML = "";
    lastSourceLive = false;

    try {
      const [r1, r2] = await Promise.all([
        fetch(`/api/szczyrkowski/lanovky?lang=${lang}`),
        fetch(`/api/szczyrkowski/snehove-zjazdovky?lang=${lang}`),
      ]);
      if (r1.ok && r2.ok) {
        liftsHTML = await r1.text();
        slopesHTML = await r2.text();
        lastSourceLive = r1.headers.get("X-Data-Source") !== "local-snapshot";
      }
    } catch (_) {
      // fallback below
    }

    if (!liftsHTML || !slopesHTML) {
      const suffix = lang === "en" || lang === "sk" ? `_${lang}` : "";
      const [r1, r2] = await Promise.all([
        fetch(`data/lanovky${suffix}.html`),
        fetch(`data/zjazdovky${suffix}.html`),
      ]);
      liftsHTML = await r1.text();
      slopesHTML = await r2.text();
    }

    liftsData = parseLiftsHTML(liftsHTML);
    slopesData = parseSlopesHTML(slopesHTML);

    applyStaticTranslations();
    updateStats();
    populateCalibrateSelect();
    renderMapLayers();
    renderCameras();
    if (activeDrawerPane) renderDrawer();
  }

  applyStaticTranslations();
  loadData("pl");
})();
