# 米喽数字员工官网开发计划（Hugo）

> 版本：v1.3 · 2026-12-03
> 版本记录：v1.0 初版；v1.1 独立目录 + 域名；v1.2 内测 + 开源版/专业版 + 版本页 + 定价调研；v1.3 Hugo 内测站初始化
> 状态：**内测中**；Hugo 内测站已初始化（`npm run build` 通过，本地可运行，未部署）
> 项目路径：`/Users/ricead/Documents/Code/web`（独立项目，不在 de-workbench 仓库内）
> 正式域名：`https://milou.riceknow.com/`（DNS 尚未解析，待接入）
> 适用产品：数字员工工作台 v3.1（de-workbench）
> 商业形态：**开源版 + 专业版订阅**；价格待市场调研，官网不公开报价
> 技术约束：Hugo 静态站、自有品牌主题、不引入前端框架
> 计划节奏：4 周开发 + 1 周缓冲，目标 2026-12-30 内测官网上线；公开正式上线另定
>
> 依据：[README](../../de-workbench/README.md) · [COMMERCIAL](../../de-workbench/docs/COMMERCIAL.md) · [INSTALLER](../../de-workbench/docs/INSTALLER.md) · [VERIFICATION](../../de-workbench/docs/VERIFICATION.md) · [品牌预热海报](../../de-workbench/output/poster/米喽数字员工-预热海报.png)
> 内容细则：[CONTENT-PLAN.md](CONTENT-PLAN.md)
> 产品资料：[PRODUCT-FACTS](product/PRODUCT-FACTS.md) · [EDITIONS](product/EDITIONS.md) · [PRICING-RESEARCH](product/PRICING-RESEARCH.md) · [BETA](product/BETA.md) · [SOURCE-MAP](product/SOURCE-MAP.md)

---

## 0. 一页结论

| 项 | 结论 |
|---|---|
| 项目形态 | 独立目录 `/Users/ricead/Documents/Code/web`（计划单独 `git init`）；不在 de-workbench 仓库内，产品仓只作为事实与素材来源 |
| 品牌代号 | **米喽数字员工**（正式英文名待定；域名使用 `milou`，海报上的 `MILO` 后续统一） |
| 官网定位 | 内测阶段的「可信交付说明 + 内测申请入口」：讲清楚数字员工能干什么、装在哪、边界在哪、怎么加入内测 |
| 商业形态 | **开源版（自行部署）+ 专业版订阅**；价格先调研市场，不在官网公开报价 |
| 首发范围 | 13 个页面组（含 10 篇文档、1 个版本页）+ 3 个系统页；**不做**公开报价页、博客、英文站、在线试用 |
| 技术方案 | Hugo 0.171.0 extended + 自研主题 + SCSS + 原生 JS + Pagefind 搜索 + Umami 统计 |
| 域名与部署 | `https://milou.riceknow.com/`；预览用 Cloudflare Pages，生产优先境内 OSS + CDN；`riceknow.com` 备案与接入方式待确认 |
| 工期 | 约 31–33 人日；1 名前端 0.8 FTE + 设计/文案各 0.3 FTE，5 周；单人全栈 8–10 周 |
| 最大风险 | 开源许可证/仓库未就绪、专业版分层未定、价格调研未完成、备案/素材 |
| 需要拍板 | 开源许可证与仓库、专业版分层、定价研究、内测 CTA/容量、备案、素材、英文名（见 §11） |

**三个判断**

1. **官网第一任务是「可信」，第二才是「好看」。** 这个产品是私有化部署、要改本机、要接模型，客户决策比买 SaaS 重；官网要把「装在哪、数据去哪、失败怎么办」讲在明面上。
2. **首发不做大而全，做「可验证的闭环」。** 首页只回答五个问题：是什么、给谁、怎么干活、装在哪、怎么开始。公开报价、博客、案例、英文站都放到 P1/P2。
3. **文档是官网的一部分，不是附属品。** 安装与配置决定客户能不能用起来；文档页要跟营销页同一套设计与导航，不做「另一个站」。

**本计划不包含**

- 产品后端功能改动（唯一例外是可选的自建留资接口 `/api/lead`）；
- 产品 UI 改版、新功能开发；
- 投放代运营、长期 SEO 内容代写；
- 多语言翻译（只做 i18n 预留）；
- 在线试用环境（产品需要本机安装与模型 Key，首发不做假 Demo）；
- 订阅计费、支付、License 发放系统（官网只做版本说明与内测申请；交易后台另行立项）；
- 开源许可证选择与代码仓库发布（另行立项，但官网写「开源版」前必须完成）。

**关键假设**

- 品牌代号暂用「米喽数字员工」，产品名「米喽数字员工工作台」；公司主体与英文名待定。
- 域名已定为 `milou.riceknow.com`，但 DNS 尚未解析；`riceknow.com` 的备案主体、接入商与子域接入方式需确认。
- 产品版本以 v3.1 为准；对外事实以 README、COMMERCIAL、INSTALLER、VERIFICATION 为准。
- 当前截图是 1440×960 的 mock 环境截图，官网需要重拍真实底座 + 演示数据截图。
- 当前处于内测：只开放申请，不公开下载；主 CTA「申请内测」，次 CTA「看它怎么干活 / 读安装文档」。
- 开源版 + 专业版订阅是既定商业形态；但开源许可证、公开仓库、专业版功能分层尚未落地。
- 专业版价格先做市场调研，官网在调研完成前不公开报价，只写「价格待定 / 内测优先」。
- 法务可对隐私政策、服务条款、广告法用语做一次审核。

---

## 1. 项目理解

### 1.1 产品是什么

一句话：

> **米喽数字员工工作台，是装在自己电脑或服务器上的 AI 工作台：把 Hermes 底座变成有岗位、有审批、有看板的数字员工。能对话、能执行，敏感操作先停下来问你，干完活走审批、留痕、可验收。**

三个关键词：

- **自己的机器**：工作台与底座跑在客户电脑或客户自己的 Linux 服务器上，不是多租户 SaaS。
- **真的干活**：不是只会聊天；任务、工具调用、审批、工件、验收是一条闭环。
- **小公司视角**：老板看全局，主管看部门，员工看自己的活；组织、权限、看板、审批、客户台账都是为 1–50 人设计。

它**不是**：

- 不是 Hermes 的换皮或原生 Dashboard 的镜像；
- 不是通用桌面助手（划词、截屏、陪聊）；
- 不是大企业的 IAM / SSO / 多租户平台；
- 不是「接上就能全自动赚钱」的魔法。

### 1.2 目标客户与购买动机

| 画像 | 典型场景 | 最在意 | 官网要回答 |
|---|---|---|---|
| 一人公司 / OPC | 老板兼销售、交付、财务；用 AI 写方案、回客户、做报表 | 少雇人、别增加管理成本、数据别乱飞 | 一台电脑能不能跑？装完能替我干什么？ |
| 10–50 人小团队 | 老板、部门主管、员工三层；有任务看板/审批/客户台账 | 权限边界、审批留痕、员工各自有助理 | 能不能按部门分权？主管怎么验收？ |
| 有 IT / 数据要求的技术型客户 | 有 Linux 服务器、内网、模型 Key；不接受数据全上云 | 私有化、可运维、模型自选、失败可回滚 | 装在哪？走不走公网？升级失败怎么办？ |

购买动机排序（官网叙事按这个顺序）：

1. **少雇人 / 提效**：把重复活交给数字员工；
2. **可控**：数据、模型、服务器在自己手里；
3. **可管理**：有岗位、有审批、有验收，不是黑盒；
4. **可负担**：不用按 100–300 席买企业私有化。

### 1.3 可对外的差异化

- **私有化是默认形态，不是企业版附加项。** 单机、单机 + 自有云服务器、客户内网服务器三种交付形态。
- **业务闭环，而非单点能力。** 派活 → 执行 → 审批 → 验收 → 留痕；任务、看板、审批、CRM、知识库在同一工作台。
- **模型与运行时中立。** 任意 OpenAI 兼容网关；本机底座与远程 Linux 底座并存切换。
- **安装是可回滚的事务。** 检测 → 三选一 → 计划确认 → 快照 → 精确版本校验 → 健康检查 → 失败回滚。
- **开源版 + 专业版订阅。** 开源版自行部署；专业版面向需要团队协作与支持的用户。价格先调研市场，官网不公开报价。
- **诚实边界。** 把「工作数据在本地、推理数据发给模型厂商」「哪些平台已验收、哪些待验收」写清楚，反而更容易被信任。

### 1.4 对外口径：能说 / 不能说 / 要限定

这是官网最重要的一张表。所有文案在发布前逐条对照，产品负责人签字。

| 主题 | 可以说 | 不能说 / 不要暗示 | 备注 |
|---|---|---|---|
| 数据 | 工作数据（台账、审批、会话记录）留在本机或客户自己的服务器；推理数据发给客户配置的模型服务 | 「数据绝对不出机器」「100% 私有化」 | 接本地模型（Ollama/LM Studio）才可讲「全链路不出机器」，且要限定 |
| 部署 | 可装本机；可接客户自有 Linux 服务器；可装客户内网 | 「我们提供多租户 SaaS」「开箱即用的公网版」 | 当前架构是单工作区，托管多租户已取消 |
| 平台 | Windows 10/11 为主力支持（浏览器版 + Windows 桌面版）；macOS / Linux 可源码运行，安装包状态以发布说明为准 | 「全平台一键安装」「macOS/Linux 安装包已发布」 | 以 COMMERCIAL 的交付状态为准，发布前逐条核对 |
| IM 渠道 | 支持企业微信/飞书/钉钉/微信/QQ 等 6 个渠道的配置向导、凭据验证与授权 | 「无缝接入」「自动建应用」「真实群聊已全部验收」 | 真实企业账号闭环仍待验收；官网只讲配置能力，不承诺平台审核结果 |
| 技能 | 内置 24 个可执行技能模板、17 个岗位模板 | 「什么行业都能全自动」 | 技能是契约 + 模板，效果取决于模型与数据；不承诺效果 |
| 审批 | L2/L3 工具调用会暂停，等人批准后按参数哈希一次性恢复 | 「所有操作都安全」 | 审批是风险分级，不是零风险 |
| 审计 | 审计查询与导出、成本按部门分摊 | 「满足等保/审计合规」 | 目标留存 6 个月，未做合规认证，不要暗示认证 |
| 阶段 | **内测中**；申请制，功能与价格可能调整 | 「正式版」「全面可用」「无限制注册」 | 内测名额与支持能力要写清楚；不承诺具体上线日期 |
| 开源版 | 开源版可自行部署；仓库、许可证与代码开放状态以发布说明为准 | 「已开源」「本产品完全开源」 | 当前仓库没有 LICENSE；公开仓库 + OSI 许可证 + 第三方声明齐备后，才能写「已开源」 |
| 专业版 | 专业版订阅，面向需要团队协作与支持的用户；功能分层以发布说明为准 | 「专业版=全部功能」「永久授权」 | 专业版功能边界未定，先不写具体包含项；价格待调研 |
| 价格 | 内测期不公开报价；专业版价格先做市场调研，内测用户优先 | 「永久免费」「软件 ¥0」「限时 X 折」 | 首发不做公开报价页；只做版本对比 + 价格待定；不编造数字 |
| 案例 | 场景方案、能力实测、安装实测 | 虚构客户 Logo、虚构证言、虚构「某公司节省 80% 工时」 | 目前没有可公开客户案例；宁可不放，也不要假 |
| 对比 | 讲自己的取舍与边界 | 点名竞品贬低、「唯一」「第一」「最好」 | 广告法风险；对比页放 P1，且需法务审核 |
| Hermes | 「基于 Hermes 底座」「兼容 Hermes API Server」 | 暗示 Hermes 官方背书、把 Hermes 原生界面当交付物 | MIT 许可需要保留版权声明；加第三方许可页 |

> **四个硬阻塞**：开源许可证与公开仓库、专业版功能分层、专业版价格调研、公司主体/隐私政策。许可证/分层/定价不解决，官网可以内测，但不能公开卖专业版；公司主体/隐私政策不解决，不能正式对外收款。

---

## 2. 官网目标与衡量

