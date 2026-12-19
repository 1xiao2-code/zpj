import React from "react";
import type { Metadata } from "next";
import { ImageGrid } from "app/components/image-grid";

export const metadata: Metadata = {
  title: "图片",
  description: "X100 像素艺术图片集",
};

const pixelWorks = [
  {
    src: "/photos/new-zealand.png",
    alt: "像素旷野",
    href: "https://x100.art/collections/new-zealand",
  },
  {
    src: "/photos/tokyo.png",
    alt: "霓虹之城",
    href: "https://x100.art/collections/tokyo",
  },
  {
    src: "/photos/bali.png",
    alt: "热带像素岛",
    href: "https://x100.art/collections/bali",
  },
  {
    src: "/photos/iceland.png",
    alt: "极寒废土",
    href: "https://x100.art/collections/iceland",
  },
  {
    src: "/photos/morocco.png",
    alt: "沙丘古城",
    href: "https://x100.art/collections/morocco",
  },
  {
    src: "/photos/urban-portraits.png",
    alt: "像素住民",
    href: "https://x100.art/collections/urban-portraits",
  },
  {
    src: "/photos/harvest.png",
    alt: "像素田园",
    href: "https://x100.art/collections/harvest",
  },
  {
    src: "/photos/little-ones.png",
    alt: "小小冒险家",
    href: "https://x100.art/collections/little-ones",
  },
];

export default function Photos() {
  return (
    <section>
      <h1 className="mb-2 text-2xl font-medium tracking-tight">图片</h1>
      <p className="mb-8 text-neutral-600 dark:text-neutral-400">
        8 个像素世界的封面图，点击跳转到 X100 查看完整系列。
      </p>
      <ImageGrid columns={4} images={pixelWorks} />
    </section>
  );
}
