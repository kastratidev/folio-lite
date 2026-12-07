import type { ReactNode } from "react";

/** Section heading: small mono label + display title + optional intro text. */
export function SectionHeading({
  eyebrow,
  title,
  id,
  children,
}: {
  eyebrow: string;
  title: string;
  /** id of the heading, referenced by the section's aria-labelledby. */
  id: string;
  children?: ReactNode;
}) {
  return (
    <div>
      <p className="eyebrow">
        <span aria-hidden="true" className="h-px w-8 bg-accent" />
        {eyebrow}
      </p>
      <h2 id={id} className="mt-4 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
        {title}
      </h2>
      {children && <div className="mt-4 max-w-xl text-base leading-relaxed text-muted">{children}</div>}
    </div>
  );
}

/** Pill-shaped tag used for project tags and skills. */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[0.7rem] tracking-wide text-muted uppercase">
      {children}
    </span>
  );
}
