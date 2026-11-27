# 太空浏览器 SpaceBrowser

把浩瀚宇宙，装进一个浏览器窗口。

太空浏览器是一个零门槛的太空探索门户与开源样例展示平台：实时太空数据、沉浸 3D 视觉、开箱即用的样例模块，让每一份好奇心都能即刻启程。

## 在线访问

<https://in33.github.io/SpaceBrowser.com.cn/>

## 特性

- **原生 3D 首屏**：纯 CSS 三维变换构建的太阳系，支持拖拽旋转、滚轮推拉视角、双击复位，无需 WebGL
- **五个实时模块**：昼夜地球（本地实时计算晨昏线）、空间站动态、太空天气（Kp 指数）、深空之眼（每日天文影像）、近地来客
- **优雅降级**：所有实时数据均设超时与降级策略，网络不便时自动切换演示数据并如实标注，页面永不空白
- **样例展示平台**：每个模块都是一份注释完整的开源样例，另附六个样例创作思路，取用、改编、再创作皆欢迎
- **零依赖**：无框架、无后端、无构建步骤，整个站点由纯 HTML + CSS + JavaScript 构成

## 本地运行

无需安装任何依赖：

```bash
git clone https://github.com/in33/SpaceBrowser.com.cn.git
cd SpaceBrowser.com.cn
# 直接用浏览器打开 index.html，或启动任意静态服务器，例如：
python3 -m http.server 8000
# 访问 http://localhost:8000
```

## 目录结构

```
├── index.html      # 页面结构与文案
├── css/style.css   # 全部样式（含 3D 太阳系）
└── js/main.js      # 交互与数据模块（注释完整，可按段取用）
```

## 数据来源（致谢）

- NASA APOD / NeoWs（公开接口）
- NOAA SWPC（行星 Kp 指数）
- Where the ISS at?（空间站遥测）

感谢全球开放数据社区的慷慨分享，让更多人得以亲近星空。

## 许可

[MIT](LICENSE)
