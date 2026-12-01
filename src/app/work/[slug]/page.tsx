import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProject, publishedProjects } from "@/content/projects";
import { isPlaceholder } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";

export function generateStaticParams() {
  return publishedProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.caseStudy?.overview ?? project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: project.name, description: project.summary, url: `/work/${project.slug}` },
  };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-y-6 border-t border-line pt-6 pb-16 sm:pb-20 lg:grid-cols-12 lg:gap-x-10">
      <h2 className="text-[0.9375rem] font-medium tracking-normal text-paper lg:col-span-3">{title}</h2>
      <div className="min-w-0 lg:col-span-9">{children}</div>
    </section>
  );
}

/** Renders placeholder copy in a muted style so it's obvious what still needs writing. */
function Copy({ text, className = "" }: { text: string; className?: string }) {
  return <p className={`${isPlaceholder(text) ? "text-paper-faint italic" : "text-paper-dim"} ${className}`}>{text}</p>;
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="max-w-[66ch] space-y-4">
      {items.map((item) => (
        <li key={item} className="flex gap-4">
          <span aria-hidden className="mt-[0.8em] h-px w-4 shrink-0 bg-paper-faint" />
          <Copy text={item} />
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project || !project.caseStudy) notFound();

  const cs = project.caseStudy;
  const index = publishedProjects.findIndex((p) => p.slug === project.slug);
  const next = publishedProjects[(index + 1) % publishedProjects.length];
  const facts = [
    { label: "Role", value: project.role },
    { label: "Year", value: project.year },
  ].filter((f) => f.value);

  return (
    <article>
      <Container className="pt-32 sm:pt-40">
        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 text-[0.9375rem] text-paper-dim transition-colors hover:text-paper"
        >
          <ArrowLeft size={15} strokeWidth={1.7} aria-hidden />
          All work
        </Link>

        <header className="pt-10 pb-16 sm:pb-20">
          <p className="t-label text-paper-dim">{project.category}</p>
          <h1 className="t-display mt-4">
            {project.name}
          </h1>
          <p className="mt-6 max-w-[40rem] text-[1.125rem] text-paper-dim sm:text-[1.1875rem]">{project.summary}</p>

          <div className="mt-12 grid gap-8 border-t border-line pt-6 lg:grid-cols-12 lg:gap-x-10">
            <dl className="grid grid-cols-2 gap-6 lg:col-span-6">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="t-label">{f.label}</dt>
                  <dd className={`mt-1 ${isPlaceholder(f.value) ? "text-paper-faint italic" : "text-paper"}`}>
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>
            <ul className="flex flex-wrap content-start gap-2 lg:col-span-6 lg:justify-end" aria-label="Focus areas">
              {project.tags.map((tag) => (
                <li key={tag}>
                  <Tag>{tag}</Tag>
                </li>
              ))}
            </ul>
          </div>

          {project.links?.length ? (
            <ul className="mt-8 flex flex-wrap gap-5">
              {project.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-paper underline-offset-4 hover:text-accent hover:underline"
                  >
                    {l.label}
                    <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </header>

        {project.media ? (
          <figure className="mb-16 overflow-hidden rounded-lg border border-line bg-ink-raised sm:mb-20">
            {project.media.kind === "video" ? (
              <video
                src={project.media.src}
                aria-label={project.media.alt}
                width={project.media.width}
                height={project.media.height}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="aspect-video h-auto w-full object-cover"
              />
            ) : (
            <Image
              src={project.media.src}
              alt={project.media.alt}
              width={project.media.width}
              height={project.media.height}
              unoptimized
              priority
              className="aspect-video h-auto w-full object-cover"
            />
            )}
          </figure>
        ) : null}

        <Block title="Overview">
          <p className="max-w-[42rem] text-[1.25rem] leading-relaxed tracking-[-0.01em] text-paper sm:text-[1.375rem]">{cs.overview}</p>
        </Block>

        <Block title="What they needed">
          <Copy text={cs.need} className="max-w-[66ch]" />
        </Block>

        <Block title="What made it hard">
          <List items={cs.challenges} />
        </Block>

        <Block title="What I owned">
          <List items={cs.contribution} />
        </Block>

        <Block title="What was delivered">
          <ul className="grid sm:grid-cols-2 sm:gap-x-10">
            {cs.delivered.map((d) => (
              <li key={d} className="border-b border-line py-3.5 text-paper first:pt-0 sm:[&:nth-child(2)]:pt-0">
                {d}
              </li>
            ))}
          </ul>
        </Block>

        <Block title="What changed">
          <dl className="grid sm:grid-cols-3 sm:gap-x-10">
            {cs.outcomes.map((o) => (
              <div key={o.label} className="flex flex-col-reverse justify-end gap-2 border-b border-line py-6 first:pt-0 sm:pt-0">
                <dt className="text-[0.9375rem] text-paper-dim">{o.label}</dt>
                <dd className="text-[1.875rem] leading-tight font-medium tracking-[-0.03em] text-paper">{o.value}</dd>
              </div>
            ))}
          </dl>
          {cs.outcomeNote ? <Copy text={cs.outcomeNote} className="mt-8 max-w-[66ch]" /> : null}
        </Block>

        {cs.tools?.length ? (
          <Block title="Tools">
            <ul className="flex flex-wrap gap-2">
              {cs.tools.map((t) => (
                <li key={t}>
                  <Tag>{t}</Tag>
                </li>
              ))}
            </ul>
          </Block>
        ) : null}
      </Container>

      {next && next.slug !== project.slug ? (
        <Container>
        <Link href={`/work/${next.slug}`} className="group flex items-end justify-between gap-6 border-t border-line py-14 sm:py-16">
            <div>
              <p className="t-label">Next case study</p>
              <p className="mt-3 text-[1.875rem] leading-tight font-medium tracking-[-0.03em] transition-colors group-hover:text-accent sm:text-[2.25rem]">
                {next.name}
              </p>
            </div>
            <ArrowUpRight
              size={28}
              strokeWidth={1.4}
              className="shrink-0 text-paper-faint transition duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
              aria-hidden
            />
        </Link>
      </Container>
      ) : null}
    </article>
  );
}
