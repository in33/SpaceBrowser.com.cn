// ============================================================
// 太空浏览器 SpaceBrowser — 项目演示文稿生成脚本 v2
// ============================================================
const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
const SLIDE_W = 10, SLIDE_H = 5.625;
const MARGIN = 0.5;
const CX = MARGIN, CY = MARGIN;
const CW = SLIDE_W - 2 * MARGIN;
const CENTER_X = SLIDE_W / 2;

const C = {
  bg: "05060F", bg2: "0A0C1E", card: "141830", card2: "1A1F3D",
  ink: "E8ECFF", muted: "9AA3C7", dim: "6B7399",
  blue: "7AA2FF", violet: "A78BFA", teal: "5EEAD4", amber: "FBBF24",
  line: "2A3055",
};
const FONT = "Microsoft YaHei";

// ---------- 容器系统 ----------
function createVirtualNode(type, data, parentX = 0, parentY = 0) {
  const opts = data.opts || {};
  const node = { type, data, absX: parentX + (opts.x || 0), absY: parentY + (opts.y || 0), w: opts.w || 0, h: opts.h || 0, children: [] };
  node.addShape = function (st, o = {}) { const c = createVirtualNode("shape", { shapeType: st, opts: o }, node.absX, node.absY); node.children.push(c); return c; };
  node.addText = function (t, o = {}) { const c = createVirtualNode("text", { text: t, opts: { fit: "shrink", ...o } }, node.absX, node.absY); node.children.push(c); return c; };
  node.addImage = function (o = {}) { const c = createVirtualNode("image", { opts: o }, node.absX, node.absY); node.children.push(c); return c; };
  node.addTable = function (d, o = {}) { const c = createVirtualNode("table", { tableData: d, opts: o }, node.absX, node.absY); node.children.push(c); return c; };
  return node;
}
function flattenNode(node, realSlide) {
  const absOpts = { ...node.data.opts, x: node.absX, y: node.absY };
  if (node.type === "shape") realSlide.addShape(node.data.shapeType, absOpts);
  else if (node.type === "text") realSlide.addText(node.data.text, absOpts);
  else if (node.type === "image") realSlide.addImage(absOpts);
  else if (node.type === "table") realSlide.addTable(node.data.tableData, absOpts);
  node.children.forEach((c) => flattenNode(c, realSlide));
}
const originalAddSlide = pres.addSlide.bind(pres);
pres.addSlide = function (options) {
  const realSlide = originalAddSlide(options);
  const vs = {
    children: [],
    set background(val) { realSlide.background = val; },
    get background() { return realSlide.background; },
    addShape: function (st, o = {}) { const n = createVirtualNode("shape", { shapeType: st, opts: o }, 0, 0); this.children.push(n); return n; },
    addText: function (t, o = {}) { const n = createVirtualNode("text", { text: t, opts: { fit: "shrink", ...o } }, 0, 0); this.children.push(n); return n; },
    addImage: function (o = {}) { const n = createVirtualNode("image", { opts: o }, 0, 0); this.children.push(n); return n; },
    addTable: function (d, o = {}) { const n = createVirtualNode("table", { tableData: d, opts: o }, 0, 0); this.children.push(n); return n; },
    addChart: function (ct, d, o = {}) { realSlide.addChart(ct, d, o); },
    render: function () { this.children.forEach((c) => flattenNode(c, realSlide)); },
  };
  return vs;
};

// ---------- 公共装饰 ----------
function star(s, x, y, size, color) {
  s.addShape(pres.shapes.RECTANGLE, { x, y, w: size, h: size, fill: { color }, rotate: 45 });
}
function decorate(s) {
  s.background = { color: C.bg };
  star(s, 9.32, 0.3, 0.09, C.violet);
  star(s, 9.55, 0.52, 0.06, C.blue);
  star(s, 0.26, 5.2, 0.07, C.teal);
}
function header(s, num, title, sub) {
  s.addText(num, { x: CX, y: 0.32, w: 0.8, h: 0.55, fontSize: 30, bold: true, color: C.violet, fontFace: FONT, margin: 0 });
  s.addText(title, { x: CX + 0.9, y: 0.36, w: 7.0, h: 0.55, fontSize: 27, bold: true, color: C.ink, fontFace: FONT, margin: 0 });
  if (sub) s.addText(sub, { x: CX + 0.9, y: 0.9, w: 7.4, h: 0.28, fontSize: 12, color: C.muted, fontFace: FONT, margin: 0 });
  star(s, 9.05, 0.44, 0.11, C.amber);
}
function cardShape(s, x, y, w, h, color) {
  return s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: color || C.card }, line: { color: C.line, width: 1 }, rectRadius: 0.09 });
}
function badgeCircle(parent, x, y, d, color, label) {
  const b = parent.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color } });
  if (label) b.addText(label, { x: 0, y: 0, w: d, h: d, align: "center", valign: "middle", fontSize: 14, bold: true, color: "FFFFFF", fontFace: FONT, margin: 0 });
  return b;
}

