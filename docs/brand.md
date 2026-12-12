# 品牌视觉与组织资产套件（Brand & Organization Asset Kit）

**Scaloptic** 由 `Scale`（尺度、规模演进、刻度）与 `Optic`（透镜、光学观测、清晰视野）合成。整套视觉资产围绕**“用长期尺度的透镜看清 AI，分清薄冰与厚土”**构建：用经得起时间检验的几何比例、光学折射隐喻与精密刻度语言，替代浮夸喧嚣的 AI 视觉套路。

---

## 1. 组织头像（Organization & Community Avatars）

正方形全出血画布设计，预留约 18% 安全边距，无论是 GitHub 组织主页的圆角矩形裁切，还是微信群 / 飞书群 / X / Discord 的纯圆形裁切都能完整保留外圈刻度与透镜中心。

<div class="brand-showcase-grid">
  <div class="brand-card">
    <div class="brand-card-preview is-dark">
      <img src="/brand/avatar-dark-512.png" alt="Scaloptic 深色主力头像" style="width:160px;height:160px;border-radius:20px;" />
    </div>
    <div class="brand-card-meta">
      <strong>深色主力版（推荐）</strong><br/>
      适用：GitHub Organization 头像、微信群 / 飞书群头像、X / Discord<br/>
      <a href="/scaloptic/brand/avatar-dark-1024.png" target="_blank">PNG 1024×1024</a> ·
      <a href="/scaloptic/brand/avatar-dark-512.png" target="_blank">PNG 512×512</a> ·
      <a href="/scaloptic/brand/avatar-dark.svg" target="_blank">SVG 矢量母版</a>
    </div>
  </div>
  <div class="brand-card">
    <div class="brand-card-preview is-light">
      <img src="/brand/avatar-light-1024.png" alt="Scaloptic 浅色头像" style="width:160px;height:160px;border-radius:20px;border:1px solid #e2e8f0;" />
    </div>
    <div class="brand-card-meta">
      <strong>浅色极简版（备选）</strong><br/>
      适用：浅色背景白皮书、打印贴纸、浅色主题头像<br/>
      <a href="/scaloptic/brand/avatar-light-1024.png" target="_blank">PNG 1024×1024</a> ·
      <a href="/scaloptic/brand/avatar-light.svg" target="_blank">SVG 矢量母版</a>
    </div>
  </div>
</div>

---

## 2. 品牌主标与横版字标（Marks & Wordmarks）

<div class="brand-showcase-grid">
  <div class="brand-card">
    <div class="brand-card-preview is-dark">
      <img src="/brand/wordmark-dark.png" alt="Scaloptic 深色横版字标" style="width:100%;max-width:440px;height:auto;" />
    </div>
    <div class="brand-card-meta">
      <strong>深色横版字标（Wordmark Dark）</strong><br/>
      <a href="/scaloptic/brand/wordmark-dark.png" target="_blank">PNG 980×240</a> ·
      <a href="/scaloptic/brand/wordmark-dark.svg" target="_blank">SVG</a> ·
      <a href="/scaloptic/brand/mark-dark.svg" target="_blank">纯透明主标 SVG</a>
    </div>
  </div>
  <div class="brand-card">
    <div class="brand-card-preview is-light">
      <img src="/brand/wordmark-light.png" alt="Scaloptic 浅色横版字标" style="width:100%;max-width:440px;height:auto;" />
    </div>
    <div class="brand-card-meta">
      <strong>浅色横版字标（Wordmark Light）</strong><br/>
      <a href="/scaloptic/brand/wordmark-light.png" target="_blank">PNG 980×240</a> ·
      <a href="/scaloptic/brand/wordmark-light.svg" target="_blank">SVG</a> ·
      <a href="/scaloptic/brand/mark-light.svg" target="_blank">纯透明主标 SVG</a>
    </div>
  </div>
</div>

---

## 3. GitHub 仓库与社交分享卡片（Social Previews & Banners）

### 仓库 Social Preview & Open Graph 卡片

- **GitHub 仓库 Social Preview**（`1280×640`，上传至 GitHub 仓库 `Settings -> General -> Social preview`）：<a href="/scaloptic/brand/github-social-preview.png" target="_blank">`github-social-preview.png`</a>
- **站点 Open Graph / 微信 / 飞书分享缩略图**（`1200×630`，已内置于全站 `<meta property="og:image">`）：<a href="/scaloptic/og-image.png" target="_blank">`og-image.png`</a>

![Scaloptic GitHub Social Preview](/brand/github-social-preview.png)

### README 自适应双色横幅（Light / Dark）

已接入仓库根目录 `README.md`，会根据访问者 GitHub 外观自动切换深浅版本：

![Scaloptic README Dark Banner](/brand/readme-banner-dark.png)

![Scaloptic README Light Banner](/brand/readme-banner-light.png)

---

## 4. 对外招募分享卡与 GitHub 组织主页模板

