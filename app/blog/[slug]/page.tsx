import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPosts, getPost, formatDate, renderMarkdown } from "@/lib/posts";
import { SiteFooter } from "../../site-footer";

export const instant = false;

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.description };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <main className="max-w-[680px] mx-auto px-8 pt-20 pb-32 md:pt-28">
      <p className="mb-8 text-[0.78rem]">
        <Link href="/blog" className="text-muted hover:text-ink transition-colors">
          ← All posts
        </Link>
      </p>

      <h1 className="font-display text-[2rem] md:text-[2.3rem] font-[400] tracking-tight text-ink mb-3 leading-snug">
        {post.title}
      </h1>

      <div className="flex flex-wrap items-center gap-2 text-[0.75rem] text-ghost tabular-nums mb-10">
        <span>{formatDate(post.date)}</span>
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="text-[0.66rem] text-soft font-[300] px-1.5 py-0.5 rounded border border-edge bg-card"
          >
            {tag}
          </span>
        ))}
      </div>

      <article
        className="prose prose-sm md:prose-base max-w-none font-[300] mb-12"
        dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }}
      />

      <SiteFooter />
    </main>
  );
}
