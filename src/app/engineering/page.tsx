import type { Metadata } from "next";
import { engineeringPage } from "@/content/pages";
import { isPlaceholder } from "@/lib/content";
import { PageHeader, Section } from "@/components/ui/Section";
import { EngineeringApproach } from "@/components/home/EngineeringApproach";
import { Terrain } from "@/components/home/Terrain";
import { Services } from "@/components/home/Services";

export const metadata: Metadata = {
  title: "Approach",
  description: "How Mubin Kader turns unclear business problems into systems that run in production.",
  alternates: { canonical: "/engineering" },
};

export default function EngineeringPage() {
  return (
    <>
      <PageHeader title="Approach" intro={engineeringPage.intro} />
      <EngineeringApproach showLink={false} />
      <Section id="principles" title="Principles" lead="What I hold to when the trade-offs get hard.">
        <ul className="divide-y divide-line border-y border-line">
          {engineeringPage.principles.map((p) => (
            <li key={p.title} className="grid gap-x-10 gap-y-1 py-6 sm:grid-cols-9">
              <h3 className="text-[1.1875rem] tracking-[-0.015em] sm:col-span-3">{p.title}</h3>
              <p className={`sm:col-span-6 ${isPlaceholder(p.body) ? "text-paper-faint italic" : "text-paper-dim"}`}>
                {p.body}
              </p>
            </li>
          ))}
        </ul>
      </Section>
      <Services />
      <Terrain />
    </>
  );
}
