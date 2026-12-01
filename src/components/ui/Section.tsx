import type { ReactNode } from "react";
import { Container } from "./Container";

/**
 * The one section layout used across the site: a narrow left rail holding the
 * section name, and a wide content column holding an optional lead statement,
 * supporting intro and the section body. Stacks on small screens.
 */
export function Section({
  id,
  title,
  lead,
  intro,
  children,
  className = "",
}: {
  id?: string;
  title: string;
  lead?: string;
  intro?: string;
  children?: ReactNode;
  className?: string;
}) {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section id={id} aria-labelledby={headingId} className={`py-14 sm:py-16 lg:py-20 ${className}`}>
      <Container>
        <div className="grid gap-y-8 border-t border-line pt-6 lg:grid-cols-12 lg:gap-x-10">
          <h2 id={headingId} className="text-[0.9375rem] font-medium tracking-normal text-paper lg:col-span-3">
            {title}
          </h2>
          <div className="min-w-0 lg:col-span-9">
            {lead || intro ? (
              <div className="mb-10 max-w-[40rem] sm:mb-12">
                {lead ? <p className="t-lead text-paper">{lead}</p> : null}
                {intro ? <p className={`text-paper-dim ${lead ? "mt-5" : ""}`}>{intro}</p> : null}
              </div>
            ) : null}
            {children}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function PageHeader({ title, intro }: { title: string; intro?: ReactNode }) {
  return (
    <Container className="pt-32 pb-4 sm:pt-40">
      <h1 className="t-display max-w-[18ch]">{title}</h1>
      {intro ? <div className="mt-6 max-w-[40rem] text-[1.125rem] text-paper-dim sm:text-[1.1875rem]">{intro}</div> : null}
    </Container>
  );
}
