import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { approach } from "@/content/home";
import { Section } from "@/components/ui/Section";

export function EngineeringApproach({ showLink = true }: { showLink?: boolean }) {
  return (
    <Section
      id="approach"
      title="How I work"
      lead="Three things I own on every piece of work: understanding the problem, engineering the solution and delivering it into production."
    >
      <ol className="border-b border-line">
        {approach.map((item, i) => (
          <li key={item.step} className="grid gap-x-10 gap-y-1 border-t border-line py-6 sm:grid-cols-9">
            <div className="flex items-baseline gap-4 sm:col-span-3">
              <span className="t-label tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-[1.1875rem] tracking-[-0.015em]">{item.step}</h3>
            </div>
            <p className="pl-9 text-paper-dim sm:col-span-6 sm:pl-0">{item.description}</p>
          </li>
        ))}
      </ol>
      {showLink ? (
        <Link
          href="/engineering"
          className="group mt-8 inline-flex items-center gap-1.5 text-[0.9375rem] text-paper-dim transition-colors hover:text-paper"
        >
          More on my approach
          <ArrowRight size={15} strokeWidth={1.75} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
      ) : null}
    </Section>
  );
}
