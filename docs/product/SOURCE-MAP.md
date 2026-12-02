# 产品资料索引（SOURCE MAP）

> 用途：官网每个事实对应的产品文档/代码位置；发版时按这张表复核。
> 产品仓：`../../../de-workbench/`（相对本文件）
> 更新：2026-12-03

---

## 1. 文档级来源

| 主题 | 来源 | 怎么用 |
|---|---|---|
| 产品定位、模块、快速开始、安全边界、验证状态 | `de-workbench/README.md` | 官网产品总览、安装页、安全页的事实底稿 |
| 商业边界、交付形态、能说/不能说 | `de-workbench/docs/COMMERCIAL.md` | 版本页、价格口径、销售话术 |
| 安装中心、事务顺序、回滚、离线包、远程 Linux | `de-workbench/docs/INSTALLER.md` | 安装页、安装文档 |
| 验证到哪一步、已知边界 | `de-workbench/docs/VERIFICATION.md` | 证据表、风险说明；不直接引用测试数量 |
| 架构、模块边界、数据布局 | `de-workbench/docs/ARCHITECTURE.md` | 技术型客户内容、FAQ 深答 |
| 隐私模板 | `de-workbench/docs/PRIVACY.md` | 隐私政策底稿；必须法务审核 |
| 需求与减法边界 | `de-workbench/docs/REQUIREMENTS-V2-2026-12-02.md` | 功能取舍、P1 判断；不直接发布 |

## 2. 事实 → 来源对照

| 官网事实 | 来源位置 | 备注 |
|---|---|---|
| v3.1 版本与更新 | `README.md` 顶部、`docs/superpowers/plans/2026-12-02-optimization-plan.md` | v3.1 是 2026-12-02 |
| 三角色/数据范围 | `README.md` §4.1、`server/lib/permissions.mjs` | 权限在后端强制 |
| 任务流 | `README.md` §4.3 | task_review 审批 |
| 24 个技能 | `README.md` §14、`server/lib/skills*`、`tests/e2e/skill-scenarios.spec.ts` | 发布前核对数量 |
| 17 个岗位模板 | `README.md` §4.5 | 7 个部门 |
| 三种安装方式 | `README.md` §5、`docs/INSTALLER.md` | 在线/离线/远程 |
| 事务顺序与回滚 | `docs/INSTALLER.md` §5–§7、`server/hermes/install-center/` | 不写内部编号 |
| 连接已有 Hermes | `README.md` §5、§7 | 填地址 + Key |
| 模型配置 | `README.md` §7、`web/src/pages` 设置页 | Base URL/模型/Key |
| 数据边界 | `README.md` §9、`docs/PRIVACY.md`、`docs/DATA-FLOW-AND-SECURITY.md` | 两层边界 |
| 审批 L2/L3 | `README.md` §1、§14、`server/lib` 工具网关 | 参数哈希一次性令牌 |
| 审计/成本 | `README.md` §1、§13 | 目标留存 6 个月 |
| 6 个 IM 渠道 | `README.md` §7、`docs/CHANNEL-PERMISSIONS.md` | 真实账号待验收 |
| 双运行时 | `README.md` §1、`docs/ARCHITECTURE.md` §13 | 本机 + 远程 Linux |
| 桌面版 | `README.md` §3、`desktop/`、`electron-builder.yml` | Windows x64 已构建 |
| 验证数据 | `docs/VERIFICATION.md` §8–§15 | 仅内部，不直接上官网 |

## 3. 代码位置（核对用，不对外引用）

```text
server/index.mjs                 HTTP 路由 / 静态资源
server/hermes/                   版本、安装、网关、API 客户端
server/hermes/install-center/    安装中心事务
server/lib/                      权限、任务、审批、技能、工具网关、审计
web/src/pages/                   27 个路由页
web/src/components/              对话、审批、看板等组件
desktop/                         Electron 主进程
tests/unit/                      单元测试
tests/e2e/                       Playwright E2E
docs/                            产品文档
```

## 4. 发版复核流程

1. 产品仓打 tag / 更新 `package.json` 版本；
2. 更新 `web/data/product.yaml`（version/releaseDate/sourceCommit）；
3. 按本表逐项核对「可公开」事实；
4. 更新 `docs/CONTENT-PLAN.md` §1.4 与 `docs/product/PRODUCT-FACTS.md`；
5. 重拍受影响截图；
6. 跑官网检查（断链/口径/版本号）。

## 5. 不要复制到官网的内容

- 内部验证细节、测试数量、未发布路线图；
- 密钥、真实路径、真实客户/员工数据；
- 内部代号（C19、C20、M0–M9、T1–T8 等）；
- 商业策略、竞品分析、定价假设；
- `docs/ROADMAP.md`、`docs/VERIFICATION.md` 原文。

> 需要引用时，转成客户能理解的结果与边界，并标注日期/版本/环境。