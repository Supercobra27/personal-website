import Link from "next/link";
import { Suspense } from "react";
import { getHome, getWork, getFeatured, getLinks } from "@/lib/content";
import { getPosts } from "@/lib/posts";
import { SiteFooter } from "./site-footer";
import GithubStatus from "./github-status";

const bioLink =
  "[&_a]:underline [&_a]:underline-offset-4 [&_a]:decoration-deco [&_a:hover]:decoration-soft";

export default function Home() {
  const home = getHome();
  const work = getWork();
  const featured = getFeatured();
  const links = getLinks();
  const posts = getPosts();

  return (
    <main className="max-w-[680px] mx-auto px-8 pt-20 pb-32 md:pt-28">
      <h1 className="font-display text-[2.4rem] md:text-[2.8rem] font-[400] tracking-tight text-ink mb-8 leading-tight">
        <a href={home.resume} className="hover:opacity-70 transition-opacity">
          {home.name}
        </a>
      </h1>

      <div className="mb-10 space-y-1.5">
        {home.meta.map(({ label, value }) => (
          <div key={label} className="flex gap-4 items-baseline">
            <span className="text-[0.78rem] text-muted w-24 shrink-0 font-[400] pt-px">{label}</span>
            <span className="text-[0.85rem] text-value font-[300]">{value}</span>
          </div>
        ))}
        <Suspense fallback={null}>
          <GithubStatus />
        </Suspense>
      </div>

      <div className="border-t border-line-2 mb-10" />

      <div
        className={`text-[0.95rem] leading-[1.85] text-body-c font-[300] space-y-4 mb-12 ${bioLink}`}
        dangerouslySetInnerHTML={{ __html: home.bio }}
      />

      <h2 className="text-[0.7rem] uppercase tracking-widest text-faint mb-3">Work</h2>
      <div className="mb-12">
        {work.map((job) => (
          <div
            key={job.org}
            className="flex justify-between items-baseline py-2.5 border-b border-line first:border-t gap-6"
          >
            <div className="flex gap-3 items-baseline min-w-0">
              <span className="font-display text-[0.9rem] text-ink font-[400] shrink-0">{job.org}</span>
              <span className="text-[0.8rem] text-soft font-[300] truncate">{job.role}</span>
            </div>
            <span className="text-[0.72rem] text-ghost tabular-nums shrink-0">{job.dates}</span>
          </div>
        ))}
      </div>

      <h2 className="text-[0.7rem] uppercase tracking-widest text-faint mb-3">Featured</h2>
      <div className="mb-12">
        {featured.map((project) => (
          <div key={project.name} className="py-4 border-b border-line first:border-t">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 mb-1">
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-display text-[0.95rem] text-ink font-[400] underline underline-offset-4 decoration-deco hover:decoration-ink transition-colors"
                >
                  {project.name} <span className="text-[0.75rem] text-muted">↗</span>
                </a>
              ) : (
                <span className="font-display text-[0.95rem] text-ink font-[400]">{project.name}</span>
              )}
              {project.award && <span className="text-[0.72rem] text-soft font-[300]">{project.award}</span>}
            </div>
            <div
              className={`text-[0.8rem] text-desc font-[300] leading-relaxed mb-2.5 ${bioLink}`}
              dangerouslySetInnerHTML={{ __html: project.description }}
            />
            {project.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-2.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[0.66rem] text-soft font-[300] px-1.5 py-0.5 rounded border border-edge bg-card"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            {project.links.length > 0 && (
              <div className="flex flex-wrap gap-4">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[0.72rem] text-muted hover:text-ink transition-colors underline underline-offset-4 decoration-deco hover:decoration-soft"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-px mb-12">
        <Link
          href="/blog"
          className="flex justify-between items-center py-3.5 border-b border-line border-t group"
        >
          <span className="font-display text-[0.9rem] text-ink font-[300] group-hover:text-value transition-colors">
            Writing
          </span>
          <span className="text-[0.75rem] text-ghost group-hover:text-muted transition-colors">
            {posts.length} →
          </span>
        </Link>
      </div>

      <h2 className="text-[0.7rem] uppercase tracking-widest text-faint mb-3">Links</h2>
      <div className="flex flex-wrap gap-5 text-[0.875rem] mb-12">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            rel="me"
            className="text-value hover:text-ink transition-colors underline underline-offset-4 decoration-deco hover:decoration-soft"
          >
            {link.label}
          </a>
        ))}
      </div>

      <SiteFooter />
    </main>
  );
}