// ============================================================
// 第 1 页 封面
// ============================================================
(function cover() {
  const s = pres.addSlide();
  s.background = { color: C.bg };
  [[1.2, 0.9, 0.05, C.blue], [2.6, 0.5, 0.04, C.muted], [7.9, 0.55, 0.05, C.violet], [9.55, 1.5, 0.04, C.muted],
   [0.45, 3.6, 0.05, C.teal], [9.55, 3.9, 0.06, C.blue], [1.7, 4.15, 0.04, C.violet], [6.35, 4.15, 0.05, C.muted]]
    .forEach(([x, y, sz, c]) => star(s, x, y, sz, c));
  s.addImage({ path: "/workspace/pptx-build/hero_orbits_1400x1100.png", x: 6.05, y: 0.95, w: 3.4, h: 2.67 });

  s.addText("OPEN COSMOS · 面向每个人的太空门户", { x: 0.7, y: 1.18, w: 5.0, h: 0.3, fontSize: 13, color: C.teal, charSpacing: 3, fontFace: FONT, margin: 0 });
  s.addText("太空浏览器", { x: 0.66, y: 1.52, w: 5.1, h: 0.95, fontSize: 52, bold: true, color: C.ink, fontFace: FONT, charSpacing: 4, margin: 0 });
  s.addText("SpaceBrowser.com.cn", { x: 0.7, y: 2.52, w: 5.0, h: 0.34, fontSize: 17, color: C.violet, charSpacing: 2, fontFace: FONT, margin: 0 });
  s.addText("把浩瀚宇宙，装进一个浏览器窗口。", { x: 0.7, y: 2.96, w: 5.0, h: 0.4, fontSize: 19, color: C.ink, fontFace: FONT, margin: 0 });
  s.addText("实时太空数据 · 沉浸 3D 视觉 · 开箱即用的开源样例", { x: 0.7, y: 3.4, w: 5.0, h: 0.32, fontSize: 12.5, color: C.muted, fontFace: FONT, margin: 0 });
  s.addText([
    { text: "在线体验  ", options: { color: C.muted } },
    { text: "https://in33.github.io/SpaceBrowser.com.cn/", options: { color: C.blue } },
  ], { x: 0.7, y: 3.82, w: 5.0, h: 0.3, fontSize: 11.5, fontFace: FONT, margin: 0 });

  const card = cardShape(s, 0.7, 4.35, 5.9, 0.75);
  card.addText([
    { text: "联系人  ", options: { color: C.muted, fontSize: 10.5 } },
    { text: "张国强", options: { color: C.ink, fontSize: 12.5, bold: true } },
    { text: "      电话  ", options: { color: C.muted, fontSize: 10.5 } },
    { text: "18603361899", options: { color: C.ink, fontSize: 12.5, bold: true } },
    { text: "\n单位  ", options: { color: C.muted, fontSize: 10.5 } },
    { text: "飞程科技（杭州）有限公司", options: { color: C.ink, fontSize: 12, bold: true } },
  ], { x: 0.25, y: 0.08, w: 5.5, h: 0.6, fontFace: FONT, margin: 0, lineSpacingMultiple: 1.2 });
  s.render();
})();

// ============================================================
// 第 2 页 目录
// ============================================================
(function toc() {
  const s = pres.addSlide();
  decorate(s);
  header(s, "目录", "内容导览", "八个部分，约十分钟讲完");
  const items = [
    ["01", "项目概述", "一句话定位与关键数字", C.blue],
    ["02", "问题与机会", "三个真实存在的使用障碍", C.violet],
    ["03", "产品与功能", "五个实时模块与样例平台", C.teal],
    ["04", "技术实现", "零依赖纯前端与优雅降级", C.amber],
    ["05", "差异化定位", "与国际知名工具的互补", C.blue],
    ["06", "应用场景", "课堂 · 社团 · 个人 · 社区", C.violet],
    ["07", "发展规划", "三阶段生长路线", C.teal],
    ["08", "联系我们", "期待与你同行", C.amber],
  ];
  const colW = (CW - 0.3) / 2, rowH = 0.72, stepY = 0.88;
  items.forEach((it, i) => {
    const col = i < 4 ? 0 : 1, row = i % 4;
    const x = CX + col * (colW + 0.3), y = 1.42 + row * stepY;
    const card = cardShape(s, x, y, colW, rowH);
    badgeCircle(card, 0.16, 0.15, 0.42, it[3], it[0]);
    card.addText(it[1], { x: 0.74, y: 0.08, w: colW - 0.9, h: 0.3, fontSize: 15, bold: true, color: C.ink, fontFace: FONT, margin: 0 });
    card.addText(it[2], { x: 0.74, y: 0.39, w: colW - 0.9, h: 0.26, fontSize: 10.5, color: C.muted, fontFace: FONT, margin: 0 });
  });
  s.render();
})();

