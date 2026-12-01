import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { emailLink, navigation, site, type SocialLink } from "@/content/site";
import { Container } from "@/components/ui/Container";

function FooterLink({ link }: { link: SocialLink }) {
  const external = link.href.startsWith("http");
  return (
    <a
      href={link.href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="group inline-flex items-center gap-1 text-paper-dim transition-colors hover:text-paper"
    >
      {link.label}
      <ArrowUpRight
        size={14}
        strokeWidth={1.6}
        className="opacity-0 transition-opacity group-hover:opacity-100"
        aria-hidden
      />
    </a>
  );
}

/** Cached at build time; refreshed on each deploy. */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  const all: SocialLink[] = [site.socials.linkedin, site.socials.github, emailLink(), site.socials.resume];
  const links = all.filter((link) => !link.placeholder);

  return (
    <footer className="mt-8">
      <Container>
        <div className="grid gap-10 border-t border-line py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-10">
          <div className="sm:col-span-2 lg:col-span-3">
            <p className="text-[0.9375rem] font-medium text-paper">{site.name}</p>
            <p className="mt-1 text-[0.9375rem] text-paper-dim">{site.role}</p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3 lg:col-start-7">
            <p className="t-label">Pages</p>
            <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
              {navigation.slice(1).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-paper-dim transition-colors hover:text-paper">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="t-label">Elsewhere</p>
            <ul className="mt-4 space-y-2.5 text-[0.9375rem]" aria-label="Elsewhere">
              {links.map((link) => (
                <li key={link.label}>
                  <FooterLink link={link} />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-1 border-t border-line py-6 text-[0.875rem] text-paper-faint sm:flex-row sm:justify-between">
          <p>
            © <CopyrightYear /> {site.name}
          </p>
          {site.location ? <p>{site.location}</p> : null}
        </div>
      </Container>
    </footer>
  );
}
