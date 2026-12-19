# 何思聪的个人站点

[https://hsc1234.github.io](https://hsc1234.github.io) 的源项目。页面由 Astro 生成。

## 本地预览

```bash
npm install
npm run dev
```

## 写一篇文章

在 `src/content/posts/` 新建 Markdown。文件名会成为网址的最后一段。例如 `2026-12-19-note.md`，日期是 2026-12-19 时，地址是 `/2026/12/19/2026-12-19-note/`。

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

推送到 `main` 后，GitHub Actions 会构建并发布。
