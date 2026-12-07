import { site } from "@/content/site";
import { Icon } from "../icons";

// Small, honest pointer to the paid edition. Turn it off in src/content/site.ts
// (proCallout.show = false) or delete this file and its import in page.tsx.
export function ProCallout() {
  const p = site.proCallout;
  if (!p.show) return null;
  return (
    <section aria-labelledby="pro-title" className="pb-16 sm:pb-20">
      <div className="flex flex-col items-start gap-6 rounded-3xl border border-line bg-surface p-7 sm:p-10 md:flex-row md:items-center md:justify-between md:gap-10">
        <div className="max-w-2xl">
          <p className="eyebrow">{p.eyebrow}</p>
          <h2 id="pro-title" className="mt-3 text-2xl font-semibold tracking-[-0.02em]">
            {p.title}
          </h2>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{p.text}</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-3 md:flex-col md:items-end">
          <a
            href={p.cta.href}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-semibold transition-colors hover:bg-sunken"
          >
            {p.cta.label}
            <Icon name="arrowUpRight" className="size-4" />
          </a>
          <a
            href={p.demo.href}
            className="text-sm font-medium text-muted underline-offset-4 transition-colors hover:text-fg hover:underline"
          >
            {p.demo.label}
          </a>
        </div>
      </div>
    </section>
  );
}
