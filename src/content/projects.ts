/**
 * Case studies.
 *
 * Add, remove or reorder entries here — the homepage, /work and the
 * /work/[slug] pages are all generated from this list.
 *
 * Each case study is written as a business story: what the organization
 * needed, what made it hard, what I owned, what was delivered and what
 * changed. Only include outcomes you can stand behind in an interview.
 * Where there is no measured number, the outcome is stated qualitatively.
 */

export type Outcome = {
  value: string;
  label: string;
};

export type Project = {
  slug: string;
  name: string;
  /** One-line, outcome-first statement shown on cards and the case-study header. */
  summary: string;
  /** Short problem area shown above the name, e.g. "Data access". */
  category: string;
  /** Focus areas (problems and qualities), not technologies. */
  tags: string[];
  featured: boolean;
  status: "published" | "placeholder";
  year?: string;
  role?: string;
  links?: { label: string; href: string }[];
  /** Optional visual shown on the case-study page. Files live in /public. */
  media?: { kind: "image" | "video"; src: string; alt: string; width: number; height: number };
  caseStudy?: {
    overview: string;
    /** What the organization needed, in business terms. */
    need: string;
    /** What made it difficult. */
    challenges: string[];
    /** What I personally contributed and decided. */
    contribution: string[];
    /** What was delivered. */
    delivered: string[];
    /** What changed as a result. */
    outcomes: Outcome[];
    /** Optional honest context for the outcomes. */
    outcomeNote?: string;
    /** Optional, shown last and small. Leave empty unless asked about it. */
    tools?: string[];
  };
};

