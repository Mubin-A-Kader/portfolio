/**
 * Homepage section content. Edit freely — components read from here.
 */

/** Proof points shown under the hero. Only real, defensible outcomes. */
export const credibility = [
  { value: "15% → 46%", label: "SQL accuracy on real business questions" },
  { value: "42", label: "Dashboard charts delivered to business users" },
  { value: "Multi-tenant", label: "Private AI platform with governance built in" },
  { value: "Cites or abstains", label: "Policy answers backed by evidence, or none" },
] as const;

/** Business problems I get brought in to solve. */
export const services = [
  {
    title: "People can't get answers from their own data",
    description:
      "The data exists, but only a few people understand the database well enough to use it. I build systems that let business users ask questions and build reports themselves, and I measure whether the answers are right.",
    outcomes: ["Self-serve answers", "Measured accuracy", "Dashboards people use"],
  },
  {
    title: "Sensitive data is blocking AI adoption",
    description:
      "Security and compliance can't approve tools they can't control. I build AI platforms with isolation, controlled access and governance designed in, so the security review can end in a yes.",
    outcomes: ["Tenant isolation", "Controlled access", "Governance by design"],
  },
  {
    title: "Knowledge is locked in documents",
    description:
      "Policies, procedures and contracts that people search by hand or ask around about. I build retrieval that respects permissions, cites its sources and abstains when the evidence isn't there.",
    outcomes: ["Permission-aware search", "Verifiable answers", "Honest abstention"],
  },
  {
    title: "The pilot works. Production doesn't.",
    description:
      "A demo that impressed stakeholders but can't handle real data, real users or real load. I take it the rest of the way: hardening, integration, monitoring and the unglamorous work in between.",
    outcomes: ["Production hardening", "Monitoring", "Clean handover"],
  },
  {
    title: "AI has to fit what's already there",
    description:
      "Existing codebases, legacy systems, internal APIs and databases nobody wants to touch. I integrate with them rather than around them, so the business doesn't have to change to suit the solution.",
    outcomes: ["System integration", "Legacy-aware design", "No rip-and-replace"],
  },
  {
    title: "The requirement is still vague",
    description:
      "Stakeholders can describe the pain but not the solution. I work with them to find the real bottleneck, agree what success looks like and scope something that can actually ship.",
    outcomes: ["Workflow discovery", "Clear success criteria", "Scoped delivery"],
  },
] as const;

export const engagements = [
  {
    title: "Forward deployed",
    description:
      "Embedded with your team and stakeholders, working inside your systems until the solution runs in production.",
  },
  {
    title: "Problem discovery",
    description:
      "A short, fixed-scope engagement to map the workflow, find the real bottleneck and agree a plan with clear success criteria.",
  },
  {
    title: "Build and ship",
    description: "End-to-end delivery of a defined system, from the first design decision to production and handover.",
  },
  {
    title: "Full-time",
    description: "Open to full-time roles as a forward deployed or AI systems engineer.",
  },
] as const;

/** The three dimensions of how I work. */
export const approach = [
  {
    step: "Understand the business",
    description:
      "Before any design, I learn how the work actually happens: the workflows, the people involved, where time and trust are lost, and what a good outcome looks like to them. Vague requests become concrete problems with agreed measures of success.",
  },
  {
    step: "Engineer under real constraints",
    description:
      "Real environments come with existing code, legacy systems, imperfect data, security rules and limited time. I design for those constraints instead of around them, choose the simplest approach that works and make trade-offs visible to the people they affect.",
  },
  {
    step: "Own it through production",
    description:
      "Shipping is the middle, not the end. I take systems into production, measure how they perform on real use and keep improving them as the business and its expectations change.",
  },
] as const;

/** The environments I'm used to working in. Replaces a technology list. */
export const terrain = [
  { area: "Existing codebases", detail: "Code written by other people, for other reasons, that has to keep running." },
  { area: "Legacy systems", detail: "Older systems the business depends on and can't switch off." },
  { area: "Imperfect data", detail: "Inconsistent schemas, missing definitions and documents that contradict each other." },
  { area: "Security requirements", detail: "Access rules, data boundaries and reviews that come before go-live." },
  { area: "APIs and infrastructure", detail: "Internal services, databases and deployment environments already in place." },
  { area: "Changing expectations", detail: "Stakeholders who see what's possible and ask for more, mid-project." },
] as const;

export const contactCta = {
  title: "Have a problem that needs to become a working system?",
  body: "Tell me about the problem: the workflow, the data and the constraints. I'm open to full-time roles and selected engagements.",
  options: [
    {
      title: "Hiring",
      description:
        "Forward deployed and AI systems engineering roles. Share the team, the problems it owns and what success looks like in the first six months.",
    },
    {
      title: "Engagements",
      description:
        "A business problem that needs a working system. Share the workflow, the systems involved and your timeline.",
    },
  ],
} as const;
