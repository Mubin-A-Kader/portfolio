import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredProjects } from "@/content/projects";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "@/components/work/ProjectCard";

export function FeaturedProjects() {
  return (
    <Section id="work" title="Selected work" lead="Three business problems, what made them hard and what changed.">
      <div className="border-b border-line">
        {featuredProjects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
      <Link
        href="/work"
        className="group mt-8 inline-flex items-center gap-1.5 text-[0.9375rem] text-paper-dim transition-colors hover:text-paper"
      >
        All case studies
        <ArrowRight size={15} strokeWidth={1.75} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
      </Link>
    </Section>
  );
}
