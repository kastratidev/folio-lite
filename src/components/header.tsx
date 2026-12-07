import { site } from "@/content/site";
import { ThemeToggle } from "./theme-toggle";

/**
 * Sticky top bar: your name, section links (from tablet width up) and the
 * theme switch. On phones the hero buttons lead to the sections instead.
 */
export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
      <nav aria-label={site.labels.mainNav} className="shell flex h-16 items-center justify-between gap-4">
        <a href="#top" className="font-display text-base font-semibold tracking-tight">
          {site.name}
        </a>
        <div className="flex items-center gap-2">
          <ul className="hidden items-center gap-1 sm:flex">
            {site.nav.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex h-10 items-center rounded-full px-4 text-sm font-medium text-muted transition-colors hover:bg-sunken hover:text-fg"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
