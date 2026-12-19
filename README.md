# 肖 · 3D 摄影作品集

一个「走进去逛」的 3D 个人作品集网站，基于 [Debra2559/3d-room-website](https://github.com/Debra2559/3d-room-website) 模板，内容已改造成「肖」的摄影作品集。

首页是等距视角的卡通房间，房间里每件东西对应网站的一个板块（关于我、经历、作品集、产品、文章、爱好、去过的地方、联系方式等），悬停物件会抬起、点击后镜头飞过去打开对应板块。支持日夜切换、手机适配、AI 分身聊天，3D 加载失败时自动退回 2D 卡片版。

## 部署

纯静态网站，无需构建步骤。可直接部署到 Netlify / Vercel / GitHub Pages：

- **Netlify**：连接本仓库，`netlify.toml` 已配置为静态托管（publish 目录为根目录）
- **Vercel**：直接导入本仓库，`vercel.json` 已配置 AI 分身函数
- **GitHub Pages**：Settings → Pages → 选 `main` 分支根目录

## 目录结构

```
.
├── index.html        # 网站模板（单文件，内置演示内容）
├── vendor/           # three.js 引擎（r147）
├── api/              # 可选：真 AI 分身后端
├── knowledge/        # AI 分身知识库
├── media/            # 照片/视频
├── netlify.toml      # Netlify 部署配置
└── vercel.json       # Vercel 部署配置
```

## 自定义

网站内容在 `index.html` 的 `<script id="site-content">` 里的 `window.SITE = {...}` 中。可以用 `build_site.py` 工具（在原仓库的 `assets/tools/` 下）配合 `site.json` 一键生成。

## 许可

本项目模板遵循原仓库 [Debra2559/3d-room-website](https://github.com/Debra2559/3d-room-website) 的许可；three.js r147 为 MIT 许可。