- **竖版对外招募卡片**（`1200×1500`，适合朋友圈 / 即刻 / X / 小红书 / 群内迎新）：<a href="/scaloptic/brand/recruitment-card.png" target="_blank">下载 `recruitment-card.png`</a>
- **GitHub Organization Profile README 模板**：在 GitHub 组织下新建名为 `.github` 的公开仓库，将仓库中的 [`public/brand/github-org-profile-README.md`](https://github.com/scaloptic/scaloptic/blob/main/public/brand/github-org-profile-README.md) 复制为 `profile/README.md`，即可点亮 `https://github.com/scaloptic` 组织主页（或直接点右上角复制下方源码）：

<details>
<summary>展开查看 / 一键复制 GitHub Organization Profile README 源码</summary>

```markdown
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/scaloptic/scaloptic/main/public/brand/readme-banner-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/scaloptic/scaloptic/main/public/brand/readme-banner-light.png">
    <img alt="Scaloptic — Seeing AI clearly at scale" src="https://raw.githubusercontent.com/scaloptic/scaloptic/main/public/brand/readme-banner-dark.png" width="100%">
  </picture>
</p>

## 关于 Scaloptic

> **Seeing AI clearly at scale — through real evals, field engineering, and useful craft.**  
> 用长期尺度的透镜看清 AI：探索真实边界 · 啃下场景落地 · 做出有用的东西。

外面关于 AI 的声音已经够吵了。我们想建一个安静一点、认真一点的地方——少在马上会作废的技巧上“薄冰雕花”，多在模型越强越值钱的“厚土”里扎根：摸清模型的原生能力边界、搭建评测与验证器（Verifier）、啃下真实场景的工程摩擦力，并造出真正帮到人的工具。

---

## 核心内容与仓库入口

- 📖 **[0 号宣言（MANIFESTO.md）](https://github.com/scaloptic/scaloptic/blob/main/MANIFESTO.md)** —— 社群核心共识、招募标准与四条小约定
- 🧪 **[探索 · `evals/`](https://github.com/scaloptic/scaloptic/tree/main/templates/eval-case.md)** —— 一手模型边界实测、翻车样本与可复现用例
- 🛠️ **[落地 · `field-notes/`](https://github.com/scaloptic/scaloptic/tree/main/templates/field-note.md)** —— 工程架构、延迟与成本账、脱敏踩坑复盘
- 🧰 **[应用 · `showcase/`](https://github.com/scaloptic/scaloptic/tree/main/templates/showcase-card.md)** —— 成员亲手做的可运行小工具与 MVP

---

## 如何加入我们

不限头衔，也不要求会用 Git——只要你最近真的**亲手拿 AI 试过、造过，或者在落地时踩过坑**：

- 🌐 **在线阅读站**：<https://scaloptic.github.io/scaloptic/>
- 💬 **参与讨论 / 自我介绍**：[GitHub Discussions](https://github.com/scaloptic/scaloptic/discussions)
- 📝 **选题征集 / 纯文字投稿**：[GitHub Issues](https://github.com/scaloptic/scaloptic/issues/new/choose)
- 🤝 **贡献指南**：[CONTRIBUTING.md](https://github.com/scaloptic/scaloptic/blob/main/CONTRIBUTING.md)
```

</details>

<p align="center">
  <img src="/brand/recruitment-card.png" alt="Scaloptic 0号宣言与冷启动招募卡" style="max-width:420px;width:100%;border-radius:16px;border:1px solid var(--vp-c-divider);" />
</p>

---

## 5. 站点图标与设计规范速查

### 站点 Icon 套件（位于 `public/`）

| 文件 | 尺寸 / 用途 |
| :--- | :--- |
| `public/favicon.svg` | 矢量浏览器标签图标（深色圆角徽章 + 光学折射 S 标） |
| `public/favicon-32x32.png` | `32×32` PNG 兜底标签图标 |
| `public/apple-touch-icon.png` | `180×180` iOS / Safari 桌面快捷图标 |
| `public/icon-192.png` / `public/icon-512.png` | Web App Manifest（`public/site.webmanifest`）桌面图标 |
| `public/logo-light.svg` / `public/logo-dark.svg` | VitePress 顶部导航栏深浅自适应透明标志 |
| `public/hero-light.svg` / `public/hero-dark.svg` | 首页 Hero 区域“长期尺度透镜与薄冰厚土分层”矢量主视觉 |

### 核心色板（Color Tokens）

| 用途 | 浅色模式 (Light) | 深色模式 (Dark) |
| :--- | :--- | :--- |
| **主品牌色（Brand Primary）** | `#0F766E` / `#0D9488` | `#2DD4BF` / `#5EEAD4` |
| **光学青蓝点缀（Optic Sky）** | `#0284C7` | `#38BDF8` |
| **画布底色（Obsidian Slate）** | `#F8FAFC` / `#FFFFFF` | `#070C18` / `#0F172A` |
