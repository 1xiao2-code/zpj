import Image from "next/image";
import { socialLinks } from "./config";

export default function Page() {
  return (
    <section>
      <a href={socialLinks.github} target="_blank">
        <Image
          src="/profile.png"
          alt="X100 profile"
          className="rounded-full bg-gray-100 block lg:mt-5 mt-0 lg:mb-5 mb-10 mx-auto sm:float-right sm:ml-5 sm:mb-5 grayscale hover:grayscale-0"
          unoptimized
          width={160}
          height={160}
          priority
        />
      </a>

      <h1 className="mb-8 text-2xl font-medium tracking-tight">
        X100 作品集，像素与影像的创作站。
      </h1>

      <div className="prose prose-neutral dark:prose-invert">
        <p>
          这里是 X100 的独立作品门户，用来展示像素艺术、视频与图片创作。
          从赛博都市到像素旷野，每一件作品都是一个可以走进去的像素世界。
        </p>
        <p>
          作品按分类整理在{" "}
          <a href="/projects">作品</a> 页，图片收录在{" "}
          <a href="/photos">图片</a> 页。点击任意一件作品，即可跳转到主站{" "}
          <a href="https://x100.art" target="_blank">
            x100.art
          </a>{" "}
          查看完整系列。
        </p>
        <p>
          主站 X100 是一个像素游戏风格的相册与影像站，包含 8 个像素世界、
          街机小游戏，以及完整的互动体验。作品集与主站共用同一 IP，互为补充。
        </p>
        <p>
          想了解更多，可以访问{" "}
          <a href="https://x100.art" target="_blank">
            X100 主站
          </a>{" "}
          或在{" "}
          <a href={socialLinks.github} target="_blank">
            GitHub
          </a>{" "}
          查看源码。
        </p>
      </div>
    </section>
  );
}
