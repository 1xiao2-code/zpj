import Image from "next/image";
import { projects } from "../projects/project-data";

// 像素世界地图：把 8 个像素世界做成游戏地图上的 8 个探索地点
// 封面图路径映射（slug -> 本地图片）
const coverMap: Record<string, string> = {
  "new-zealand": "/photos/new-zealand.png",
  tokyo: "/photos/tokyo.png",
  bali: "/photos/bali.png",
  iceland: "/photos/iceland.png",
  morocco: "/photos/morocco.png",
  "urban-portraits": "/photos/urban-portraits.png",
  harvest: "/photos/harvest.png",
  "little-ones": "/photos/little-ones.png",
};

// 从跳转链接里提取 slug
function slugFromUrl(url: string): string {
  const m = url.match(/collections\/([^/]+)/);
  return m ? m[1] : "";
}

export default function PixelMap() {
  const worlds = projects.map((p) => ({
    ...p,
    slug: slugFromUrl(p.url),
    cover: coverMap[slugFromUrl(p.url)] || "/photos/new-zealand.png",
  }));

  return (
    <section className="pixel-map">
      {/* 顶部标题区 */}
      <div className="pixel-map__header">
        <h1 className="pixel-map__title">X100 作品集</h1>
        <p className="pixel-map__subtitle">
          选择一个像素世界，进入探索
        </p>
      </div>

      {/* 地图主体：8 个地点 */}
      <div className="pixel-map__grid">
        {worlds.map((world, i) => (
          <a
            key={world.slug}
            href={world.url}
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-world"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="pixel-world__cover">
              <Image
                src={world.cover}
                alt={world.title}
                fill
                unoptimized
                className="pixel-world__img"
              />
              <span className="pixel-world__index">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="pixel-world__body">
              <h2 className="pixel-world__name">{world.title}</h2>
              <div className="pixel-world__tags">
                {world.tags?.slice(0, 2).map((tag) => (
                  <span key={tag} className="pixel-world__tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* 底部引导 */}
      <div className="pixel-map__footer">
        <span className="pixel-map__hint">▶ 点击任意世界，前往 x100.art 探索完整系列</span>
      </div>
    </section>
  );
}
