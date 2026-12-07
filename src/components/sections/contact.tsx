import { site } from "@/content/site";
import { Icon } from "../icons";

export function Contact() {
  const { eyebrow, titleStart, titleAccent, text, email, buttonLabel } = site.contact;
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line py-16 sm:py-24">
      <p className="eyebrow">
        <span aria-hidden="true" className="h-px w-8 bg-accent" />
        {eyebrow}
      </p>
      <h2
        id="contact-title"
        className="mt-5 max-w-3xl text-4xl leading-[1.04] font-semibold tracking-[-0.035em] sm:text-6xl"
      >
        {titleStart} <span className="text-accent">{titleAccent}</span>
      </h2>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{text}</p>
      <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
        <a
          href={`mailto:${email}`}
          className="inline-flex h-12 items-center gap-2.5 rounded-full bg-accent px-6 text-sm font-semibold text-accent-fg transition-transform hover:-translate-y-0.5"
        >
          <Icon name="mail" className="size-[18px]" />
          {buttonLabel}
        </a>
        <p className="font-mono text-sm text-muted">{email}</p>
      </div>
    </section>
  );
}
