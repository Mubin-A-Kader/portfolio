import { Hero } from "@/components/home/Hero";
import { CredibilityStrip } from "@/components/home/CredibilityStrip";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { Services } from "@/components/home/Services";
import { Engagements } from "@/components/home/Engagements";
import { EngineeringApproach } from "@/components/home/EngineeringApproach";
import { Terrain } from "@/components/home/Terrain";
import { ContactCTA } from "@/components/home/ContactCTA";
import { site } from "@/content/site";

function PersonJsonLd() {
  const sameAs = Object.values(site.socials)
    .filter((s) => !("placeholder" in s && s.placeholder) && s.href.startsWith("http"))
    .map((s) => s.href);
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    url: site.url,
    sameAs,
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default function HomePage() {
  return (
    <>
      <PersonJsonLd />
      <Hero />
      <CredibilityStrip />
      <FeaturedProjects />
      <Services />
      <EngineeringApproach />
      <Engagements />
      <Terrain />
      <ContactCTA />
    </>
  );
}
