---
title: 用 Hexo 搭建 GitHub Pages 博客
date: "2026-12-09T09:00:00+08:00"
description: 本地写 Markdown，推送到 GitHub 后自动生成和发布静态页面。
tags:
  - Hexo
  - GitHub Pages
---

这个博客的文章是 Markdown 文件，Hexo 负责把文章和主题生成 HTML。发布交给 GitHub Actions，平时写文章只需改源码并提交。

<!-- more -->

## 在本地生成页面

安装 Node.js 22 后，在博客项目目录执行下面几行。新文章会出现在 `source/_posts/`，构建结果保存在 `public/`。

```bash
npm ci
npx hexo new "文章标题"
npm run build
npm run dev
```

打开终端显示的预览地址，检查新文章的排版和链接。

## 让 GitHub Pages 部署

个人站点使用 `用户名.github.io` 命名仓库，并在 Hexo 的 `_config.yml` 里填入对应的站点地址。在仓库的 **Settings → Pages → Source** 选择 **GitHub Actions**，将源码、`package-lock.json` 和部署工作流提交到 `main`。

工作流安装依赖、生成 `public/`，再把这个目录作为 Pages 构建产物发布。后续每次更新 `main`，都可以在 **Actions** 页查看运行结果。部署成功后，再打开站点检查首页、文章链接和样式。[Hexo 的 GitHub Pages 部署文档](https://hexo.io/zh-cn/docs/github-pages)
