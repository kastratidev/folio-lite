import { site } from "@/content/site";
import { Icon } from "../icons";

export function Footer() {
  const { social, note, credit, backToTop } = site.footer;
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line py-10">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-lg font-semibold tracking-tight">{site.name}</p>
          {note && <p className="mt-1 max-w-sm text-sm text-faint">{note}</p>}
          {social.length > 0 && (
            <ul aria-label={site.labels.social} className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="text-sm font-medium text-muted underline-offset-4 transition-colors hover:text-fg hover:underline"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="flex flex-col items-start gap-3 sm:items-end">
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted underline-offset-4 hover:text-fg hover:underline"
          >
            <Icon name="arrowUp" className="size-4" />
            {backToTop}
          </a>
          <p className="font-mono text-xs text-faint">
            © {year} {site.name}
            {credit.label && (
              <>
                {" · "}
                <a href={credit.href} className="underline-offset-4 transition-colors hover:text-fg hover:underline">
                  {credit.label}
                </a>
              </>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