### 2.1 业务目标

1. **理解**：30 秒内让目标客户说出「这是装在自己机器上的数字员工工作台」。
2. **信任**：3 分钟内看到真实界面、安装事务、审批与数据边界，而不是一堆形容词。
3. **行动**：申请内测、加企微、读安装文档，三者有一个发生。
4. **支持**：文档能独立解决 80% 的安装/配置问题，减少售前重复答疑。
5. **搜索**：6 个月内拿到「数字员工 / 私有化 AI 员工 / 小微企业 AI 工作台」相关长尾词的自然流量。
6. **版本教育**：1 分钟内让访客知道「开源版可自行部署，专业版订阅，价格待定」。

### 2.2 用户任务（按访问深度）

| 深度 | 用户问题 | 官网承接 |
|---|---|---|
| 30 秒 | 这是什么？跟我有关吗？ | 首页 Hero + 三张痛点卡 + 产品截图 |
| 3 分钟 | 它真能干活吗？怎么证明？ | 闭环四步、真实截图、24 技能/17 模板、审批与回滚说明 |
| 10 分钟 | 装在哪？数据去哪？失败怎么办？ | 安装页、安全页、文档、FAQ |
| 30 分钟 | 我这种情况能不能用？ | 场景页（P1）、文档、申请内测 |

### 2.3 KPI

首发先量基线，30 天后再定更细的目标。建议首版目标：

| 指标 | 目标 | 口径 |
|---|---|---|
| 内测申请 | 上线 90 天 ≥ 100 条 | 去重、有效联系方式；按内测容量筛选 |
| 访问 → 内测申请 | ≥ 3% | Umami 事件 / 独立访客 |
| 文档 → 内测申请 | ≥ 5% | 文档页 CTA 点击 |
| 内测激活 | 首批 ≥ 20 个可用环境 | 完成安装并跑通第一句话 |
| 专业版意向 | 内测用户中 ≥ 20% 愿意付费 | 访谈 + 问卷，非官网口径 |
| 自然搜索收录 | 上线 30 天 ≥ 20 页 | 百度/Google/Bing |
| 自然搜索访问 | 上线 90 天 ≥ 500/月 | 搜索渠道 session |
| 移动端 Lighthouse | Performance ≥ 95，A11y/SEO/Best Practices = 100 | 生产页，移动配置 |
| Core Web Vitals | LCP < 2.0s，CLS < 0.05，INP < 200ms | 75 分位，移动 |
| 内容质量 | 0 断链、0 P0 可访问性问题、0 未经证实的对外数字 | 上线检查表 |

### 2.4 埋点与漏斗

工具：**Umami 自建**（无 Cookie、可自托管、数据在境内）。不用 Google Analytics（境内慢且需要同意横幅）。

漏斗：

```text
首页 → 产品页 / 版本页 → 安装/安全页 → 文档 → 申请内测/加微
```

事件：

| 事件 | 触发 | 用途 |
|---|---|---|
| `cta_beta_click` | 主 CTA「申请内测」 | 转化主指标 |
| `cta_editions_click` | 版本页 CTA | 版本偏好 |
| `cta_docs_click` | 次 CTA | 意图判断 |
| `beta_form_submit` | 内测申请表提交 | 留资核心 |
| `install_way_select` | 安装方式切换 | 客户形态偏好 |
| `copy_command` | 复制安装命令 | 上手意愿 |
| `download_click` | 下载按钮 | 发布就绪后启用 |
| `faq_open` | FAQ 展开 | 内容缺口 |
| `video_play` | 视频播放 | 素材效果 |
| `form_start` / `form_submit` | 表单 | 留资漏斗 |
| `wechat_open` | 企微二维码 | 私域转化 |
| `outbound_model_link` | 模型厂商外链 | 模型偏好 |

规范：事件名小写下划线；不把手机号/邮箱写进 URL；UTM 统一 `utm_source/medium/campaign/content`；表单隐藏字段记录来源页与 UTM。

---

## 3. 信息架构

### 3.1 站点地图

```text
/
├── product/                    产品总览
│   ├── chat/                   对话与执行
│   ├── team/                   团队版：组织、权限、看板、审批、CRM
│   └── skills/                 员工技能与岗位模板
├── editions/                   开源版 / 专业版订阅（价格待定）
├── install/                    安装与部署（三种形态 + 事务安装）
├── security/                   安全与数据边界
├── docs/                       文档中心
│   ├── getting-started/        快速开始
│   ├── install/                Windows / macOS-Linux / 离线 / 远程 Linux / 连接已有
│   ├── model/                  模型服务配置
│   ├── team/                   组织权限 / 任务审批
│   ├── employees/              数字员工 / 技能 / 模板
│   ├── operations/             备份升级 / 故障排查
│   └── security/               数据边界
├── changelog/                  更新日志（v3.1 / v3.0 / v2.0）
├── about/                      关于与原则
├── contact/                    申请内测（表单 + 邮箱）
├── legal/
│   ├── privacy/                隐私政策
│   ├── terms/                  服务条款
│   └── third-party/            Hermes / 字体 / 图标许可
├── search/                     站内搜索（noindex）
├── styleguide/                 内部样式指南（noindex，不上导航）
└── 404.html
```

P1（上线后 1–3 个月，按数据决定）：

```text
├── solutions/                  场景方案：一人公司 / 10–50 人团队 / 行业
├── pricing/                    专业版定价页（市场调研完成后再做）
├── insights/                   内容/博客（SEO 长尾）
├── compare/                    选型对比（法务审核后）
└── en/                         英文站（有海外需求再做）
```

### 3.2 导航

桌面主导航（最多 5 项 + 1 CTA）：

```text
产品 ▾   版本   安装部署   安全   文档                     [申请内测]
```

「产品」下拉：产品总览、对话与执行、团队版、员工技能。
「版本」直达 `/editions/`；「更新日志」「关于」放页脚，不占主导航。
移动端：全屏抽屉，手风琴展开「产品」，底部固定「申请内测」。

页脚四列：

- 产品：总览、对话与执行、团队版、员工技能、版本与订阅
- 开始：安装部署、快速开始、模型配置、常见问题
- 信任：安全与边界、隐私政策、第三方许可、更新日志
- 公司：关于、联系我们（加入我们等有页面后再加入口）
- 底栏：© 2026 米喽 · 内测版 v3.1 · 公司主体 · ICP 备案号 · 公安备案号（如适用）

### 3.3 P0 页面清单

| # | 路由 | 页面 | 主要任务 | 关键内容 | 主 CTA | 估算 |
|---|---|---|---|---|---|---|
| 1 | `/` | 首页 | 30 秒讲清楚 + 建立信任 | Hero（内测中）、痛点、闭环四步、能力矩阵、角色、部署、边界、数字、FAQ、CTA | 申请内测 | 3.0 |
| 2 | `/product/` | 产品总览 | 建立全局认知 | 一句话、三支柱、模块地图、适合/不适合谁 | 申请内测 | 1.0 |
| 3 | `/product/chat/` | 对话与执行 | 证明「真能干活」 | 流式、工具调用、审批暂停、停止、附件、会话 | 看文档 | 1.0 |
| 4 | `/product/team/` | 团队版 | 讲清角色与流程 | 三角色数据范围、任务流、审批、CRM、模块开关 | 申请内测 | 1.0 |
| 5 | `/product/skills/` | 员工技能 | 讲清「技能是契约」 | 24 技能表、17 模板、预算/审批/工件三条硬边界 | 申请内测 | 1.0 |
| 6 | `/editions/` | 版本与订阅 | 讲清开源版/专业版 | 两版对比、价格待定、内测权益、申请入口 | 申请内测 | 1.0 |
| 7 | `/install/` | 安装与部署 | 降低上手门槛 | 三种形态、事务安装、回滚、远程 Linux、离线包、模型配置 | 读安装文档 | 1.5 |
| 8 | `/security/` | 安全与数据边界 | 建立信任 | 数据流图、两层数据边界、密钥、审批、审计、已知边界 | 读隐私政策 | 1.0 |
| 9 | `/docs/` | 文档中心 + 10 篇 | 让客户自己装起来 | 快速开始、安装、模型、团队、技能、运维、安全 | 申请内测 | 4.0 |
| 10 | `/changelog/` | 更新日志 | 证明持续交付 | v3.1 / v3.0 / v2.0 亮点，链到文档 | 申请内测 | 0.5 |
| 11 | `/about/` | 关于 | 讲原则与团队 | 为什么做、三条原则、联系方式 | 申请内测 | 0.5 |
| 12 | `/contact/` | 申请内测 | 转化 | 表单、邮箱、常见问题 | 提交 | 0.5 |
| 13 | `/legal/*` | 隐私/条款/第三方 | 合规 | 隐私、条款、Hermes 与字体许可 | — | 0.5 |
| — | `/404.html`、`/search/`、`/styleguide/` | 系统页 | 体验与内部规范 | 友好 404、搜索、样式指南 | — | 1.0 |

> 估算单位：人日。P0 合计约 17.5 人日；加上设计系统、品牌资产、截图/OG、SEO/统计、QA、部署，总计约 33 人日。

### 3.4 首发不做

| 不做 | 原因 | 什么时候做 |
|---|---|---|
| 公开报价页 | 价格调研未完成；只做版本对比与「价格待定」 | 市场调研完成、专业版分层确认后，P1 |
| 博客/资讯 | 没有稳定内容产能，空栏目伤信任 | 上线后每月 2 篇，P1 |
| 英文站 | 目标客户在国内；翻译成本高 | 有海外询盘后，P2 |
| 在线试用 | 产品要本机安装 + 模型 Key，做假 Demo 会反噬 | 不做；用录屏 + 截图导览 |
| 客户案例/Logo 墙 | 没有可公开案例 | 有真实授权后，P1 |
| 竞品对比页 | 广告法 + 需要持续维护 | 法务审核后，P1 |
| 下载中心 | 公开安装包未就绪 | Electron 发布流水线就绪后，P1 |
| 专业版功能分层表 | 分层未定，写具体包含项会误导 | 分层确认后，P1 |
| 多语言 | 同上 | P2 |

### 3.5 三条典型访问路径

**路径 A：一人公司老板（搜索进来）**

```text
百度「小微企业 AI 员工」→ 首页 → 看闭环四步 → 看安装页「本机能不能跑」
→ 文档「Windows 安装」→ 申请内测
```

**路径 B：技术负责人（朋友推荐）**

```text
首页 → 安全与边界 → 安装与部署 → 文档「远程 Linux / 连接已有」
→ 复制命令 → 申请内测
```

**路径 C：团队主管（公众号文章）**

```text
产品/团队版 → 三角色表 → 任务与审批 → 申请内测
```

每条路径都要求：任意页面 2 次点击内能到「申请内测」或「安装文档」。

---

## 4. 内容策略

### 4.1 信息金字塔

**主张（一句）**

> 你的数字员工，今天上岗。

**三个支撑**

1. **真能干活**：对话 → 执行 → 审批 → 验收，一条闭环。
2. **真的归你**：装在自己的电脑或服务器；工作数据留在自己手里。
3. **真的能用**：三种安装方式、事务回滚、岗位模板、审批留痕。

**证据**

- 真实产品截图（不是概念图）；
- 安装事务与回滚说明；
- 24 个可执行技能、17 个岗位模板、6 个 IM 渠道；
- 三角色数据范围；
- 公开文档与更新日志；
- 明确的边界说明（比形容词更有说服力）。

### 4.2 首页逐屏

