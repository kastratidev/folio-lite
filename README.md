# Folio Lite: free Next.js 16 + Tailwind CSS v4 portfolio template

A clean, accessible, dark-mode-ready one-page portfolio for developers and designers.
Built with **Next.js 16 (App Router)**, **TypeScript** and **Tailwind CSS v4**, exported
as plain static files. MIT licensed, free for personal and commercial use.

**Live demo:** https://kastratidev.github.io/folio-lite/

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/kastratidev/folio-lite)

![Folio Lite screenshot](docs/screenshot.png)

## Why this exists

Most free portfolio templates are either a bare page you still have to design, or a
big theme you spend a day deleting from. Folio Lite is the small middle: one finished
page with the sections a portfolio actually needs, one content file, no image assets to
license, and nothing you have to rip out.

## What's inside

- Sticky top bar with your name, section links and a theme switch
- Hero with a large statement, a short intro and two buttons
- About section with a short list of the tools you use
- Project cards with year, tags and buttons to your live site, code or write-up
- Contact section with a mailto button (no backend, no form service)
- Footer with social links and back-to-top
- 404 page
- Light and dark mode: follows the OS setting, remembers the visitor's choice,
  no flash on load
- All text in one commented file: `src/content/site.ts`
- Colors as CSS variables; rebranding is usually one `--accent` value
- Responsive from 360 px to 1440 px+, skip link, visible focus states,
  reduced-motion support
- Static export (`output: "export"`): deploy to Vercel, Netlify, Cloudflare Pages,
  GitHub Pages or any static host

The name, projects and links in the demo are fictional placeholders, marked as such
in the content file.

## Quick start

Node.js 20.9 or newer. Click **Use this template** on GitHub, or:

```bash
npx degit kastratidev/folio-lite my-portfolio
cd my-portfolio
npm install
npm run dev
```

Open http://localhost:3000.

| Command             | What it does                                       |
| ------------------- | -------------------------------------------------- |
| `npm run dev`       | Development server with hot reload                 |
| `npm run build`     | Production build, writes the static site to `out/` |
| `npm run preview`   | Serves the built `out/` folder locally             |
| `npm run lint`      | ESLint                                             |
| `npm run typecheck` | TypeScript check                                   |

## Customize

- **Text and links:** `src/content/site.ts`. Every block is commented, and every
  placeholder is marked `PLACEHOLDER`. This includes the 404 page and the small
  screen reader labels.
- **Projects:** each entry in `projects` becomes a card. `links` holds up to a few
  external links; the first one is shown as the main button. Use `[]` for none.
- **Colors:** CSS variables at the top of `src/app/globals.css` (`:root` for light,
  `[data-theme="dark"]` for dark). Tailwind classes like `bg-accent` read from them.
- **Fonts:** `src/app/layout.tsx`, loaded with `next/font/google` and self-hosted at
  build time (Bricolage Grotesque, IBM Plex Sans, JetBrains Mono; all SIL Open Font
  License).
- **Favicon:** `src/app/icon.svg`; change the letters to your initials.
- **Section order:** `src/app/page.tsx`. If you remove a section, also remove its
  entry from `nav` in `site.ts`.
- **Demo note and Pro note:** delete `footer.note` once your own content is in. The
  small "Want a case study for every project?" box can be switched off with
  `proCallout.show = false`. You are free to remove it, and the footer credit too;
  the MIT license does not require either.

## Lite vs. Pro

Folio Lite is a complete, usable portfolio. If you want a case-study page for every
project and a richer layout, there is a paid edition: Folio Pro, 15 USD on Gumroad.
Its live demo shows the same fictional person, so you can compare both directly.

| | Lite (free, MIT) | Folio Pro (15 USD) |
| --- | :---: | :---: |
| Light and dark mode, remembers the choice, no flash | ✓ | ✓ |
| Hero statement with two buttons | ✓ | ✓ |
| About text | ✓ | ✓ |
| Project cards with year and tags | ✓ | ✓ |
| External project links (live site, code, ...) | on the card | on the project page |
| Case-study page per project at `/work/<slug>/` (role, client, key numbers, story sections, next project) | | ✓ |
| Generated SVG cover art for projects (5 styles, 4 color tones) | | ✓ |
| Wide first project card and compact "More projects" list | | ✓ |
| Desktop layout | single column, sticky top bar | pinned sidebar with name, role, location and section navigation that highlights the section in view |
| Navigation on phones | hero buttons (section links in the top bar from tablet width) | top bar with an accessible menu |
| SVG monogram avatar from your initials | | ✓ |
| Availability badge ("available" / "busy") | | ✓ |
| Key numbers under the intro | | ✓ |
| Skills | short tag list | three skill groups |
| Experience timeline with CV button | | ✓ |
| Writing / notes list | | ✓ |
| Contact | mailto button | mailto button, copy-address button, contrasting panel |
| Footer with social links and back-to-top | text links | with icons |
| 404 page | ✓ | ✓ |
| Static export, base path via `NEXT_PUBLIC_BASE_PATH` | ✓ | ✓ |
| Skip link, visible focus states, reduced-motion support | ✓ | ✓ |
| README | short | full: content, avatar, colors, fonts, deploy guides |
| License | MIT | commercial, unlimited own and client projects |

**Get Folio Pro (15 USD):** https://florentkastrati.gumroad.com/l/jrkmww  
**Live demo of Pro:** https://kastratidev.github.io/folio/

## Deploy

`npm run build` writes plain HTML, CSS and JS to `out/`.

- **Vercel:** import the repo at vercel.com/new; no settings needed.
- **Netlify:** build command `npm run build`, publish directory `out`.
- **GitHub Pages:** copy `docs/github-pages.yml` to `.github/workflows/pages.yml`.
  It builds and deploys on every push to `main`. In your repo go to Settings > Pages
  and set Source to "GitHub Actions"; that's all. It sets `NEXT_PUBLIC_BASE_PATH`
  to `/<repo-name>` for you. For a user site (`username.github.io`) or a custom
  domain, remove that `env` block.
- **Cloudflare Pages / S3 / any static host:** upload the contents of `out/`. If the
  site lives under a sub-path, build with `NEXT_PUBLIC_BASE_PATH=/sub-path`.

Building on Windows? Next.js 16.5 can write some prefetch files as folders there
([vercel/next.js#85374](https://github.com/vercel/next.js/issues/85374)).
`scripts/fix-export-paths.mjs` runs after every build and flattens them; on macOS
and Linux it does nothing. In Git Bash, pass the sub-path with `MSYS_NO_PATHCONV=1`,
otherwise Git Bash turns `/sub-path` into a Windows path.

Need API routes, a contact form backend or server actions later? Remove
`output: "export"` from `next.config.ts` and deploy to a host that runs Next.js.

## Project structure

```
docs/
  github-pages.yml  GitHub Pages workflow (copy to .github/workflows/)
scripts/
  fix-export-paths.mjs  post-build fix for Windows builds
src/
  app/            globals.css, layout.tsx, page.tsx, not-found.tsx, icon.svg
  components/
    sections/     hero, about, work, contact, pro-callout, footer
    header.tsx, theme-toggle.tsx, icons.tsx, ui.tsx
  content/
    site.ts       all text and links
```

## Contributing

Issues and pull requests are welcome: bugs, accessibility fixes, browser quirks.
New sections are out of scope for Lite to keep it small.

## License

MIT, see `LICENSE`. Made by Florent Kastrati (Vienna).
