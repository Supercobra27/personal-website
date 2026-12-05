import { getHome } from "@/lib/content";

export function SiteFooter() {
  const home = getHome();
  return (
    <div className="mt-12 pt-6 border-t border-line flex flex-wrap justify-between items-baseline gap-x-6 gap-y-2">
      <p className="text-[0.72rem] text-faint font-[300] leading-[1.7]">{home.quote}</p>
      <p className="text-[0.72rem] text-ghost font-[300]">&copy; 2026 {home.name}</p>
    </div>
  );
}