| 屏 | 目的 | 内容 | 素材 | CTA |
|---|---|---|---|---|
| 1. 导航 | 分流 | Logo、产品/版本/安装/安全/文档、内测中 | — | 申请内测 |
| 2. Hero | 30 秒讲清楚 | 内测徽标、H1、副标题、双 CTA、三条信任行、开源版/专业版一行、产品主视觉 | 真实首页截图 + 轨道光晕 | 申请内测 / 看它怎么干活 |
| 3. 痛点 | 共鸣 | 「AI 工具很多，能把活干完的很少」三张卡 | 图标 + 短文案 | — |
| 4. 闭环 | 证明 | 派活 → 执行 → 审批 → 验收，四步配截图 | 4 张真实截图 | 看完整闭环 |
| 5. 能力矩阵 | 展开 | 数字员工、任务看板、审批、组织权限、客户台账、技能 | 6 张卡 | 进入产品页 |
| 6. 角色 | 对号入座 | 老板看全局 / 主管看部门 / 员工看自己的活 | 角色表 + 工作台截图 | 申请内测 |
| 7. 部署 | 消除顾虑 | 本机 / 本机 + 自有云 / 内网服务器；三步安装 | 安装页截图 + 架构小图 | 读安装文档 |
| 8. 边界 | 建立信任 | 两层数据边界、审批、审计；「把边界写在明面上」 | 数据流小图 | 读安全页 |
| 9. 数字 | 具体感 | 24 技能、17 模板、6 渠道、3 种安装 | 大数字 + 注释 | — |
| 10. FAQ | 打消疑虑 | 8 个高频问题（含版本与价格） | 折叠 | — |
| 11. 收尾 | 转化 | 「先让它干一件真活」 | 深色 CTA 带 | 申请内测 / 加企微 |
| 12. 页脚 | 合规与分流 | 四列导航、备案、许可 | — | — |

**Hero 文案（建议稿）**

```text
眉标：内测中 · 为一人公司与小团队打造

H1：你的数字员工，今天上岗。

副标题：装在你自己的电脑或服务器上。能对话、能执行，
敏感操作先停下来问你；干完活走审批、留痕、可验收。

主 CTA：申请内测        次 CTA：看它怎么干活

信任行：Windows 10/11 · 可接自有 Linux 服务器 · 模型自选 · 支持离线安装
版本行：开源版（自行部署，发布后开放）· 专业版订阅（价格待定）· 内测中
```

**首屏禁区**：不放轮播、不放自动播放视频、不放需要 3 秒才懂的抽象 3D、不放「赋能/闭环/生态/重新定义」这类词。

### 4.3 核心页面大纲

**`/product/` 产品总览**

- 一句话与三支柱；
- 模块地图（工作台 / 对话 / 任务 / 审批 / 客户 / 组织 / 技能 / 设置）；
- 「适合谁 / 不适合谁」（诚实筛选，减少无效线索）；
- 版本入口：开源版 / 专业版订阅（价格待定）；
- 三条产品页入口。

**`/product/chat/` 对话与执行**

- 不是聊天玩具：流式输出、思考过程、工具开始/完成、耗时与用量；
- 敏感操作暂停：这一次 / 这个会话 / 以后都允许 / 拒绝；
- 长任务：提交、事件流、停止；
- 附件与会话：文本、图片、文档、搜索、分叉；
- 一张对话截图 + 一张审批截图；
- CTA：读文档「快速开始」。

**`/product/team/` 团队版**

- 三角色表（老板 / 主管 / 成员）与数据范围；
- 任务流：派活 → 接活 → 执行 → 提交验收 → 审批 → done/退回；
- 审批：付款/报销/请假/任务验收；
- 客户台账与模块开关；
- 边界：不是企业级 IAM；权限在后端强制，前端隐藏不是安全边界；
- CTA：申请内测。

**`/product/skills/` 员工技能**

- 技能不是提示词，是契约：输入/输出工件、工具、风险等级、预算、验收条件；
- 24 个技能按四类岗位（内勤/行政/财务/技术）分组；
- 17 个岗位模板；
- 三条硬边界：预算硬上限、L2/L3 审批、工件与证据；
- 已知边界：调度与断点续跑仍在完善，不把它包装成「完全自动」；
- CTA：申请内测。

**`/editions/` 版本与订阅**

- H1：「开源版，还是专业版？」
- 开源版：自行部署；代码开放与许可证状态以发布说明为准；适合有技术能力、想自己掌控环境的团队；
- 专业版：面向需要团队协作与支持的用户；具体功能分层以发布说明为准，价格待市场调研；
- 内测：两版都先申请内测；内测用户优先体验与反馈，不承诺折扣；
- 价格：内测期不公开报价；先放「价格待定」，不编造数字；
- 对比表：部署方式 / 支持 / 更新 / 团队能力 / 适用人群；未定的格子写「以发布说明为准」；
- CTA：申请内测 / 预约演示（专业版咨询）；分层与许可证细则见 [EDITIONS.md](product/EDITIONS.md)，定价研究见 [PRICING-RESEARCH.md](product/PRICING-RESEARCH.md)。

**`/install/` 安装与部署**

- 两种形态：浏览器访问工作台；Windows 桌面版（Electron，自动启动本地后端）；macOS/Linux 安装包待发布；
- 三条路径：在线安装（官方/镜像）、离线包、远程 Linux；
- 事务顺序：检测 → 计划确认 → 快照 → 暂存区安装 → 精确版本校验 → 健康检查 → 失败回滚；
- 系统要求：Node ≥ 20（源码运行）、Windows 运行时路径需为纯英文、磁盘/网络；
- 连接已有 Hermes；
- 模型配置：Base URL + 模型名 + Key，测试连通；
- 平台支持如实说明；
- CTA：读安装文档 / 申请内测。

**`/security/` 安全与数据边界**

- 数据流图：浏览器 → 本机控制平面 → 底座 → 模型服务；
- 两层边界：工作数据 vs 推理数据；
- 默认只听 `127.0.0.1`；API Key 不下发浏览器；日志脱敏；
- 审批与审计；
- 已知边界：内网版需自行配 HTTPS/防火墙，不要暴露公网；远程安装的前置条件、快照与回滚按文档执行；
- CTA：读隐私政策 / 申请内测。

**`/docs/` 文档中心（首发 10 篇）**

1. 快速开始：从 0 到第一句话
2. Windows 安装
3. macOS / Linux 源码运行
4. 离线包安装
5. 远程 Linux 安装与连接
6. 连接已有 Hermes
7. 模型服务配置
8. 团队版：组织、权限、审批
9. 数字员工与技能
10. 数据边界与故障排查

每篇结构：适用版本 → 前置条件 → 步骤 → 预期结果 → 常见错误 → 下一步。截图必须标注「演示数据」。

### 4.4 证据库与口径

| 对外表述 | 依据 | 公开级别 | 发布前动作 |
|---|---|---|---|
| 24 个可执行技能 | README §14、技能测试 | 可公开 | 发布前核对数量与分类 |
| 17 个岗位模板 | README §4.5 | 可公开 | 核对模板清单 |
| 6 个 IM 渠道 | README §7 | 可公开，需限定 | 加「真实企业账号接入以实际平台为准」 |
| 事务安装 / 失败回滚 | INSTALLER、VERIFICATION | 可公开 | 配安装页说明，不写内部编号 |
| Linux 约 27.5 秒安装 | README §5 实测 | 可公开，需脚注 | 注明日期、环境、网络，不承诺所有网络 |
| 84/84 E2E、786 单测 | VERIFICATION | **仅内部** | 不上官网，避免把测试当效果 |
| Windows 主力支持 | COMMERCIAL §2 | 可公开 | 明确 macOS/Linux 的交付状态 |
| 开源版（自行部署） | 商业决定；仓库/LICENSE 待落地 | **内测可用，发布待定** | 公开仓库 + OSI 许可证 + 第三方声明齐备后，才能写「已开源/代码已开放」 |
| 专业版订阅 | 商业决定；功能分层待定 | **内测可用，细节待定** | 只写「专业版订阅、功能以发布说明为准」；不写具体包含项 |
| 专业版价格 | 待市场调研 | **不公开报价** | 只写「价格待定 / 内测优先」；不编造数字、不写折扣 |
| 数据不出机器 | — | **禁止绝对表述** | 改成两层数据边界 |
| 7×24 在线 | — | 需限定 | 仅「自有服务器 + 远程底座」场景可讲 |
| 客户案例 / Logo | — | 无 | 不虚构；有授权再用 |
| 多租户 / SaaS | — | 不做 | 不暗示 |
| 企业级 SSO / 等保 | — | 不做 | 不暗示 |

> 结论：**官网只写真能拿出证据的事。** 一个「边界说明」模块，比十句「安全可靠」更能换来技术客户的信任。

### 4.5 文案规范

**语气**：克制、具体、像懂技术的朋友；不喊口号，不堆形容词。

**用词**

- 主词用「数字员工」；SEO 副标题可用「AI 员工」；少用「智能体」。
- Hermes 只在安装/技术页出现，第一次出现时解释「底座」。
- 统一「工作台」「底座」「技能」「审批」「验收」五个词，不做同义词轮换。

**句式**

- 一句话 ≤ 25 字；一段 ≤ 3 行；能用动词就不用名词化。
- 先结论后解释；先说客户得到什么，再说技术怎么实现。
- 数字必须带口径：版本、日期、环境、样本。
- 不写「最 / 第一 / 唯一 / 100% / 绝对 / 永久 / 零风险 / 万无一失」。
- 不写「数据绝不出机器」；写「工作数据留在本机或你的服务器；推理数据发给你选择的模型服务」。
- 可以写「开源版」这个版本名；不能写「已开源 / 代码已开放」直到公开仓库 + LICENSE + 第三方声明就绪。
- 不写具体价格、折扣、「永久免费」；专业版价格写「待定 / 内测优先」。
- 对比不点名竞品；如必须，注明来源与日期。
- CTA 用「申请内测 / 看它怎么干活 / 读安装文档」，不用「立即购买」。
- 中文标点；中英文之间加空格；数字用半角。

**标题公式**

- 首页：`米喽数字员工 · 装在自己电脑上的 AI 工作台`
- 产品页：`{功能} | 米喽数字员工`
- 文档页：`{主题} - 文档 | 米喽数字员工`
- 标题 ≤ 30 个汉字；描述 70–80 个汉字。

### 4.6 素材清单

| 素材 | 规格 | 来源 | 状态 |
|---|---|---|---|
| Logo SVG（图形 + 字标，深/浅两版） | 矢量，含 `title` | 设计 | 缺 |
| Favicon | SVG + 32/180/512 PNG | 前端 | 缺 |
| OG 模板 + 12 张 | 1200×630 | 设计/前端 | 缺 |
| 产品截图（首页/对话/审批/看板/员工/组织/安装/客户） | 2880×1920 @2x，WebP | Playwright 重拍 | 现有 1440×960 mock，需重拍 |
| 移动端截图 | 780×1688 @2x | Playwright | 缺 |
| 60–90 秒演示视频 | MP4 H.264，< 8MB，带字幕 | 录屏 | 缺（可选） |
| 公司主体/备案信息 | 文本 | 业务/法务 | 缺 |
| 图标 12 个 | 1.5px 线条，SVG | 设计 | 缺 |
| 字体许可 | Inter / JetBrains Mono（OFL） | 前端 | 需登记 |
| Hermes 版权声明 | 文本 | 法务 | 需补 |

**截图重拍要求**

- 用真实底座 + 本地模型，不用 mock；数据用演示组织（王老板/一个小微公司）；
- 视口 1440×900，`deviceScaleFactor=2`，浅色主题为主，补 2 张深色；
- 隐去 API Key、真实路径、手机号、真实客户名；
- 每张图配一句说明与 alt，不靠图自己说话；
- 统一浏览器框、圆角、阴影、状态点；
- 生成脚本建议：`scripts/screenshots.mjs`（Playwright 从 de-workbench 演示环境抓图）。

### 4.7 内容生产流程

```text
产品事实核对（README/COMMERCIAL/INSTALLER/VERIFICATION）
  → 文案初稿（Markdown）
  → 产品负责人审「口径」
  → 法务审「广告法/隐私（PIPL）/许可」
  → 设计配图
  → 前端落页
  → 上线前 3 天内容冻结
```

规则：

- 任何对外数字必须能指回文档或测试；
- 任何「已支持」必须能在当前版本复现；
- 任何截图必须能指回一次真实运行；
- 内容变更走 PR，PR 描述里写「依据」。

---

## 5. 视觉与体验

### 5.1 视觉方向

**一句话**：深墨绿的可信感 + 暖纸色的可读性 + 产品截图做主视觉。

