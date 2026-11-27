/* ============================================================
   太空浏览器 SpaceBrowser — 原生 JavaScript，零依赖
   模块：星空 / 3D 交互 / 滚动显现 / 标签页 / 昼夜地球 /
        空间站 / 太空天气 / 深空之眼 / 近地来客
   所有实时数据均带超时与降级策略，离线时自动切换演示数据。
   ============================================================ */
(() => {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const RAD = Math.PI / 180;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. 星空 ---------- */
  (function stars() {
    const box = $("#stars");
    if (!box) return;
    const n = window.innerWidth < 640 ? 90 : 170;
    let html = "";
    for (let i = 0; i < n; i++) {
      const s = (Math.random() * 1.8 + 0.6).toFixed(1);
      html += `<i style="left:${(Math.random() * 100).toFixed(2)}%;top:${(Math.random() * 100).toFixed(2)}%;` +
        `width:${s}px;height:${s}px;--tw:${(Math.random() * 4 + 2).toFixed(1)}s;` +
        `animation-delay:${(Math.random() * 5).toFixed(1)}s"></i>`;
    }
    box.innerHTML = html;
  })();

  /* ---------- 2. 首屏 3D 交互：拖拽旋转 / 滚轮推拉 / 双击复位 ---------- */
  (function hero3D() {
    const scene = $("#scene"), solar = $("#solar"), copy = $("#heroCopy");
    if (!scene || !solar) return;
    const DEF = { rx: 62, ry: -16, zoom: window.innerWidth < 640 ? 0.5 : 0.8 };
    let rx = DEF.rx, ry = DEF.ry, zoom = DEF.zoom;
    let dragging = false, px = 0, py = 0, vy = 0, lastAct = performance.now(), dirty = true;

    const apply = () => {
      solar.style.setProperty("--rx", rx.toFixed(2) + "deg");
      solar.style.setProperty("--ry", ry.toFixed(2) + "deg");
      solar.style.setProperty("--zoom", zoom.toFixed(3));
    };
    apply();

    scene.addEventListener("pointerdown", (e) => {
      dragging = true; vy = 0; px = e.clientX; py = e.clientY;
      scene.setPointerCapture(e.pointerId);
      scene.classList.add("dragging");
    });
    scene.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - px, dy = e.clientY - py;
      px = e.clientX; py = e.clientY;
      ry += dx * 0.28;
      rx = clamp(rx - dy * 0.28, -24, 88);
      vy = dx * 0.28;
      lastAct = performance.now(); dirty = true;
    });
    const endDrag = (e) => {
      dragging = false; scene.classList.remove("dragging");
      if (e && e.pointerId !== undefined) { try { scene.releasePointerCapture(e.pointerId); } catch (_) {} }
    };
    scene.addEventListener("pointerup", endDrag);
    scene.addEventListener("pointercancel", endDrag);

    // 滚轮：在缩放范围内推拉视角；到达边界后放行页面滚动
    const hero = $(".hero");
    hero.addEventListener("wheel", (e) => {
      const next = zoom * (e.deltaY < 0 ? 1.09 : 0.92);
      if (next < 0.38 || next > 1.9) return;          // 到边界，交还页面滚动
      e.preventDefault();
      zoom = next; lastAct = performance.now(); dirty = true;
    }, { passive: false });

    hero.addEventListener("dblclick", () => {
      rx = DEF.rx; ry = DEF.ry; zoom = DEF.zoom; vy = 0;
      lastAct = performance.now(); dirty = true;
    });

    // 文案视差
    hero.addEventListener("mousemove", (e) => {
      if (dragging || reduced) return;
      const w = innerWidth, h = innerHeight;
      copy.style.transform = `translate(${((e.clientX / w) - 0.5) * 10}px, ${((e.clientY / h) - 0.5) * 8}px)`;
    });

    (function loop(now) {
      if (!dragging && !reduced) {
        if (now - lastAct > 3500) { ry += 0.02; dirty = true; }        // 闲置自转
        else if (Math.abs(vy) > 0.005) { ry += vy; vy *= 0.94; dirty = true; } // 惯性
      }
      if (dirty) { apply(); dirty = false; }
      requestAnimationFrame(loop);
    })(performance.now());
  })();

  /* ---------- 3. 滚动显现 + 数字增长 ---------- */
  (function reveal() {
    const io = new IntersectionObserver((ents) => {
      ents.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        en.target.querySelectorAll("[data-count]").forEach((b) => {
          const t = +b.dataset.count; if (!t) { b.textContent = t; return; }
          const t0 = performance.now();
          (function tick(n) {
            const p = Math.min(1, (n - t0) / 1200);
            b.textContent = Math.round(t * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(tick);
          })(t0);
        });
        io.unobserve(en.target);
      });
    }, { threshold: 0.15 });
    $$(".reveal").forEach((el) => io.observe(el));
  })();

  /* ---------- 4. 标签页 ---------- */
  (function tabs() {
    const btns = $$(".tab"), panels = $$(".panel");
    btns.forEach((b) => b.addEventListener("click", () => {
      btns.forEach((x) => { x.classList.toggle("active", x === b); x.setAttribute("aria-selected", x === b); });
      panels.forEach((p) => {
        const on = p.dataset.panel === b.dataset.tab;
        p.classList.toggle("active", on); p.hidden = !on;
      });
    }));
  })();

  /* ---------- 公共工具 ---------- */
  async function fetchJSON(url, ms = 6500) {
    const c = new AbortController();
    const t = setTimeout(() => c.abort(), ms);
    try {
      const r = await fetch(url, { signal: c.signal });
      if (!r.ok) throw new Error("HTTP " + r.status);
      return await r.json();
    } finally { clearTimeout(t); }
  }
  function setBadge(el, live, liveText, demoText) {
    if (!el) return;
    el.textContent = live ? (liveText || "实时数据 · 已连接") : (demoText || "演示数据 · 离线模式");
    el.classList.toggle("demo", !live);
  }

  /* ---------- 5. 昼夜地球（本地实时计算，无需接口） ---------- */
  const issState = { lat: null, lon: null, live: false };
  const issTrack = [];   // 空间站地面轨迹（昼夜地球与空间站模块共享）
  (function earth() {
    const gc = $("#globeCanvas"), sc = $("#stripCanvas");
    if (!gc || !sc) return;
    const g = gc.getContext("2d"), s = sc.getContext("2d");

    function sunPos() {
      const now = new Date();
      const utcH = now.getUTCHours() + now.getUTCMinutes() / 60 + now.getUTCSeconds() / 3600;
      const start = Date.UTC(now.getUTCFullYear(), 0, 0);
      const doy = (Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) - start) / 864e5;
      const decl = -23.44 * Math.cos((360 / 365) * (doy + 10) * RAD);
      const lon = 180 - utcH * 15;
      return { decl, lon, utcH, now };
    }
    // 视角对准太阳直射点：昼半球居中，晨昏线环绕边缘
    function project(lat, lon, lat0, lon0, R, cx, cy) {
      const cosc = Math.sin(lat0 * RAD) * Math.sin(lat * RAD) + Math.cos(lat0 * RAD) * Math.cos(lat * RAD) * Math.cos((lon - lon0) * RAD);
      if (cosc < 0) return null;
      return {
        x: cx + R * Math.cos(lat * RAD) * Math.sin((lon - lon0) * RAD),
        y: cy - R * (Math.cos(lat0 * RAD) * Math.sin(lat * RAD) - Math.sin(lat0 * RAD) * Math.cos(lat * RAD) * Math.cos((lon - lon0) * RAD)),
      };
    }
    function isDay(lat, lon, sun) {
      return Math.sin(lat * RAD) * Math.sin(sun.decl * RAD) + Math.cos(lat * RAD) * Math.cos(sun.decl * RAD) * Math.cos((lon - sun.lon) * RAD) > 0;
    }

    function drawGlobe(sun) {
      const W = 300, cx = 150, cy = 150, R = 118;
      g.clearRect(0, 0, W, W);
      const base = g.createRadialGradient(cx - 40, cy - 40, 20, cx, cy, R);
      base.addColorStop(0, "#12294f"); base.addColorStop(1, "#060a1c");
      g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fillStyle = base; g.fill();
      // 经纬网点
      for (let lat = -85; lat <= 85; lat += 5) {
        for (let lon = -180; lon < 180; lon += 5) {
          const p = project(lat, lon, 14, sun.lon, R - 2, cx, cy);
          if (!p) continue;
          g.fillStyle = isDay(lat, lon, sun) ? "rgba(96,160,235,.85)" : "rgba(52,66,130,.5)";
          g.fillRect(p.x - 1.4, p.y - 1.4, 2.8, 2.8);
        }
      }
      // 大气辉光
      g.beginPath(); g.arc(cx, cy, R + 1.5, 0, 7);
      g.strokeStyle = "rgba(110,170,255,.45)"; g.lineWidth = 2.5;
      g.shadowColor = "rgba(110,170,255,.8)"; g.shadowBlur = 14; g.stroke(); g.shadowBlur = 0;
      // 太阳直射点
      const sp = project(sun.decl, sun.lon, 14, sun.lon, R - 2, cx, cy);
      if (sp) {
        const sg = g.createRadialGradient(sp.x, sp.y, 1, sp.x, sp.y, 16);
        sg.addColorStop(0, "rgba(255,220,120,.95)"); sg.addColorStop(1, "rgba(255,220,120,0)");
        g.beginPath(); g.arc(sp.x, sp.y, 16, 0, 7); g.fillStyle = sg; g.fill();
      }
      // 空间站位置
      if (issState.lat !== null) {
        const p = project(issState.lat, issState.lon, 14, sun.lon, R - 2, cx, cy);
        if (p) {
          g.beginPath(); g.arc(p.x, p.y, 4.5, 0, 7);
          g.fillStyle = "#5eead4"; g.shadowColor = "#5eead4"; g.shadowBlur = 10; g.fill(); g.shadowBlur = 0;
        }
      }
    }

    function drawStrip(sun) {
      const W = 560, H = 130;
      s.clearRect(0, 0, W, H);
      for (let x = 0; x < W; x += 4) {
        const lon = (x + 2) / W * 360 - 180;
        for (let y = 0; y < H; y += 4) {
          const lat = 90 - (y + 2) / H * 180;
          s.fillStyle = isDay(lat, lon, sun) ? "rgba(70,130,210,.8)" : "rgba(18,24,58,.9)";
          s.fillRect(x, y, 4, 4);
        }
      }
      s.strokeStyle = "rgba(255,255,255,.06)";
      for (let lon = -150; lon <= 150; lon += 30) {
        const x = (lon + 180) / 360 * W;
        s.beginPath(); s.moveTo(x, 0); s.lineTo(x, H); s.stroke();
      }
      // 空间站轨迹
      if (issTrack.length > 1) {
        s.strokeStyle = "rgba(94,234,212,.85)"; s.lineWidth = 1.6;
        s.beginPath();
        let started = false, prev = null;
        for (const pt of issTrack) {
          const x = (pt.lon + 180) / 360 * W, y = (90 - pt.lat) / 180 * H;
          if (prev && Math.abs(pt.lon - prev.lon) > 180) { started = false; }
          if (!started) { s.moveTo(x, y); started = true; } else s.lineTo(x, y);
          prev = pt;
        }
        s.stroke();
        const cur = issTrack[issTrack.length - 1];
        const x = (cur.lon + 180) / 360 * W, y = (90 - cur.lat) / 180 * H;
        s.beginPath(); s.arc(x, y, 5, 0, 7); s.fillStyle = "#5eead4"; s.fill();
      }
    }

    function tick() {
      const sun = sunPos();
      drawGlobe(sun); drawStrip(sun);
      $("#utcTime").textContent = sun.now.toISOString().slice(11, 19);
      $("#localTime").textContent = sun.now.toLocaleTimeString("zh-CN", { hour12: false });
      $("#sunDecl").textContent = sun.decl.toFixed(1) + "°";
      $("#sunLon").textContent = (((sun.lon + 180) % 360) - 180).toFixed(1) + "°";
    }
    tick();
    setInterval(tick, 1000);
  })();

  /* ---------- 6. 空间站动态 ---------- */
  (function iss() {
    const badge = $("#issBadge");
    if (!badge) return;
    let demoT = 0, live = false;

    function render(d) {
      $("#issLat").textContent = d.lat.toFixed(2) + "°";
      $("#issLon").textContent = d.lon.toFixed(2) + "°";
      $("#issAlt").textContent = Math.round(d.alt).toLocaleString();
      $("#issVel").textContent = Math.round(d.vel).toLocaleString();
      issState.lat = d.lat; issState.lon = d.lon; issState.live = live;
      issTrack.push({ lat: d.lat, lon: d.lon });
      if (issTrack.length > 90) issTrack.shift();
    }
    function demo() {
      live = false; demoT++;
      setBadge(badge, false, null, "演示数据 · 离线模式");
      render({
        lat: 51.6 * Math.sin(demoT * 0.11),
        lon: (((demoT * 3.1) % 360) + 540) % 360 - 180,
        alt: 418 + Math.sin(demoT * 0.05) * 6,
        vel: 27580 + Math.sin(demoT * 0.07) * 40,
      });
    }
    async function liveUpdate() {
      try {
        const d = await fetchJSON("https://api.wheretheiss.at/v1/servers/iss.json", 6000);
        live = true;
        setBadge(badge, true, "实时遥测 · wheretheiss.at");
        render({ lat: +d.latitude, lon: +d.longitude, alt: +d.altitude, vel: +d.velocity });
      } catch (_) { if (!live) demo(); else { live = false; setBadge(badge, false, null, "演示数据 · 离线模式"); demo(); } }
    }
    liveUpdate();
    setInterval(liveUpdate, 5000);
    demo(); // 先以演示数据占位，联网后自动切换
  })();

  /* ---------- 7. 太空天气（Kp 指数） ---------- */
  (function spaceWeather() {
    const badge = $("#kpBadge");
    if (!badge) return;
    const SEG = ["#4ade80", "#4ade80", "#a3e635", "#facc15", "#facc15", "#fb923c", "#fb923c", "#f87171", "#f87171"];
    const TIP = (v) => v < 3 ? "夜空平静，适合安静地数星星" : v < 5 ? "地磁略有波动，高空或有微光" : "地磁活跃，中高纬度记得抬头看看北方天空";

    function draw(v) {
      const c = $("#kpCanvas"); if (!c) return;
      const ctx = c.getContext("2d"), cx = 150, cy = 150, R = 106;
      ctx.clearRect(0, 0, 300, 200);
      const a = (val) => (210 - (clamp(val, 0, 9) / 9) * 240) * RAD;
      // 彩色弧段
      for (let i = 0; i < 9; i++) {
        ctx.beginPath();
        ctx.arc(cx, cy, R, -a(i), -a(i + 1), false);
        ctx.strokeStyle = SEG[i]; ctx.lineWidth = 13; ctx.lineCap = "butt";
        ctx.globalAlpha = i <= v - 0.5 ? 1 : 0.18;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      // 刻度
      ctx.strokeStyle = "rgba(255,255,255,.4)"; ctx.lineWidth = 2;
      for (let i = 0; i <= 9; i++) {
        const t = a(i);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(t) * (R + 10), cy - Math.sin(t) * (R + 10));
        ctx.lineTo(cx + Math.cos(t) * (R + 16), cy - Math.sin(t) * (R + 16));
        ctx.stroke();
      }
      // 指针
      const n = a(v);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(n) * (R - 18), cy - Math.sin(n) * (R - 18));
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 3; ctx.lineCap = "round";
      ctx.shadowColor = "rgba(255,255,255,.6)"; ctx.shadowBlur = 8; ctx.stroke(); ctx.shadowBlur = 0;
      ctx.beginPath(); ctx.arc(cx, cy, 5, 0, 7); ctx.fillStyle = "#fff"; ctx.fill();
    }

    function show(v, timeText) {
      draw(v);
      $("#kpValue").textContent = v.toFixed(1);
      $("#kpTime").textContent = timeText;
      $("#kpTip").textContent = TIP(v);
    }
    function demo() {
      const v = 2 + Math.sin(Date.now() / 6e4) * 1.3 + Math.random() * 0.4;
      setBadge(badge, false, null, "演示数据 · 离线模式");
      show(clamp(v, 0.5, 4.2), new Date().toLocaleTimeString("zh-CN", { hour12: false }));
    }
    async function liveUpdate() {
      try {
        const rows = await fetchJSON("https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json");
        let row = null;
        for (let i = rows.length - 1; i > 0; i--) {
          if (rows[i] && rows[i][1] !== "" && rows[i][1] != null) { row = rows[i]; break; }
        }
        if (!row) throw new Error("empty");
        setBadge(badge, true, "实时数据 · NOAA SWPC");
        show(clamp(parseFloat(row[1]) || 0, 0, 9), (row[0] || "").replace("T", " ").slice(0, 16) + " UTC");
      } catch (_) { demo(); }
    }
    liveUpdate();
    setInterval(liveUpdate, 300000);
    demo();
  })();

  /* ---------- 8. 深空之眼（每日天文影像） ---------- */
  (function apod() {
    const badge = $("#apodBadge");
    if (!badge) return;
    async function liveUpdate() {
      try {
        const d = await fetchJSON("https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY");
        if (d.media_type !== "image") throw new Error("media");
        const img = $("#apodImg");
        img.onerror = () => { img.hidden = true; $("#apodArt").style.display = ""; };
        img.src = d.url; img.hidden = false;
        $("#apodArt").style.display = "none";
        $("#apodTitle").textContent = d.title || "今日天文影像";
        $("#apodDate").textContent = (d.date || "") + (d.copyright ? " · © " + d.copyright : "");
        const exp = d.explanation || "";
        $("#apodExp").textContent = exp.length > 200 ? exp.slice(0, 200) + "……" : exp;
        setBadge(badge, true, "实时数据 · NASA APOD");
      } catch (_) {
        $("#apodTitle").textContent = "手绘星云 · 演示画面";
        $("#apodDate").textContent = new Date().toISOString().slice(0, 10);
        setBadge(badge, false, null, "演示画面 · 离线模式");
      }
    }
    liveUpdate();
  })();

  /* ---------- 9. 近地来客 ---------- */
  (function neo() {
    const badge = $("#neoBadge"), list = $("#neoList");
    if (!badge || !list) return;

    function render(items, isLive) {
      const maxD = Math.max(...items.map((x) => x.lunar), 0.001);
      list.innerHTML = items.map((x) => `
        <div class="neo-row">
          <span class="neo-name">${x.name}<small style="color:var(--muted);font-weight:400"> · 直径约 ${x.dia} m</small></span>
          <span class="neo-bar"><i style="width:${Math.max(8, (1 - x.lunar / maxD) * 100).toFixed(0)}%"></i></span>
          <span class="neo-dist">${x.lunar.toFixed(1)} 地月距离</span>
        </div>`).join("");
      setBadge(badge, isLive, "实时数据 · NASA NeoWs", "演示数据 · 离线模式");
    }
    async function liveUpdate() {
      try {
        const day = new Date().toISOString().slice(0, 10);
        const d = await fetchJSON(`https://api.nasa.gov/neo/rest/v1/feed?start_date=${day}&api_key=DEMO_KEY`);
        const arr = d.near_earth_objects && d.near_earth_objects[day];
        if (!arr || !arr.length) throw new Error("empty");
        const seen = new Set();
        const items = arr.map((o) => ({
          name: (o.name || "").replace(/[()]/g, ""),
          dia: Math.round(((o.estimated_diameter || {}).kilometers || {}).estimated_diameter_max * 1000 || 0),
          lunar: parseFloat((((o.close_approach_data || [])[0] || {}).miss_distance || {}).lunar || "99"),
        })).filter((x) => !seen.has(x.name) && seen.add(x.name))
          .sort((a, b) => a.lunar - b.lunar).slice(0, 5);
        render(items, true);
      } catch (_) {
        render([
          { name: "2026 XT1", dia: 42, lunar: 1.8 },
          { name: "433 Eros", dia: 16800, lunar: 15.2 },
          { name: "2025 YA9", dia: 26, lunar: 3.4 },
          { name: "153201 (2020 KQ)", dia: 540, lunar: 8.9 },
        ], false);
      }
    }
    render([{ name: "加载中", dia: 0, lunar: 1 }], false);
    liveUpdate();
  })();

  /* ---------- 10. 页脚年份 ---------- */
  const y = $("#year"); if (y) y.textContent = new Date().getFullYear();
})();
