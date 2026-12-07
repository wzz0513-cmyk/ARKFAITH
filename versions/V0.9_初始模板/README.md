# 个人博客（Astro 简约现代风）

这是一个基于 **Astro** 搭建的纯静态个人博客，开箱即用，支持：

- Markdown 写作（代码高亮、一键复制、文章目录、阅读时间估算）
- 分类与标签归档、文章页快速筛选
- 零依赖全站即时搜索（支持标题、标签与正文检索）
- 浅色 / 深色模式切换（自动记忆偏好）
- RSS 订阅（`/rss.xml`）与站点地图（`/sitemap-index.xml`）
- 纯静态构建产物（`dist/`），可直接部署到任意服务器与域名

---

## 日常使用（只需 3 步）

> Windows PowerShell 如果提示 `npm.ps1` 被策略阻止，请统一使用 `npm.cmd` 代替 `npm`。

### 1. 修改网站名称、昵称与域名

打开 [`src/config.ts`](./src/config.ts)，按中文注释修改：

- `siteUrl`：你的正式域名
- `title`：网站名称
- `author`：你的昵称
- `heroTitle` / `heroSubtitle`：首页欢迎语
- `footer.icp`：备案号（没有则留空）

### 2. 本地实时预览

在项目目录下运行：

```powershell
npm.cmd run dev
```

打开浏览器访问终端中显示的地址（通常是 `http://localhost:4321`），修改文字或文章后页面会自动刷新。

### 3. 发布一篇新文章

在 `src/content/blog/` 目录下新建一个 `.md` 文件（例如 `hello-world.md`），按以下模板填写：

```markdown
---
title: 我的新文章标题
description: 一句话介绍这篇文章的内容
pubDate: 2026-12-07
category: 随笔
tags:
  - 日常
  - 思考
---

这里开始写你的正文内容……
```

如果文章里要放图片，把图片放入 `public/images/` 文件夹，然后在文章里写 `![图片描述](/images/你的图片.png)` 即可。

---

## 打包与部署到自有服务器

1. 执行构建命令：

```powershell
npm.cmd run build
```

2. 构建完成后会生成 `dist/` 文件夹，里面是完整的纯静态网站文件。
3. 把 `dist/` 里的所有文件上传到你的服务器网站根目录（如宝塔面板 / 1Panel 静态站点，或 Nginx `/var/www/blog`），绑定域名并开启 HTTPS 即可。

详细 Nginx 配置和面板步骤可参考示例文章：`src/content/blog/deploy-to-your-server.md`。

---

## 以后如何扩展「小程序 / 小工具」板块

当以后准备往网站里放自己做的小程序或网页小工具时：

1. 在 `src/pages/tools/` 下新建页面（例如 `src/pages/tools/index.astro` 展示工具列表，`src/pages/tools/my-tool.astro` 放具体交互工具）。
2. 在 `src/config.ts` 的 `nav` 数组中取消 `{ label: '小工具', href: '/tools' }` 的注释即可在导航栏显示。