- **深色区**（Hero、能力矩阵、CTA、页脚）：`#0E1210` 底、玉青 `#6BD1A8` 点缀、细网格、轨道环、微光。延续预热海报的品牌资产。
- **浅色区**（正文、文档、产品截图）：暖纸 `#F3F2EC` / `#FAF9F5`，深墨 `#141A16`，玉青深色 `#146B57` 作为可读强调色。延续产品界面。
- **节奏**：深 → 浅 → 浅 → 深 → 浅 → 深；深色只做「品牌带」和「收尾」，不整站全黑，保证文档可读性。
- **图像**：产品截图为主，抽象轨道图形为辅；不用 stock photo，不用假人像，不用复杂 3D。
- **品牌延续**：预热海报的「01/02/03」编号、细边框卡片、玉青渐变、网格纹理可以复用，但要收敛，避免每屏都是光晕。

### 5.2 设计 Token

| Token | 深色区 | 浅色区 | 用途 |
|---|---|---|---|
| `--bg` | `#0E1210` | `#F3F2EC` | 页面底 |
| `--surface` | `#141B17` | `#FAF9F5` | 卡片 |
| `--surface-2` | `#19221D` | `#FFFFFF` | 浮层/截图框 |
| `--ink` | `#E3EAE4` | `#141A16` | 主文字 |
| `--ink-2` | `#B9C5BD` | `#39423B` | 次文字 |
| `--muted` | `#8B9B90` | `#5F6B63` | 辅助文字 |
| `--faint` | `#5E6961` | `#8A938B` | 注释 |
| `--line` | `rgba(107,209,168,.18)` | `#E6E2D8` | 边框 |
| `--accent` | `#6BD1A8` | `#146B57` | 强调/按钮 |
| `--accent-2` | `#3D9A79` | `#0E5443` | hover/深强调 |
| `--accent-soft` | `rgba(107,209,168,.08)` | `#E3F1EB` | 浅底 |
| `--glow` | `rgba(107,209,168,.22)` | — | 光晕 |

对比度要求：正文 ≥ 4.5:1，大字号 ≥ 3:1；玉青 `#6BD1A8` 只用在深色底，浅色底一律用 `#146B57`。

### 5.3 排版与栅格

- 中文：`"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", sans-serif`；拉丁：`Inter`（自托管子集）；等宽标签：`JetBrains Mono` 或 `ui-monospace`。
- 不加载完整中文 WebFont（动辄 3–8MB）；中文走系统字体，保证首屏。
- H1：`clamp(2.5rem, 5.2vw, 4.5rem)`，字重 700–800，行高 1.12，字距 0。
- H2：`clamp(1.75rem, 3vw, 2.5rem)`，行高 1.2。
- 正文：17–18px，行高 1.75；文档 16px / 1.8。
- 小标签：12px，等宽，字距 0.12em，大写英文。
- 容器 1200px；12 列；栅格间距 24px（移动 16px）；断点 480 / 768 / 1024 / 1280。
- 圆角：卡片 20px，按钮 10px，截图框 14px；阴影只用一层，避免脏。

### 5.4 组件清单

| 组件 | 关键状态 |
|---|---|
| 顶部导航 | 透明/滚动态、下拉、当前页、移动抽屉、内测徽标 |
| 内测公告条 | 可关闭、链接申请、移动端不遮挡导航 |
| 按钮 | primary / secondary / ghost / 小号 / loading / disabled |
| 标签 Pill | 眉标、版本、状态 |
| Section Header | 编号 + 眉标 + 标题 + 描述 |
| 功能卡 | 图标、编号、标题、描述、链接 |
| 产品截图框 | 浏览器 chrome、深/浅底、说明、放大 |
| Tab 切换 | 四步闭环、三种部署 |
| 步骤条 | 安装三步、任务流 |
| 角色表 | 老板/主管/员工 |
| 对比表 | 适合/不适合、平台支持、开源版/专业版 |
| 版本卡 | 开源版/专业版、价格待定、内测 CTA |
| FAQ 手风琴 | 展开/收起、键盘 |
| CTA 带 | 深色、双按钮、二维码 |
| 页脚 | 四列、备案、许可 |
| 文档侧栏 | 当前页高亮、折叠、移动抽屉 |
| 目录 TOC | 滚动高亮 |
| 搜索弹窗 | 快捷键、结果分组、空态 |
| 表单 | 标签、错误、成功、隐私同意 |
| 视频门面 | 封面、播放、字幕 |
| 复制按钮 | 成功/失败提示 |
| 面包屑 | 文档/产品页 |

### 5.5 动效

- 只做「进入视口淡入 + 上移 12px」，400ms，`cubic-bezier(.2,.7,.2,1)`，同组 60ms 错峰。
- 不做视差、不做滚动劫持、不做自动轮播、不做无限跑马灯。
- `prefers-reduced-motion: reduce` 时全部关闭。
- 交互反馈 150–200ms；按钮按下有 1px 位移即可。

### 5.6 响应式

| 断点 | 布局 |
|---|---|
| < 480 | 单列；H1 40px；导航抽屉；截图全宽；表格横向滚动 |
| 480–767 | 单列；双按钮堆叠；卡片单列 |
| 768–1023 | 两列卡片；Hero 上下结构；文档侧栏抽屉 |
| ≥ 1024 | 12 列；Hero 左文右图；文档三栏（侧栏/正文/TOC） |
| ≥ 1280 | 容器 1200；大屏留白 |

必须测：375×812、390×844、768×1024、1024×768、1440×900、1920×1080。

### 5.7 可访问性（WCAG 2.1 AA）

- 跳转链接、landmark、正确标题层级、`lang="zh-CN"`。
- 键盘可达：导航、下拉、Tab、手风琴、搜索（⌘/Ctrl+K）、视频、表单；焦点可见（2px 玉青描边 + 2px offset）。
- 焦点陷阱：移动抽屉、搜索弹窗；关闭后焦点回到触发元素。
- 图片 alt 描述「界面在说明什么」，不写「截图」；装饰图 `alt=""`。
- 视频有字幕与文字稿；不自动播放。
- 表单有 label、错误文本、`aria-describedby`；不只靠颜色。
- 200% 缩放不横向滚动；320px 宽可重排。
- 触控目标 ≥ 44×44。
- 测试：axe（0 serious/critical）+ VoiceOver/NVDA 抽测 + 纯键盘走一遍。

### 5.8 设计交付方式

不单独做一套 Figma 再翻译成代码（小团队容易失真）。采用：

- **Token 先行**：`_tokens.scss` 是唯一颜色/字号/间距来源；
- **样式指南页**：`/styleguide/`（noindex）展示所有组件与状态，设计/产品直接在浏览器里验收；
- **关键页面高保真**：首页、团队版、安装页三张在浏览器里定稿，其余用组件组合；
- 需要 Figma 时只做 Hero 与移动端两张，不追求全量。

---

## 6. Hugo 技术方案

### 6.1 选型与版本

| 项 | 选择 | 理由 |
|---|---|---|
| Hugo | **0.171.0 extended**（2026-11-30 最新） | 单二进制、构建快、Markdown、图片处理、i18n；extended 支持 SCSS |
| 主题 | **自研**，不装现成主题 | 品牌感强；现成主题多为博客/文档，改造比重写贵；避免主题升级破坏 |
| CSS | SCSS + CSS Custom Properties | Token 集中；Hugo extended 直接编译；不引入 Tailwind/Node 依赖 |
| JS | 原生 ES Modules + `js.Build`（esbuild） | 官网交互少；不引入 React；首屏 JS 控制在 50KB 内 |
| 搜索 | Pagefind 1.6.0 | 纯静态索引、支持中文分词、可自托管；构建后跑一次 |
| 统计 | Umami 自建 | 无 Cookie、数据境内、可自托管；不用 GA |
| 图片 | Hugo Image Processing + WebP/AVIF | 响应式 `srcset`、指纹缓存；Hero 用 AVIF，其余 WebP |
| 字体 | 系统中文 + Inter 拉丁子集 | 避免 3–8MB 中文字体；首屏快 |
| 包管理 | 站点工具用 `package.json`；Hugo 本身无 Node 依赖 | 独立项目；CI 只装站点工具 |

**版本策略**

- 锁定 Hugo 0.171.0；本机 `brew` 当前是 0.170.1，不作为基准。CI 下载官方 extended 0.171.0。
- Hugo 0.146+ 使用新模板目录：`layouts/_partials`、`layouts/_shortcodes`、`layouts/_markup`；不要照抄旧版主题的 `layouts/partials` 结构。
- 升级 Hugo 必须过视觉回归与构建检查，不追最新。

**为什么不用 Astro/Next**

用户已指定 Hugo；从站点形态看也成立：内容为主、交互少、文档多、要快、要能丢到任意 CDN。代价是没有组件岛，复杂交互要用原生 JS；本项目的交互（导航、Tab、手风琴、搜索、视频）都在可控范围内。

### 6.2 目录结构

```text
web/
├── config/_default/{hugo.toml,params.toml,menus.zh-cn.toml,languages.toml}
├── content/
│   ├── _index.md
│   ├── product/{_index.md,chat.md,team.md,skills.md}
│   ├── editions.md
│   ├── install.md
│   ├── security.md
│   ├── about.md
│   ├── contact.md
│   ├── search.md
│   ├── styleguide.md
│   ├── docs/{_index.md,getting-started/quick-start.md,install/...,model/configure.md,team/roles.md,employees/skills.md,security/troubleshooting.md}
│   ├── changelog/{_index.md,v3-1.md,v3-0.md,v2-0.md}
│   └── legal/{_index.md,privacy.md,terms.md,third-party.md}
├── data/{product.yaml,features.yaml,skills.yaml,roles.yaml,faq.yaml,releases.yaml,footer.yaml}
├── assets/
│   ├── scss/{_tokens.scss,_base.scss,_layout.scss,_components.scss,_pages.scss,_docs.scss,main.scss}
│   ├── js/main.js
│   └── images/shots/*.png
├── layouts/
│   ├── baseof.html
│   ├── home.html
│   ├── page.html
│   ├── section.html
│   ├── product/{list.html,single.html}
│   ├── editions/single.html
│   ├── docs/{list.html,single.html}
│   ├── changelog/{list.html,single.html}
│   ├── legal/single.html
│   ├── contact/single.html
│   ├── search/single.html
│   ├── styleguide/single.html
│   ├── 404.html
│   ├── sitemap.xml
│   ├── _partials/{head/{meta.html,css.html,js.html,jsonld.html},beta-bar.html,header.html,footer.html,logo-mark.html,icon.html,page-hero.html,section-head.html,shot.html,faq.html,cta.html,breadcrumbs.html,analytics.html,docs-sidebar.html}
│   ├── _shortcodes/{shot.html,note.html,faq.html}
│   └── _markup/{render-link.html,render-image.html}
├── static/{favicon.svg,apple-touch-icon.png,robots.txt,images/og-default.png}
├── scripts/{hugo.sh,bootstrap.sh}
├── docs/{PLAN.md,CONTENT-PLAN.md,product/...,archive/...}
├── package.json
├── README.md
└── .gitignore
```

### 6.3 配置（拆分）

`config/_default/hugo.toml`：

```toml
baseURL = "https://milou.riceknow.com/"
languageCode = "zh-cn"
defaultContentLanguage = "zh-cn"
defaultContentLanguageInSubdir = false
title = "米喽数字员工"
enableRobotsTXT = true
enableGitInfo = true
timeZone = "Asia/Shanghai"

[pagination]
  pagerSize = 12

[build]
  writeStats = true

[imaging]
  quality = 82
  hint = "photo"

[markup.goldmark.renderer]
  unsafe = false

[markup.highlight]
  noClasses = false

[sitemap]
  changefreq = "weekly"
  priority = 0.5
```

`config/_default/params.toml`：

```toml
[brand]
  name = "米喽"
  product = "米喽数字员工"
  descriptor = "MILOU DIGITAL WORKFORCE" # 待 §11 决策确认
  legalName = "（待填）"
  domain = "milou.riceknow.com"

[product]
  version = "3.1"
  releaseDate = "2026-12-02"
  stage = "beta"                 # beta | ga
  editionsURL = "/editions/"
  pricing = "tbd"                # tbd | published

[cta]
  primaryLabel = "申请内测"
  primaryURL = "/contact/"
  secondaryLabel = "看它怎么干活"
  secondaryURL = "/#tour"

[contact]
  email = "（待填）"
  wechatQR = "/images/contact/wechat.png"
  formAction = "/api/lead"

[analytics]
  umamiSrc = "https://stats.milou.riceknow.com/script.js"
  umamiID = "（待填）"

[legal]
  icp = "（待填）"
  police = "（待填）"
```

