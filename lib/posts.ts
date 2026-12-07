import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const postsDir = path.join(process.cwd(), "posts");

export type Post = {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  description: string;
  content: string;
};

// Jekyll-style: posts/YYYY-MM-DD-slug.md with `title`/`date` front matter.
// The date prefix is optional; if present it's stripped from the slug.
export function getPosts(): Post[] {
  const files = fs.readdirSync(postsDir).filter((f) => f.endsWith(".md"));
  return files
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(postsDir, file), "utf8"));
      const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? "");
      return {
        slug: file.replace(/\.md$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, ""),
        title: String(data.title ?? "Untitled"),
        date,
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        description: String(data.description ?? ""),
        content,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug);
}

export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function renderMarkdown(content: string): string {
  return marked.parse(wrapGlow(content), { async: false }) as string;
}

// &glowing text& -> <span class="glow"> (custom hook styled in globals.css).
// caveat: pairs the nearest two &, so prose with two stray & can mis-pair — use sparingly.
export function wrapGlow(content: string): string {
  return content.replace(/&([^&\n]+?)&/g, '<span class="glow">$1</span>');
}
