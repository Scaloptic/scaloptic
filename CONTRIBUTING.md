# 参与贡献（Contributing to Scaloptic）

欢迎来到 **Scaloptic**。无论你习惯用 Git / PR 协作，还是只想在讨论区写一段真实踩坑经验，我们都欢迎——**不限头衔，也不要求会用 Git**。

动手前，建议先花 3 分钟读完 [0 号宣言（MANIFESTO.md）](MANIFESTO.md)，确保我们对“真话、可复现、分清薄冰与厚土”有基本共识。

---

## 两条参与路径

### 路径 A：熟悉 Git / GitHub（提 PR 或提 Issue）

1. **想找人一起测某个模型边界 / 抛一个问题**  
   前往 [Issues](https://github.com/scaloptic/scaloptic/issues/new/choose) 选择「评测选题征集（Eval Proposal）」。
2. **沉淀一手实测、工程复盘或自己做的工具**  
   - Fork 本仓库并创建分支；
   - 按内容类型参考对应模板，在对应目录下新增 Markdown 文件（文件名建议小写英文 + 短横线，如 `evals/2026-12-model-tool-use.md`）：
     - `evals/` → 参考 [`templates/eval-case.md`](templates/eval-case.md)
     - `field-notes/` → 参考 [`templates/field-note.md`](templates/field-note.md)
     - `showcase/` → 参考 [`templates/showcase-card.md`](templates/showcase-card.md)
   - 若新增文章包含可运行脚本或数据样本，可放在同目录的子文件夹（如 `evals/my-eval-name/`）并在文章中给出相对路径；
   - 提交 Pull Request 并对照 PR 模板完成自查。

### 路径 B：不熟悉 Git / PR（纯文字投稿）

完全不需要折腾命令行或 Git：

1. 直接到 [Issues](https://github.com/scaloptic/scaloptic/issues/new/choose) 选择「**文字投稿 / 脱敏归档**」，把你的实测过程、踩坑复盘或作品介绍贴进去；
2. 或者直接在 [GitHub Discussions](https://github.com/scaloptic/scaloptic/discussions) / 社群里发出；
3. 维护者会协助完成格式整理、隐私脱敏核对，并在征得你确认后归档进仓库并保留你的署名。

---

## 脱敏与隐私自查清单（必读）

本仓库**完全公开**。任何内容入库前请务必确认：

- [ ] 已隐去真实公司名、客户名称、未公开业务数据与真实报价/营收细节（可换算为比例、量级或区间）；
- [ ] 已清除 API Key、Token、Cookie、内网 IP / 内网域名、私人账号信息；
- [ ] 如内容来自团队或群内真实讨论，已取得原作者明确同意。

---

## 本地预览静态站（可选）

仓库内置 VitePress 在线阅读站配置。如果你在本地调整了目录或文章排版，可以通过以下命令预览并校验链接：

```bash
npm install
npm run docs:dev      # 本地热更新预览
npm run docs:build    # 构建校验（含死链检查）
```

> 新增到 `evals/`、`field-notes/`、`showcase/` 的 `.md` 文件会在构建时自动被站点的侧边栏收录，无需手动改配置文件。

---

## 贡献协议确认

向本仓库提交贡献即表示你同意你的贡献按本仓库的双协议发布（详见 [`LICENSE`](https://github.com/scaloptic/scaloptic/blob/main/LICENSE)）：

- 你提交的**代码、脚本与配置**适用 **Apache License 2.0**；
- 你提交的**文章、实测报告与图文内容**适用 **CC BY-NC 4.0**。
- 如果你在 `showcase/` 提交自己独立维护的外部项目介绍卡片，**外部项目本身继续适用你自己的协议**，不会被本仓库协议改变。
