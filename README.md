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

- **背景图**：原始黑白折线图保存在 [`assets/images/background.jpg`](assets/images/background.jpg)，通过全屏固定背景层铺满每一页，原始附件未作改动。要换图时，用同名文件覆盖它即可（建议 1440 × 1256 或更大的横图）。
- **配色**：墨黑 `#0c0c0b`、暖纸白 `#f3efe5`、信号橙 `#ff5a36`。橙色只用来提示重点和交互状态。
- **字体**：标题使用 Noto Serif SC，正文使用 Noto Sans SC，英文与数字点缀使用 Space Grotesk。三套字体均为 SIL OFL 1.1 开源字体，已按本站实际用到的字符裁剪并放在 [`assets/fonts/`](assets/fonts/) 自行托管，不会向第三方字体服务发请求。对应许可文件也在该目录。
- **响应式**：桌面、平板、手机分别适配；支持键盘操作、焦点样式、`prefers-reduced-motion`、打印样式和语义化结构。
- **零追踪**：没有统计脚本、广告、评论组件或外部 CDN 依赖。

## 本地预览

需要 Python 3（macOS / Linux 通常自带，Windows 可用 `py`）：

```powershell
python -m http.server 8000
```

然后打开 <http://localhost:8000/>。也可以直接双击 `index.html` 预览，但部分浏览器对本地文件的脚本限制更严格，用上面的本地服务器最接近线上效果。

## 改成你自己的博客

所有页面都是纯 HTML / CSS / JS，不需要安装 Node.js，也不需要运行构建命令。

### 1. 改站名、标题和简介

全站共用 `折线之间` 和 `YYC558` 这两个名字，出现在：

- 各 HTML 页面 `<head>` 里的 `<title>`、`description`、Open Graph / Twitter 标签和 JSON-LD；
- 各页面 `<header>` 里的品牌文字（`brand__name`、`brand__sub`）；
- 各页面 `<footer>` 和 `assets/js/main.js` 的注释。

可以一次性搜索 `折线之间`、`YYC558`、`yyc558.github.io` 后替换。如果换了 GitHub 用户名或仓库名，记得同步修改所有 `canonical`、`og:url`、`feed.xml`、`sitemap.xml` 及 `README.md` 里的地址。

### 2. 改颜色、间距和圆角

打开 [`assets/css/site.css`](assets/css/site.css)，最上方的 `:root` 集中了主题变量：`--accent` 是橙色强调色，`--paper` 是纸色卡片背景，`--shell-max` 是内容最大宽度。搜索对应变量即可整体换肤。

### 3. 修改或新增文章

文章都在 `posts/` 文件夹。最快的做法是复制一篇现有文章（例如 `posts/manual-mode.html`）作为模板，然后调整以下几处：

1. `<title>`、`description`、`canonical`、`og:*`、`twitter:*` 以及 JSON-LD 中的标题、摘要、日期、关键词。
2. 页面顶部 `.post-hero` 里的分类、日期、阅读时间和 `<h1>`。
3. `.article-body` 里的正文：`<h2>` 是小标题，`<blockquote>` 是重点引用，`<ul>` / `<ol>` 是列表，`<strong>` 用来强调。
4. 文末标签和“更早一篇 / 更新一篇”的链接；复制后链接指向需要手动调整。
5. 在 `archive.html` 里复制一个 `.archive-item`，更新编号、`data-category`、`data-search`、标题、摘要和链接。`data-category` 目前支持 `essay`（随笔）、`design`（设计）、`life`（生活）；若新增分类，还要在 `.archive-toolbar` 的筛选按钮里加一项。
6. 如果希望在首页露出新文章，在 `index.html` 的 `.post-grid` 里调整卡片顺序和内容；首页当前展示最新 3 篇。
7. 在 `feed.xml` 和 `sitemap.xml` 中各加一条；把 `feed.xml` 顶部的 `lastBuildDate` 更新为当天。

归档页底部的文章数量、筛选项数量是静态写好的（当前是 4 篇），新增文章时一并更新即可。

### 4. 换背景图

用新的横图覆盖 [`assets/images/background.jpg`](assets/images/background.jpg) 即可，不需要改 CSS。背景在 [`assets/css/site.css`](assets/css/site.css) 的 `.site-backdrop` 中选择，居中并 `cover` 铺满视口；在 `@media (max-width: 900px)` 和 `(max-width: 820px)` 中，各页面主视觉会改成更深的渐变以保证手机上的文字可读性。如果新图更亮或更暗，可调整 `.hero::before`、`.page-hero::before`、`.post-hero::before` 里的黑色渐变透明度。

### 5. 改社交分享卡片

[`assets/images/og-cover.jpg`](assets/images/og-cover.jpg) 是 1200 × 630 的分享封面，被所有页面的 `og:image` / `twitter:image` 引用。换图时建议保持这个比例。

### 6. 改头像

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
| `assets/css/fonts.css` | 自托管字体的 `@font-face` 声明 |
| `assets/js/main.js` | 移动端菜单、滚动出现动画、阅读进度、归档筛选、复制链接 |
| `assets/fonts/` | 字体子集（WOFF2）及 SIL OFL 许可文本 |
| `assets/images/background.jpg` | 用户提供的原始背景图 |
| `assets/images/favicon.svg` | 站点图标 |
| `assets/images/og-cover.jpg` | 社交分享封面 |

## 说明

站内的 4 篇文章和关于页里的自我介绍是为搭建博客准备的示例内容，用来展示版式；你可以直接在对应 HTML 文件里把它们替换成自己的真实文字。
