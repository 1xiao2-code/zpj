export interface Project {
  title: string;
  year: number;
  description: string;
  url: string;
  tags?: string[];
}

export const projects: Project[] = [
  {
    title: "像素旷野",
    year: 2026,
    description:
      "一片像素构成的旷野。山脊在天际线上起伏，松林在风里摇晃，萤火虫在草丛间明灭。这里没有路，只有一轮青色的月亮照着往前走的人。",
    url: "https://x100.art/collections/new-zealand",
    tags: ["像素场景", "Landscape", "Night"],
  },
  {
    title: "霓虹之城",
    year: 2026,
    description:
      "一座永不熄灯的像素都市。高楼外墙上爬满青与品红的霓虹招牌，雨落下来，把整条街染成会流动的光。这是赛博世界里最热闹、也最孤独的地方。",
    url: "https://x100.art/collections/tokyo",
    tags: ["像素场景", "Cyberpunk", "Neon"],
  },
  {
    title: "热带像素岛",
    year: 2026,
    description:
      "一座热带像素海岛。棕榈树在风里弯下腰，碧绿的海水底下能看见珊瑚，海边立着一座被海水泡旧了的石头遗迹。阳光很亮，但海风是凉的。",
    url: "https://x100.art/collections/bali",
    tags: ["像素场景", "Island", "Tropical"],
  },
  {
    title: "极寒废土",
    year: 2026,
    description:
      "一片像素冰原。冰川像刀一样立着，绿色的极光在天上慢慢飘，风雪里立着一座不知是谁留下的塔。这里的安静，冷得能听见自己的呼吸。",
    url: "https://x100.art/collections/iceland",
    tags: ["像素场景", "Ice", "Aurora"],
  },
  {
    title: "沙丘古城",
    year: 2026,
    description:
      "一座像素沙漠古城。砂岩的墙和圆顶在夕阳下发着暖光，巷子窄得只容一个人侧身，集市里挂满彩色的布。天暗下来以后，星星比灯还亮。",
    url: "https://x100.art/collections/morocco",
    tags: ["像素场景", "Desert", "Ancient"],
  },
  {
    title: "像素住民",
    year: 2026,
    description:
      "一座像素城市里住着的人。有眼睛发光的斗篷客，有机器人，有赛博忍者，有守铺子的摊主。他们站在霓虹灯下，各自活在自己的像素格里。",
    url: "https://x100.art/collections/urban-portraits",
    tags: ["像素人物", "Character", "Street"],
  },
  {
    title: "像素田园",
    year: 2026,
    description:
      "一片像素田园。木屋、麦田、风车，在低斜的夕阳里变成一片金色。鸡在院子里踱步，稻草人站在田边。这里的时间，慢得能数清每一穗麦子。",
    url: "https://x100.art/collections/harvest",
    tags: ["像素场景", "Farm", "Sunset"],
  },
  {
    title: "小小冒险家",
    year: 2026,
    description:
      "一个很小的冒险家，背着一个比它还大的包，带着一个小小的机器人伙伴，走进一个一切都过于巨大的世界。巨大的蘑菇、巨大的花，和一颗好奇的心。",
    url: "https://x100.art/collections/little-ones",
    tags: ["像素人物", "Cute", "Adventure"],
  },
];
