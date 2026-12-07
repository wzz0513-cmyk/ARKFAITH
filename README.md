# 交换不是恩典（arkfaith.com）

基于 **Astro** 搭建的简约现代风个人博客，托管于 GitHub 仓库 **ARKFAITH**，通过 GitHub Pages 自动构建并绑定自定义域名 **`https://arkfaith.com`**。

---

## 日常使用（边上线边改）

> Windows PowerShell 请统一使用 `npm.cmd` 代替 `npm`。

### 1. 修改站点信息

打开 [`src/config.ts`](./src/config.ts)，可随时修改网站标题、副标题、作者名、导航栏与页脚信息。

### 2. 本地预览

```powershell
npm.cmd run dev
```

打开浏览器访问 `http://localhost:4321` 实时预览。

### 3. 发一篇新文章

在 `src/content/blog/` 下新建 `.md` 文件（例如 `my-note.md`）：

```markdown
---
title: 文章标题
description: 一句话摘要
pubDate: 2026-12-07
category: 随笔
tags:
  - 思考
  - 记录
---

正文内容……
```

图片放在 `public/images/`，正文使用 `![说明](/images/图片名.png)` 引用。

---

## 版本留存规范（绝不覆盖旧版）

每次完成一轮修改准备上线前，先归档新版本快照（版本号按 `V1.0` → `V1.1` → `V1.2`……依次递增）：

```powershell
npm.cmd run version:save -- V1.1 "调整首页简介并新增文章"
```

- 历史版本全部完整保存在 `versions/` 目录中（只新增、不删除、不覆盖）。
- 同步在 [`版本记录.md`](./版本记录.md) 中追加变更记录。
- 配合 Git 标签（`git tag v1.1`），出错时可随时回退到任意历史版本。

---

## 域名 `arkfaith.com` 绑定 GitHub Pages 所需的 DNS 解析记录

在你的域名服务商（如 Cloudflare、阿里云、腾讯云、Namecheap、GoDaddy 等）的 DNS 管理中添加以下记录：

| 记录类型 | 主机记录（Name / Host） | 记录值（Value） | 说明 |
| --- | --- | --- | --- |
| `A` | `@` | `185.199.108.153` | GitHub Pages 官方 IP（1） |
| `A` | `@` | `185.199.109.153` | GitHub Pages 官方 IP（2） |
| `A` | `@` | `185.199.110.153` | GitHub Pages 官方 IP（3） |
| `A` | `@` | `185.199.111.153` | GitHub Pages 官方 IP（4） |
| `CNAME` | `www` | `<你的GitHub用户名>.github.io` | 让 `www.arkfaith.com` 自动跳转到主域名（可选但推荐） |

DNS 生效后（通常几分钟到半小时），在 GitHub 仓库 `ARKFAITH` 的 **Settings → Pages** 中勾选 **Enforce HTTPS** 即可自动启用免费 HTTPS 证书。
