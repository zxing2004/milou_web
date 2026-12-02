---
title: "连接已有 Hermes"
description: "不重装底座，填地址与 API Key 直接连接已有 Hermes。"
group: "安装"
weight: 60
appliesTo: "0.3.1"
toc: true
---

## 适用场景

- 本机已装 Hermes Desktop；
- 已有一台跑着 Hermes 的服务器；
- 不想让工作台代管底座。

## 步骤

1. 「设置 → 底座接口」→「连接已有 Hermes」；
2. 填地址（例如 `http://127.0.0.1:8642`）与 `API_SERVER_KEY`；
3. 测试连通；
4. 保存并切换目标；
5. 回「对话」验证。

## 注意事项

- 工作台不代管已有底座：启停请在你自己的环境里做；
- 远程地址建议走 SSH 隧道，不要暴露公网；
- Key 只保存在本机配置，不下发浏览器。

## 常见错误

- 401：Key 不对或没带 `Authorization: Bearer`；
- 连接超时：地址/端口/防火墙；
- 版本不兼容：看 `/health` 与 `/v1/capabilities`。
