// 太空浏览器 SpaceBrowser — 项目说明书 DOCX 生成脚本
const fs = require("fs");
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, AlignmentType, LevelFormat, BorderStyle, WidthType, ShadingType, Header, Footer, PageNumber } = require("docx");

const FONT = { ascii: "Arial", hAnsi: "Arial", eastAsia: "Microsoft YaHei" };
const INK = "1A1F3D", MUTED = "5A6285", BLUE = "2C4A9C", VIOLET = "6D48C4", LINE = "C8CCE8", HEAD_BG = "EEF1FF", ROW_BG = "F7F8FF";

const border = { style: BorderStyle.SINGLE, size: 1, color: LINE };
const borders = { top: border, bottom: border, left: border, right: border };

function p(text, opts = {}) {
  return new Paragraph({
    spacing: { after: opts.after ?? 120, line: 320 },
    alignment: opts.align,
    children: [new TextRun({ text, size: opts.size ?? 22, bold: opts.bold, color: opts.color ?? "333333", font: FONT })],
  });
}
function h1(text) {
  return new Paragraph({ heading: "Heading1", children: [new TextRun({ text, font: FONT })] });
}
function h2(text) {
  return new Paragraph({ heading: "Heading2", children: [new TextRun({ text, font: FONT })] });
}
function bullet(text, boldPrefix) {
  const children = boldPrefix
    ? [new TextRun({ text: boldPrefix, bold: true, size: 22, color: INK, font: FONT }), new TextRun({ text, size: 22, color: "333333", font: FONT })]
    : [new TextRun({ text, size: 22, color: "333333", font: FONT })];
  return new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 100, line: 300 }, children });
}
function cell(text, opts = {}) {
  return new TableCell({
    borders, width: { size: opts.w, type: WidthType.DXA },
    shading: { fill: opts.bg ?? "FFFFFF", type: ShadingType.CLEAR },
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [new Paragraph({ children: [new TextRun({ text, size: 21, bold: opts.bold, color: opts.color ?? "333333", font: FONT })] })],
  });
}

const infoTable = new Table({
  width: { size: 100, type: WidthType.PERCENTAGE },
  columnWidths: [2200, 6826],
  rows: [
    ["项目名称", "太空浏览器 SpaceBrowser（spacebrowser.com.cn）"],
    ["项目类型", "太空数据门户 · 开源样例展示平台"],
    ["联系人", "张国强"],
    ["联系电话", "18603361899"],
    ["所属单位", "飞程科技（杭州）有限公司"],
    ["在线体验", "https://in33.github.io/SpaceBrowser.com.cn/"],
    ["开源仓库", "https://github.com/in33/SpaceBrowser.com.cn"],
    ["编写日期", "2026 年 11 月 27 日"],
  ].map(([k, v], i) => new TableRow({
    cantSplit: true,
    children: [
      cell(k, { w: 2200, bold: true, bg: HEAD_BG, color: INK }),
      cell(v, { w: 6826, bg: i % 2 ? ROW_BG : "FFFFFF" }),
    ],
  })),
});

const featureTable = new Table({
  width: { size: 100, type: WidthType.PERCENTAGE },
  columnWidths: [1900, 4200, 2926],
  rows: [
    new TableRow({
      cantSplit: true,
      children: [
        cell("模块", { w: 1900, bold: true, bg: HEAD_BG, color: INK }),
        cell("功能说明", { w: 4200, bold: true, bg: HEAD_BG, color: INK }),
        cell("数据来源", { w: 2926, bold: true, bg: HEAD_BG, color: INK }),
      ],
    }),
    ...[
      ["昼夜地球", "由当前 UTC 时间实时计算太阳直射点与晨昏线，展示昼夜半球与全球昼夜带，无需任何接口，离线可用", "本地实时计算"],
      ["空间站动态", "展示空间站实时纬度、经度、高度与速度，每 5 秒刷新，并绘制地面轨迹", "Where the ISS at?"],
      ["太空天气", "地磁 Kp 指数仪表盘，配合友好的极光可见提示", "NOAA SWPC"],
      ["深空之眼", "展示每日天文影像与简短中文解读", "NASA APOD"],
      ["近地来客", "介绍当天路过地球附近的小天体，距离以地月距离为单位", "NASA NeoWs"],
    ].map(([a, b, c], i) => new TableRow({
      cantSplit: true,
      children: [
        cell(a, { w: 1900, bold: true, bg: i % 2 ? ROW_BG : "FFFFFF", color: INK }),
        cell(b, { w: 4200, bg: i % 2 ? ROW_BG : "FFFFFF" }),
        cell(c, { w: 2926, bg: i % 2 ? ROW_BG : "FFFFFF" }),
      ],
    })),
  ],
});

