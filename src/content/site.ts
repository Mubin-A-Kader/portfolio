/**
 * Central site configuration.
 *
 * Everything personal lives here: name, copy, contact details and links.
 * Values marked `TODO` are placeholders — replace them with your real details.
 * Nothing in this file has been invented: links you haven't supplied are left
 * as placeholders and are flagged with `placeholder: true` so the UI can treat
 * them accordingly.
 */

export type SocialLink = {
  label: string;
  href: string;
  /** true while the link is still a placeholder (rendered as non-clickable) */
  placeholder?: boolean;
};

export const site = {
  name: "Mubin Kader",
  initials: "MK",
  role: "AI Systems Engineer · Forward Deployed",
  /** TODO: set to your production domain once it's live (no trailing slash). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  /** TODO: your city / timezone, e.g. "Kochi, India · IST". Leave empty to hide. */
  location: "",
  availability: "Open to forward deployed and AI systems roles, and selected engagements",

  hero: {
    headline: "Complex business problems,",
    /** Rendered in the accent colour after the headline. */
    headlineAccent: "solved in production.",
    intro: [
      "I turn complex business problems into intelligent, reliable systems that deliver real-world outcomes.",
      "I step into unfamiliar environments, learn how the work really happens, find the bottleneck and integrate AI into the systems a business already runs — then stay with it through production and beyond.",
    ],
    primaryCta: { label: "See the outcomes", href: "/work" },
    secondaryCta: { label: "Start a conversation", href: "/contact" },
  },

  seo: {
    title: "Mubin Kader — AI Systems Engineer, Forward Deployed",
    description:
      "I turn complex business problems into intelligent, reliable systems that deliver real-world outcomes: self-serve analytics, private AI platforms and trustworthy knowledge retrieval, taken all the way to production.",
    keywords: [
      "Mubin Kader",
      "AI Systems Engineer",
      "Forward Deployed Engineer",
      "Enterprise AI",
      "AI in production",
      "Data governance",
      "Self-serve analytics",
    ],
  },

  contact: {
    email: "mubinmattel@gmail.com",
    /** TODO: a Calendly / Cal.com link if you take booked calls. Leave empty to hide. */
    bookingUrl: "",
  },

  socials: {
    linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/mubin-abdul-kader-77ba12151/" },
    github: { label: "GitHub", href: "https://github.com/Mubin-A-Kader" },
    /** TODO: add your résumé as /public/resume.pdf, then set href to "/resume.pdf". */
    resume: { label: "Résumé", href: "#", placeholder: true },
  } satisfies Record<string, SocialLink>,
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Approach", href: "/engineering" },
  { label: "Writing", href: "/writing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

/** Email link helper — returns null while the email is still a placeholder. */
export function emailLink(): SocialLink {
  const email = site.contact.email as string;
  return email
    ? { label: "Email", href: `mailto:${email}` }
    : { label: "Email", href: "#", placeholder: true };
}