// ============================================================
// 第 3 页 项目概述
// ============================================================
(function overview() {
  const s = pres.addSlide();
  decorate(s);
  header(s, "01", "项目概述", "一个窗口，装下整个太阳系");
  s.addText([
    { text: "太空浏览器", options: { bold: true, color: C.blue } },
    { text: " 是一个零门槛的太空探索门户与开源样例展示平台：打开网页即可浏览实时太空数据、漫游 3D 太阳系，并把每一个模块当作样例取用、改编、再创作。", options: { color: C.ink } },
  ], { x: CX, y: 1.34, w: CW, h: 0.72, fontSize: 15, fontFace: FONT, margin: 0, lineSpacingMultiple: 1.3 });

  const stats = [
    ["5", "个实时体验模块", "全部可在线运行", C.blue],
    ["0", "第三方依赖", "纯 HTML / CSS / JS", C.violet],
    ["100%", "前端实现", "无需安装、无需后端", C.teal],
    ["6", "个开源样例思路", "取用改编皆欢迎", C.amber],
  ];
  const w = (CW - 0.66) / 4;
  stats.forEach((st, i) => {
    const x = CX + i * (w + 0.22);
    const card = cardShape(s, x, 2.3, w, 1.9);
    card.addText(st[0], { x: 0.1, y: 0.22, w: w - 0.2, h: 0.75, fontSize: 40, bold: true, color: st[3], align: "center", fontFace: FONT, margin: 0 });
    card.addText(st[1], { x: 0.08, y: 1.02, w: w - 0.16, h: 0.32, fontSize: 12.5, bold: true, color: C.ink, align: "center", fontFace: FONT, margin: 0 });
    card.addText(st[2], { x: 0.08, y: 1.36, w: w - 0.16, h: 0.3, fontSize: 10, color: C.muted, align: "center", fontFace: FONT, margin: 0 });
  });

  const tip = cardShape(s, CX, 4.46, CW, 0.6, C.card2);
  tip.addText([
    { text: "设计理念  ", options: { bold: true, color: C.teal, fontSize: 12 } },
    { text: "轻，是一种诚意——整个站点就是三个纯文本文件，可审计、可复用、可长期维护。", options: { color: C.muted, fontSize: 12 } },
  ], { x: 0.25, y: 0.13, w: CW - 0.5, h: 0.34, fontFace: FONT, margin: 0 });
  s.render();
})();

// ============================================================
// 第 4 页 问题与机会
// ============================================================
(function problems() {
  const s = pres.addSlide();
  decorate(s);
  header(s, "02", "问题与机会", "星空很近，数据却很远");
  const items = [
    ["散", "数据散落各处", "轨道、云图、影像、地磁指数分布在不同机构站点，格式各异、彼此割裂。", C.blue],
    ["深", "上手门槛偏高", "专业工具面向研究者设计，坐标系统与原始格式让初学者望而却步。", C.violet],
    ["远", "灵感到作品距离太远", "学习者不缺想法，缺的是可以直接参考、改写、发布的完整样例。", C.teal],
  ];
  const lw = 5.55;
  items.forEach((it, i) => {
    const y = 1.36 + i * 1.1;
    const card = cardShape(s, CX, y, lw, 1.02);
    badgeCircle(card, 0.2, 0.21, 0.6, it[3], it[0]);
    card.addText(it[1], { x: 1.0, y: 0.1, w: lw - 1.2, h: 0.32, fontSize: 14.5, bold: true, color: C.ink, fontFace: FONT, margin: 0 });
    card.addText(it[2], { x: 1.0, y: 0.44, w: lw - 1.2, h: 0.52, fontSize: 10.5, color: C.muted, fontFace: FONT, margin: 0, lineSpacingMultiple: 1.12 });
  });
  const rw = CW - lw - 0.3, rx = CX + lw + 0.3;
  const chartCard = cardShape(s, rx, 1.36, rw, 3.2);
  chartCard.addText("对地观测数据的利用现状", { x: 0.2, y: 0.14, w: rw - 0.4, h: 0.3, fontSize: 13, bold: true, color: C.ink, fontFace: FONT, margin: 0 });
  s.addChart(pres.charts.DOUGHNUT, [
    { name: "数据利用", labels: ["从未被真正使用", "得到有效利用"], values: [80, 20] },
  ], {
    x: rx + 0.4, y: 1.86, w: rw - 0.8, h: 1.95,
    holeSize: 62, chartColors: ["3D4577", C.teal], showLegend: true, legendPos: "b",
    legendFontSize: 10, legendColor: C.muted, showTitle: false, dataLabelColor: C.ink, dataLabelFontSize: 10,
  });
  chartCard.addText("行业研究普遍指出：约八成的对地观测数据从未被真正使用。", { x: 0.2, y: 2.56, w: rw - 0.4, h: 0.56, fontSize: 10, color: C.muted, fontFace: FONT, margin: 0, lineSpacingMultiple: 1.15 });
  const foot = cardShape(s, CX, 4.7, CW, 0.4, C.card2);
  foot.addText([
    { text: "机会  ", options: { bold: true, color: C.amber, fontSize: 11.5 } },
    { text: "把分散的公开数据装进同一个友好窗口，并把每个功能做成可复用的样例。", options: { color: C.ink, fontSize: 11.5 } },
  ], { x: 0.25, y: 0.05, w: CW - 0.5, h: 0.3, fontFace: FONT, margin: 0, valign: "middle" });
  s.render();
})();

