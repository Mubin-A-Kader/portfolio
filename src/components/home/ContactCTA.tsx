import { ArrowRight } from "lucide-react";
import { contactCta } from "@/content/home";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export function ContactCTA() {
  return (
    <Section id="contact-cta" title="Contact" lead={contactCta.title} intro={contactCta.body}>
      <Button
        href="/contact"
        icon={
          <ArrowRight
            size={16}
            strokeWidth={1.75}
            className="transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden
          />
        }
      >
        {site.hero.secondaryCta.label}
      </Button>
      <dl className="mt-14 grid border-b border-line sm:grid-cols-2 sm:gap-x-10">
        {contactCta.options.map((opt) => (
          <div key={opt.title} className="border-t border-line py-6">
            <dt className="font-medium text-paper">{opt.title}</dt>
            <dd className="mt-1.5 text-paper-dim">{opt.description}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
