import { terrain } from "@/content/home";
import { Section } from "@/components/ui/Section";

/** The environments I work in — shown instead of a technology list. */
export function Terrain() {
  return (
    <Section
      id="terrain"
      title="Where I work"
      lead="Rarely a blank slate. Usually some mix of these."
    >
      <dl className="grid border-b border-line sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3">
        {terrain.map((t) => (
          <div key={t.area} className="border-t border-line py-6">
            <dt className="text-[1.0625rem] font-medium tracking-[-0.01em] text-paper">{t.area}</dt>
            <dd className="mt-1.5 text-paper-dim">{t.detail}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