// ============================================================
// 第 5 页 产品总览
// ============================================================
(function product() {
  const s = pres.addSlide();
  decorate(s);
  header(s, "03", "产品与功能", "像浏览网页一样，浏览太空");
  const bx = 1.0, by = 1.35, bw = 8.0, bh = 2.9;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: bx, y: by, w: bw, h: bh, fill: { color: C.bg2 }, line: { color: "3D4577", width: 1.5 }, rectRadius: 0.1 });
  s.addShape(pres.shapes.OVAL, { x: bx + 0.18, y: by + 0.3, w: 0.11, h: 0.11, fill: { color: "FF5F57" } });
  s.addShape(pres.shapes.OVAL, { x: bx + 0.34, y: by + 0.3, w: 0.11, h: 0.11, fill: { color: "FEBC2E" } });
  s.addShape(pres.shapes.OVAL, { x: bx + 0.5, y: by + 0.3, w: 0.11, h: 0.11, fill: { color: "28C840" } });
  [["昼夜地球", C.blue, 2.3], ["空间站动态", "5560D6", 3.65], ["太空天气", C.amber, 5.0], ["深空之眼", C.violet, 6.35], ["近地来客", "C25478", 7.7]].forEach(([t, c, tx]) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: tx - 0.6, y: by + 0.18, w: 1.3, h: 0.42, fill: { color: C.card2 }, line: { color: C.line, width: 0.75 }, rectRadius: 0.06 });
    badgeCircle(s, tx - 0.5, by + 0.255, 0.27, c);
    s.addText(t, { x: tx - 0.16, y: by + 0.2, w: 0.85, h: 0.38, fontSize: 10.5, color: C.ink, valign: "middle", fontFace: FONT, margin: 0 });
  });
  const mods = [
    ["昼夜地球", "实时计算晨昏线与直射点", C.blue],
    ["空间站动态", "公开遥测 · 每 5 秒刷新", "5560D6"],
    ["太空天气", "Kp 指数仪表盘 · 极光提示", C.amber],
    ["深空之眼", "每日天文影像与解读", C.violet],
    ["近地来客", "今天路过地球的小天体", "C25478"],
  ];
  const mw = (bw - 0.7) / 5;
  mods.forEach((m, i) => {
    const x = bx + 0.25 + i * (mw + 0.08);
    const c = cardShape(s, x, by + 0.82, mw, 1.5, C.card);
    badgeCircle(c, mw / 2 - 0.22, 0.18, 0.44, m[2]);
    c.addText(m[0], { x: 0.05, y: 0.72, w: mw - 0.1, h: 0.28, fontSize: 11.5, bold: true, color: C.ink, align: "center", fontFace: FONT, margin: 0 });
    c.addText(m[1], { x: 0.08, y: 1.02, w: mw - 0.16, h: 0.44, fontSize: 9, color: C.muted, align: "center", fontFace: FONT, margin: 0, lineSpacingMultiple: 1.1 });
  });
  s.addText("每个标签页都是一个真实运转的模块，也是一份注释完整的开源样例。", { x: bx + 0.25, y: by + 2.44, w: bw - 0.5, h: 0.3, fontSize: 11, color: C.muted, fontFace: FONT, margin: 0 });

  const foot = cardShape(s, CX, 4.5, CW, 0.56, C.card2);
  foot.addText([
    { text: "样例展示平台  ", options: { bold: true, color: C.teal, fontSize: 12 } },
    { text: "复制一个模块，就是一次新创作的开始——课堂展示、社团活动、个人主页皆可落地。", options: { color: C.muted, fontSize: 12 } },
  ], { x: 0.25, y: 0.11, w: CW - 0.5, h: 0.34, fontFace: FONT, margin: 0 });
  s.render();
})();

