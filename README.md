<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/readme-banner-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="public/brand/readme-banner-light.png">
    <img alt="Scaloptic — Seeing AI clearly at scale" src="public/brand/readme-banner-dark.png" width="100%">
  </picture>
</p>

# Scaloptic

> **Seeing AI clearly at scale — through real evals, field engineering, and useful craft.**  
> 用长期尺度的透镜看清 AI：探索真实边界 · 啃下场景落地 · 做出有用的东西。

这里是 **Scaloptic** 社群的公开实验本与避坑图书馆。我们不做链接搬运站，只沉淀经过一手验证的实测、脱敏后的落地复盘，以及真正帮到人的应用与小工具。

先读这份 👉 **[0 号宣言（MANIFESTO.md）](MANIFESTO.md)**

---

## 仓库结构

为避免空壳目录，各内容目录会随着第一篇真实文章/用例落库而自然生长：

| 路径 | 用途 | 对应模板 |
| :--- | :--- | :--- |
| [`MANIFESTO.md`](MANIFESTO.md) | 社群 0 号宣言（通过 Issue / PR 持续演进） | — |
| [`docs/`](docs/) | 社群运营文案与品牌套件（[群公告](docs/announcement.md) · [招募简介](docs/recruitment.md) · [品牌资产](docs/brand.md)） | — |
| [`public/brand/`](public/brand/) | 组织头像（1024px）、字标、Social Preview 与社群分享卡片 | — |
| `evals/` | **探索**：一手模型边界实测、翻车样本与可复现用例 | [`templates/eval-case.md`](templates/eval-case.md) |
| `field-notes/` | **落地**：工程架构、成本账、踩坑复盘与“何时不用 AI” | [`templates/field-note.md`](templates/field-note.md) |
| `showcase/` | **应用**：成员做的可运行小工具与 MVP（附坦诚局限） | [`templates/showcase-card.md`](templates/showcase-card.md) |

---

## 精选内容

<!-- 建议正式对外招募前，先由发起人填入 1–2 篇真实的一手实测或落地复盘 -->
*冷启动筹备中，首批实测与复盘即将落库。*

---

## 如何参与

我们欢迎所有真正动手试过、造过或踩过坑的人——**不限头衔，也不要求会用 Git**：

- **如果你熟悉 GitHub**：欢迎在 [Discussions](https://github.com/scaloptic/scaloptic/discussions) 里发帖碰撞，或参考 `templates/` 与 [贡献指南](CONTRIBUTING.md) 直接提 PR 沉淀到对应目录；想找大家一起测某个模型边界，也可以在 [Issues](https://github.com/scaloptic/scaloptic/issues/new/choose) 丢一个选题。
- **如果你不熟悉 Git / PR**：完全没关系，直接在 [Discussions](https://github.com/scaloptic/scaloptic/discussions)、[文字投稿表单](https://github.com/scaloptic/scaloptic/issues/new/choose) 或群里发文字即可。经你同意并完成脱敏后，由维护者帮你整理归档并署名。

> **关于脱敏与隐私**：本仓库完全公开。群内交流默认不外传；任何涉及具体公司、业务或成本数据的经验进入本仓库前，必须经原作者同意并做好脱敏。

---

## 加入 Scaloptic

目前处于 0 → 1 冷启动阶段。如果你读完 [0 号宣言](MANIFESTO.md) 有共鸣，欢迎带一句**你最近在亲手折腾的 AI 事情**联系我们：

- 入口：前往 [GitHub Discussions](https://github.com/scaloptic/scaloptic/discussions) 自我介绍并聊聊你在折腾的事，或通过 [Issues](https://github.com/scaloptic/scaloptic/issues/new/choose) 提交评测选题与投稿
- 在线阅读站：<https://scaloptic.github.io/scaloptic/>

---

## 协议说明

- **代码、评测脚本与站点源码**：采用 **Apache License 2.0**（见 [`LICENSE-CODE`](LICENSE-CODE)）。
- **宣言、文章、实测报告与复盘文档**：采用 **CC BY-NC 4.0**（署名-非商业性使用 4.0 国际，见 [`LICENSE-CONTENT`](LICENSE-CONTENT)）。
- **外部作品边界**：`showcase/` 中成员卡片里仅作外链引用的独立开源或商业项目，沿用各自项目自身的协议，不受本仓库协议约束。详见 [`LICENSE`](LICENSE)。
