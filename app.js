(function () {
  const places = window.PLACES || [];
  const CATS = [
    ["all", "全部", "#f4c95d"], ["meal", "🍲 免费餐", "#e4572e"], ["food", "🥖 领食物", "#f2a541"],
    ["shelter", "🛏 住宿", "#4f7cff"], ["daily", "🚿 洗澡日常", "#2bb3a3"], ["help", "🏥 医疗办事", "#9b6dd6"],
    ["parking", "🚗 安全停车", "#5b8c5a"], ["sleep", "⛺ 露宿区域", "#8a7f70"]
  ];
  const UI = {
    zh: { title:"LA 街友信息站", subtitle:"免费餐 · 领食物 · 住宿 · 洗澡 · 安全停车 — 洛杉矶",
      hot211:"📞 211 找床位/食物", hotShelter:"庇护热线 1-800-548-6047", hot911:"紧急 911",
      search:"搜索名称 / 地址…", openNow:"只看现在开放", nearMe:"📍 离我最近",
      cats:{all:"全部",meal:"🍲 免费餐",food:"🥖 领食物",shelter:"🛏 住宿",daily:"🚿 洗澡日常",help:"🏥 医疗办事",parking:"🚗 安全停车",sleep:"⛺ 露宿区域"},
      stats:n=>"共 "+n+" 个点位", byDist:"（按距离排序）", laTime:" · 按洛杉矶当地时间判断",
      open:"● 现在开放", closed:"○ 现在未开放", dist:d=>" · 距你 "+d+" km",
      none:"没有符合条件的点位。试试取消「只看现在开放」，或直接打 211。",
      addr:"地址", time:"时间", who:"对象 / 条件", note:"说明", verified:"最后核实", source:"信息来源", callFirst:"出发前请电话确认",
      panelTitle:"今晚去哪？", panelBody:"点左侧列表或地图上的圆点，查看免费餐、住宿、洗澡和安全停车的地点、时间和注意事项。",
      panel211:"<b>找今晚的床位：打 211</b>（24 小时，可安排就近转介）。紧急情况打 911。",
      panelNote:"⛺ 露宿区域只标模糊范围，保护住在那里的人；🚗 安全停车需先登记。",
      footer:"免责声明：本站信息来自机构官网与政府公开名单，仅供参考，时间、床位和资格可能随时变化，不保证可用，出发前请电话确认；紧急情况打 911。本站与所列机构无隶属关系。隐私：定位仅在你的浏览器本地计算距离，不上传；本站用 GoatCounter 做匿名访问统计（无 cookie、不追踪个人）。露宿区域为模糊定位以保护住户安全。地图 © OpenFreeMap © OpenMapTiles © OpenStreetMap contributors。信息有误或机构希望下架？欢迎到 GitHub 仓库提 Issue。",
      noGeo:"此浏览器不支持定位", geoFail:"定位失败，请允许浏览器定位权限", addPlace:"➕ 增加地点", fixPlace:"✏️ 更正反映", comments:"💬 评论", comingSoon:"功能即将上线" },
    en: { title:"LA Street Help Map", subtitle:"Free meals · Food · Shelter · Showers · Safe parking — Los Angeles",
      hot211:"📞 Call 211 for beds/food", hotShelter:"Shelter hotline 1-800-548-6047", hot911:"Emergency 911",
      search:"Search name / address…", openNow:"Open now only", nearMe:"📍 Near me",
      cats:{all:"All",meal:"🍲 Free meals",food:"🥖 Food pickup",shelter:"🛏 Shelter",daily:"🚿 Showers & daily",help:"🏥 Health & help",parking:"🚗 Safe parking",sleep:"⛺ Sleep areas"},
      stats:n=>n+" places", byDist:" (sorted by distance)", laTime:" · times in Los Angeles local time",
      open:"● Open now", closed:"○ Closed now", dist:d=>" · "+d+" km away",
      none:"No places match. Try turning off “Open now only”, or call 211.",
      addr:"Address", time:"Hours", who:"Who / requirements", note:"Notes", verified:"Last verified", source:"Source", callFirst:"call ahead to confirm",
      panelTitle:"Where to tonight?", panelBody:"Tap a place in the list or a dot on the map for free meals, shelter, showers and safe parking — with hours and requirements.",
      panel211:"<b>Need a bed tonight? Call 211</b> (24 hours, referrals near you). Emergency: 911.",
      panelNote:"⛺ Sleep areas are shown as approximate zones to protect people living there. 🚗 Safe parking requires sign-up first.",
      footer:"Disclaimer: Information comes from provider websites and public government lists, for reference only. Hours, beds and eligibility can change and availability is not guaranteed — call ahead. Emergency: 911. This site is not affiliated with the listed organizations. Privacy: location is used only in your browser to sort by distance and is never uploaded. Anonymous visit statistics via GoatCounter (no cookies, no personal tracking). Sleep areas are approximate to protect residents. Map © OpenFreeMap © OpenMapTiles © OpenStreetMap contributors. Found an error, or want a listing removed? Please open an Issue on GitHub.",
      noGeo:"This browser does not support location", geoFail:"Location failed — please allow location permission", addPlace:"➕ Add a place", fixPlace:"✏️ Report a correction", comments:"💬 Comments", comingSoon:"Coming soon" },
    es: { title:"Mapa de Ayuda LA", subtitle:"Comida gratis · Alimentos · Refugio · Duchas · Estacionamiento seguro — Los Ángeles",
      hot211:"📞 Llame al 211: camas/comida", hotShelter:"Línea de refugios 1-800-548-6047", hot911:"Emergencia 911",
      search:"Buscar nombre / dirección…", openNow:"Solo abiertos ahora", nearMe:"📍 Cerca de mí",
      cats:{all:"Todo",meal:"🍲 Comida gratis",food:"🥖 Alimentos",shelter:"🛏 Refugio",daily:"🚿 Duchas y diario",help:"🏥 Salud y ayuda",parking:"🚗 Estac. seguro",sleep:"⛺ Zonas para dormir"},
      stats:n=>n+" lugares", byDist:" (ordenado por distancia)", laTime:" · hora local de Los Ángeles",
      open:"● Abierto ahora", closed:"○ Cerrado ahora", dist:d=>" · a "+d+" km",
      none:"Ningún lugar coincide. Pruebe desactivar “Solo abiertos ahora” o llame al 211.",
      addr:"Dirección", time:"Horario", who:"Para quién / requisitos", note:"Notas", verified:"Última verificación", source:"Fuente", callFirst:"llame antes para confirmar",
      panelTitle:"¿Dónde esta noche?", panelBody:"Toque un lugar de la lista o un punto del mapa para ver comida gratis, refugio, duchas y estacionamiento seguro, con horarios y requisitos.",
      panel211:"<b>¿Necesita cama esta noche? Llame al 211</b> (24 horas). Emergencia: 911.",
      panelNote:"⛺ Las zonas para dormir son aproximadas para proteger a las personas. 🚗 El estacionamiento seguro requiere registro previo.",
      footer:"Aviso: La información proviene de sitios web de las organizaciones y listas públicas del gobierno, solo como referencia. Horarios, camas y requisitos pueden cambiar y no se garantiza disponibilidad: llame antes de ir. Emergencia: 911. Este sitio no está afiliado a las organizaciones listadas. Privacidad: la ubicación solo se usa en su navegador para ordenar por distancia y nunca se sube. Estadísticas anónimas de visitas con GoatCounter (sin cookies ni seguimiento personal). Las zonas para dormir son aproximadas. Mapa © OpenFreeMap © OpenMapTiles © OpenStreetMap contributors. ¿Un error o desea retirar un lugar? Abra un Issue en GitHub.",
      noGeo:"Este navegador no admite ubicación", geoFail:"No se pudo ubicar: permita el acceso a la ubicación", addPlace:"➕ Añadir lugar", fixPlace:"✏️ Corregir información", comments:"💬 Comentarios", comingSoon:"Próximamente" }
  };
  const deviceLang = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
  let lang = localStorage.getItem("lang") || (deviceLang.startsWith("es") ? "es" : deviceLang.startsWith("zh") ? "zh" : "en");
  const ui = () => UI[lang];
  function placeText(p) {
    const tr = (window.PLACE_I18N || {})[p.id];
    if (lang !== "zh" && tr && tr[lang]) {
      const [name, hours, who, note] = tr[lang];
      return { name, hours, who, note };
    }
    return { name: lang === "en" ? p.en : p.name, hours: p.hoursText, who: p.who, note: p.note };
  }
  const catColor = Object.fromEntries(CATS.map(([k, , c]) => [k, c]));
  const catLabel = k => ui().cats[k].replace(/^\S+\s/, "");
  let activeCat = "all", query = "", openNowOnly = false, selectedId = null, myPos = null;
  const CITIES = {
    la: { center: [-118.26, 34.05], zoom: 10.2, tz: "America/Los_Angeles",
      zh:{title:"LA 街友信息站",subtitle:"免费餐 · 领食物 · 住宿 · 洗澡 · 安全停车 — 洛杉矶",hot:[["📞 211 找床位/食物","tel:211"],["庇护热线 1-800-548-6047","tel:18005486047"],["紧急 911","tel:911"]],tzLabel:" · 按洛杉矶当地时间判断",panel211:"<b>找今晚的床位：打 211</b>（24 小时，可安排就近转介）。紧急情况打 911。"},
      en:{title:"LA Street Help Map",subtitle:"Free meals · Food · Shelter · Showers · Safe parking — Los Angeles",hot:[["📞 Call 211 for beds/food","tel:211"],["Shelter hotline 1-800-548-6047","tel:18005486047"],["Emergency 911","tel:911"]],tzLabel:" · Los Angeles local time",panel211:"<b>Need a bed tonight? Call 211</b> (24 hours, referrals near you). Emergency: 911."},
      es:{title:"Mapa de Ayuda LA",subtitle:"Comida gratis · Alimentos · Refugio · Duchas · Estacionamiento seguro — Los Ángeles",hot:[["📞 Llame al 211: camas/comida","tel:211"],["Línea de refugios 1-800-548-6047","tel:18005486047"],["Emergencia 911","tel:911"]],tzLabel:" · hora local de Los Ángeles",panel211:"<b>¿Necesita cama esta noche? Llame al 211</b> (24 horas). Emergencia: 911."} },
    nyc: { center: [-73.95, 40.73], zoom: 10.6, tz: "America/New_York",
      zh:{title:"纽约街友信息站",subtitle:"免费餐 · 领食物 · 住宿接入 · 24小时日间中心 · 洗澡 — 纽约",hot:[["📞 311 找庇护/外展队","tel:311"],["家暴热线 1-800-621-4673","tel:18006214673"],["紧急 911","tel:911"]],tzLabel:" · 按纽约当地时间判断",panel211:"<b>今晚没地方睡？打 311</b>（24 小时，叫外展队/问接入点）。极寒 Code Blue（≤0°C）时任何庇护所和日间中心免接入直接进。家暴打 1-800-621-4673，紧急打 911。"},
      en:{title:"NYC Street Help Map",subtitle:"Free meals · Food · Shelter intake · 24-hour drop-in centers · Showers — New York City",hot:[["📞 Call 311 for shelter/outreach","tel:311"],["DV hotline 1-800-621-4673","tel:18006214673"],["Emergency 911","tel:911"]],tzLabel:" · New York local time",panel211:"<b>Need a bed tonight? Call 311</b> (24 hours, outreach & intake directions). During Code Blue (≤32°F) any shelter or drop-in center takes you in without intake. DV: 1-800-621-4673. Emergency: 911."},
      es:{title:"Mapa de Ayuda NYC",subtitle:"Comida gratis · Alimentos · Ingreso a refugios · Centros 24 horas · Duchas — Nueva York",hot:[["📞 Llame al 311: refugio/equipo de calle","tel:311"],["Violencia doméstica 1-800-621-4673","tel:18006214673"],["Emergencia 911","tel:911"]],tzLabel:" · hora local de Nueva York",panel211:"<b>¿Necesita cama esta noche? Llame al 311</b> (24 horas). En Code Blue (≤0 °C) cualquier refugio o centro diurno lo recibe sin ingreso previo. Violencia doméstica: 1-800-621-4673. Emergencia: 911."} }
  };
  let city = localStorage.getItem("city") || "la";
  if (!CITIES[city]) city = "la";
  const cityPlaces = () => places.filter(p => (p.city || "la") === city);
  const cityUi = () => CITIES[city][lang];

  const $ = id => document.getElementById(id);
  const filtersEl = $("filters"), listEl = $("list"), panel = $("panel"), stats = $("stats");

  const map = new maplibregl.Map({
    container: "map",
    style: "https://tiles.openfreemap.org/styles/liberty",
    center: CITIES[city].center, zoom: CITIES[city].zoom, minZoom: 8,
    attributionControl: { compact: true }
  });
  map.addControl(new maplibregl.NavigationControl(), "bottom-right");
  // 容器尺寸变化时同步画布，防止标记投影与底图错位（点位“跑进海里”）
  map.on("load", () => map.resize());
  window.addEventListener("resize", () => map.resize());
  if (window.ResizeObserver) new ResizeObserver(() => map.resize()).observe(document.getElementById("map"));
  map.addControl(new maplibregl.GeolocateControl({ trackUserLocation: false }), "bottom-right");

  function esc(s) { return String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m])); }

  function isOpenNow(p) {
    if (!p.hours || !p.hours.length) return null;
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: CITIES[(p.city || "la")].tz, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
    const get = k => parts.find(x => x.type === k).value;
    const day = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(get("weekday"));
    const mins = Number(get("hour")) * 60 + Number(get("minute"));
    const ranges = Array.isArray(p.hours[0]) && typeof p.hours[1] === "string" ? [p.hours] : p.hours;
    return ranges.some(([days, a, b]) => {
      const [ah, am] = a.split(":").map(Number), [bh, bm] = b.split(":").map(Number);
      return days.includes(day) && mins >= ah * 60 + am && mins <= bh * 60 + bm;
    });
  }
  function distKm(a, b) {
    const R = 6371, rad = x => x * Math.PI / 180;
    const h = Math.sin(rad(b.lat - a.lat) / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lng - a.lng) / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function visible() {
    const q = query.trim().toLowerCase();
    let items = cityPlaces().filter(p =>
      (activeCat === "all" || p.cat.includes(activeCat)) &&
      (!q || (p.name + " " + p.en + " " + p.addr).toLowerCase().includes(q)) &&
      (!openNowOnly || isOpenNow(p) === true)
    );
    if (myPos) items = items.map(p => ({ ...p, _d: distKm(myPos, p) })).sort((a, b) => a._d - b._d);
    return items;
  }

  // 点位用 GeoJSON 图层渲染（与底图同一投影），不再用 HTML 标记，避免错位漂移
  let layersReady = false;
  function pointsData() {
    return { type: "FeatureCollection", features: cityPlaces().map(p => ({
      type: "Feature",
      geometry: { type: "Point", coordinates: [p.lng, p.lat] },
      properties: { id: p.id, color: catColor[p.cat[0]], name: placeText(p).name }
    })) };
  }
  function selectedData() {
    const p = places.find(x => x.id === selectedId);
    return { type: "FeatureCollection", features: p ? [{
      type: "Feature",
      geometry: { type: "Point", coordinates: [p.lng, p.lat] },
      properties: { id: p.id, name: placeText(p).name }
    }] : [] };
  }
  function addMarkers() {
    const draw = () => {
      if (layersReady) return; layersReady = true;
      // 模糊区域圆圈
      places.filter(p => p.radius).forEach(p => {
        const srcId = "area-" + p.id, circle = [];
        for (let i = 0; i <= 48; i++) {
          const a = i / 48 * 2 * Math.PI;
          circle.push([p.lng + (p.radius / 111320 / Math.cos(p.lat * Math.PI / 180)) * Math.cos(a),
                       p.lat + (p.radius / 110540) * Math.sin(a)]);
        }
        map.addSource(srcId, { type: "geojson", data: { type: "Feature", geometry: { type: "Polygon", coordinates: [circle] } } });
        map.addLayer({ id: srcId + "-fill", type: "fill", source: srcId, paint: { "fill-color": catColor[p.cat[0]], "fill-opacity": 0.22 } });
        map.addLayer({ id: srcId + "-line", type: "line", source: srcId, paint: { "line-color": catColor[p.cat[0]], "line-width": 2, "line-dasharray": [3, 2] } });
        map.on("click", srcId + "-fill", () => select(p.id, false));
      });
      // 全部点位圆点
      map.addSource("places", { type: "geojson", data: pointsData() });
      map.addLayer({ id: "places-circle", type: "circle", source: "places", paint: {
        "circle-radius": ["interpolate", ["linear"], ["zoom"], 9, 6, 13, 9],
        "circle-color": ["get", "color"],
        "circle-stroke-color": "#ffffff", "circle-stroke-width": 2.5 } });
      // 选中高亮：闪烁光圈 + 名称标签
      map.addSource("selected", { type: "geojson", data: selectedData() });
      map.addLayer({ id: "selected-halo", type: "circle", source: "selected", paint: {
        "circle-radius": 18, "circle-color": "#f4c95d", "circle-opacity": 0.45,
        "circle-stroke-color": "#f4c95d", "circle-stroke-width": 2 } });
      map.addLayer({ id: "selected-label", type: "symbol", source: "selected", layout: {
        "text-field": ["get", "name"], "text-size": 15,
        "text-font": ["Noto Sans Bold", "Noto Sans Regular"],
        "text-offset": [0, -1.6], "text-anchor": "bottom", "text-allow-overlap": true },
        paint: { "text-color": "#f4c95d", "text-halo-color": "rgba(13,18,36,0.95)", "text-halo-width": 2 } });
      map.on("click", "places-circle", e => {
        if (e.features && e.features[0]) select(e.features[0].properties.id, false);
      });
      map.on("mouseenter", "places-circle", () => map.getCanvas().style.cursor = "pointer");
      map.on("mouseleave", "places-circle", () => map.getCanvas().style.cursor = "");
      // 选中光圈闪烁动画
      let phase = 0;
      (function pulse() {
        phase += 0.08;
        if (map.getLayer("selected-halo")) {
          map.setPaintProperty("selected-halo", "circle-radius", 15 + Math.sin(phase) * 6);
          map.setPaintProperty("selected-halo", "circle-opacity", 0.35 + Math.abs(Math.sin(phase)) * 0.35);
        }
        requestAnimationFrame(pulse);
      })();
      renderList();
    };
    if (map.loaded()) draw(); else map.on("load", draw);
  }
  function refreshMapData() {
    if (!layersReady) return;
    const src = map.getSource("places"); if (src) src.setData(pointsData());
    const sel = map.getSource("selected"); if (sel) sel.setData(selectedData());
  }

  function badges(p) {
    return p.cat.map(c => '<span class="badge" style="background:' + catColor[c] + '">' + esc(catLabel(c)) + "</span>").join("");
  }
  function openTag(p) {
    const o = isOpenNow(p);
    if (o === true) return ' <span class="open-dot">' + ui().open + "</span>";
    if (o === false) return ' <span class="closed-dot">' + ui().closed + "</span>";
    return "";
  }

  function renderFilters() {
    filtersEl.innerHTML = CATS.map(([k, n]) =>
      '<button type="button" data-cat="' + k + '" class="' + (k === activeCat ? "active" : "") + '">' + ui().cats[k] + "</button>").join("");
    filtersEl.querySelectorAll("button").forEach(b => b.addEventListener("click", () => { activeCat = b.dataset.cat; render(); }));
  }
  function renderList() {
    const items = visible();
    stats.textContent = ui().stats(items.length) + (myPos ? ui().byDist : "") + cityUi().tzLabel;
    listEl.innerHTML = items.length ? items.map(p =>
      '<button type="button" class="card' + (p.id === selectedId ? " active" : "") + '" data-id="' + p.id + '">' +
      "<strong>" + esc(placeText(p).name) + "</strong>" + badges(p) + openTag(p) +
      "<small>" + esc(placeText(p).hours) + (p._d != null ? ui().dist(p._d.toFixed(1)) : "") + "</small></button>"
    ).join("") : '<p style="color:var(--muted)">' + ui().none + "</p>";
    listEl.querySelectorAll(".card").forEach(c => c.addEventListener("click", () => select(c.dataset.id, true)));
    if (layersReady && map.getLayer("places-circle")) {
      map.setFilter("places-circle", ["in", ["get", "id"], ["literal", items.map(p => p.id)]]);
      places.filter(p => p.radius).forEach(p => {
        const vis = items.some(x => x.id === p.id) ? "visible" : "none";
        ["area-" + p.id + "-fill", "area-" + p.id + "-line"].forEach(id => { if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", vis); });
      });
    }
  }
  function renderPanel(p) {
    if (!p) {
      panel.innerHTML = "<h2>" + ui().panelTitle + "</h2><p>" + ui().panelBody + "</p><p>" + ui().panel211 + "</p><p>" + ui().panelNote + "</p>";
      return;
    }
    const tx = placeText(p);
    panel.innerHTML =
      badges(p) + openTag(p) +
      "<h2>" + esc(tx.name) + '</h2><div class="en">' + esc(lang === "zh" ? p.en : p.name) + "</div>" +
      '<div class="row"><b>' + ui().addr + "</b>" + esc(p.addr) + "</div>" +
      '<div class="row"><b>' + ui().time + "</b>" + esc(tx.hours) + "</div>" +
      '<div class="row"><b>' + ui().who + "</b>" + esc(tx.who) + "</div>" +
      '<div class="row"><b>' + ui().note + "</b>" + esc(tx.note) + "</div>" +
      (p.phone ? '<a class="call" href="tel:' + esc(p.phone.replace(/[^0-9+]/g, "")) + '">📞 ' + esc(p.phone) + "</a>" : "") +
      '<div class="row" style="color:var(--muted);font-size:13px">' + ui().verified + ": " + esc(p.verified) +
      (p.source ? ' · <a href="' + esc(p.source) + '" target="_blank" rel="noopener">' + ui().source + "</a>" : "") +
      " · " + ui().callFirst + "</div>";
  }
  function select(id, fly) {
    const p = places.find(x => x.id === id);
    if (!p) return;
    selectedId = id;
    refreshMapData();
    renderPanel(p); renderList();
    if (fly) {
      const offset = window.innerWidth > 900 ? [-230, 0] : [0, -140];
      map.flyTo({ center: [p.lng, p.lat], zoom: Math.max(map.getZoom(), p.radius ? 11.5 : 13), offset, duration: 900 });
    }
    history.replaceState(null, "", "#" + id);
  }
  function render() { renderFilters(); renderList(); }

  $("search").addEventListener("input", e => { query = e.target.value; renderList(); });
  $("openNow").addEventListener("change", e => { openNowOnly = e.target.checked; renderList(); });
  $("nearMe").addEventListener("click", () => {
    if (!navigator.geolocation) { alert(ui().noGeo); return; }
    navigator.geolocation.getCurrentPosition(pos => {
      myPos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      map.flyTo({ center: [myPos.lng, myPos.lat], zoom: 12 });
      renderList();
    }, () => alert(ui().geoFail));
  });

  function applyLang() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
    document.querySelector("header h1").textContent = cityUi().title;
    document.querySelector("header p").textContent = cityUi().subtitle;
    document.title = cityUi().title + " · Street Help Map";
    const links = document.querySelectorAll(".hotlines a");
    cityUi().hot.forEach(([label, href], i) => { links[i].textContent = label; links[i].href = href; });
    document.querySelectorAll(".city-switch button").forEach(b => b.classList.toggle("active", b.dataset.city === city));
    $("search").placeholder = ui().search;
    document.querySelector(".now-toggle").lastChild.textContent = " " + ui().openNow;
    $("nearMe").textContent = ui().nearMe;
    [["btnAdd", ui().addPlace], ["btnFix", ui().fixPlace], ["btnComments", ui().comments]].forEach(([id, label]) => {
      const b = $(id); b.textContent = label; b.title = ui().comingSoon; b.disabled = true;
    });
    document.querySelector("footer").textContent = ui().footer;
    document.querySelectorAll(".lang-switch button").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
    refreshMapData();
    render();
    renderPanel(places.find(x => x.id === selectedId) || null);
  }
  document.querySelectorAll(".lang-switch button").forEach(b =>
    b.addEventListener("click", () => { lang = b.dataset.lang; localStorage.setItem("lang", lang); applyLang(); }));

  document.querySelectorAll(".city-switch button").forEach(b =>
    b.addEventListener("click", () => {
      city = b.dataset.city; localStorage.setItem("city", city);
      selectedId = null; activeCat = "all"; myPos = null;
      map.flyTo({ center: CITIES[city].center, zoom: CITIES[city].zoom, duration: 900 });
      refreshMapData(); applyLang(); renderPanel(null);
    }));
  const hashPlace = places.find(p => p.id === location.hash.replace("#", ""));
  if (hashPlace) city = hashPlace.city || "la";
  addMarkers();
  applyLang();
  const initial = location.hash.replace("#", "");
  if (places.some(p => p.id === initial)) select(initial, true); else renderPanel(null);
})();