// ============================================================
// 第 6 页 核心功能
// ============================================================
(function features() {
  const s = pres.addSlide();
  decorate(s);
  header(s, "03", "核心功能", "五个窗口，五种看宇宙的方式");
  const feats = [
    ["昼", "昼夜地球", "由当前 UTC 时间实时计算太阳直射点，画出昼与夜，同步展示全球昼夜带与空间站轨迹。", C.blue],
    ["站", "空间站动态", "接入公开遥测接口，纬度、经度、高度、速度每 5 秒刷新，绘制地面轨迹线。", "5560D6"],
    ["晴", "太空天气", "地磁 Kp 指数仪表盘，配合温柔的极光可见提示——今晚适合抬头看星星吗。", C.amber],
    ["眼", "深空之眼", "每天一幅天文影像与简短解读，让宇宙的日常被更多人看见。", C.violet],
    ["岩", "近地来客", "介绍今天安静路过地球附近的小天体，距离以地月距离为单位，直观而安心。", "C25478"],
    ["盾", "真实数据 + 温柔表达", "联网时接入公开数据源，网络不便时自动切换演示数据并如实标注。", C.teal],
  ];
  const colW2 = (CW - 0.24) / 2;
  feats.forEach((f, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = CX + col * (colW2 + 0.24), y = 1.4 + row * 1.24;
    const card = cardShape(s, x, y, colW2, 1.08, i === 5 ? C.card2 : C.card);
    badgeCircle(card, 0.18, 0.24, 0.58, f[3], f[0]);
    card.addText(f[1], { x: 0.92, y: 0.1, w: colW2 - 1.1, h: 0.32, fontSize: 14, bold: true, color: i === 5 ? C.teal : C.ink, fontFace: FONT, margin: 0 });
    card.addText(f[2], { x: 0.92, y: 0.44, w: colW2 - 1.1, h: 0.58, fontSize: 10.5, color: C.muted, fontFace: FONT, margin: 0, lineSpacingMultiple: 1.12 });
  });
  s.render();
})();

// ============================================================
// 第 7 页 首屏 3D 体验
// ============================================================
(function hero3d() {
  const s = pres.addSlide();
  decorate(s);
  header(s, "03", "首屏 3D 体验", "纯 CSS 3D 变换打造的太阳系");
  const ox = 1.9, oy = 3.0;
  s.addShape(pres.shapes.OVAL, { x: ox - 1.75, y: oy - 1.15, w: 3.5, h: 2.3, fill: { type: "none" }, line: { color: C.line, width: 1.25 } });
  s.addShape(pres.shapes.OVAL, { x: ox - 1.25, y: oy - 0.82, w: 2.5, h: 1.64, fill: { type: "none" }, line: { color: C.line, width: 1.25 } });
  s.addShape(pres.shapes.OVAL, { x: ox - 0.75, y: oy - 0.49, w: 1.5, h: 0.98, fill: { type: "none" }, line: { color: C.line, width: 1.25 } });
  s.addShape(pres.shapes.OVAL, { x: ox - 0.3, y: oy - 0.3, w: 0.6, h: 0.6, fill: { color: C.bg2 }, line: { color: C.amber, width: 1.75 } });
  s.addShape(pres.shapes.OVAL, { x: ox - 0.12, y: oy - 0.12, w: 0.24, h: 0.24, fill: { color: C.amber } });
  s.addShape(pres.shapes.OVAL, { x: ox + 1.45, y: oy - 0.52, w: 0.16, h: 0.16, fill: { color: C.blue } });
  s.addShape(pres.shapes.OVAL, { x: ox - 1.55, y: oy + 0.2, w: 0.15, h: 0.15, fill: { color: C.teal } });
  s.addShape(pres.shapes.OVAL, { x: ox + 0.85, y: oy - 1.02, w: 0.14, h: 0.14, fill: { color: C.violet } });
  s.addText("示意 · 实际页面为可交互的立体轨道", { x: ox - 1.7, y: 4.42, w: 3.4, h: 0.28, fontSize: 9.5, color: C.dim, align: "center", fontFace: FONT, margin: 0 });
  const rx = 4.6, rw = SLIDE_W - MARGIN - rx;
  const inter = [
    ["拖拽旋转", "按住任意处拖动，整个太阳系随之转动，上下调整俯仰视角。", C.blue],
    ["滚轮推拉", "推近拉远视角；到达边界后自动放行页面滚动，不打断浏览。", C.violet],
    ["双击复位", "一键回到最佳观测角度。", C.teal],
    ["闲置自转", "安静欣赏时，太阳系缓缓自行转动，行星沿各自轨道运行。", C.amber],
  ];
  inter.forEach((it, i) => {
    const y = 1.4 + i * 0.9;
    const card = cardShape(s, rx, y, rw, 0.76);
    badgeCircle(card, 0.16, 0.13, 0.5, it[2], String(i + 1));
    card.addText(it[0], { x: 0.8, y: 0.06, w: 1.7, h: 0.3, fontSize: 13.5, bold: true, color: C.ink, fontFace: FONT, margin: 0 });
    card.addText(it[1], { x: 0.8, y: 0.36, w: rw - 1.0, h: 0.36, fontSize: 10.5, color: C.muted, fontFace: FONT, margin: 0 });
  });
  s.addText("无需 WebGL，老旧设备也能流畅运行", { x: rx, y: 4.98, w: rw, h: 0.28, fontSize: 11, color: C.teal, italic: true, fontFace: FONT, margin: 0 });
  s.render();
})();

