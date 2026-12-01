import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";

type Props = {
  project: Project;
  index?: number;
  headingLevel?: "h2" | "h3";
  /** "feature" shows outcomes alongside the summary; "compact" omits them. */
  variant?: "feature" | "compact";
};

/**
 * An editorial project row: meta, name and summary, then outcomes. Rows are
 * separated by hairlines rather than boxed as cards. The whole row is the link.
 */
export function ProjectCard({ project, index, headingLevel = "h3", variant = "feature" }: Props) {
  const Heading = headingLevel;
  const href = `/work/${project.slug}`;
  const outcomes = variant === "feature" ? (project.caseStudy?.outcomes ?? []) : [];

  return (
    <article className="group relative grid gap-y-6 border-t border-line py-9 sm:py-10 md:grid-cols-9 md:gap-x-10">
      <div className={outcomes.length ? "md:col-span-5" : "md:col-span-9"}>
        <p className="t-label flex flex-wrap gap-x-3">
          {typeof index === "number" ? <span>{String(index + 1).padStart(2, "0")}</span> : null}
          <span className="text-paper-dim">{project.category}</span>
          {project.year ? <span>{project.year}</span> : null}
        </p>

        <Heading className="mt-4 flex items-center gap-2 text-[1.875rem] leading-tight tracking-[-0.03em] sm:text-[2.25rem]">
          <Link
            href={href}
            className="transition-colors duration-150 group-hover:text-accent after:absolute after:inset-0 focus-visible:outline-none"
          >
            {project.name}
          </Link>
          <ArrowUpRight
            size={22}
            strokeWidth={1.5}
            className="shrink-0 text-paper-faint transition duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
            aria-hidden
          />
        </Heading>

        <p className="mt-3 max-w-[34rem] text-paper-dim">{project.summary}</p>

        <ul className="t-label mt-6 flex flex-wrap gap-x-4 gap-y-1" aria-label="Focus areas">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>

      {outcomes.length ? (
        <dl className="self-start divide-y divide-line border-t border-line md:col-span-4 md:border-t-0">
          {outcomes.map((o) => (
            <div key={o.label} className="flex flex-col-reverse gap-0.5 py-3 md:first:pt-0 md:last:pb-0">
              <dt className="text-[0.9375rem] text-paper-dim">{o.label}</dt>
              <dd className="text-[1.25rem] font-medium tracking-[-0.02em] text-paper">{o.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </article>
  );
}
