---
title: "Mihomo 内核基础知识：Fake-IP、TUN 与现代协议支持解析"
description: "一文分清 Mihomo（原 Clash.Meta）与图形客户端的关系，理解 Fake-IP DNS 机制、TUN 虚拟网卡与 VLESS/Hysteria2 协议。"
category: "客户端教程"
primaryKeyword: "Mihomo 内核基础知识"
publishedAt: "2026-12-19"
updatedAt: "2026-12-19"
readTime: "6 分钟"
---

在查看客户端列表或机场订阅说明时，你经常会看到 **Mihomo** 或 **Clash.Meta** 这个名字。许多新手容易把它和 Clash Verge Rev、FlClash 混为一谈。其实，它们是**“底层引擎”与“外壳界面”**的关系。

## 一、什么是代理内核（Core），什么是图形客户端（GUI）？

- **代理内核（如 Mihomo、sing-box、Xray-core）**：真正负责网络数据包加解密、DNS 解析、路由规则匹配和流量转发的命令行核心程序。
- **图形客户端（如 Clash Verge Rev、FlClash、V2RayN）**：为你提供窗口按钮、节点延迟列表、系统托盘开关和配置文件编辑器的可视化外壳。

简单理解：**Mihomo 是发动机，Clash Verge Rev 是带方向盘和仪表盘的汽车**。普通用户只需安装图形客户端即可，客户端内部已经打包了对应版本的 Mihomo 内核。

## 二、为什么现代机场普遍要求使用 Mihomo 内核？

早期的 Clash 原版内核已于 2023 年停止维护，不支持近年兴起的新型传输协议。而开源的 **Mihomo** 完整接过了接力棒，具备以下核心能力：
1. **现代协议全覆盖**：原生支持 `VLESS + Reality`、`Hysteria2`、`TUIC v5`、`AnyTLS` 等，抗干扰能力与弱网吞吐表现显著优于老旧协议。
2. **Fake-IP 模式支持**：通过返回保留网段（如 `198.18.0.0/16`）的虚拟 IP，减少本地 DNS 抢答和污染，大幅提升规则分流命中率。
3. **Sniffer 域名嗅探**：在 TUN 模式下即使应用直接发起 IP 连接，也能嗅探 TLS SNI/HTTP Host 还原域名并准确走规则分流。

## 三、普通用户如何确认自己正在使用 Mihomo 内核？

- 如果你使用的是 **Clash Verge Rev** 或 **FlClash**，默认内置的就是 Mihomo 内核。
- 如果你使用的是 **V2RayN**，可以在节点或核心设置中查看当前激活的核心类型是否为 `mihomo`。

相关内核档案：[Clash Meta / Mihomo 官方信息页](/clients/mihomo/)。