// ============================================================
// 第 8 页 技术实现
// ============================================================
(function tech() {
  const s = pres.addSlide();
  decorate(s);
  header(s, "04", "技术实现", "三个纯文本文件，撑起整个站点");
  const ly = 1.42;
  const top = cardShape(s, CX, ly, CW, 0.86, C.card2);
  top.addText("浏览器（访客设备本地运行）", { x: 0.24, y: 0.08, w: 3.4, h: 0.3, fontSize: 12, bold: true, color: C.ink, fontFace: FONT, margin: 0 });
  ["HTML 结构", "CSS 3D / 动画", "Canvas 绘图", "Fetch 数据", "Pointer 交互"].forEach((t, i) => {
    const w = 1.5, x = 0.35 + i * (w + 0.22);
    const chip = top.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 0.42, w, h: 0.32, fill: { color: C.card }, line: { color: C.line, width: 0.75 }, rectRadius: 0.05 });
    chip.addText(t, { x: 0, y: 0, w, h: 0.32, align: "center", valign: "middle", fontSize: 9.5, color: C.teal, fontFace: FONT, margin: 0 });
  });
  s.addText("↑ 公开数据（HTTPS）", { x: 6.3, y: 2.36, w: 2.4, h: 0.26, fontSize: 10, color: C.muted, fontFace: FONT, margin: 0 });
  const ly2 = 2.7;
  const srcs = [
    ["NASA", "每日天文影像 · 近地天体", C.violet],
    ["NOAA SWPC", "行星 Kp 指数", C.amber],
    ["Where the ISS at?", "空间站遥测", C.blue],
  ];
  const sw = (CW - 0.48) / 3;
  srcs.forEach((sc, i) => {
    const x = CX + i * (sw + 0.24);
    const card = cardShape(s, x, ly2, sw, 0.96);
    card.addText(sc[0], { x: 0.18, y: 0.1, w: sw - 0.36, h: 0.32, fontSize: 13.5, bold: true, color: sc[2], fontFace: FONT, margin: 0 });
    card.addText(sc[1], { x: 0.18, y: 0.44, w: sw - 0.36, h: 0.3, fontSize: 10.5, color: C.muted, fontFace: FONT, margin: 0 });
  });
  s.addText("感谢全球开放数据社区的慷慨分享", { x: CX, y: 3.74, w: CW, h: 0.26, fontSize: 10, color: C.dim, fontFace: FONT, margin: 0 });
  const flow = cardShape(s, CX, 4.1, CW, 0.94, C.card2);
  flow.addText("优雅降级策略", { x: 0.24, y: 0.08, w: 2.0, h: 0.3, fontSize: 12, bold: true, color: C.teal, fontFace: FONT, margin: 0 });
  const steps = ["请求公开接口", "6 秒超时监护", "失败自动切换", "演示数据兜底", "界面如实标注"];
  const stw = 1.52;
  steps.forEach((t, i) => {
    const x = 0.3 + i * (stw + 0.16);
    const chip = flow.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 0.44, w: stw, h: 0.4, fill: { color: C.card }, line: { color: C.line, width: 0.75 }, rectRadius: 0.05 });
    chip.addText(t, { x: 0, y: 0, w: stw, h: 0.4, align: "center", valign: "middle", fontSize: 10, color: C.ink, fontFace: FONT, margin: 0 });
    if (i < steps.length - 1) flow.addText("→", { x: x + stw + 0.01, y: 0.44, w: 0.14, h: 0.4, align: "center", valign: "middle", fontSize: 10, color: C.muted, fontFace: FONT, margin: 0 });
  });
  s.render();
})();

