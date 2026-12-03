# 米喽数字员工官网

> 状态：**内测中 · GitHub Pages 已配置**（本地可运行；Actions 发布）
> 路径：`/Users/ricead/Documents/Code/web`
> 域名：`https://milou.riceknow.com/`（DNS 已指向 GitHub Pages）
> 产品：数字员工工作台 v0.3.1（de-workbench，内测预发布）
> 品牌代号：米喽数字员工（正式英文名待定）
> 商业形态：**开源版 + 专业版订阅**；内测期 6 折，官网不公开具体金额

独立于 de-workbench 产品仓的官网项目。产品仓只作为事实、版本与截图来源，不在这里改产品代码。

## 快速开始

首次：

```bash
cd /Users/ricead/Documents/Code/web
bash scripts/bootstrap.sh   # 下载 Hugo 0.171.0 + Dart Sass 到 .tools，npm install
npm run dev                 # http://localhost:1313
```

已有 `.tools`：

```bash
npm run dev
npm run build               # 输出 public/
```

要求：

- Hugo **0.171.0**（`.tools/hugo` 或 PATH 中的 `hugo`）；
- Dart Sass（`.tools/dart-sass` 或 PATH 中的 `sass`）；
- Node.js ≥ 22（仅本地脚本/工具，Hugo 本身不依赖 Node）。

> `.tools/`、`public/`、`node_modules/` 已在 `.gitignore` 中，不提交构建产物和二进制。

## 现在有什么

- **13 个页面组**：首页、产品总览、对话与执行、团队版、员工技能、版本与订阅、安装与部署、安全与边界、文档（10 篇）、更新日志、关于、申请内测、法务；
- **内测口径**：全站「内测中」、CTA「申请内测」、价格「待定」；
- **版本页**：开源版 vs 专业版订阅，功能分层未定处写「以发布说明为准」；
- **文档**：10 篇可读文档，带侧栏/TOC/上下一篇；
- **搜索**：静态关键词过滤（`/search/`），后续可接 Pagefind；
- **转化**：内测申请表（金数据嵌入，后台查看提交）、邮箱联系；
- **SEO**：title/description/canonical/OG/JSON-LD/sitemap/robots；
- **响应式**：桌面/平板/手机，移动导航与文档目录可展开。

## 目录

```text
web/
├── config/_default/        Hugo 配置、菜单、语言
├── content/                页面与文档（Markdown）
├── data/                   功能、角色、技能、FAQ、版本、页脚
├── layouts/                自研主题模板、partials、shortcodes
├── assets/scss/            Token、布局、组件、页面、文档样式
├── assets/js/              导航、复制、搜索过滤
├── assets/images/shots/    产品截图（当前为演示/mock）
├── static/                 favicon、OG 图、_headers/_redirects
├── .github/workflows/      GitHub Pages 部署
├── scripts/                hugo 包装、bootstrap
├── docs/                   计划、内容规划、产品资料包
├── package.json            站点脚本
└── README.md
```

## 内容与事实

- 产品事实：[docs/product/PRODUCT-FACTS.md](docs/product/PRODUCT-FACTS.md)
- 版本与开源策略：[docs/product/EDITIONS.md](docs/product/EDITIONS.md)
- 定价调研：[docs/product/PRICING-RESEARCH.md](docs/product/PRICING-RESEARCH.md)
- 内测计划：[docs/product/BETA.md](docs/product/BETA.md)
- 事实来源索引：[docs/product/SOURCE-MAP.md](docs/product/SOURCE-MAP.md)
- 技术计划：[docs/PLAN.md](docs/PLAN.md)
- 内容规划：[docs/CONTENT-PLAN.md](docs/CONTENT-PLAN.md)

## 关键约束

