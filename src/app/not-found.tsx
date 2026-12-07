import Link from "next/link";
import { site } from "@/content/site";

export default function NotFound() {
  const t = site.notFound;
  return (
    <main id="main" className="shell flex min-h-dvh flex-col items-start justify-center py-24">
      <p className="eyebrow">{t.eyebrow}</p>
      <h1 className="mt-4 text-5xl font-semibold tracking-[-0.035em]">{t.title}</h1>
      <p className="mt-4 max-w-md text-muted">{t.text}</p>
      <Link
        href="/"
        className="mt-8 inline-flex h-12 items-center rounded-full bg-fg px-6 text-sm font-semibold text-bg"
      >
        {t.back}
      </Link>
    </main>
  );
}
