---
title: 如何把博客部署到自己的服务器和域名
description: 零运维压力：执行一条打包命令生成 dist 静态文件夹，配合宝塔面板、1Panel 或 Nginx 即可快速上线并开启 HTTPS。
pubDate: 2026-12-05
category: 建站笔记
tags:
  - 部署
  - 服务器
  - Nginx
  - 域名
---

因为这个博客最终生成的是**纯静态网页（HTML / CSS / JS）**，所以部署到你自己的服务器非常简单，几乎不占内存，也不用操心数据库备份。

## 第一步：修改域名并打包

1. 打开 `src/config.ts`，将 `siteUrl` 改成你的正式域名（例如 `https://yourdomain.com`）。
2. 在项目目录打开终端，执行构建命令：

```powershell
npm.cmd run build
```

几秒钟后，项目目录下会生成一个 `dist/` 文件夹——里面就是完整的网站文件。

## 第二步：上传到服务器

### 方式 A：使用宝塔面板 / 1Panel（新手最推荐）

1. 在面板中新建一个**静态网站**，填入你的域名。
2. 将本地生成的 `dist/` 目录里的**所有文件**打包压缩上传到网站根目录并解压。
3. 在面板的 SSL 选项里一键申请免费的 **Let's Encrypt HTTPS 证书** 并开启强制 HTTPS。

### 方式 B：直接使用 Nginx

将 `dist/` 中的文件上传到服务器目录（例如 `/var/www/my-blog`），然后配置一份极简的 Nginx 站点配置：

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    root /var/www/my-blog;
    index index.html;

    location / {
        try_files $uri $uri/ /404.html;
    }

    # 静态资源缓存优化
    location ~* \.(css|js|svg|png|jpg|jpeg|webp|woff2)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

配置完成后重载 Nginx，并用 Certbot 申请免费 HTTPS 证书即可上线。

## 后续更新文章的流程

以后每当你写完新文章：

1. 在本地把 `.md` 文件放进 `src/content/blog/`
2. 运行 `npm.cmd run build` 重新生成 `dist/`
3. 把新的 `dist/` 覆盖上传到服务器根目录（也可以进一步配置自动化同步脚本）