- **开源版可写，但不能写「已开源」**：许可证已定 Apache-2.0；公开仓库 + LICENSE + 第三方声明就绪前，只写「开源版（内测）」；
- **价格口径**：不写具体金额；专业版价格待公布，内测期加入享 6 折；
- **数据边界两层**：工作数据留在本机/客户服务器；推理数据发给客户配置的模型服务；
- **平台如实**：Windows 10/11 为主力；macOS/Linux 可源码运行，安装包状态以发布说明为准；
- **IM 渠道如实**：支持 6 个渠道的配置与授权，真实企业账号闭环按平台与文档；
- **主 CTA**：申请内测；次 CTA：看它怎么干活 / 看安装文档；
- **不做**：公开报价页（版本页要做）、博客、英文站、在线试用、虚构客户案例。

## 已知待办

- [ ] 暂时使用现有演示截图（mock），后续用真实底座重拍并脱敏；
- [x] 联系表单已接金数据（iframe 嵌入，提交在平台后台查看）；
- [ ] 企微活码已移除（暂不放）；公司主体、ICP/公安备案暂不展示，由负责人后续处理；
- [ ] 专业版分层待定；开源版许可证已定 Apache-2.0，公开仓库与 LICENSE 待发布；
- [ ] 价格调研未开始（内测 6 折已定）；
- [ ] GitHub Pages 发布待推仓（工作流已就绪）；`milou.riceknow.com` 未解析；
- [ ] Pagefind 文档搜索、Lighthouse/a11y 自动化待接。

## 部署（GitHub Pages）

站点通过 GitHub Actions 构建并发布到 GitHub Pages，工作流见 [.github/workflows/deploy.yml](.github/workflows/deploy.yml)。

**首次发布：**

1. 在 GitHub 新建仓库（**公开仓库**，免费版 Pages 只支持公开仓库）；
2. 关联并推送：

   ```bash
   git remote add origin https://github.com/<用户名>/<仓库名>.git
   git push -u origin main
   ```

3. 仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**；
4. 推送后 Actions 自动构建，完成后访问 `https://<用户名>.github.io/<仓库名>/`。

若仓库名是 `<用户名>.github.io`，则访问 `https://<用户名>.github.io/`。

**要点：**

- `baseURL` 由 `actions/configure-pages` 自动注入，项目站子路径（`/仓库名/`）无需手改配置；本地 `npm run build` 仍用 `config/_default/hugo.toml` 里的默认域名；
- 工作流固定 Hugo `0.171.0` + Dart Sass `1.108.2`（官方独立包，不走 npm）；版本变动时同步修改 `deploy.yml`；
- 生成式 `robots.txt` 会跟随部署地址输出正确的 Sitemap；
- GitHub Pages 不支持 `_redirects` / `_headers`（Netlify 专用），文档分组路径（如 `/docs/install/`）没有落地页会 404，站内链接均指向具体文章，不受影响；
- 自定义域名（`milou.riceknow.com`）在 **Settings → Pages** 里配置；用 Actions 发布时仓库里的 `CNAME` 文件会被忽略、也不需要，DNS 用 CNAME 指向 `<用户名>.github.io` 即可；

**排错：**

- **页面显示的是 README 内容**：Pages 的 Source 仍是「Deploy from a branch」（Jekyll 把 README 当首页）。改成 **Settings → Pages → Source → GitHub Actions**，再重跑工作流。
- **构建报 `TOCSS-DART ... executing "sass"`**：Dart Sass 没装好或不可执行。工作流已改为下载官方独立包，并在构建前用 `sass --version` 校验。

## 与产品仓的关系

- 产品事实：`../de-workbench/README.md`、`../de-workbench/docs/COMMERCIAL.md`、`../de-workbench/docs/INSTALLER.md`、`../de-workbench/docs/VERIFICATION.md`；
- 版本同步：产品发版时更新 `data/product.yaml` 与内容里的版本号；
- 截图：从产品演示环境抓取，不复制产品 `data/` 或测试数据；
- 不在这个目录里改产品后端或前端代码。

## 变更规则

- 文案/结构改动走 PR；PR 描述写「依据」；
- 涉及数字、「支持」、数据边界的改动，必须由产品负责人确认；
- 上线前 3 天内容冻结，只修 P0；
- 决策记录回写 `docs/PLAN.md` §11。