const compareTable = new Table({
  width: { size: 100, type: WidthType.PERCENTAGE },
  columnWidths: [2900, 1600, 1600, 1600, 1326],
  rows: [
    new TableRow({
      cantSplit: true,
      children: [
        cell("项目", { w: 2900, bold: true, bg: HEAD_BG, color: INK }),
        cell("中文体验", { w: 1600, bold: true, bg: HEAD_BG, color: INK }),
        cell("上手难度", { w: 1600, bold: true, bg: HEAD_BG, color: INK }),
        cell("多源聚合", { w: 1600, bold: true, bg: HEAD_BG, color: INK }),
        cell("样例可复用", { w: 1326, bold: true, bg: HEAD_BG, color: INK }),
      ],
    }),
    ...[
      ["NASA Eyes（美国宇航局）", "英文为主", "中等", "单源", "闭源"],
      ["Stellarium Web（开源天文馆）", "支持中文", "中等", "单源", "开源"],
      ["CelesTrak（轨道数据门户）", "英文为主", "偏高", "单源", "数据开放"],
    ].map(([a, b, c, d, e], i) => new TableRow({
      cantSplit: true,
      children: [a, b, c, d, e].map((t, j) => cell(t, { w: [2900, 1600, 1600, 1600, 1326][j], bg: i % 2 ? ROW_BG : "FFFFFF" })),
    })),
    new TableRow({
      cantSplit: true,
      children: ["太空浏览器 SpaceBrowser", "原生中文", "零门槛", "多源聚合", "全部开源"].map((t, j) => cell(t, { w: [2900, 1600, 1600, 1600, 1326][j], bg: "E4E0FF", bold: true, color: INK })),
    }),
  ],
});

