# 何思聪的个人站点

这是 [hsc1234.github.io](https://hsc1234.github.io) 的源项目。页面由 Hexo 和 Butterfly 生成。

以前的仓库里只有生成后的静态文件，源项目已经遗失。文章从当时的页面恢复，并去掉了重复标题、错误标签和无法使用的后台页面。

## 本地预览

```bash
npm ci
npm run server
```

浏览器打开 http://localhost:4000 。

## 写一篇文章

在 `source/_posts/` 新建 Markdown，文件名会成为网址的一部分。例如 `2026-12-19-note.md` 会发布到 `/2026/12/19/2026-12-19-note/`。

```markdown
---
title: 标题
date: 2026-12-19 12:00:00
categories:
  - 学习笔记
tags:
  - Git
description: 首页上显示的摘要。
---

正文。
```

推送到 `main` 之后，GitHub Actions 会构建并发布。不要把 `public/` 提交回仓库。

站点设置在 `_config.yml`，主题外观在 `_config.butterfly.yml`。
