import { site, type Project } from "@/content/site";
import { Icon } from "../icons";
import { SectionHeading, Tag } from "../ui";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-xl font-semibold tracking-[-0.02em]">{project.title}</h3>
        <span className="shrink-0 font-mono text-xs text-faint">{project.year}</span>
      </div>
      <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{project.summary}</p>
      {project.tags.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={site.labels.tags}>
          {project.tags.map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
        </ul>
      )}
      {project.links.length > 0 && (
        <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label={`${project.title}: ${site.labels.projectLinks}`}>
          {project.links.map((l, i) => (
            <li key={l.label}>
              <a
                href={l.href}
                className={`inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-colors ${
                  i === 0 ? "bg-fg text-bg hover:opacity-90" : "border border-line-strong hover:bg-sunken"
                }`}
              >
                {l.label}
                <span className="sr-only"> ({project.title})</span>
                <Icon name="arrowUpRight" className="size-4" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export function Work() {
  const { eyebrow, title, subtitle } = site.work;
  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-line py-16 sm:py-20">
      <SectionHeading eyebrow={eyebrow} title={title} id="work-title">
        {subtitle}
      </SectionHeading>
      <ul className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 md:gap-6">
        {site.projects.map((p) => (
          <li key={p.title}>
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}
