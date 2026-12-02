# 产品资料包（官网内部参考）

> 状态：内部参考，**不要直接发布**
> 适用产品：数字员工工作台 v3.1（de-workbench）
> 更新：2026-12-03
> 对应官网：`https://milou.riceknow.com/`（内测中）

这里把官网需要用到的产品事实、版本与商业资料集中到一处，避免写文案时到处翻产品仓。

> 没有整包复制产品仓的 `docs/`：里面有内部验证细节、测试数量、未发布路线图与敏感信息。这里保留「可公开事实 + 来源索引」，发版时按 [SOURCE-MAP.md](SOURCE-MAP.md) 复核。

## 文档

| 文件 | 用途 | 谁看 |
|---|---|---|
| [PRODUCT-FACTS.md](PRODUCT-FACTS.md) | 产品事实、模块、角色、技能、安装、平台、数据边界、口径 | 产品/文案/设计 |
| [EDITIONS.md](EDITIONS.md) | 开源版 + 专业版订阅的定义、分层假设、开源发布清单 | 产品/商业/法务 |
| [PRICING-RESEARCH.md](PRICING-RESEARCH.md) | 专业版定价调研计划（先调研，不拍价格） | 产品/商业 |
| [BETA.md](BETA.md) | 内测目标、名额、申请、onboarding、反馈、退出标准 | 产品/运营 |
| [SOURCE-MAP.md](SOURCE-MAP.md) | 官网事实 → 产品文档/代码位置；发版复核 | 产品/文案/前端 |

## 事实来源优先级

1. 产品仓 `README.md`（功能与边界）
2. 产品仓 `docs/COMMERCIAL.md`（商业与交付形态）
3. 产品仓 `docs/INSTALLER.md`（安装与回滚）
4. 产品仓 `docs/VERIFICATION.md`（验证到哪一步）
5. 产品代码（`server/`、`web/`、`tests/`）——只用于核对，不直接引用内部实现

> 产品仓路径：`../de-workbench/`（相对本目录为 `../../../de-workbench/`）。

## 使用规则

- 官网对外文案只能使用 [PRODUCT-FACTS.md](PRODUCT-FACTS.md) 中「可公开」的事实；
- 带「待确认」「仅内部」的内容不能出现在官网；
- 任何数字必须能指回来源与版本；
- 商业口径（开源版/专业版/价格）以 [EDITIONS.md](EDITIONS.md) 和决策记录为准；
- 价格在 [PRICING-RESEARCH.md](PRICING-RESEARCH.md) 完成前，官网只写「价格待定」。

## 当前阶段

**内测中**。官网先做内测申请与产品说明，不公开下载、不公开报价；公开正式上线视开源发布、定价调研与备案。