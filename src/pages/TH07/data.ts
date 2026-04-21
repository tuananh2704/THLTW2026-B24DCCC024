import { Post } from "./types";

const TAGS = ["react", "node", "web", "api", "typescript"];

export let posts: Post[] = Array.from({ length: 25 }, (_, i) => {
  const randomTags = TAGS.filter((_, idx) => (i + idx) % 2 === 0);

  return {
    id: i + 1,
    title: `Bài viết ${i + 1}`,
    slug: `bai-${i + 1}`,
    summary: `Đây là tóm tắt cho bài viết ${i + 1}...`,
    content: `
# Bài viết ${i + 1}

Đây là nội dung Markdown.

## Mục tiêu
- Học React
- Hiểu Routing
- Làm Blog App

## Code mẫu
\`\`\`js
console.log("Hello TH07");
\`\`\`
    `,
    author: "Tumin",
    date: new Date(
      2026,
      3,
      (i % 28) + 1
    ).toLocaleDateString(),

    tags: randomTags.length ? randomTags : ["react"],

    thumbnail: `https://picsum.photos/seed/${i}/300/200`,

    status: i % 3 === 0 ? "draft" : "published",

    views: Math.floor(Math.random() * 1000)
  };
});