参数化的意义：品牌、CTA、备案、统计都能在一处改；换域名/换统计不用翻模板。

### 6.4 模板与组件

**页面模板**

| 模板 | 用途 |
|---|---|
| `baseof.html` | HTML 骨架、head、header、footer、skip link |
| `home.html` | 首页 12 屏组合 |
| `product/single.html` | 产品子页（Hero + 正文 + 相关页） |
| `editions/single.html` | 版本对比页（开源版 / 专业版 / 价格待定） |
| `docs/list.html` | 文档首页 + 分类 |
| `docs/single.html` | 文档正文 + 侧栏 + TOC + pager |
| `changelog/list.html` | 版本时间线 |
| `legal/single.html` | 法务长文 |
| `contact/single.html` | 表单 + 二维码 |
| `404.html` | 友好 404 + 搜索 + 热门链接 |

**短代码**（内容编辑只需记 8 个）

```markdown
{{< section id="loop" eyebrow="闭环" title="一件活，是怎么干完的" >}}
...
{{< /section >}}

{{< feature-grid data="features" >}}

{{< shot src="images/shots/chat.png" alt="对话界面：左侧员工花名册，右侧流式回复与工具调用" caption="演示数据" >}}

{{< steps >}}
1. 检测这台电脑
2. 选择安装方式
3. 确认计划并开始
{{< /steps >}}

{{< faq key="home" >}}

{{< cta title="先让它干一件真活。" primary="申请内测" secondary="读安装文档" >}}

{{< note type="warning" >}}远程安装需要一台可 SSH 的 Linux 服务器；生产环境请先做快照。{{< /note >}}

{{< compare >}}...{{< /compare >}}

{{< video src="/videos/overview.mp4" poster="/images/video/overview.webp" >}}
```

**部分模板原则**

- 一个 partial 只做一件事；数据从 `site.Data` 或页面 front matter 传入；
- 不把文案硬编码在 partial 里（除按钮/导航等 UI 文案，走 `i18n`）；
- 所有图片走 `shot.html`，统一 `srcset`、`width/height`、`loading`、`alt`；
- 所有外链走 `render-link.html`，统一 `target="_blank" rel="noopener"`；
- 所有标题带锚点，方便文档引用。

### 6.5 内容模型

产品页 front matter：

```yaml
---
title: "团队版"
description: "老板看全局，主管看部门，员工看自己的活。组织、权限、任务看板、审批与客户台账，按角色收口。"
type: "product"
weight: 20
eyebrow: "团队版"
hero:
  headline: "小公司的组织，不用照搬大公司。"
  subhead: "三个角色、三套数据范围；派活、验收、审批、客户台账，都在一个工作台里。"
  primary:
    label: "申请内测"
    url: "/contact/"
  secondary:
    label: "读部署文档"
    url: "/docs/install/"
ogImage: "/og/team.png"
sitemap:
  priority: 0.8
  changefreq: "monthly"
---
```

文档 front matter：

```yaml
---
title: "Windows 安装"
description: "从检测到第一句话，Windows 10/11 的完整安装步骤。"
type: "docs"
weight: 20
appliesTo: "v3.1"
toc: true
lastmod: 2026-12-03
---
```

约定：

- 营销页用 Markdown 正文 + 短代码组合，不给每页写死模板；
- 文档页只用 Markdown，保证可迁移；
- 所有页面必须有 `title`、`description`、`ogImage`（可继承默认）；
- 所有「适用于」写版本号，版本升级时逐页复核。

### 6.6 数据文件

| 文件 | 内容 | 谁维护 |
|---|---|---|
| `product.yaml` | 产品版本、发布日期、来源 commit、平台支持状态 | 产品/前端 |
| `features.yaml` | 能力矩阵 6 项 | 产品 |
| `skills.yaml` | 24 技能 × 四类岗位 | 产品 |
| `roles.yaml` | 三角色数据范围 | 产品 |
| `faq.yaml` | 按页面分组的 FAQ | 文案 |
| `releases.yaml` | 版本、日期、亮点、下载开关 | 产品/前端 |
| `navigation.yaml` | 导航与页脚 | 前端 |
| `contact.yaml` | 邮箱、二维码、表单地址 | 业务 |
| `seo.yaml` | 默认标题/描述/OG | 文案 |

`product.yaml` 示例：

```yaml
version: "3.1"
releaseDate: 2026-12-02
sourceCommit: ""
platforms:
  windows: "主力支持（浏览器版 + 桌面版）"
  macos: "源码运行；安装包状态以发布说明为准"
  linux: "源码运行；安装包状态以发布说明为准"
```

`releases.yaml` 示例：

```yaml
- version: "3.1"
  date: 2026-12-02
  title: "隐藏式减法与可信交付"
  summary: "模块开关、方案确认闸门、L2/L3 审批恢复、员工隔离、审计与成本、企业 IM 登录。"
  highlights:
    - "模块开关单一真相源，默认隐藏收敛候选"
    - "方案确认闸门：auto / plan / step"
    - "L2/L3 工具审批暂停-恢复"
  docs: "/docs/team/"
  download:
    enabled: false
    url: ""
    sha256: ""
    size: ""
```

> `download.enabled` 为 false 时，模板不渲染下载按钮，避免「点了 404」。发布流水线就绪后再打开。

### 6.7 资源管线

**CSS**

```go-html-template
{{ $opts := dict "transpiler" "dartsass" "targetPath" "css/main.css" "outputStyle" "compressed" }}
{{ $css := resources.Get "scss/main.scss" | css.Sass $opts | fingerprint "sha256" }}
<link rel="stylesheet" href="{{ $css.RelPermalink }}" integrity="{{ $css.Data.Integrity }}">
```

**JS**

```go-html-template
{{ $js := resources.Get "js/main.js" | js.Build (dict "minify" true "targetPath" "js/main.js") | fingerprint "sha256" }}
<script type="module" src="{{ $js.RelPermalink }}" integrity="{{ $js.Data.Integrity }}"></script>
```

**图片**

```go-html-template
{{ $img := resources.Get .src }}
{{ $small := $img.Resize "720x webp q80" }}
{{ $medium := $img.Resize "1080x webp q82" }}
{{ $large := $img.Resize "1440x webp q82" }}
<picture>
  <source srcset="{{ $small.RelPermalink }} 720w, {{ $medium.RelPermalink }} 1080w, {{ $large.RelPermalink }} 1440w"
          sizes="(min-width: 1024px) 960px, 100vw" type="image/webp">
  <img src="{{ $medium.RelPermalink }}" width="{{ $medium.Width }}" height="{{ $medium.Height }}"
       alt="{{ .alt }}" loading="{{ .loading | default "lazy" }}" decoding="async">
</picture>
```

规则：

- Hero 图 `loading="eager"` + `fetchpriority="high"` + preload；其余 `lazy`。
- 源图最大 2880px，先压到目标尺寸再进仓，避免构建时吃内存。
- AVIF 只给 Hero 一张，构建成本可控；其余 WebP。
- 所有图片带 `width/height`，避免 CLS。
- 图标用内联 SVG sprite，不用 icon font。

**字体**

- Inter 只保留拉丁子集（`pyftsubset`），woff2，`font-display: swap`，只 preload 一个文件。
- 中文用系统字体栈，不加载中文 WebFont。
- 字体文件加 `Cache-Control: immutable`。

### 6.8 文档与搜索

**文档 IA**

```text
docs/
├── getting-started/     快速开始
├── install/             安装（Windows / macOS-Linux / 离线 / 远程 / 连接已有）
├── model/               模型服务
├── team/                组织权限 / 任务审批
├── employees/           数字员工 / 技能 / 模板
├── operations/          备份升级 / 故障排查
└── security/            数据边界
```

**侧栏**：从 `docs` section 的页面树生成，按 `weight` 排序；当前页高亮；移动端抽屉；上一页/下一页。
**TOC**：从 `.TableOfContents` 生成，滚动高亮；只显示 H2/H3。
**版本**：每页顶部显示「适用于 v3.1」；版本升级时复查。
**搜索**：

- 构建后运行 Pagefind：`npx pagefind@1.6.0 --site public --output-subdir pagefind`；
- 只索引文档页：`<article data-pagefind-body>` + 构建时 `--glob "docs/**/*.html"`；导航/页脚 `data-pagefind-ignore`；
- 中文分词由 Pagefind extended 支持；`html lang="zh-cn"` 保证索引语言正确；
- 自定义搜索弹窗，支持 ⌘/Ctrl+K、空态、分组、键盘上下选择；
- CSP 需要 `script-src 'wasm-unsafe-eval'`（Pagefind 用 WASM）。

**文档来源策略**

- **不直接挂载仓库 `docs/`**：里面含内部验证细节、测试数量、内部路径、商业策略，不适合公开；相对链接也会断。
- 首发在 `content/docs/` 人工维护「公开版」；
- 第二阶段再抽 `docs/public/` 作为唯一源，通过 Hugo module mount 复用，避免两份漂移；
- 任何文档发布前过「公开信息检查」：无 Key、无真实客户数据、无内部编号、无未发布路线图。

### 6.9 SEO

**基础**

- 每页唯一 `title` / `description` / `canonical` / `og:*` / `twitter:card`；
- `og:locale=zh_CN`；`theme-color`；favicon 全套；
- 语义化 HTML；正文不靠 JS 渲染；
- 图片 alt、文件名有意义（`chat-approval.webp` 而不是 `IMG_001.webp`）；
- 内链每页 ≥ 3 条，锚文本描述性；
- 404 页给搜索与热门链接，不裸奔。

**结构化数据**

- `Organization`：名称、Logo、URL、联系方式；
- `WebSite`：站名、URL；
- `SoftwareApplication`：名称、分类 `BusinessApplication`、操作系统、描述；**价格未定时不写 `offers`**；
- `FAQPage`：首页/安装页 FAQ；
- `BreadcrumbList`：产品页/文档页；
- `Article`：更新日志/博客（P1）。

用 `jsonify` 生成，避免手写 JSON 转义错误；上线前跑 Rich Results Test。

**搜索平台**

- 百度搜索资源平台：验证站点、提交 sitemap、关注索引量；
- Google Search Console、Bing Webmaster：验证 + sitemap；
- `robots.txt` 放行 Baiduspider/Googlebot/Bingbot，指向 sitemap；
- 不买链接、不做隐藏文字、不做关键词堆砌。

**URL 规范**

- 英文 slug，稳定、可读：`/product/team/`、`/docs/install/windows/`；
- 统一尾斜杠；CDN 做 `/docs/install/windows` → `/docs/install/windows/` 301；
- 常青页不带日期；更新日志带版本号；
- 改 URL 必须加 `_redirects` 301，并保留至少 12 个月。

### 6.10 统计、表单、下载、视频

**统计**

- Umami 自建在 `stats.` 子域；脚本 `defer`；CSP 白名单；
- 事件按 §2.4；不采集 PII；隐私政策写明；
- 如果业务坚持加百度统计：需要 Cookie 同意横幅 + 隐私政策更新，首发不建议。

**表单（申请内测）**

- 首选同域 `POST /api/lead`：CDN 回源到轻量服务器/函数计算，避免 CORS 与第三方依赖；
- 字段：姓名、公司/团队、角色、团队规模、想用的版本（开源/专业/不确定）、部署环境、联系方式（微信/手机/邮箱）、最想解决的活、隐私同意；
- 防护：蜜罐字段、时间戳、频率限制、IP 哈希；首发不上验证码（境内体验差），有垃圾再上；
- 成功页 `/contact/thanks/`（noindex），给明确下一步；
- 通知：企微/飞书 webhook + 邮件；响应时效：工作日 24 小时内；
- 保留 90 天，可删除；隐私政策写清楚。

> 如果 M2 结束还没有后端资源，降级为「金数据/腾讯问卷 + 企微活码」外链，不阻塞上线；但要在 P1 换回同域表单。

