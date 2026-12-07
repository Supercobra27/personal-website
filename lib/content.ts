import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { wrapGlow } from "./posts";

const contentDir = path.join(process.cwd(), "content");

function load(rel: string) {
  return matter(fs.readFileSync(path.join(contentDir, rel), "utf8"));
}

function list(dir: string): string[] {
  return fs
    .readdirSync(path.join(contentDir, dir))
    .filter((f) => f.endsWith(".md"))
    .sort();
}

const toHtml = (content: string) => marked.parse(wrapGlow(content), { async: false }) as string;

export function getHome() {
  const { data, content } = load("home.md");
  return {
    name: String(data.name ?? ""),
    resume: String(data.resume ?? "#"),
    quote: String(data.quote ?? ""),
    githubUser: String(data.github_user ?? ""),
    meta: (Array.isArray(data.meta) ? data.meta : []).map((m: Record<string, unknown>) => ({
      label: String(m.label ?? ""),
      value: String(m.value ?? ""),
    })),
    bio: toHtml(content),
  };
}

// File order (numbered filenames) = display order, newest first
export function getWork() {
  return list("work").map((file) => {
    const { data } = load(`work/${file}`);
    return {
      org: String(data.org ?? ""),
      role: String(data.role ?? ""),
      dates: String(data.dates ?? ""),
    };
  });
}

export function getFeatured() {
  return list("featured").map((file) => {
    const { data, content } = load(`featured/${file}`);
    return {
      name: String(data.name ?? "Untitled"),
      url: data.url ? String(data.url) : null,
      award: data.award ? String(data.award) : null,
      tags: (Array.isArray(data.tags) ? data.tags : []).map(String),
      links: (Array.isArray(data.links) ? data.links : []).map((l: Record<string, unknown>) => ({
        label: String(l.label ?? ""),
        href: String(l.href ?? "#"),
      })),
      description: toHtml(content),
    };
  });
}

// Markdown list of links: - [Label](https://url)
export function getLinks() {
  const { content } = load("links.md");
  return [...content.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)].map((m) => ({
    label: m[1],
    href: m[2],
  }));
}
