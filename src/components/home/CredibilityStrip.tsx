import { credibility } from "@/content/home";
import { Container } from "@/components/ui/Container";

export function CredibilityStrip() {
  return (
    <section aria-label="At a glance">
      <Container>
        <dl className="grid grid-cols-2 border-t border-line lg:grid-cols-4">
          {credibility.map((item) => (
            <div
              key={item.value}
              className="flex flex-col-reverse justify-end gap-1 border-line py-5 pr-4 sm:pr-6 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0 lg:py-8"
            >
              <dt className="text-[0.9375rem] text-paper-dim">{item.label}</dt>
              <dd className="text-[1.25rem] font-medium tracking-[-0.02em] text-paper">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
