# X100 Portfolio

X100 作品集 — 像素艺术、视频与图片创作的独立作品门户。

这里展示 X100 的 8 个像素世界（像素旷野、霓虹之城、热带像素岛、极寒废土、沙丘古城、像素住民、像素田园、小小冒险家），点击任意作品即可跳转到主站 [x100.art](https://x100.art) 查看完整系列。

## 技术栈

- 框架：[Next.js](https://nextjs.org/)（App Router + TypeScript）
- 样式：[Tailwind CSS](https://tailwindcss.com/)
- 字体：[Vercel Geist Font](https://vercel.com/font)
- 部署：Netlify（连接 GitHub 自动构建）

> 本项目基于 [Nextfolio](https://github.com/1msirius/Nextfolio) 模板（MIT 协议）改造。

## 功能

- **作品展示**：`/projects` 作品列表，含分类标签，跳转 X100 完整系列。
- **图片画廊**：`/photos` 8 个像素世界封面图网格。
- **创作文章**：`/blog` 基于 MDX 的创作说明文章。
- **明暗主题**：自动切换，跟随系统。
- **SEO**：sitemap、robots.txt、Open Graph、JSON-LD 结构化数据。

## 本地开发

```bash
npm install
npm run dev
```

访问 http://localhost:3000。

## 配置

站点信息集中在 `app/config.ts`（站名、域名、简介、社交链接），作品列表在 `app/projects/project-data.tsx`，图片画廊在 `app/photos/page.tsx`，文章在 `content/` 目录（MDX 格式）。

## License

MIT
