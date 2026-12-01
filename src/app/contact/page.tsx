import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { contactCta } from "@/content/home";
import { emailLink, site, type SocialLink } from "@/content/site";
import { PageHeader, Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name} about forward deployed roles or engagements.`,
  alternates: { canonical: "/contact" },
};

function Channel({ link, detail }: { link: SocialLink; detail: string }) {
  const body = (
    <>
      <span className="text-[1.375rem] font-medium tracking-[-0.02em] transition-colors group-hover:text-accent sm:text-[1.625rem]">{link.label}</span>
      <span className="flex min-w-0 items-center gap-3 text-[0.9375rem] break-all text-paper-dim">
        <span className={link.placeholder ? "text-paper-faint italic" : ""}>{detail}</span>
        {link.placeholder ? null : (
          <ArrowUpRight
            size={18}
            strokeWidth={1.6}
            className="shrink-0 transition duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
            aria-hidden
          />
        )}
      </span>
    </>
  );
  const cls = "group flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-6";

  if (link.placeholder) return <div className={cls}>{body}</div>;
  const external = link.href.startsWith("http");
  return (
    <a href={link.href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className={cls}>
      {body}
    </a>
  );
}

export default function ContactPage() {
  const email = emailLink();
  const channels: { link: SocialLink; detail: string }[] = [
    { link: email, detail: email.placeholder ? "Add your email in src/content/site.ts" : (site.contact.email as string) },
    {
      link: site.socials.linkedin,
      detail: "Connect on LinkedIn",
    },
    { link: site.socials.github, detail: site.socials.github.href.replace("https://", "") },
  ];
  if (site.contact.bookingUrl) {
    channels.push({ link: { label: "Book a call", href: site.contact.bookingUrl }, detail: "Pick a time" });
  }

  return (
    <>
      <PageHeader title="Let's talk" intro={contactCta.body} />
      <Section id="channels" title="Get in touch">
        <div className="grid gap-14 lg:grid-cols-9 lg:gap-x-10">
          <ul className="divide-y divide-line border-b border-line lg:col-span-5 [&>li:first-child>*]:pt-0">
            {channels.map((c) => (
              <li key={c.link.label}>
                <Channel link={c.link} detail={c.detail} />
              </li>
            ))}
          </ul>

          <aside className="lg:col-span-4">
            <h2 className="text-[1.1875rem] tracking-[-0.015em]">What to include</h2>
            <dl className="mt-6 space-y-6">
              {contactCta.options.map((opt) => (
                <div key={opt.title}>
                  <dt className="font-medium text-paper">{opt.title}</dt>
                  <dd className="mt-1 text-paper-dim">{opt.description}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 border-t border-line pt-6 text-paper-dim">
              A short note on the problem, your timeline and the team involved is enough to start.
            </p>
          </aside>
        </div>
      </Section>
    </>
  );
}
