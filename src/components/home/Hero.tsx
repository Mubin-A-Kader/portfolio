import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  const { hero } = site;

  return (
    <section aria-labelledby="hero-heading" className="pt-32 pb-16 sm:pt-40 sm:pb-20 lg:pt-44">
      <Container>
        <p className="text-[0.9375rem] text-paper-dim">
          <span className="text-paper">{site.name}</span>
          <span aria-hidden className="mx-2 text-paper-faint">
            /
          </span>
          {site.role}
        </p>

        <h1 id="hero-heading" className="t-display mt-6 max-w-[16ch]">
          {hero.headline}{" "}
          <span className="text-accent">{hero.headlineAccent}</span>
        </h1>

        <div className="mt-8 max-w-[38rem] space-y-4 text-[1.125rem] leading-relaxed text-paper-dim sm:text-[1.1875rem]">
          {hero.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button
            href={hero.primaryCta.href}
            icon={
              <ArrowRight
                size={16}
                strokeWidth={1.75}
                className="transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden
              />
            }
          >
            {hero.primaryCta.label}
          </Button>
          <Button href={hero.secondaryCta.href} variant="secondary">
            {hero.secondaryCta.label}
          </Button>
        </div>

        <figure className="mt-16 overflow-hidden rounded-lg border border-line bg-ink-raised sm:mt-20">
          <video
            src="/home-reel.mp4"
            poster="/home-reel-poster.jpg"
            aria-label="Showreel"
            width={1280}
            height={720}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="aspect-video h-auto w-full object-cover"
          />
        </figure>
      </Container>
    </section>
  );
}
