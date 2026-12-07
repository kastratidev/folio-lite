import { site } from "@/content/site";
import { Icon } from "../icons";

export function Hero() {
  const { eyebrow, headlineStart, headlineHighlight, headlineEnd, text, primaryCta, secondaryCta } = site.hero;
  return (
    <section aria-labelledby="hero-title" className="pt-16 pb-20 sm:pt-24 sm:pb-28">
      <p className="eyebrow animate-rise">
        <span aria-hidden="true" className="h-px w-8 bg-accent" />
        {eyebrow}
      </p>
      <h1
        id="hero-title"
        className="mt-6 max-w-4xl animate-rise text-[2.4rem] leading-[1.04] font-semibold tracking-[-0.035em] [animation-delay:80ms] sm:text-6xl lg:text-[4.25rem]"
      >
        {headlineStart} <span className="text-accent">{headlineHighlight}</span>
        {headlineEnd}
      </h1>
      <p className="mt-6 max-w-2xl animate-rise text-lg leading-relaxed text-muted [animation-delay:160ms]">{text}</p>
      <div className="mt-9 flex animate-rise flex-wrap items-center gap-3 [animation-delay:240ms]">
        <a
          href={primaryCta.href}
          className="group inline-flex h-12 items-center gap-2 rounded-full bg-fg px-6 text-sm font-semibold text-bg transition-transform hover:-translate-y-0.5"
        >
          {primaryCta.label}
          <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-0.5" />
        </a>
        <a
          href={secondaryCta.href}
          className="inline-flex h-12 items-center rounded-full border border-line-strong px-6 text-sm font-semibold transition-colors hover:bg-sunken"
        >
          {secondaryCta.label}
        </a>
      </div>
    </section>
  );
}
