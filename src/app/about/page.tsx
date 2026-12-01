import type { Metadata } from "next";
import { aboutPage } from "@/content/pages";
import { site } from "@/content/site";
import { isPlaceholder } from "@/lib/content";
import { PageHeader, Section } from "@/components/ui/Section";
import { ContactCTA } from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}, ${site.role}.`,
  alternates: { canonical: "/about" },
};

function muted(text: string) {
  return isPlaceholder(text) ? "text-paper-faint italic" : "";
}

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About" intro={aboutPage.intro} />

      <Section id="background" title="Background">
        <div className="prose-body text-[1.125rem] leading-relaxed">
          {aboutPage.bio.map((p) => (
            <p key={p} className={muted(p)}>
              {p}
            </p>
          ))}
        </div>
      </Section>

      {aboutPage.education.length ? (
        <Section id="education" title="Education">
          <ul className="divide-y divide-line border-b border-line [&>li:first-child]:pt-0">
            {aboutPage.education.map((e) => (
              <li key={e.title} className="grid gap-1 py-6 sm:grid-cols-9 sm:gap-x-10">
                <span className="t-label sm:col-span-2 sm:pt-1">{e.period}</span>
                <p className="sm:col-span-7">
                  {e.title}
                  <span className="text-paper-dim">, {e.org}</span>
                </p>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <ContactCTA />
    </>
  );
}
