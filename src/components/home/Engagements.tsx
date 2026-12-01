import { engagements } from "@/content/home";
import { Section } from "@/components/ui/Section";

export function Engagements() {
  return (
    <Section
      id="engagements"
      title="Ways to work together"
      lead="Pick the model that fits the stage you're at. Scope is agreed up front."
    >
      <dl className="grid border-b border-line sm:grid-cols-2 sm:gap-x-10">
        {engagements.map((e) => (
          <div key={e.title} className="border-t border-line py-7">
            <dt className="text-[1.1875rem] font-medium tracking-[-0.015em] text-paper">{e.title}</dt>
            <dd className="mt-2 text-paper-dim">{e.description}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