**下载**

- `releases.yaml` 控制开关；
- 文件放 OSS/CDN，不进 Git；提供 SHA256、大小、系统要求；
- 下载按钮点击埋点；未就绪时显示「申请安装/内测」而不是灰色按钮；
- 发布后加「版本说明 + 校验方法」文档。

**视频**

- 60–90 秒，16:9，H.264 MP4 < 8MB；WebM 可选；
- 封面 WebP；点击播放，不自动播放；字幕 WebVTT；文字稿可访问；
- 内容：问题 → 安装 → 对话 → 审批暂停 → 验收完成；
- 境内不自托管大视频时，用 B 站外链（需 CSP `frame-src` 白名单），但首发优先自托管小文件。

**二维码**

- 企业微信活码优先（可换人/换群），个人微信备选；
- 图片 alt「扫码添加米喽企业微信」；同时给邮箱兜底；
- 二维码旁写「工作日 24 小时内回复」，管理预期。

### 6.11 安全

**响应头**（Cloudflare `_headers` / Nginx / CDN 配置）

```text
/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  X-Frame-Options: DENY
  Content-Security-Policy: default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; img-src 'self' data:; font-src 'self'; style-src 'self'; script-src 'self' 'wasm-unsafe-eval' https://stats.milou.riceknow.com; connect-src 'self' https://stats.milou.riceknow.com; form-action 'self'; upgrade-insecure-requests
```

说明：

- 不用内联 JS；JSON-LD 用 `application/ld+json`，如扫描器报错再加 hash；
- Pagefind 的搜索 UI 如注入内联样式，优先用 hash/nonce 或外链样式解决，不为它放开 `script-src`；
- 如引入 B 站视频，`frame-src` 加 `https://player.bilibili.com`；
- 如用外部表单，`form-action` 加对应域名；
- HSTS 先短 max-age，稳定后再考虑 preload。

**其他**

- 全站 HTTPS，HTTP 301；
- 依赖最小化：无 jQuery、无 Google Fonts、无 GA、无第三方图标库；
- 表单接口做频率限制与输入长度限制；
- 发布账号开 2FA；CI 密钥只读最小权限；
- 每月跑一次 `securityheaders.com` 与依赖审计。

### 6.12 性能预算

| 项 | 预算 |
|---|---|
| HTML（gzip） | < 30KB |
| CSS（gzip） | < 35KB |
| JS（gzip，首屏） | < 50KB |
| 字体（首屏） | < 120KB |
| Hero 图 | < 180KB |
| 首屏总重 | < 500KB |
| LCP（移动 P75） | < 2.0s |
| CLS | < 0.05 |
| INP | < 200ms |
| Lighthouse 移动 | Performance ≥ 95；其余 = 100 |

做法：

- 无框架、无 polyfill（按 browserslist 只服务现代浏览器）；
- 首屏 CSS 一个文件，非首屏样式按页面拆；
- 图片响应式 + WebP + 尺寸预设；
- 字体子集 + preload；
- 统计脚本 defer；
- 视频点击后加载；
- 关闭不必要的外链预览/嵌入。

### 6.13 国际化预留

- `defaultContentLanguage = "zh-cn"`，不放在子目录；
- UI 文案全部走 `i18n/zh-cn.yaml`，模板不写死中文；
- 内容用 `translationKey` 关联；
- 英文站未来放 `content/en/`，URL `/en/`；首发不启用；
- `hreflang` 在启用英文后再加，避免空标签。

### 6.14 质量门与脚本

`package.json`（只放站点工具；`lychee` 是独立二进制，用 brew/cargo 安装，其余为 devDependencies）：

```json
{
  "private": true,
  "devDependencies": {
    "@lhci/cli": "^0.15.0",
    "html-validate": "^9.0.0",
    "pagefind": "1.6.0"
  },
  "scripts": {
    "dev": "hugo server -D --disableFastRender",
    "build": "hugo --gc --minify",
    "index": "pagefind --site public --output-subdir pagefind",
    "check:links": "lychee --offline --include-fragments public",
    "check:html": "html-validate public/**/*.html",
    "check:a11y": "node scripts/a11y.mjs",
    "check:lighthouse": "lhci autorun",
    "shots": "node scripts/screenshots.mjs",
    "og": "node scripts/og.mjs"
  }
}
```

质量门（CI 必过）：

- `hugo --gc --minify` 0 error / 0 warning；
- 内链 0 断链（含锚点）；
- HTML 校验 0 error；
- axe 0 serious/critical；
- Lighthouse 达预算；
- 视觉回归 375/768/1440 三档通过；
- 结构化数据校验通过；
- 安全头 A 级；
- 404 / 301 测试通过。

### 6.15 独立仓库与产品同步

官网是独立项目，不与 de-workbench 同仓；产品仓只作为事实、版本与截图来源。

- **仓库**：`/Users/ricead/Documents/Code/web` 单独 `git init`（Gitee/GitHub 均可），Hugo 项目直接放仓库根目录，不再套一层 `site/`；
- **版本同步**：`data/product.yaml` 记录 `version`、`releaseDate`、`sourceCommit`；产品发版时从 de-workbench 的 `package.json` 同步，CI 校验 `params.product.version` 与 `data/product.yaml` 一致。**注意：产品 `package.json` 当前是 3.0.0，README 标 v3.1，发版前需统一。**
- **截图同步**：`scripts/screenshots.mjs` 用 Playwright 从 de-workbench 的演示环境抓图，输出到 `assets/images/shots/`；不复制产品仓的 `data/` 或测试数据；
- **事实同步**：功能/数字以产品仓 README/COMMERCIAL/INSTALLER/VERIFICATION 为准；每次产品发版更新 `data/product.yaml`，并复核 `docs/CONTENT-PLAN.md` 的证据表；
- **不复用**产品仓的 `package.json`、`.gitignore`、CI；官网有自己的工具链与发布脚本。

官网 `.gitignore`：

```text
public/
resources/
.hugo_build.lock
node_modules/
.DS_Store
```

官网 `package.json` 脚本（在 `web/` 根目录执行）：

```json
{
  "private": true,
  "scripts": {
    "bootstrap": "bash scripts/bootstrap.sh",
    "dev": "bash scripts/hugo.sh server -D --disableFastRender",
    "build": "bash scripts/hugo.sh --gc --minify",
    "serve": "npm run dev"
  }
}
```

`scripts/hugo.sh` 优先用 `.tools/hugo`，并把 `.tools/dart-sass` 加入 PATH；`scripts/bootstrap.sh` 负责下载 Hugo 0.171.0 与 Dart Sass。`.tools/`、`public/`、`node_modules/` 不提交。

---

## 7. 部署与运维

### 7.1 环境

| 环境 | 地址 | 用途 | 索引 |
|---|---|---|---|
| 本地 | `http://localhost:1313` | 开发 | noindex |
| 预览 | `https://milou-web.pages.dev` 或临时域名 | 评审、内测 | noindex（`X-Robots-Tag`） |
| 生产 | `https://milou.riceknow.com/` | 正式 | 允许 |

预览环境必须 `noindex`，避免和正式站重复收录。

### 7.2 托管方案对比

| 方案 | 境内速度 | 备案 | 成本/月 | 运维 | 适用 |
|---|---|---|---|---|---|
| Cloudflare Pages | 一般（境内波动） | 不需要（pages.dev） | 免费 | 低 | 预览、过渡、海外 |
| 阿里云 OSS + CDN | 快 | 需要 | ¥20–100 | 低 | 正式站（推荐） |
| 腾讯云 COS + EdgeOne | 快 | 需要 | ¥20–100 | 低 | 正式站（备选） |
| 香港/新加坡 VPS + Nginx | 中（30–80ms 额外） | 不需要 | $5–10 | 中 | 无备案过渡 |
| Vercel / Netlify | 一般 | 不需要 | 免费/低 | 低 | 不推荐（境内不稳） |

**推荐路线**

1. **现在**：Cloudflare Pages 直传（`wrangler pages deploy`）做预览，项目名 `milou-web`，不依赖 Gitee/GitHub 集成；
2. **并行**：确认 `riceknow.com` 的备案主体、接入商与子域接入要求；
3. **备案完成后**：生产切阿里云 OSS + CDN，Cloudflare 保留为海外/回滚；
4. **备案未完成**：先用香港 VPS + Nginx 或 Cloudflare 自定义域，明确告知「访问速度因网络而异」。

> Cloudflare Pages 不直接支持 Gitee 仓库；用 Wrangler 从本地/CI 直传，或镜像到 GitHub 再做集成。

### 7.3 CI/CD

官网是独立仓库，可放 Gitee 或 GitHub；给两条路线，M0 拍板：

**路线 A：本地/自托管构建（推荐，最稳）**

```text
npm run build
  → npm run index
  → npm run check
  → bash scripts/deploy.sh <env>
  → ossutil sync（带 --delete，先开版本控制）
  → CDN 刷新
  → 冒烟：10 个 URL + 搜索 + 表单
```

**路线 B：镜像到 GitHub + Actions**

```text
push → GitHub Actions
  → setup hugo 0.171.0 extended
  → hugo --gc --minify
  → pagefind
  → lychee / axe / lighthouse
  → deploy Cloudflare Pages 或 OSS
```

要求：

- Hugo 版本固定 0.171.0；Node 20；
- CI checkout 用 `fetch-depth: 0`，否则 `enableGitInfo` 拿不到提交历史；
- 构建产物带 build ID（commit SHA + 时间）；
- OSS 开版本控制，保留最近 10 个版本；
- 部署脚本幂等，可重复执行；
- 回滚：切换 OSS 版本/历史目录，或 `deploy.sh --rollback <build-id>`；
- CDN 刷新失败要告警，不能「部署成功但用户看旧页」。

### 7.4 域名、备案、HTTPS

- **生产域名**：`milou.riceknow.com`（子域，不走 `www`；如要 `www.milou.riceknow.com`，做 301 到主域）；
- **主域**：`riceknow.com` 若已有站点/备案，先确认备案主体、接入商是否允许新增子域；子域通常随主域备案，但 CDN/对象存储可能要求单独添加域名；
- **DNS**：只为 `milou` 增加 CNAME/ALIAS，不改主域 MX、TXT 与其他子域；上线前 24 小时降低 TTL；
- **备案**：生产走境内 CDN/OSS 时，确认 `riceknow.com` 备案在有效期内、接入商一致；按要求补充子域接入信息；
- **公安备案**：按属地要求，网站上线后 30 日内办理（如适用）；
- **HTTPS**：CDN 托管证书，强制跳转；HSTS 稳定后再加；
- **邮箱**：建议 `hello@riceknow.com` 或 `support@riceknow.com`（待确认）；不要凭空造 `@milou.riceknow.com` 邮箱；
- **页脚**：备案号沿用主域备案号；公安备案号同样展示。

### 7.5 监控、回滚、备份

- **可用性**：Uptime Kuma（自建）或 BetterStack，监控 `/`、`/docs/`、`/contact/`，60s 一次，告警到企微；
- **前端错误**：暂不引入 Sentry（增加第三方）；用 Umami 事件 + 每周 404 报表；
- **性能**：Lighthouse CI 每周跑一次生产页；CrUX 有数据后看真实用户；
- **搜索**：每周看百度/Google 的索引量、查询词、404；
- **备份**：内容在 Git；OSS 开版本控制；表单数据每周导出；
- **回滚演练**：上线前做一次「部署 → 回滚 → 再部署」，记录耗时。

### 7.6 上线 Runbook

```text
T-7  内容冻结；法务/产品签字；截图/OG 最终版
T-3  预发布环境全量验收； Lighthouse/axe/断链
T-1  降低 DNS TTL；备份当前版本；准备回滚包
T-0  部署生产 → 刷新 CDN → 10 URL 冒烟 → 表单测试 → 统计实时
T+0  提交百度/Google/Bing sitemap；检查 robots
T+1  监控 24h；看 404/表单/内测申请
T+7  第一次周报：流量、转化、搜索词、问题清单
```

---

## 8. 实施计划

### 8.1 角色