// ============================================================
// 第 9 页 差异化定位
// ============================================================
(function compare() {
  const s = pres.addSlide();
  decorate(s);
  header(s, "05", "差异化定位", "站在巨人的肩膀上，走一条互补的路");
  const head = ["项目", "中文体验", "上手难度", "多源聚合", "样例可复用"].map((t) => ({ text: t, options: { bold: true, color: C.ink, fill: { color: C.card2 }, fontSize: 11.5 } }));
  const mkRow = (cells, hi) => cells.map((t) => ({ text: t, options: { color: hi ? "FFFFFF" : C.muted, fill: { color: hi ? "23284D" : C.card }, bold: hi, fontSize: 11 } }));
  const tableRows = [
    head,
    mkRow(["NASA Eyes（美国宇航局）", "英文为主", "中等", "单源", "闭源"], false),
    mkRow(["Stellarium Web（开源天文馆）", "支持中文", "中等", "单源", "开源"], false),
    mkRow(["CelesTrak（轨道数据门户）", "英文为主", "偏高", "单源", "数据开放"], false),
    mkRow(["太空浏览器 SpaceBrowser", "原生中文", "零门槛", "多源聚合", "全部开源"], true),
  ];
  s.addTable(tableRows, {
    x: CX, y: 1.42, w: CW, h: 2.2,
    fontFace: FONT, border: { type: "solid", color: C.line, pt: 0.75 },
    valign: "middle", align: "left", margin: [0.06, 0.1, 0.06, 0.1],
  });
  const notes = [
    ["向经典致意", "NASA Eyes 的任务级沉浸、Stellarium 的专业星图、CelesTrak 的权威数据，都是后来者宝贵的养分。", C.blue],
    ["互补而非替代", "太空浏览器专注「第一次接触太空数据」的人群：中文原生、打开即懂、样例可改。", C.teal],
    ["开放的姿态", "站点本身开源，欢迎更多创作者在其基础上生长出新的作品。", C.violet],
  ];
  const nw = (CW - 0.48) / 3;
  notes.forEach((n, i) => {
    const x = CX + i * (nw + 0.24);
    const card = cardShape(s, x, 3.92, nw, 1.12);
    card.addText(n[0], { x: 0.18, y: 0.1, w: nw - 0.36, h: 0.3, fontSize: 12.5, bold: true, color: n[2], fontFace: FONT, margin: 0 });
    card.addText(n[1], { x: 0.18, y: 0.4, w: nw - 0.36, h: 0.64, fontSize: 10, color: C.muted, fontFace: FONT, margin: 0, lineSpacingMultiple: 1.12 });
  });
  s.render();
})();

// ============================================================
// 第 10 页 应用场景
// ============================================================
(function scenes() {
  const s = pres.addSlide();
  decorate(s);
  header(s, "06", "应用场景", "从一个样例开始，长出你的作品");
  const scenes = [
    ["课堂教学", "科学课上的互动演示：晨昏线、极光、近地天体，抽象概念一眼看懂。", C.blue, "师"],
    ["社团科普", "天文社的展示窗口：把实时数据做成海报与推送，吸引更多同好。", C.violet, "社"],
    ["个人主页", "开发者与创作者的练手场：复制模块、改写文案，一周内上线自己的太空小站。", C.teal, "创"],
    ["社区展览", "科技馆与书店的公共屏幕：24 小时静静运转的太空之窗。", C.amber, "展"],
  ];
  const sw2 = (CW - 0.24) / 2;
  scenes.forEach((sc, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = CX + col * (sw2 + 0.24), y = 1.4 + row * 1.48;
    const card = cardShape(s, x, y, sw2, 1.32);
    badgeCircle(card, 0.18, 0.3, 0.6, sc[2], sc[3]);
    card.addText(sc[0], { x: 0.95, y: 0.14, w: sw2 - 1.15, h: 0.32, fontSize: 14.5, bold: true, color: C.ink, fontFace: FONT, margin: 0 });
    card.addText(sc[1], { x: 0.95, y: 0.48, w: sw2 - 1.15, h: 0.72, fontSize: 10.5, color: C.muted, fontFace: FONT, margin: 0, lineSpacingMultiple: 1.15 });
  });
  const g = cardShape(s, CX, 4.46, CW, 0.6, C.card2);
  g.addText([
    { text: "样例画廊  ", options: { bold: true, color: C.amber, fontSize: 12 } },
    { text: "校园卫星追踪角 · 桌面星图小站 · 极光小预报员 · 近地天体小百科 · 城市夜光地图 · 天气卫星拼图，思路与源码均随项目开放。", options: { color: C.muted, fontSize: 11 } },
  ], { x: 0.25, y: 0.12, w: CW - 0.5, h: 0.38, fontFace: FONT, margin: 0 });
  s.render();
})();