const doc = new Document({
  styles: {
    default: {
      document: { run: { font: FONT, size: 22 } },
    },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 30, bold: true, color: INK, font: FONT },
        paragraph: { spacing: { before: 280, after: 200 }, outlineLevel: 0, keepNext: false, keepLines: false } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 25, bold: true, color: BLUE, font: FONT },
        paragraph: { spacing: { before: 200, after: 140 }, outlineLevel: 1, keepNext: false, keepLines: false } },
    ],
  },
  numbering: {
    config: [
      { reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 620, hanging: 300 } } } }] },
    ],
  },
  sections: [{
    properties: {
      page: { size: { width: 11906, height: 16838 }, margin: { top: 1300, right: 1300, bottom: 1300, left: 1300 } },
    },
    headers: {
      default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "太空浏览器 SpaceBrowser · 项目说明书", size: 16, color: MUTED, font: FONT })] })] }),
    },
    footers: {
      default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "第 ", size: 16, color: MUTED, font: FONT }), new TextRun({ children: [PageNumber.CURRENT], size: 16, color: MUTED, font: FONT }), new TextRun({ text: " 页", size: 16, color: MUTED, font: FONT })] })] }),
    },
    children: [
      // 标题区
      new Paragraph({ spacing: { before: 200, after: 80 }, children: [new TextRun({ text: "太空浏览器 SpaceBrowser", size: 52, bold: true, color: INK, font: FONT })] }),
      new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: "把浩瀚宇宙，装进一个浏览器窗口。", size: 26, color: BLUE, font: FONT })] }),
      new Paragraph({ spacing: { after: 220 }, children: [new TextRun({ text: "项目说明书 · 太空数据门户与开源样例展示平台", size: 20, color: MUTED, font: FONT })] }),
      infoTable,
      new Paragraph({ spacing: { after: 100 }, children: [] }),

      h1("一、项目概述"),
      p("太空浏览器是一个零门槛的太空探索门户与开源样例展示平台。访客打开网页即可漫游纯 CSS 3D 打造的太阳系、查看多个实时太空数据模块，并把每一个模块当作注释完整的开源样例，取用、改编、再创作。"),
      p("整个站点由纯 HTML、CSS、JavaScript 构成：没有框架、没有后端、没有构建步骤，部署于 GitHub Pages，全球可访问，加载迅速，维护成本低。", { after: 160 }),
      bullet("五个实时体验模块，覆盖地球、空间站、太空天气、深空影像与近地天体；"),
      bullet("零第三方依赖，纯前端实现，老旧设备也能流畅运行；"),
      bullet("六个开源样例创作思路，面向课堂、社团、个人主页与社区展览场景。"),

      h1("二、我们想解决的问题"),
      h2("2.1 数据散落各处"),
      p("轨道根数、卫星云图、深空影像、地磁指数等宝贵数据分布在全球众多机构的站点中，格式各异、彼此割裂。行业研究普遍指出，约八成的对地观测数据从未被真正使用。信息的价值被埋没在碎片之中。"),
      h2("2.2 上手门槛偏高"),
      p("专业工具面向研究者设计，坐标系统、原始数据格式与英文界面让初学者望而却步，热情常常在第一步就停下。"),
      h2("2.3 从灵感到作品的距离太远"),
      p("学习者并不缺想法，缺的是可以直接参考、改写、发布的完整样例。太空浏览器把每一个功能模块都做成注释完整的开源样例，把这段距离缩短为一次复制与改编。"),

      h1("三、功能说明"),
      featureTable,
      new Paragraph({ spacing: { after: 60 }, children: [] }),
      p("所有实时模块均设超时与降级策略：接口请求超过 6 秒自动放弃，切换为内置演示数据并在界面上如实标注，页面永不空白。这意味着在课堂演示、展会现场等网络不稳定的环境中，作品依然完整可靠。", { after: 160 }),

      h1("四、技术实现"),
      h2("4.1 纯前端架构"),
      p("站点仅由 index.html、css/style.css、js/main.js 三个文件构成，全部计算与渲染在访客浏览器本地完成，无需服务器参与，天然保护访客隐私，部署与维护成本近乎为零。"),
      h2("4.2 原生 3D 太阳系"),
      p("首屏太阳系完全由 CSS 三维变换与原生指针事件驱动：拖拽旋转视角、滚轮推近拉远、双击复位、闲置时自动旋转，行星沿各自轨道运行并始终以球面朝向观众。不依赖 WebGL，覆盖各类设备。"),
      h2("4.3 数据聚合与优雅降级"),
      p("数据层聚合 NASA APOD、NASA NeoWs、NOAA SWPC、Where the ISS at? 等多个公开数据源；每个请求配备超时监护与演示数据兜底，界面如实标注数据状态。"),
      h2("4.4 可访问性与体验细节"),
      p("支持键盘可达的界面元素、尊重系统减弱动态偏好、响应式适配手机到大屏，中文原生界面贯穿全部模块。", { after: 160 }),

      h1("五、与国际工具的互补"),
      compareTable,
      new Paragraph({ spacing: { after: 60 }, children: [] }),
      p("NASA Eyes 的任务级沉浸、Stellarium 的专业星图、CelesTrak 的权威数据，都是后来者宝贵的养分。太空浏览器选择一条互补的路径：专注第一次接触太空数据的人群，提供中文原生、打开即懂、样例可改的入门体验。", { after: 160 }),

      h1("六、应用场景"),
      bullet("课堂教学：晨昏线、极光、近地天体等抽象概念一眼看懂，是科学课的互动演示工具；", "课堂教学 · "),
      bullet("社团科普：天文社把实时数据做成海报与推送，吸引更多同好；", "社团科普 · "),
      bullet("个人主页：开发者复制模块、改写文案，快速上线自己的太空小站；", "个人主页 · "),
      bullet("社区展览：科技馆与书店的公共屏幕上，24 小时静静运转的太空之窗。", "社区展览 · "),
      p("随项目开放六个样例创作思路：校园卫星追踪角、桌面星图小站、极光小预报员、近地天体小百科、城市夜光地图、天气卫星拼图。", { after: 160 }),

      h1("七、发展规划"),
      bullet("现在：首屏 3D 太阳系、五个实时模块、六个开源样例已全部上线运行；", "第一阶段 · "),
      bullet("接下来：接入气象卫星云图与月相历，推出适合课堂的讲解模式与可嵌入小组件；", "第二阶段 · "),
      bullet("未来：建设开放的社区样例展区，完善多语言界面与无障碍增强。", "第三阶段 · "),

      h1("八、运行方式"),
      bullet("在线访问：https://in33.github.io/SpaceBrowser.com.cn/", "在线访问 · "),
      bullet("git clone https://github.com/in33/SpaceBrowser.com.cn.git", "获取源码 · "),
      bullet("直接用浏览器打开 index.html，或执行 python3 -m http.server 8000 后访问 localhost:8000。", "本地运行 · "),

      h1("九、数据来源与致谢"),
      p("本站使用的全部数据均来自公开渠道：NASA APOD 与 NeoWs（美国宇航局）、NOAA SWPC（美国国家海洋和大气管理局）、Where the ISS at?（空间站遥测）。谨向全球开放数据社区与每一个开源项目致以诚挚的谢意——它们让更多人得以亲近星空。"),

      h1("十、联系方式"),
      bullet("张国强（项目发起与维护）", "联系人 · "),
      bullet("18603361899", "联系电话 · "),
      bullet("飞程科技（杭州）有限公司", "所属单位 · "),
      p("欢迎交流指正，期待与更多热爱星空的伙伴同行。", { after: 0 }),
    ],
  }],
});

Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync("/workspace/pptx-build/SpaceBrowser-项目说明书.docx", buf);
  console.log("DOCX done");
});
