import { services } from "@/content/home";
import { Section } from "@/components/ui/Section";

export function Services() {
  return (
    <Section
      id="services"
      title="What I solve"
      lead="I'm usually brought in when the problem is clear to the business but the path to a working system isn't."
    >
      <ul className="grid border-b border-line md:grid-cols-2 md:gap-x-10">
        {services.map((service) => (
          <li key={service.title} className="border-t border-line py-8">
            <h3 className="text-[1.1875rem] tracking-[-0.015em]">{service.title}</h3>
            <p className="mt-2 text-paper-dim">{service.description}</p>
            <ul className="t-label mt-4 flex flex-wrap gap-x-4 gap-y-1" aria-label="Outcomes">
              {service.outcomes.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
