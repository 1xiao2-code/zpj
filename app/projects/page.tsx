import React from "react";
import type { Metadata } from "next";
import { projects } from "./project-data";

export const metadata: Metadata = {
  title: "作品",
  description: "X100 的作品集 — 像素艺术与影像创作",
};

export default function Projects() {
  return (
    <section>
      <h1 className="mb-2 text-2xl font-medium tracking-tight">作品</h1>
      <p className="mb-8 text-neutral-600 dark:text-neutral-400">
        像素艺术与影像创作，点击任意一件跳转到 X100 查看完整系列。
      </p>
      <div className="space-y-6">
        {projects.map((project, index) => (
          <a
            key={index}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block group hover:opacity-80 transition-opacity duration-200"
          >
            <div className="flex flex-col">
              <div className="w-full flex justify-between items-baseline">
                <span className="text-black dark:text-white font-medium tracking-tight group-hover:underline">
                  {project.title}
                </span>
                <span className="text-neutral-600 dark:text-neutral-400 tabular-nums text-sm">
                  {project.year}
                </span>
              </div>
              <p className="prose prose-neutral dark:prose-invert pt-2">
                {project.description}
              </p>
              {project.tags && (
                <div className="flex flex-wrap gap-2 pt-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
