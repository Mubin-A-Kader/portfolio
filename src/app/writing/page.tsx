import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { writingPage } from "@/content/pages";
import { articles, formatDate } from "@/content/writing";
import { PageHeader, Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Writing",
  description: writingPage.intro,
  alternates: { canonical: "/writing" },
};

export default function WritingPage() {
  return (
    <>
      <PageHeader title="Writing" intro={writingPage.intro} />
      <Section id="articles" title="Articles">
        <ul className="divide-y divide-line border-y border-line">
          {articles.map((a) => (
            <li key={a.slug}>
              <Link href={`/writing/${a.slug}`} className="group grid gap-2 py-7 sm:grid-cols-9 sm:gap-x-10">
                <span className="t-label sm:col-span-2 sm:pt-1">{formatDate(a.date)}</span>
                <div className="sm:col-span-6">
                  <h3 className="t-title transition-colors group-hover:text-accent">{a.title}</h3>
                  <p className="mt-2 text-paper-dim">{a.summary}</p>
                </div>
                <ArrowUpRight
                  size={20}
                  strokeWidth={1.5}
                  className="hidden justify-self-end text-paper-dim transition-colors group-hover:text-accent sm:col-span-1 sm:block"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
