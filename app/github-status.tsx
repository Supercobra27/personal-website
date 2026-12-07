import { getHome } from "@/lib/content";
import { formatDate } from "@/lib/posts";

type Commit = { repo: string; url: string; message: string; date: string };

// Public events only — private repos never appear here.
// PushEvent payloads ship only the head SHA, so the commit itself is fetched separately.
async function latestCommit(user: string): Promise<Commit | null> {
  try {
    const events = await fetch(`https://api.github.com/users/${user}/events/public?per_page=30`, {
      next: { revalidate: 3600 },
    }).then((r) => (r.ok ? r.json() : null));
    const push = Array.isArray(events) ? events.find((e) => e.type === "PushEvent") : null;
    const head = push?.payload?.head;
    if (!push || !head) return null;
    const commit = await fetch(`https://api.github.com/repos/${push.repo.name}/commits/${head}`, {
      next: { revalidate: 3600 },
    }).then((r) => (r.ok ? r.json() : null));
    if (!commit?.commit?.message) return null;
    return {
      repo: push.repo.name.split("/")[1],
      url: `https://github.com/${push.repo.name}`,
      message: String(commit.commit.message).split("\n")[0],
      date: String(commit.commit.committer?.date ?? push.created_at).slice(0, 10),
    };
  } catch {
    return null;
  }
}

export default async function GithubStatus() {
  const { githubUser } = getHome();
  const commit = await latestCommit(githubUser);
  if (!commit) return null;
  return (
    <div className="flex gap-4 items-baseline">
      <span className="text-[0.78rem] text-muted w-24 shrink-0 font-[400] pt-px">Working on</span>
      <span className="text-[0.85rem] text-value font-[300] truncate">
        <a
          href={commit.url}
          className="underline underline-offset-4 decoration-deco hover:decoration-soft"
        >
          {commit.repo}
        </a>
        {" — "}
        {commit.message}
        <span className="text-ghost tabular-nums text-[0.75rem]"> · {formatDate(commit.date)}</span>
      </span>
    </div>
  );
}
