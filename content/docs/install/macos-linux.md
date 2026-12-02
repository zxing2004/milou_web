---
title: "macOS / Linux 源码运行"
description: "用 Node.js 源码运行工作台：依赖、启动、数据目录与常见问题。"
group: "安装"
weight: 30
appliesTo: "0.3.1"
toc: true
---

## 前置条件

- Node.js ≥ 20；
- Git、bash、curl、tar（安装/更新底座时用到）；
- macOS 或常见 Linux 发行版（x64/arm64）。

## 步骤

```bash
git clone <repo>
cd de-workbench
npm install
npm run build
npm start
```

打开 `http://127.0.0.1:8765`。

## 数据目录

默认数据在当前项目 `data/`；可用 `DE_DATA_DIR` 指到用户数据目录。桌面版使用系统用户数据目录。

## 启动底座

在「安装与版本」里装底座，或在「设置 → 底座接口」连接已有 Hermes。

## 常见错误

| 现象 | 先看 |
|---|---|
| `npm start` 端口占用 | 换端口或停掉旧进程 |
| 底座启动失败 | 看 `.hermes` 日志与 `hermes --version` |
| 页面白屏 | 是否执行过 `npm run build` |
| macOS 权限 | 终端/磁盘权限；路径是否可写 |

> macOS / Linux 的安装包状态以发布说明为准；当前优先支持源码运行。
