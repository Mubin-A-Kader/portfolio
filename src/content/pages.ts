/**
 * Copy for the secondary pages. Text in [square brackets] is placeholder copy
 * to replace with your own words.
 */

export const engineeringPage = {
  intro:
    "How I go from an unclear business problem to a system that runs in production — and keeps getting better once it does.",
  principles: [
    {
      title: "Start from the bottleneck, not the technology",
      body: "The first question is where time, money or trust is being lost. The tooling comes after. Some problems don't need AI at all, and saying so early saves everyone time.",
    },
    {
      title: "Measure before you trust",
      body: "A system that looks right in a demo can be wrong most of the time. I agree how success is measured on real questions and real data, then let the results decide what ships. That is how SQL accuracy went from 15% to 46% instead of staying a feeling.",
    },
    {
      title: "Work with the existing system",
      body: "Businesses run on systems that already exist. I integrate with their data, permissions and tools instead of asking the business to change for my solution.",
    },
    {
      title: "Design for what goes wrong",
      body: "Missing data, ambiguous questions, unavailable services, users without access. A trustworthy system handles these on purpose — including abstaining when it has no reliable answer.",
    },
    {
      title: "Leave it operable",
      body: "A system is finished when the team that owns it can run, monitor and change it without me. Handover is part of the work, not an afterthought.",
    },
  ],
};

export const aboutPage = {
  intro: "I turn complex business problems into intelligent, reliable systems that deliver real-world outcomes.",
  bio: [
    "Most of my work starts with a problem the business can describe but can't yet solve: people who can't get answers from their own data, sensitive information that is blocking AI adoption, knowledge locked away in documents. My job is to understand that problem in its real context and turn it into a system that works.",
    "That usually means stepping into an unfamiliar environment — learning the workflows, sitting with the people who feel the problem, reading code I didn't write and data that isn't clean — and then making practical decisions under the constraints that are really there: security rules, legacy systems, limited time and expectations that shift as the work progresses.",
    "The part I care about most comes after the demo. Getting a system into production, measuring how it actually performs and improving it until people rely on it is where the value is, and where most AI projects stop short.",
    "I'm looking for forward deployed and AI systems roles where I work close to the people who have the problem, and I'm responsible for the outcome, not just the code.",
  ],
  /** TODO: education, certifications etc. Leave empty to hide. */
  education: [] as { period: string; title: string; org: string }[],
};

export const writingPage = {
  intro: "Short notes from taking AI systems into real business environments.",
};