| 角色 | 职责 | 投入 |
|---|---|---|
| 产品负责人 | 口径、优先级、验收、内测线索跟进 | 0.2 FTE |
| 商业/定价 | 开源版/专业版分层、定价调研、销售话术 | 0.2 FTE |
| 设计 | 品牌资产、视觉、组件、截图/OG 指导 | 0.3 FTE |
| 前端 | Hugo、模板、样式、性能、部署 | 0.8 FTE |
| 文案 | 页面文案、文档、SEO、校对 | 0.3 FTE |
| 运维 | 域名、证书、CDN、监控 | 0.1 FTE |
| 法务 | 隐私、条款、广告法、许可 | 按需 |

### 8.2 里程碑

| 里程碑 | 日期 | 产出 | 通过标准 |
|---|---|---|---|
| M0 决策与素材 | 12/03–12/05 | 7 项决策、品牌资产清单、页面大纲、Hugo 骨架、预览 URL | 决策签字；`hugo` 能构建；预览可访问 |
| M1 设计系统与骨架 | 12/06–12/10 | Token、组件、导航/页脚、Hero、首页骨架、CI | 1440/768/375 视觉通过；Lighthouse 骨架 ≥ 90 |
| M2 核心页面 | 12/11–12/17 | 首页全量、产品 4 页 + 版本页、安装页、安全页 | P0 页面内容齐；口径审核通过 |
| M3 文档与转化 | 12/18–12/24 | 文档 10 篇、更新日志、关于、法务、表单、统计、SEO | 文档可完成一次安装；表单/事件可用 |
| M4 质量与上线 | 12/25–12/30 | 性能/可访问性/兼容性、部署、回滚演练、内测官网 | DoD 全过；内测官网可访问 |
| 缓冲 | 12/31–01/05 | 修漏、备案等待、定价调研、内容微调 | — |
| 公开上线 | 另定 | 生产域名 + 专业版定价 | 开源发布/定价/备案/法务就绪 |

### 8.3 任务分解（WBS）

| # | 任务 | 产出 | 负责 | 人日 | 依赖 |
|---|---|---|---|---|---|
| 1 | 决策会 + 决策记录 | §11 签字 | 产品 | 0.5 | — |
| 2 | 品牌资产（Logo/ favicon/OG 模板） | SVG/PNG | 设计 | 2.0 | 1 |
| 3 | 站点骨架 + 配置 + CI | `web/` 可构建 | 前端 | 1.0 | 1 |
| 4 | 设计 Token + 基础组件 | styleguide 页 | 设计/前端 | 2.5 | 3 |
| 5 | 导航/页脚/移动抽屉 | 全站框架 | 前端 | 1.0 | 4 |
| 6 | 首页 Hero + 前 3 屏 | 首屏可评审 | 前端/文案 | 1.5 | 4 |
| 7 | 首页全量 | 12 屏 | 前端/文案 | 2.0 | 5,6 |
| 8 | 产品 4 页 + 版本页 | 5 个页面（含开源版/专业版对比） | 前端/文案 | 4.0 | 4 |
| 9 | 安装页 + 安全页 | 2 个长页 | 前端/文案 | 2.5 | 4 |
| 10 | 截图脚本 + 重拍 + 标注 | 8–10 张 WebP | 前端/设计 | 1.5 | 2 |
| 11 | OG 生成 | 12 张 1200×630 | 设计/前端 | 0.5 | 2 |
| 12 | 文档模板 + 侧栏 + TOC | docs 布局 | 前端 | 1.5 | 4 |
| 13 | 文档 10 篇 | 公开文档（基于现有 README/INSTALLER 改写） | 文案/产品 | 2.5 | 12 |
| 14 | 更新日志 3 篇 | 时间线 | 文案 | 0.5 | 4 |
| 15 | 关于/联系/法务 | 5 页 | 文案/前端 | 1.5 | 4 |
| 16 | 表单 + 通知 + 成功页 | 可提交 | 前端/运维 | 1.0 | 15 |
| 17 | 统计 + 事件 | 漏斗可见 | 前端 | 0.5 | 3 |
| 18 | SEO + 结构化数据 | 元数据/JSON-LD/sitemap | 前端/文案 | 1.0 | 7–15 |
| 19 | 搜索（Pagefind） | 文档搜索 | 前端 | 0.5 | 12 |
| 20 | 性能 + 可访问性 | 达预算 | 前端 | 1.5 | 7–19 |
| 21 | 兼容性 + 视觉回归 | 矩阵通过 | 前端 | 1.0 | 20 |
| 22 | 部署 + 回滚演练 | 生产/预览 | 运维/前端 | 1.0 | 21 |
| 23 | 内容/口径/法务终审 | 签字 | 产品/法务 | 1.0 | 13–15 |
| 24 | 上线 + 监控 | 上线报告 | 全员 | 0.5 | 22,23 |

合计约 33 人日（含并行）；关键路径：1 → 3 → 4 → 5 → 7 → 8/9 → 20 → 21 → 22 → 24。

### 8.4 关键路径与压缩策略

- **关键路径**：决策 → 骨架 → 设计系统 → 首页/产品页 → 性能与兼容 → 部署。
- **可并行**：文档写作、截图、OG、法务、SEO 元数据。
- **可砍**（按顺序）：视频 → 深色截图 → 更新日志第 3 篇 → 移动端截图 → 文档搜索 → 动效。
- **不可砍**：安装页、安全页、法务、表单、性能预算、回滚演练。

### 8.5 节奏

- 每日 15 分钟站会：昨天/今天/阻塞；
- 每周三演示：用预览 URL 走查，不在 PPT 上评审；
- 每周五内容/口径复盘：更新 §4.4 证据表；
- 内容冻结后只修 P0，不加新页。

### 8.6 成本量级

| 项 | 量级 | 备注 |
|---|---|---|
| 域名 | 已定 `milou.riceknow.com` | 另注册 `.com`/`.cn` 另计 |
| 备案 | ¥0–500 | 自行办理免费；代办看服务 |
| OSS + CDN | ¥20–100/月 | 小流量；图片是大头 |
| Cloudflare Pages | ¥0 | 预览/海外 |
| Umami | ¥0（自建） | 需一台小服务器，可与表单共用 |
| 监控 | ¥0（Uptime Kuma） | 自建 |
| 视频 | ¥0–2000 | 自录/剪辑；可选 |
| 设计 | 内部人力 | 若外包另计 |

> 现金成本大致 **¥1k/年 + 流量**；主要成本是人日。

---

## 9. 验收标准

### 9.1 Definition of Done

**内容**

- [ ] 13 个页面组全部上线，0 占位文案、0 「TODO」；
- [ ] 每页 `title` / `description` / OG 图完整；
- [ ] 所有对外数字能指回依据；§4.4 证据表逐条签字；
- [ ] 版本页明确「开源版 / 专业版订阅」，价格写「待定」，0 具体数字；
- [ ] 全站「内测中」标识一致（导航/Hero/页脚/表单）；
- [ ] 法务审核隐私（PIPL）/条款/广告法；第三方许可页完整；
- [ ] 页脚公司主体、ICP、公安备案（如适用）齐全。

**功能**

- [ ] 导航/下拉/移动抽屉键盘可用；
- [ ] 文档侧栏/TOC/上一页下一页正常；
- [ ] 搜索能搜到中文关键词，空态友好；
- [ ] 内测申请表成功/失败/重复提交都有明确反馈；
- [ ] 申请通知能到企微/飞书/邮箱；
- [ ] 404 页面有帮助链接；
- [ ] 所有 CTA 指向正确，无 404。

**视觉**

- [ ] 375/768/1024/1440/1920 五档通过；
- [ ] 深/浅区过渡自然，无「两套设计」感；
- [ ] 截图无拉伸、无模糊、无敏感信息；
- [ ] 中英文混排、标点、空格符合规范；
- [ ] 暗色区对比度达标。

**性能**

- [ ] Lighthouse 移动 Performance ≥ 95，其余 100；
- [ ] LCP < 2.0s，CLS < 0.05，INP < 200ms；
- [ ] 首屏 JS < 50KB，CSS < 35KB，Hero < 180KB；
- [ ] 无布局抖动、无字体闪烁。

**可访问性**

- [ ] axe 0 serious/critical；
- [ ] 纯键盘可完成：导航 → 产品 → 文档 → 表单；
- [ ] 焦点可见；抽屉/弹窗焦点陷阱正确；
- [ ] 视频有字幕/文字稿；图片 alt 有意义；
- [ ] 200% 缩放、320px 宽不横向滚动。

**SEO**

- [ ] 每页唯一 title/description/canonical；
- [ ] sitemap/robots 正确；预览环境 noindex；
- [ ] 结构化数据校验通过；
- [ ] 百度/Google/Bing 验证并提交 sitemap；
- [ ] 内链 0 断链；外链抽检可用；
- [ ] OG 在微信/飞书/Twitter 预览正常。

**安全与运维**

- [ ] HTTPS 强制；安全头 A 级；
- [ ] CSP 无 `unsafe-inline` 脚本；
- [ ] 表单有频率限制/蜜罐；隐私同意；
- [ ] 部署可重复；回滚演练通过；
- [ ] 监控告警到企微；备份/版本控制开启。

### 9.2 测试矩阵

| 类型 | 范围 |
|---|---|
| 浏览器 | Chrome / Edge / Safari / Firefox 最新两个版本；360/QQ 浏览器抽测 |
| 设备 | iPhone 13/15、Android 中端机、iPad、1440 笔记本、1920 桌面 |
| 网络 | 4G  throttling、Slow 3G 抽测；境内电信/联通/移动各一次 |
| 页面 | 首页、产品总览、团队版、安装页、安全页、文档 3 篇、联系页、404 |
| 交互 | 导航、下拉、Tab、手风琴、搜索、视频、表单、复制、二维码 |
| 工具 | Lighthouse、axe、lychee、html-validate、Rich Results Test、securityheaders |

### 9.3 上线 Checklist

- [ ] 决策 7 项已签字；
- [ ] 品牌/主体/域名/备案信息一致；
- [ ] 内容冻结，法务/产品签字；
- [ ] 生产构建可复现（同 commit 同产物）；
- [ ] 10 个 URL 冒烟通过；
- [ ] 表单真实提交 + 企微/邮件通知到达；
- [ ] 统计实时事件可见；
- [ ] sitemap 提交、robots 正确；
- [ ] 回滚包与回滚步骤就绪；
- [ ] 监控/告警就绪；
- [ ] 上线公告/公众号/朋友圈素材就绪（可选）。

### 9.4 上线后 30 天

- 每周看：访问、CTA、内测申请、搜索词、404；
- 每两周：补 1 篇 FAQ/文档，修 3 个高频问题；
- 第 30 天：决定 P1 优先级（博客 / 场景页 / 价格页 / 英文）；
- 第 60 天：第一次内容/口径复核，更新版本号与截图。

---

## 10. 风险与对策

