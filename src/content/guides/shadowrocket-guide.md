---
title: "Shadowrocket 使用指南：iOS 小火箭订阅导入与分流设置"
description: "详解 iPhone / iPad 正版 Shadowrocket 订阅添加、连通性测试、全局路由配置模式选择以及常见超时排查。"
category: "客户端教程"
primaryKeyword: "Shadowrocket 使用指南"
publishedAt: "2026-12-19"
updatedAt: "2026-12-19"
readTime: "6 分钟"
---

**Shadowrocket**（中文用户常称“小火箭”）是 iOS 与 iPadOS 平台上最成熟的代理客户端之一。它采用 App Store 一次性付费买断制，由于国区 App Store 未上架，通常需要使用非国区 Apple ID 购买下载正版。

## 一、导入订阅的两种安全方式

### 方式 A：机场后台一键导入
在手机 Safari 浏览器中登录你购买的梯子控制台，点击 **“一键导入 Shadowrocket”**，系统会自动拉起 Shadowrocket 并完成订阅添加。

### 方式 B：手动复制订阅链接导入
1. 在机场后台复制 **通用订阅链接** 或 **Shadowrocket 专用订阅链接**。
2. 打开 Shadowrocket，点击右上角 **“+”** 号。
3. **类型（Type）** 选择 `Subscribe`。
4. 在 **URL** 栏粘贴订阅链接，备注（Remarks）可填写品牌名称，点击右上角 **完成**，节点列表会自动拉取。

## 二、全局路由（Global Routing）怎么选？

Shadowrocket 首页的 **全局路由** 选项直接决定你的流量如何分配：
- **配置（Config）**：**日常最推荐**。按照本地规则文件自动分流——国内网站直连，海外网站走代理，兼顾速度与省电。
- **代理（Proxy）**：所有流量强制走选定节点（适合临时排查某网站是否被分流规则误判直连）。
- **直连（Direct）**：全部直连，相当于暂停代理功能。

## 三、测速与连接

1. 在首页点击 **连通性测试（Connectivity Test）**，各节点右侧会出现绿色或橙色数字（单位 ms，表示 TCP/URL 握手延迟，并非绝对带宽）。
2. 点击选中一个状态正常的节点，打开顶部主开关。首次连接时 iOS 会弹出“添加 VPN 配置”提示，点击 **允许** 并输入锁屏密码即可。

## 四、使用建议：开启按需连接与定期更新订阅

- 若机场新增或替换了节点，在 Shadowrocket 首页下拉或长按订阅名称选择 **更新**。
- 在“设置 → 订阅”中可开启“打开时更新”，但建议不要把自动后台刷新频率设得过于频繁。

查看客户端官方信息：[Shadowrocket 档案页](/clients/shadowrocket/)。
