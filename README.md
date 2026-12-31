# 折线之间 · YYC558 的个人博客

> 在噪声里，写下一点秩序。

这是 YYC558 的纯静态个人博客，托管在 GitHub Pages 上。整站不依赖框架和构建步骤，克隆下来就能在本地预览，也可以直接在 GitHub 网页上改。

- **博客地址**：<https://yyc558.github.io/>
- **GitHub 仓库**：<https://github.com/YYC558/YYC558.github.io>

## 页面

| 地址 | 内容 |
| --- | --- |
| [`index.html`](index.html) | 首页：主视觉、最近文章、博客寄语 |
| [`archive.html`](archive.html) | 文章归档：按分类筛选、关键词搜索 |
| [`about.html`](about.html) | 关于作者与这间小站 |
| [`posts/`](posts/) | 4 篇示例文章（可直接替换成你自己的文字） |
| [`404.html`](404.html) | 找不到页面时的自定义提示页 |
| [`feed.xml`](feed.xml) | RSS 订阅源 |
| [`sitemap.xml`](sitemap.xml) | 站点地图，供搜索引擎使用 |

## 设计

- **底层背景**：[`assets/images/background.jpg`](assets/images/background.jpg) 是降低对比度、轻度柔化后的暖炭灰折线图，通过全屏固定背景层铺满每一页；原始黑白附件未作改动，完整保存在 [`assets/images/background-original.jpg`](assets/images/background-original.jpg)。要换图时，用同名文件覆盖 `background.jpg` 即可（建议 1440 × 1256 或更大的横图）。
- **红黑撕纸改版**：主红色精确取自新的参考图，为 `#e80000`（RGB 232, 0, 0），统一用于按钮、标签、高亮、筛选、图标和红色纸片。第二条固定背景层 `.site-character` 会把透明人物剪影叠在倾斜的撕纸红片上：桌面端是右侧主视觉；宽度 ≤1024px 时自动淡化为低透明度背景，保证文字清晰。人物素材由参考图去除外围红底、压缩包水印后保存为 [`assets/images/character-cutout.webp`](assets/images/character-cutout.webp)（并保留无损 [`character-cutout.png`](assets/images/character-cutout.png)）。
- **撕纸白边**：导航、卡片、筛选栏、文章纸张、博客寄语等元素外有 `.torn-frame` 包装，利用各页内联的 SVG 滤镜（`#torn-edge`、`#torn-edge-alt`、`#torn-edge-soft`、`#torn-edge-coarse`）生成不规则纸纤维毛边；页脚、导航与分类红带也保留相应细节。不要删除页面里的 `<svg class="svg-filters">`，否则白边会退化成普通矩形。
- **配色**：墨黑 `#080808`、暖纸白 `#f5f1e8`、撕纸白 `#fffdf8`、参考红 `#e80000`。红色只用来提示重点和交互状态。
- **字体**：标题使用 Noto Serif SC，正文使用 Noto Sans SC，英文与数字点缀使用 Space Grotesk。三套字体均为 SIL OFL 1.1 开源字体，已按本站实际用到的字符裁剪并放在 [`assets/fonts/`](assets/fonts/) 自行托管，不会向第三方字体服务发请求。对应许可文件也在该目录。
- **响应式**：桌面、平板、手机分别适配；支持键盘操作、焦点样式、`prefers-reduced-motion`、打印样式和语义化结构。
- **零追踪**：没有统计脚本、广告、评论组件或外部 CDN 依赖。

## 本地预览

需要 Python 3（macOS / Linux 通常自带，Windows 可用 `py`）：

```powershell
python -m http.server 8000
```

然后打开 <http://localhost:8000/>。站点使用以 `/` 开头的站内路径，建议始终用本地服务器预览，效果最接近线上。

## 改成你自己的博客

所有页面都是纯 HTML / CSS / JS，不需要安装 Node.js，也不需要运行构建命令。

### 1. 改站名、标题和简介

全站共用 `折线之间` 和 `YYC558` 这两个名字，出现在：

- 各 HTML 页面 `<head>` 里的 `<title>`、`description`、Open Graph / Twitter 标签和 JSON-LD；
- 各页面 `<header>` 里的品牌文字（`brand__name`、`brand__sub`）；
- 各页面 `<footer>` 和 `assets/js/main.js` 的注释。

可以一次性搜索 `折线之间`、`YYC558`、`yyc558.github.io` 后替换。如果换了 GitHub 用户名或仓库名，记得同步修改所有 `canonical`、`og:url`、`feed.xml`、`sitemap.xml` 及 `README.md` 里的地址。

### 2. 改颜色、间距和圆角

样式分两层加载：基础样式在 [`assets/css/site.css`](assets/css/site.css)，最后的红黑撕纸覆盖层在 [`assets/css/redesign.css`](assets/css/redesign.css)。常用入口：

- **主色**：两份 CSS 最上方 `:root` 里的 `--accent`、`--accent-bright`、`--accent-ink` 都是 `#e80000`；全局搜索可找出所有用途。
- **背景安静程度**：`redesign.css` 中 `.site-backdrop` 的 `opacity: 0.84`（越低越安静）；想重新生成炭灰底图时，可把原图转灰度、压缩到约 15–90 的色阶并轻度模糊。
- **撕纸白边厚度**：`.torn-frame` 的 `--torn-pad`，导航、文章纸张、博客寄语等有各自的覆盖值；不规则程度由各页 SVG 滤镜的 `scale` 与 `baseFrequency` 决定。
- **人物位置与大小**：`redesign.css` 的 `.site-character`、`.page-home .site-character img` 以及 `@media (max-width: 1024px)` / `(max-width: 680px)` 两组覆盖值；想整体关闭人物可给 `.site-character` 加 `display: none`。
- **卡片与文章排版**：`site.css` 管原有网格、字号与间距，`redesign.css` 在其后调整颜色、圆角、阴影、纸张纹理与移动端断点。

