import { site } from "@/content/site";
import { SectionHeading, Tag } from "../ui";

export function About() {
  const { eyebrow, title, paragraphs, skillsLabel, skills } = site.about;
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line py-16 sm:py-20">
      <div className="grid gap-8 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-14">
        <SectionHeading eyebrow={eyebrow} title={title} id="about-title" />
        <div className="md:pt-9">
          <div className="flex max-w-2xl flex-col gap-5 text-[1.0625rem] leading-relaxed text-muted">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {skills.length > 0 && (
            <div className="mt-8">
              <h3 className="eyebrow">{skillsLabel}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {skills.map((s) => (
                  <li key={s}>
                    <Tag>{s}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