export const projects: Project[] = [
  {
    slug: "enterprise-analytics",
    name: "Self-serve enterprise analytics",
    category: "Data access · Decision support",
    summary:
      "Business users asked questions of a complex enterprise database in plain language and built their own dashboards, without queuing behind the few people who knew the schema.",
    tags: ["Self-serve reporting", "Measured accuracy", "Complex schemas"],
    featured: true,
    status: "published",
    // TODO: confirm wording of your role.
    role: "Engineer on the delivery team",
    links: [],
    media: {
      kind: "video",
      src: "/work/enterprise-analytics.mp4",
      alt: "Video showing the enterprise analytics system",
      width: 640,
      height: 360,
    },
    caseStudy: {
      overview:
        "An AI-powered analytics system that let business users interact with a complex enterprise database in plain language and turn the answers into dashboards. I helped build it, with a focus on the question that decides whether anyone trusts it: are the generated queries actually right?",
      need:
        "Business teams needed answers from data held in a large, complex database. Every new question depended on a small group of people who understood the schema, so reports were slow and many questions were never asked at all. The organization wanted business users to reach answers and dashboards themselves, without trading away correctness.",
      challenges: [
        "The database was designed for applications, not for questions. Table and column names rarely matched the words business users used, and key business definitions lived in people's heads rather than in the data.",
        "Accuracy started low. Only around 15% of generated queries returned the correct result on the evaluation questions — fine for a demo, not for decisions.",
        "A wrong number looks exactly like a right one. Users could not easily tell a subtly incorrect query from a correct one, so every improvement had to be measured, not assumed.",
        "Expectations moved as stakeholders saw what was possible, and the dashboard scope grew with them.",
      ],
      // TODO: check each point reflects what you personally did.
      contribution: [
        "Worked with business users to understand the questions they actually needed answered and the reports they were rebuilding by hand.",
        "Improved the context the system worked from — tables, relationships and business terms — so plain-language questions mapped to the right data.",
        "Judged changes against a fixed set of real business questions, so progress was decided by results rather than by how a demo looked.",
        "Built dashboard charts with the team, turning recurring business questions into views people could come back to.",
      ],
      delivered: [
        "A plain-language way into a complex enterprise database",
        "42 dashboard charts covering recurring business questions",
        "A repeatable way to measure query accuracy on real questions",
        "A system business users could work with directly",
      ],
      outcomes: [
        { value: "15% → 46%", label: "SQL accuracy on real business questions" },
        { value: "42", label: "Dashboard charts delivered" },
        { value: "Direct", label: "Business users query data and build dashboards themselves" },
      ],
      outcomeNote:
        "46% is a large improvement, not a finished job. Knowing the exact number, rather than guessing, is what made it possible to decide where the system could be relied on and what to fix next.",
    },
  },
  {
    slug: "private-ai-platform",
    name: "Private AI platform",
    category: "Data governance · Enterprise adoption",
    summary:
      "A multi-tenant AI platform that organizations could adopt without giving up control of their data — isolation, controlled access and governance designed in from the start.",
    tags: ["Tenant isolation", "Controlled access", "Data governance"],
    featured: true,
    status: "published",
    // TODO: confirm wording of your role.
    role: "Engineer, architecture and delivery",
    links: [],
    caseStudy: {
      overview:
        "A privacy-focused AI platform built for organizations that want the benefits of AI assistance but cannot send sensitive data into tools they do not control. The work was less about the AI itself and more about making it safe to say yes to.",
      need:
        "Organizations wanted AI to speed up everyday work, but security and compliance teams needed clear answers first: where does our data live, who can reach it, and what is the AI allowed to see? Without those answers, AI adoption either stalled or happened informally, outside any governance.",
      challenges: [
        "Many organizations on one platform, with no path for one tenant's data to reach another — in storage, in search, or in what the AI could see.",
        "Access had to follow each organization's own rules: who can see which data, who can administer, and who can change configuration.",
        "Governance had to be practical. Controls that slowed down everyday work would push people back to unapproved tools.",
        "Security review comes before adoption. The design had to make sense to the people approving it, not only to engineers.",
      ],
      // TODO: check each point reflects what you personally did.
      contribution: [
        "Built tenant isolation into the architecture, so separation between organizations was enforced by the system rather than by convention.",
        "Implemented controlled access, so users — and the AI acting for them — only reached data their role allowed.",
        "Put governance controls in place covering where data is stored, how it is accessed and what is recorded, in a form a security team could review.",
        "Worked through adoption concerns with stakeholders, turning security questions into concrete design decisions.",
      ],
      delivered: [
        "Multi-tenant architecture with isolation between organizations",
        "Role-based, controlled access to data and AI capabilities",
        "Data governance controls a security review can assess",
        "A platform built for real enterprise rollout, not a pilot",
      ],
      outcomes: [
        { value: "Isolated", label: "Each organization's data separated by design" },
        { value: "Controlled", label: "Access follows each organization's own roles" },
        { value: "Reviewable", label: "Governance a security team can assess and approve" },
      ],
      outcomeNote:
        "The real test for this kind of system is whether a cautious organization can approve it. Every design decision was made with that review in mind.",
    },
  },
  {
    slug: "policy-intelligence",
    name: "Policy intelligence",
    category: "Knowledge retrieval · Trust",
    summary:
      "Answers from internal policy that respect who may see what, cite the exact source — and say so plainly when there is no reliable evidence.",
    tags: ["Permission-aware retrieval", "Verifiable answers", "Knows when to abstain"],
    featured: true,
    status: "published",
    // TODO: confirm wording of your role.
    role: "Engineer, architecture and delivery",
    // { label: "Source", href: "https://github.com/Mubin-A-Kader/helios-policy-assistant" }
    links: [],
    caseStudy: {
      overview:
        "A knowledge retrieval system for internal policy. People ask a question and get an answer drawn only from documents they are allowed to see, with citations to the exact passages — or a clear statement that no reliable evidence was found.",
      need:
        "People needed fast, correct answers from a large and changing body of policy documents. Searching by hand was slow, and the answer often depended on who you asked. A general-purpose chatbot was not acceptable: it could expose documents to the wrong people and give confident answers no policy supported.",
      challenges: [
        "Not everyone may see every document. Permissions had to be respected before anything reached the AI, not filtered out afterwards.",
        "In policy, a plausible wrong answer is worse than no answer, because people act on what they are told.",
        "Users had to be able to check an answer for themselves, so every claim needed to point back to its source.",
        "Policy documents overlap, get revised and sometimes contradict each other. The system had to cope with imperfect source material.",
      ],
      // TODO: check each point reflects what you personally did.
      contribution: [
        "Built permission-aware retrieval, so each person's search only covers documents they are allowed to access.",
        "Required every answer to cite the passages it relies on, so a user can verify it in seconds.",
        "Designed the system to abstain — to say no reliable evidence was found — instead of guessing when sources were missing or weak.",
        "Tested behaviour on realistic questions, including ones the documents could not answer.",
      ],
      delivered: [
        "Policy answers scoped to each user's permissions",
        "Citations to the exact source passage for every answer",
        "A clear abstain path when evidence is missing or weak",
        "Test questions covering both answerable and unanswerable cases",
      ],
      outcomes: [
        { value: "Permission-aware", label: "Answers only draw on documents the user may access" },
        { value: "Cited", label: "Every answer points back to its source" },
        { value: "Abstains", label: "Says so when reliable evidence is missing" },
      ],
      outcomeNote:
        "In this kind of system, trust is the product. An assistant that knows when not to answer is one people keep using.",
    },
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const publishedProjects = projects.filter((p) => p.status === "published");

export function getProject(slug: string) {
  return publishedProjects.find((p) => p.slug === slug);
}
