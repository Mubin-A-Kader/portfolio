import type { Metadata } from "next";
import { projects } from "@/content/projects";
import { PageHeader, Section } from "@/components/ui/Section";
import { ProjectCard } from "@/components/work/ProjectCard";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies: self-serve enterprise analytics, a private multi-tenant AI platform and trustworthy policy retrieval.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const featured = projects.filter((p) => p.featured && p.status === "published");
  const more = projects.filter((p) => !p.featured && p.status === "published");

  return (
    <>
      <PageHeader
        title="Work"
        intro="Business problems taken from unclear requirement to working system. Each case covers what the organization needed, what made it hard, what I owned and what changed."
      />
      <Section id="featured" title="Selected work">
        <div className="border-b border-line">
          {featured.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </Section>
      {more.length ? (
        <Section id="more" title="More systems" className="pt-0 sm:pt-0 lg:pt-0">
          <div className="border-b border-line">
            {more.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={featured.length + i} variant="compact" />
            ))}
          </div>
        </Section>
      ) : null}
    </>
  );
}