| 风险 | 概率 | 影响 | 对策 | 负责 |
|---|---|---|---|---|
| 域名/主体/备案未定 | 高 | 上线延期 | 先上预览；并行备案；准备香港/Cloudflare 过渡 | 产品/运维 |
| 品牌名/Logo 未定 | 高 | 全站返工 | M0 冻结；参数化品牌；Logo 与字标分离 | 产品/设计 |
| 截图仍是 mock/含敏感信息 | 高 | 信任受损/泄密 | Playwright 重拍；演示数据；双人检查 | 前端/设计 |
| 对外口径不实/广告法 | 中 | 法律/口碑 | §4.4 证据表；法务审核；禁用词清单 | 产品/法务 |
| 开源版未发布却写「已开源」 | 高 | 法律/信任 | 公开仓库 + OSI 许可证 + 第三方声明齐备前，只写「开源版（内测）」不写「已开源」 | 产品/法务 |
| 专业版功能分层未定 | 高 | 版本页无法定稿 | M0 拍板 open-core / 全开源+服务；未定部分写「以发布说明为准」 | 产品 |
| 专业版价格调研未完成 | 高 | 无法公开报价 | 先做 2 周市场调研；官网只写「价格待定/内测优先」 | 产品/商业 |
| 品牌名/商标未检索 | 中 | 被迫改名 | 决策前做商标检索；域名/公众号/社媒同步查重 | 产品/法务 |
| 内测支持能力不足 | 中 | 口碑 | 限定名额；申请筛选；24h 响应承诺前先看人力 | 产品/运营 |
| 安装包未就绪 | 中 | CTA 断 | `releases.yaml` 开关；主 CTA 走内测/文档 | 前端/产品 |
| 境内访问慢 | 中 | 跳出 | 境内 CDN/备案；自托管资源；图片压缩 | 运维 |
| 文档泄露内部信息 | 中 | 安全/竞争 | 公开版人工维护；发布前检查 | 文案/产品 |
| 内容与产品漂移 | 高 | 信任 | 版本号/日期；发布清单；每月复核 | 产品 |
| 单人瓶颈 | 高 | 延期 | 砍 P1；模板化；先首页后长尾 | 产品 |
| 表单垃圾 | 中 | 噪声 | 蜜罐/频率限制；必要时验证码 | 前端 |
| CDN 缓存旧页 | 中 | 事故 | 部署后刷新；HTML 短 TTL；版本化资源 | 运维 |
| CI 平台限制 | 中 | 部署摩擦 | 本地部署脚本为主；GitHub 镜像为辅 | 前端 |
| 字体/图标/视频版权 | 低 | 法律 | OFL/ISC；素材登记；自制录屏 | 设计 |
| Hugo 升级破坏 | 低 | 构建失败 | 锁 0.171.0；视觉回归；不追新 | 前端 |

---

## 11. 需要拍板的 7 件事

> 域名已定：`milou.riceknow.com`；品牌代号已定：米喽数字员工；商业形态已定：开源版 + 专业版订阅。下面只列还会影响内测官网上线的事。

| # | 决策 | 选项 | 推荐 | 截止 | 不决的后果 |
|---|---|---|---|---|---|
| 1 | 开源许可证与仓库 | A. Apache-2.0（传播优先）<br>B. AGPL-3.0（防云厂商白嫖）<br>C. 暂不公开源码 | **已定 A：Apache-2.0**（12/03）；公开仓库与第三方声明同步准备 | 12/04 | 不能写「开源版」；版本页无法定稿 |
| 2 | 专业版功能分层 | A. open-core：团队/审计/IM/支持进专业版<br>B. 全开源 + 专业版只卖支持与服务<br>C. 托管版订阅 | **A**：与「开源版 + 专业版订阅」最一致；具体格子由产品确认 | 12/04 | 版本对比表无法写 |
| 3 | 定价研究 | A. 2 周：竞品拆解 + 10–15 个客户访谈 + 价格测试<br>B. 只做竞品桌面研究<br>C. 内测后再说 | **A**：先定价格带与套餐，再决定是否公开报价 | 12/05 启动 | 专业版无法定价/售卖 |
| 4 | 内测 CTA 与容量 | A. 申请内测（推荐）<br>B. 预约演示<br>C. 加企微 | **A**；同时定名额、筛选标准、响应 SLA | 12/04 | 首页/全站 CTA 返工；支持爆仓 |
| 5 | 备案与接入 | A. 境内 OSS + CDN（确认 `riceknow.com` 备案）<br>B. Cloudflare Pages / 香港 VPS 过渡<br>C. 先不定 | **A 优先，B 兜底**：先查主域备案与接入商，预览先上 Cloudflare | 12/05 | 正式域名无法解析/被拦 |
| 6 | 素材授权与证据 | A. 重拍真实截图 + 只用可验证数字<br>B. 沿用现有 mock 截图<br>C. 先用概念图 | **A**；B/C 不用于内测官网 | 12/05 | 可信度/合规问题 |
| 7 | 英文名与视觉写法 | A. `MILOU`（与域名一致）<br>B. `MILO`（沿用海报）<br>C. 暂不用英文名 | **A**：域名、社媒、文件命名统一；海报后续替换 | 12/04 | Logo/OG/域名文案反复 |

> **12/03 决策**：开源版采用 Apache-2.0；专业版保持闭源；主线以专业版开发，再从专业版拆出开源版。公开仓库与 LICENSE 随开源版发布。

> 建议 12/04 开一次 45 分钟决策会，只回答这 7 个问题；会议纪要直接回写本文件。
>
> 公司主体、联系邮箱、演示回复 SLA、表单保留期在 [CONTENT-PLAN.md](CONTENT-PLAN.md) §1.5 跟踪，不单独占决策位。

---

## 12. 本周下一步

| 天 | 动作 | 产出 | 负责 |
|---|---|---|---|
| 12/03 | 评审本计划、内容规划与产品资料包；确认 7 项决策的会议时间 | 评审意见 | 产品 |
| 12/04 | 45 分钟决策会；锁定许可证/专业版分层/内测 CTA/英文名/范围 | 决策记录（§11 填写） | 全员 |
| 12/04 | 在 `/Users/ricead/Documents/Code/web` 初始化 Hugo；装 0.171.0；跑通 `hugo server` | 本地可预览 | 前端 |
| 12/05 | 开源许可证/仓库/第三方声明清单；定价研究启动 | 清单 + 研究计划 | 产品/法务 |
| 12/05 | Logo/favicon/OG 模板第一版；`scripts/screenshots.mjs` 第一版 | 品牌资产 v0 | 设计/前端 |
| 12/05 | 核对 `riceknow.com` 备案、接入商与 `milou` 子域 DNS 方案 | 接入方案 | 运维 |
| 12/05 | 首页 + 产品总览 + 版本页文案落到 `content/` | 3 页可评审 | 文案/前端 |
| 12/06 | Cloudflare Pages 预览（`milou-web.pages.dev`） | 预览 URL | 前端 |

**第一周不做**：不做博客、不做公开报价页（版本页要做）、不做英文、不买主题、不引入 React、不接第三方 CMS。

---

## 附录 A：首页线框

```text
┌──────────────────────────────────────────────────────────────┐
│  [数] 米喽数字员工     产品  版本  安装  安全  文档   [申请内测] │
├──────────────────────────────────────────────────────────────┤
│  内测中 · 为一人公司与小团队打造                              │
│                                                              │
│  你的数字员工，                          ┌─────────────────┐  │
│  今天上岗。                              │  产品截图        │  │
│                                          │  （浏览器框）    │  │
│  装在你自己的电脑或服务器上……            │                 │  │
│                                          │                 │  │
│  [申请内测]  [看它怎么干活]              └─────────────────┘  │
│  Windows · 自有服务器 · 模型自选 · 离线安装                   │
│  开源版（发布后开放）· 专业版订阅（价格待定）                  │
├──────────────────────────────────────────────────────────────┤
│  01 会聊不会做     02 敢答不敢担     03 能用不敢信            │
│  AI 工具很多，能把活干完的很少。                              │
├──────────────────────────────────────────────────────────────┤
│  一件活，从派下去到验完，都在一个地方。                      │
│  ① 派活 ── ② 执行 ── ③ 审批 ── ④ 验收                       │
│  [截图]     [截图]     [截图]     [截图]                     │
├──────────────────────────────────────────────────────────────┤
│  不是一个聊天框，是一间小公司。                              │
│  [数字员工] [任务看板] [审批] [组织权限] [客户] [技能]        │
├──────────────────────────────────────────────────────────────┤
│  老板看全局，主管看部门，员工看自己的活。                    │
│  [角色表]                      [工作台截图]                   │
├──────────────────────────────────────────────────────────────┤
│  装在哪，你说了算。                                          │
│  本机 / 本机 + 自有云 / 内网服务器     [安装三步]            │
├──────────────────────────────────────────────────────────────┤
│  把 AI 当同事，先把边界说清楚。                              │
│  工作数据 → 留在你的机器；推理数据 → 你选的模型服务          │
│  [数据流小图]                                                │
├──────────────────────────────────────────────────────────────┤
│  24 个可执行技能 · 17 个岗位模板 · 6 个 IM 渠道 · 3 种安装     │
├──────────────────────────────────────────────────────────────┤
│  你可能还想问                                                │
│  ▸ 必须联网吗？  ▸ 数据去哪？  ▸ 支持哪些模型？  ▸ 怎么收费？  │
├──────────────────────────────────────────────────────────────┤
│  先让它干一件真活。                    [申请内测] [加企微]    │
├──────────────────────────────────────────────────────────────┤
│  产品｜开始｜信任｜公司       © 2026 米喽 · ICP · 备案主体     │
└──────────────────────────────────────────────────────────────┘
```

---

## 附录 B：内容与数据 Schema

### B.1 页面 front matter

```yaml
title: ""                 # ≤ 30 汉字
description: ""           # 70–80 汉字
type: "product"           # product | editions | docs | legal | changelog
weight: 10
eyebrow: ""
hero:
  headline: ""
  subhead: ""
  primary: { label: "", url: "" }
  secondary: { label: "", url: "" }
ogImage: "/og/default.png"
noindex: false
sitemap:
  priority: 0.8
  changefreq: "monthly"
```

### B.2 `features.yaml`

```yaml
- id: "employees"
  no: "01"
  title: "数字员工"
  summary: "按岗位建员工，绑定技能与可见范围。"
  icon: "users"
  url: "/product/skills/"
```

### B.3 `skills.yaml`

```yaml
- role: "内勤"
  items:
    - name: "收文登记"
      risk: "L1"
      output: "登记表"
    - name: "会议纪要"
      risk: "L1"
      output: "纪要"
```

### B.4 `roles.yaml`

```yaml
- name: "老板 owner"
  scope: "全公司任务、审批、客户、数字员工、对话"
  can: "组织/权限、安装、模型、所有验收与审批"
- name: "部门主管 manager"
  scope: "本部门任务/成员/客户/数字员工"
  can: "派活、改派、验收、审批；不能改组织与安装"
- name: "成员 member"
  scope: "自己的任务、自己的数字助理、自己发起的审批/客户"
  can: "更新任务、提交验收、发起审批、用自己的助理"
```

### B.5 `faq.yaml`

```yaml
home:
  - q: "必须联网吗？"
    a: "安装与模型调用需要网络；安装支持离线包。日常使用是否联网取决于你选择的模型服务。"
  - q: "数据会传到你们服务器吗？"
    a: "工作数据默认留在本机或你自己的服务器；调用云端模型时，必要的推理数据会发给你配置的模型服务。"
```

---

## 附录 C：常用命令

```bash
cd /Users/ricead/Documents/Code/web

# 本地（需 Hugo 0.171.0 extended；brew 当前版本可能滞后）
# 版本不符时，从 GitHub Releases 下载 hugo_extended_0.171.0_<os>-<arch> 并放到 PATH
hugo version

# 开发
hugo server -D --disableFastRender

# 生产构建
hugo --gc --minify

# 文档搜索索引
npx pagefind@1.6.0 --site public --output-subdir pagefind

# 质量检查
lychee --offline --include-fragments public
npx html-validate "public/**/*.html"
npx lhci autorun

# 预览部署（Cloudflare）
npx wrangler pages deploy public --project-name milou-web

# 生产同步（阿里云 OSS，示例）
ossutil sync public oss://<bucket>/ --delete
```

> 所有命令写进 `README.md`，新同学照抄可跑。

---

## 附录 D：内容发布检查表

每页发布前逐条勾：

- [ ] 标题 ≤ 30 汉字；描述 70–80 汉字；
- [ ] H1 唯一；H2/H3 层级正确；
- [ ] 首段说清「这页解决什么问题」；
- [ ] 至少 1 个 CTA；全页不超过 3 个同质 CTA；
- [ ] 所有数字有口径；所有「支持」能在当前版本复现；
- [ ] 没有禁用词；没有绝对化表述；
- [ ] 图片有 alt、有 width/height、有说明；
- [ ] 截图已脱敏，标注「演示数据」；
- [ ] 内链 ≥ 3 条，锚文本描述性；
- [ ] 外链 `rel="noopener"`，无失效；
- [ ] 移动端 375 宽可读；
- [ ] 页脚/备案/许可正确；
- [ ] 版本号与 `data/product.yaml` 一致。

---

> **下一步**：评审本计划 → 12/04 决策会 → 在 `web/` 初始化 Hugo → 12/30 内测官网上线。
> 计划变更走 PR，并在 §11 记录决策；不要口头改范围。