# 米喽数字员工官网

> 状态：**内测中 · Hugo 内测站已初始化**（本地可运行；未部署）
> 路径：`/Users/ricead/Documents/Code/web`
> 域名：`https://milou.riceknow.com/`（DNS 尚未解析）
> 产品：数字员工工作台 v3.1（de-workbench）
> 品牌代号：米喽数字员工（正式英文名待定）
> 商业形态：**开源版 + 专业版订阅**；价格待市场调研，官网不公开报价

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
- Node.js ≥ 20（仅脚本/工具，Hugo 本身不依赖 Node）。

> `.tools/`、`public/`、`node_modules/` 已在 `.gitignore` 中，不提交构建产物和二进制。

## 现在有什么

- **13 个页面组**：首页、产品总览、对话与执行、团队版、员工技能、版本与订阅、安装与部署、安全与边界、文档（10 篇）、更新日志、关于、申请内测、法务；
- **内测口径**：全站「内测中」、CTA「申请内测」、价格「待定」；
- **版本页**：开源版 vs 专业版订阅，功能分层未定处写「以发布说明为准」；
- **文档**：10 篇可读文档，带侧栏/TOC/上下一篇；
- **搜索**：静态关键词过滤（`/search/`），后续可接 Pagefind；
- **转化**：内测申请表（当前 mailto 回退，接口待接）、企微活码占位；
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
├── assets/js/              导航、复制、表单回退、搜索过滤
├── assets/images/shots/    产品截图（当前为演示/mock）
├── static/                 favicon、OG、robots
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

- **开源版可写，但不能写「已开源」**：公开仓库 + LICENSE + 第三方声明就绪前，只写「开源版（内测）」；
- **不写具体价格/折扣**：专业版价格待调研；官网只写「价格待定/内测优先」；
- **数据边界两层**：工作数据留在本机/客户服务器；推理数据发给客户配置的模型服务；
- **平台如实**：Windows 10/11 为主力；macOS/Linux 可源码运行，安装包状态以发布说明为准；
- **IM 渠道如实**：支持 6 个渠道的配置与授权，真实企业账号闭环按平台与文档；
- **主 CTA**：申请内测；次 CTA：看它怎么干活 / 看安装文档；
- **不做**：公开报价页（版本页要做）、博客、英文站、在线试用、虚构客户案例。

## 已知待办

- [ ] 截图仍是 mock，需用真实底座重拍并脱敏；
- [ ] 联系表单目前是 mailto 回退，需接 `/api/lead`；
- [ ] 企微活码、公司主体、ICP/公安备案信息待填；
- [ ] 专业版分层、开源 LICENSE、公开仓库待定；
- [ ] 价格调研未开始；
- [ ] 生产部署与 DNS 未接（`milou.riceknow.com` 当前不解析）；
- [ ] Pagefind 文档搜索、Lighthouse/a11y 自动化待接。

## 部署（待接）

计划：预览 `milou-web.pages.dev`，生产境内 OSS + CDN（需确认 `riceknow.com` 备案）。当前未部署。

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
