/**
 * ---------------------------------------------------------------------------
 *  Folio Lite content file
 * ---------------------------------------------------------------------------
 *  Every word and link on the site lives here: name, intro, about text,
 *  projects, contact, footer, the 404 page and the small accessibility labels.
 *  Edit this file, save, and the site updates. You do not need to touch the
 *  components for normal content changes.
 *
 *  PLACEHOLDERS: "Rowan Vale", the projects and every example.com link below
 *  are fictional demo content. Replace them with your own before you publish.
 * ---------------------------------------------------------------------------
 */

export type Link = { label: string; href: string };

export type Project = {
  title: string;
  year: string;
  /** One or two sentences about the project. */
  summary: string;
  tags: string[];
  /**
   * External links (live site, source code, write-up, ...). The first link is
   * shown as the main button. Use [] for a project without links.
   */
  links: Link[];
};

export const site = {
  // -------------------------------------------------------------------------
  // Identity and SEO
  // -------------------------------------------------------------------------
  name: "Rowan Vale", // PLACEHOLDER
  role: "Design engineer", // PLACEHOLDER
  /** Your live address, used for SEO metadata. No trailing slash. */
  url: "https://example.com", // PLACEHOLDER
  title: "Rowan Vale, design engineer", // PLACEHOLDER
  description:
    "Portfolio of Rowan Vale, a fictional design engineer used to demo the Folio Lite template. Replace this sentence with a one-line summary of what you do.",
  locale: "en",

  /** Links in the top bar (shown from tablet width up). */
  nav: [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Contact", href: "#contact" },
  ] satisfies Link[],

  // -------------------------------------------------------------------------
  // Hero (the first thing visitors read)
  // -------------------------------------------------------------------------
  hero: {
    /** Small line above the headline. */
    eyebrow: "Rowan Vale, design engineer in Lisbon", // PLACEHOLDER
    /** Big opening statement. `headlineHighlight` is set in the accent color. */
    headlineStart: "Calm, fast interfaces for products people",
    headlineHighlight: "use every day",
    headlineEnd: ".",
    text: "I design interfaces and then build them, so nothing gets lost in the handoff. Below are a few projects and a way to reach me.",
    primaryCta: { label: "See my work", href: "#work" },
    secondaryCta: { label: "Get in touch", href: "#contact" },
  },

  // -------------------------------------------------------------------------
  // About
  // -------------------------------------------------------------------------
  about: {
    eyebrow: "About",
    title: "A little about me",
    paragraphs: [
      "For eight years I have worked between design and engineering: shaping product ideas in a design tool in the morning and shipping them as accessible, well-tested components in the afternoon.",
      "I am happiest on small teams that care about details, where one person can own a feature from the first sketch to the last pixel in production.",
    ],
    /** Short list of tools or skills shown as tags. Use [] to hide it. */
    skillsLabel: "Tools I use most",
    skills: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Figma", "Accessibility"],
  },

  // -------------------------------------------------------------------------
  // Projects (each card links out to your live site, code or write-up)
  // -------------------------------------------------------------------------
  work: {
    eyebrow: "Work",
    title: "Selected projects",
    subtitle: "A few things I have designed and built recently.",
  },

  projects: [
    {
      title: "Tidewater Field Notes", // PLACEHOLDER
      year: "2026",
      summary:
        "An offline-first note-taking app for coastal researchers who log observations far from any signal.",
      tags: ["Product design", "React", "Offline-first"],
      links: [
        { label: "Live demo", href: "https://example.com" },
        { label: "Source code", href: "https://example.com" },
      ],
    },
    {
      title: "Quarry Design System", // PLACEHOLDER
      year: "2025",
      summary:
        "A component library and token system that brought four internal tools onto one consistent, accessible foundation.",
      tags: ["Design system", "TypeScript", "Accessibility"],
      links: [{ label: "Documentation", href: "https://example.com" }],
    },
    {
      title: "Clayhouse Booking", // PLACEHOLDER
      year: "2025",
      summary:
        "A booking flow and small website for a pottery studio, built to sell out evening classes without phone calls.",
      tags: ["Web design", "Next.js", "E-commerce"],
      links: [{ label: "Visit site", href: "https://example.com" }],
    },
    {
      title: "Fernline Timetables", // PLACEHOLDER
      year: "2024",
      summary:
        "A personal experiment: regional train timetables redesigned as a readable, printable single page.",
      tags: ["Information design", "SVG"],
      links: [{ label: "Write-up", href: "https://example.com" }],
    },
  ] satisfies Project[],

  // -------------------------------------------------------------------------
  // Contact (no backend: a mailto link)
  // -------------------------------------------------------------------------
  contact: {
    eyebrow: "Contact",
    titleStart: "Have a project in mind?",
    titleAccent: "Let's talk.",
    text: "Tell me a little about your product, your timeline and your team. I reply to every message within two working days.",
    email: "hello@example.com", // PLACEHOLDER
    buttonLabel: "Write an email",
  },

  // -------------------------------------------------------------------------
  // Folio Pro note (Lite only). Set `show: false` to remove it from your site.
  // Keeping it is not required by the MIT license; it just helps.
  // -------------------------------------------------------------------------
  proCallout: {
    show: true,
    eyebrow: "Folio Lite",
    title: "Want a case study for every project?",
    text: "This free edition ships a hero, about section, project list, contact and dark mode. Folio Pro adds a case-study page per project, generated cover art, a pinned sidebar with section navigation, an availability badge, an experience timeline, skills, a notes list and a copy-to-clipboard contact panel.",
    cta: { label: "See Folio Pro", href: "https://florentkastrati.gumroad.com/l/jrkmww" },
    demo: { label: "Pro live demo", href: "https://kastratidev.github.io/folio/" },
  },

  // -------------------------------------------------------------------------
  // Footer
  // -------------------------------------------------------------------------
  footer: {
    /** PLACEHOLDER URLs: replace with your own profiles, or use [] to hide. */
    social: [
      { label: "GitHub", href: "https://example.com/code" },
      { label: "LinkedIn", href: "https://example.com/profile" },
      { label: "Email", href: "mailto:hello@example.com" },
    ] satisfies Link[],
    /** Delete this line once your own content is in. Use "" to hide it. */
    note: "Demo content: Rowan Vale and every project on this page are fictional placeholders.",
    credit: { label: "Built with Folio Lite", href: "https://github.com/kastratidev/folio-lite" },
    backToTop: "Back to top",
  },

  // -------------------------------------------------------------------------
  // 404 page
  // -------------------------------------------------------------------------
  notFound: {
    eyebrow: "404",
    title: "This page does not exist.",
    text: "The link may be old, or the page has moved.",
    back: "Back to the homepage",
  },

  // -------------------------------------------------------------------------
  // Small labels for screen readers and buttons
  // -------------------------------------------------------------------------
  labels: {
    skipLink: "Skip to content",
    mainNav: "Main",
    toDark: "Switch to dark theme",
    toLight: "Switch to light theme",
    tags: "Tags",
    projectLinks: "Links",
    social: "Social links",
  },
};

export type Site = typeof site;