// ============================================================
// 第 11 页 发展规划
// ============================================================
(function roadmap() {
  const s = pres.addSlide();
  decorate(s);
  header(s, "07", "发展规划", "慢慢来，一起长大");
  const py = 2.55;
  s.addShape(pres.shapes.LINE, { x: 2.3, y: py, w: 2.2, h: 0, line: { color: C.line, width: 2 } });
  s.addShape(pres.shapes.LINE, { x: 5.55, y: py, w: 2.2, h: 0, line: { color: C.line, width: 2 } });
  const stages = [
    ["现在", "门户初成", "首屏 3D 太阳系、五个实时模块、六个开源样例已全部上线运行。", C.teal, 1.75],
    ["接下来", "更多窗口", "接入气象卫星云图与月相历，推出课堂讲解模式与可嵌入小组件。", C.blue, 5.0],
    ["未来", "样例广场", "开放的社区样例展区、多语言界面与无障碍增强，让更多创作者被看见。", C.violet, 8.25],
  ];
  stages.forEach((st) => {
    const x = st[4];
    badgeCircle(s, x - 0.42, py - 0.42, 0.84, st[3], st[0]);
    const card = cardShape(s, x - 1.3, py + 0.62, 2.6, 1.5);
    card.addText(st[1], { x: 0.15, y: 0.12, w: 2.3, h: 0.32, fontSize: 14.5, bold: true, color: C.ink, align: "center", fontFace: FONT, margin: 0 });
    card.addText(st[2], { x: 0.16, y: 0.48, w: 2.28, h: 0.92, fontSize: 10, color: C.muted, align: "center", fontFace: FONT, margin: 0, lineSpacingMultiple: 1.15 });
  });
  s.addText("每一步都保持轻量：不追功能清单的长度，只看真实使用里的温度。", { x: CX, y: 4.86, w: CW, h: 0.3, fontSize: 11.5, color: C.teal, italic: true, align: "center", fontFace: FONT, margin: 0 });
  s.render();
})();

// ============================================================
// 第 12 页 联系我们
// ============================================================
(function contact() {
  const s = pres.addSlide();
  s.background = { color: C.bg };
  [[1.3, 0.8, 0.05, C.blue], [8.6, 0.9, 0.05, C.violet], [2.0, 4.75, 0.05, C.teal], [8.5, 4.45, 0.04, C.muted], [5.0, 0.45, 0.04, C.muted], [9.3, 2.2, 0.05, C.blue]]
    .forEach(([x, y, sz, c]) => star(s, x, y, sz, c));
  s.addText("✦", { x: CENTER_X - 0.4, y: 0.82, w: 0.8, h: 0.55, fontSize: 28, color: C.violet, align: "center", fontFace: FONT, margin: 0 });
  s.addText("让每一份好奇心，都找到自己的轨道", { x: CENTER_X - 3.4, y: 1.44, w: 6.8, h: 0.52, fontSize: 23, bold: true, color: C.ink, align: "center", fontFace: FONT, margin: 0 });
  s.addText("太空浏览器 SpaceBrowser · 源码开放，欢迎取用与再创作", { x: CENTER_X - 3.0, y: 2.0, w: 6.0, h: 0.32, fontSize: 12.5, color: C.muted, align: "center", fontFace: FONT, margin: 0 });

  const card = cardShape(s, CENTER_X - 3.1, 2.56, 6.2, 1.72, C.card2);
  const rows = [
    [["联系人", "张国强"], ["电话", "18603361899"]],
    [["单位", "飞程科技（杭州）有限公司"], ["角色", "项目发起与维护"]],
  ];
  rows.forEach((pair, r) => {
    pair.forEach((p, c) => {
      const x = 0.3 + c * 3.0, y = 0.14 + r * 0.76;
      card.addText(p[0], { x, y, w: 2.8, h: 0.26, fontSize: 10.5, color: C.muted, fontFace: FONT, margin: 0 });
      card.addText(p[1], { x, y: y + 0.27, w: 2.8, h: 0.32, fontSize: 14, bold: true, color: C.ink, fontFace: FONT, margin: 0 });
    });
  });
  s.addText([
    { text: "在线体验  ", options: { color: C.muted } },
    { text: "https://in33.github.io/SpaceBrowser.com.cn/", options: { color: C.blue } },
  ], { x: CENTER_X - 4.2, y: 4.5, w: 8.4, h: 0.3, fontSize: 11.5, align: "center", fontFace: FONT, margin: 0 });
  s.addText([
    { text: "开源仓库  ", options: { color: C.muted } },
    { text: "github.com/in33/SpaceBrowser.com.cn", options: { color: C.blue } },
  ], { x: CENTER_X - 4.2, y: 4.84, w: 8.4, h: 0.3, fontSize: 11.5, align: "center", fontFace: FONT, margin: 0 });
  s.addText("数据来源：NASA APOD / NeoWs · NOAA SWPC · Where the ISS at?  谨致谢意", { x: CENTER_X - 4.2, y: 5.2, w: 8.4, h: 0.28, fontSize: 10, color: C.dim, align: "center", fontFace: FONT, margin: 0 });
  s.render();
})();

pres.writeFile({ fileName: "/workspace/pptx-build/SpaceBrowser-演示文稿.pptx" }).then(() => console.log("PPTX done"));
