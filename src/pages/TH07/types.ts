export interface Post {
  id: number;
  title: string;
  slug: string;
  summary: string;
  content: string;
  author: string;
  date: string;
  tags: string[];
  thumbnail: string;
  status: "draft" | "published";
  views: number;
}

export interface Tag {
  name: string;
}