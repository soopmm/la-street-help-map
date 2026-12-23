(function () {
  const places = window.PLACES || [];
  const CATS = [
    ["all", "全部", "#f4c95d"], ["meal", "🍲 免费餐", "#e4572e"], ["food", "🥖 领食物", "#f2a541"],
    ["shelter", "🛏 住宿", "#4f7cff"], ["daily", "🚿 洗澡日常", "#2bb3a3"], ["help", "🏥 医疗办事", "#9b6dd6"],
    ["parking", "🚗 安全停车", "#5b8c5a"], ["sleep", "⛺ 露宿区域", "#8a7f70"]
  ];
  const catName = Object.fromEntries(CATS.map(([k, n]) => [k, n.replace(/^\S+\s/, "")]));
  const catColor = Object.fromEntries(CATS.map(([k, , c]) => [k, c]));
  let activeCat = "all", query = "", openNowOnly = false, selectedId = null, myPos = null;

  const $ = id => document.getElementById(id);
  const filtersEl = $("filters"), listEl = $("list"), panel = $("panel"), stats = $("stats");

  const map = new maplibregl.Map({
    container: "map",
    style: "https://tiles.openfreemap.org/styles/liberty",
    center: [-118.26, 34.05], zoom: 10.2, minZoom: 8,
    attributionControl: { compact: true }
  });
  map.addControl(new maplibregl.NavigationControl(), "bottom-right");
  map.addControl(new maplibregl.GeolocateControl({ trackUserLocation: false }), "bottom-right");

  function esc(s) { return String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m])); }

  function isOpenNow(p, now = new Date()) {
    if (!p.hours || !p.hours.length) return null;
    const day = now.getDay(), mins = now.getHours() * 60 + now.getMinutes();
    return p.hours.some(([days, a, b]) => {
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
    let items = places.filter(p =>
      (activeCat === "all" || p.cat.includes(activeCat)) &&
      (!q || (p.name + " " + p.en + " " + p.addr).toLowerCase().includes(q)) &&
      (!openNowOnly || isOpenNow(p) === true)
    );
    if (myPos) items = items.map(p => ({ ...p, _d: distKm(myPos, p) })).sort((a, b) => a._d - b._d);
    return items;
  }

  const markers = new Map();
  function addMarkers() {
    places.forEach(p => {
      if (p.radius) { // 模糊区域：画半透明圆，不标精确点
        const srcId = "area-" + p.id;
        const circle = [];
        for (let i = 0; i <= 48; i++) {
          const t = i / 48 * 2 * Math.PI;
          circle.push([p.lng + (p.radius / 111320 / Math.cos(p.lat * Math.PI / 180)) * Math.cos(t),
                       p.lat + (p.radius / 110540) * Math.sin(t)]);
        }
        const draw = () => {
          if (map.getSource(srcId)) return;
          map.addSource(srcId, { type: "geojson", data: { type: "Feature", geometry: { type: "Polygon", coordinates: [circle] } } });
          map.addLayer({ id: srcId + "-fill", type: "fill", source: srcId, paint: { "fill-color": catColor[p.cat[0]], "fill-opacity": 0.22 } });
          map.addLayer({ id: srcId + "-line", type: "line", source: srcId, paint: { "line-color": catColor[p.cat[0]], "line-width": 2, "line-dasharray": [3, 2] } });
          map.on("click", srcId + "-fill", () => select(p.id, false));
        };
        if (map.loaded()) draw(); else map.on("load", draw);
      }
      const el = document.createElement("div");
      el.className = "marker-wrap";
      el.innerHTML = '<span class="pin-label">' + esc(p.name) + '</span><span class="pin" style="background:' + catColor[p.cat[0]] + '"></span>';
      el.title = p.name;
      el.addEventListener("click", () => select(p.id, false));
      const marker = new maplibregl.Marker({ element: el }).setLngLat([p.lng, p.lat]).addTo(map);
      markers.set(p.id, marker);
    });
  }

  function badges(p) {
    return p.cat.map(c => '<span class="badge" style="background:' + catColor[c] + '">' + esc(catName[c]) + "</span>").join("");
  }
  function openTag(p) {
    const o = isOpenNow(p);
    if (o === true) return ' <span class="open-dot">● 现在开放</span>';
    if (o === false) return ' <span class="closed-dot">○ 现在未开放</span>';
    return "";
  }

  function renderFilters() {
    filtersEl.innerHTML = CATS.map(([k, n]) =>
      '<button type="button" data-cat="' + k + '" class="' + (k === activeCat ? "active" : "") + '">' + n + "</button>").join("");
    filtersEl.querySelectorAll("button").forEach(b => b.addEventListener("click", () => { activeCat = b.dataset.cat; render(); }));
  }
  function renderList() {
    const items = visible();
    stats.textContent = "共 " + items.length + " 个点位" + (myPos ? "（按距离排序）" : "") + " · 时间为洛杉矶当地时间判断";
    listEl.innerHTML = items.length ? items.map(p =>
      '<button type="button" class="card' + (p.id === selectedId ? " active" : "") + '" data-id="' + p.id + '">' +
      "<strong>" + esc(p.name) + "</strong>" + badges(p) + openTag(p) +
      "<small>" + esc(p.hoursText) + (p._d != null ? " · 距你 " + p._d.toFixed(1) + " km" : "") + "</small></button>"
    ).join("") : '<p style="color:var(--muted)">没有符合条件的点位。试试取消「只看现在开放」，或直接打 211。</p>';
    listEl.querySelectorAll(".card").forEach(c => c.addEventListener("click", () => select(c.dataset.id, true)));
    const ids = new Set(items.map(p => p.id));
    markers.forEach((m, id) => { m.getElement().style.display = ids.has(id) ? "" : "none"; });
  }
  function renderPanel(p) {
    if (!p) {
      panel.innerHTML = "<h2>今晚去哪？</h2><p>点左侧列表或地图上的圆点，查看免费餐、住宿、洗澡和安全停车的地点、时间和注意事项。</p>" +
        "<p><b>找今晚的床位：打 211</b>（24 小时，可安排就近转介）。紧急情况打 911。</p>" +
        "<p>⛺ 露宿区域只标模糊范围，保护住在那里的人；🚗 安全停车需先登记。</p>";
      return;
    }
    panel.innerHTML =
      badges(p) + openTag(p) +
      "<h2>" + esc(p.name) + '</h2><div class="en">' + esc(p.en) + "</div>" +
      '<div class="row"><b>地址</b>' + esc(p.addr) + "</div>" +
      '<div class="row"><b>时间</b>' + esc(p.hoursText) + "</div>" +
      '<div class="row"><b>对象 / 条件</b>' + esc(p.who) + "</div>" +
      '<div class="row"><b>说明</b>' + esc(p.note) + "</div>" +
      (p.phone ? '<a class="call" href="tel:' + esc(p.phone.replace(/[^0-9+]/g, "")) + '">📞 ' + esc(p.phone) + "</a>" : "") +
      '<div class="row" style="color:var(--muted);font-size:13px">最后核实：' + esc(p.verified) +
      (p.source ? ' · <a href="' + esc(p.source) + '" target="_blank" rel="noopener">信息来源</a>' : "") +
      " · 出发前请电话确认</div>";
  }
  function select(id, fly) {
    const p = places.find(x => x.id === id);
    if (!p) return;
    selectedId = id;
    markers.forEach((m, mid) => {
      const el = m.getElement();
      el.classList.remove("selected");
      if (mid === id) { void el.offsetWidth; el.classList.add("selected"); }
    });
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
    if (!navigator.geolocation) { alert("此浏览器不支持定位"); return; }
    navigator.geolocation.getCurrentPosition(pos => {
      myPos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      map.flyTo({ center: [myPos.lng, myPos.lat], zoom: 12 });
      renderList();
    }, () => alert("定位失败，请允许浏览器定位权限"));
  });

  addMarkers();
  render();
  const initial = location.hash.replace("#", "");
  if (places.some(p => p.id === initial)) select(initial, true); else renderPanel(null);
})();