### 3. 修改或新增文章

文章都在 `posts/` 文件夹。最快的做法是复制一篇现有文章（例如 `posts/manual-mode.html`）作为模板，然后调整以下几处：

1. `<title>`、`description`、`canonical`、`og:*`、`twitter:*` 以及 JSON-LD 中的标题、摘要、日期、关键词。
2. 页面顶部 `.post-hero` 里的分类、日期、阅读时间和 `<h1>`。
3. `.article-body` 里的正文：`<h2>` 是小标题，`<blockquote>` 是重点引用，`<ul>` / `<ol>` 是列表，`<strong>` 用来强调。
4. 文末标签和“更早一篇 / 更新一篇”的链接；复制后链接指向需要手动调整。
5. 在 `archive.html` 里复制一个完整的 `div.torn-frame.torn-frame--archive-item` 外层（里面包含 `<article class="archive-item">`），更新编号、`data-category`、`data-search`、标题、摘要和链接。`data-category` 目前支持 `essay`（随笔）、`design`（设计）、`life`（生活）；若新增分类，还要在 `.archive-toolbar` 的筛选按钮里加一项。
6. 如果希望在首页露出新文章，在 `index.html` 的 `.post-grid` 里调整卡片顺序和内容，并保留每张卡片外的 `.torn-frame--card` 包装；首页当前展示最新 3 篇。
7. 在 `feed.xml` 和 `sitemap.xml` 中各加一条；把 `feed.xml` 顶部的 `lastBuildDate` 更新为当天。

归档页底部的文章数量、筛选项数量是静态写好的（当前是 4 篇），新增文章时一并更新即可。

### 4. 换背景图

用新的横图覆盖 [`assets/images/background.jpg`](assets/images/background.jpg) 即可，不需要改 CSS。背景在 `redesign.css` 的 `.site-backdrop` 中选择，居中并 `cover` 铺满视口；在更窄的屏幕上，`.hero::before`、`.page-hero::before`、`.post-hero::before` 会改成更深的渐变，人物背景也会淡出，以保证手机上的文字可读。如果新图更亮或更暗，可调整 `.site-backdrop` 的 `opacity` 以及这几个渐变里的黑色透明度。

### 5. 替换人物剪影与红色纸片

人物层是 `index.html` 等页面里紧跟在 `<div class="site-backdrop">` 后面的 `<div class="site-character"><img ...></div>`；要换人物，改用同尺寸比例的透明背景 PNG/WebP，覆盖 [`assets/images/character-cutout.webp`](assets/images/character-cutout.webp) 即可。红色纸片完全由 `.site-character::before`（白色撕纸底）和 `.site-character::after`（参考红纸面）生成，可以通过 `--slab-top`、`--slab-w`、`--slab-rot` 调整位置和倾斜度。

### 6. 改社交分享卡片

[`assets/images/og-cover.jpg`](assets/images/og-cover.jpg) 是 1200 × 630 的分享封面，被所有页面的 `og:image` / `twitter:image` 引用。换图时建议保持这个比例。

### 7. 改头像

关于页的“YY”头像在 `about.html` 的 `.about-card__avatar` 里，用 HTML + CSS 绘制，不依赖图片。想放照片时，把该 `div` 里的内容换成 `<img src="/assets/images/avatar.jpg" alt="YYC558 的头像">`，再在 CSS 里给 `.about-card__avatar img` 设置 `width: 100%; height: 100%; object-fit: cover;` 即可。

## 发布与部署

仓库启用的是 **GitHub Pages → Deploy from a branch → `main` → `/ (root)`**。每次推送到 `main`，GitHub Pages 会自动更新，通常需要几十秒到几分钟。根目录的 `.nojekyll` 告诉 GitHub Pages 不要运行 Jekyll，直接按静态文件发布。

如果是从头新建仓库，操作是：

1. 新建名为 `YYC558.github.io` 的 **Public** 仓库（换成你的用户名也能得到对应的个人主页地址）。
2. 把本目录推送到 `main` 分支。
3. 进入仓库 **Settings → Pages**，Source 选择 **Deploy from a branch**，Branch 选 `main`，目录选 `/ (root)`，保存。
4. 等待 Pages 部署完成，访问 <https://yyc558.github.io/>。

## 技术清单

| 文件 | 作用 |
| --- | --- |
| `assets/css/site.css` | 整站样式：主题变量、响应式布局、动效与打印样式 |
| `assets/css/redesign.css` | 红黑撕纸覆盖层：参考红、人物背景层、撕纸框厚度与移动端适配 |
| `assets/css/fonts.css` | 自托管字体的 `@font-face` 声明 |
| `assets/js/main.js` | 移动端菜单、滚动出现动画、阅读进度、归档筛选（会连同撕纸外框一起隐藏）、复制链接 |
| `assets/fonts/` | 字体子集（WOFF2）及 SIL OFL 许可文本 |
| `assets/images/background.jpg` | 当前使用的低对比度炭灰折线背景 |
| `assets/images/background-original.jpg` | 用户最初提供的原始折线图（未改动） |
| `assets/images/character-cutout.webp` / `.png` | 透明人物剪影（参考图去除红底与水印后） |
| `assets/images/favicon.svg` | 站点图标 |
| `assets/images/og-cover.jpg` | 社交分享封面 |

## 说明

站内的 4 篇文章和关于页里的自我介绍是为搭建博客准备的示例内容，用来展示版式；你可以直接在对应 HTML 文件里把它们替换成自己的真实文字。
