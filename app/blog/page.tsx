import Link from "next/link";
import type { Metadata } from "next";
import { getPosts, formatDate } from "@/lib/posts";
import { SiteFooter } from "../site-footer";

export const metadata: Metadata = { title: "Writing" };

export default function Blog() {
  const posts = getPosts();
  return (
    <main className="max-w-[680px] mx-auto px-8 pt-20 pb-32 md:pt-28">
      <p className="mb-8 text-[0.78rem]">
        <Link href="/" className="text-muted hover:text-ink transition-colors">
          ← Home
        </Link>
      </p>

      <h1 className="font-display text-[2.4rem] md:text-[2.8rem] font-[400] tracking-tight text-ink mb-10 leading-tight">
        Writing
      </h1>

      <div className="mb-12">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="block group">
            <div className="py-4 border-b border-line first:border-t">
              <div className="flex justify-between items-baseline gap-6">
                <span className="font-display text-[0.95rem] text-ink font-[400] group-hover:text-value transition-colors">
                  {post.title}
                </span>
                <span className="text-[0.72rem] text-ghost tabular-nums shrink-0">
                  {formatDate(post.date)}
                </span>
              </div>
              {post.description && (
                <p className="text-[0.8rem] text-soft font-[300] mt-0.5">{post.description}</p>
              )}
            </div>
          </Link>
        ))}
        {posts.length === 0 && (
          <p className="text-[0.85rem] text-soft font-[300]">Nothing here yet.</p>
        )}
      </div>

      <SiteFooter />
    </main>
  );
}
