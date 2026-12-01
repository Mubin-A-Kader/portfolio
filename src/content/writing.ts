/**
 * Short articles. Each entry becomes a page at /writing/[slug].
 * Body is a list of paragraphs; a paragraph starting with "## " renders as a subheading.
 */

export type Article = {
  slug: string;
  title: string;
  summary: string;
  /** ISO date, e.g. "2026-12-01". */
  date: string;
  body: string[];
};

export const articles: Article[] = [
  {
    slug: "accuracy-is-the-product",
    title: "From 15% to 46%: accuracy is the product",
    summary:
      "Plain-language analytics demos well. Whether it's useful depends on one number most teams never measure.",
    date: "2026-12-01",
    body: [
      "Letting business users ask a database questions in plain English is one of the easiest AI demos to impress with. Type a question, get a chart. The room nods.",
      "The trouble is that a wrong number looks exactly like a right one. A query that joins the wrong table or misreads a business term still returns a clean result. Nobody in the room can tell, and that is the dangerous part.",
      "## Measure on real questions",
      "On the enterprise analytics system I worked on, the first honest measurement was sobering: around 15% of generated queries returned the correct result on a set of real business questions. The demo had looked far better than that.",
      "That number changed the conversation. Instead of debating whether the system “felt” good, we had a fixed set of questions and a score. Every change was judged by whether the score moved, not by whether a single example looked right.",
      "## Most of the problem is context",
      "Much of the gap was not the model. It was the distance between how the database was built and how people talk about the business. Columns named for applications, definitions that lived in people's heads, several tables that could plausibly answer the same question. Closing that gap is unglamorous work, and it is where most of the improvement came from.",
      "## 46% is not done",
      "Accuracy reached 46%, alongside 42 dashboard charts delivered for recurring questions. That is a big step, and it is also clearly not finished. The value of knowing the exact number is that you can decide, honestly, where the system can be relied on and what to improve next.",
      "If you're building something similar, measure first. The demo will lie to you. The number won't.",
    ],
  },
  {
    slug: "teaching-ai-to-say-i-dont-know",
    title: "Teaching an AI system to say “I don't know”",
    summary: "In policy and compliance work, a confident wrong answer costs more than no answer at all.",
    date: "2026-11-24",
    body: [
      "Most AI assistants are built to always answer. For casual use that's fine. For internal policy, it is the wrong default.",
      "People act on policy answers. They approve expenses, share data and make commitments based on what they're told. A plausible but unsupported answer doesn't just fail to help; it creates risk that nobody notices until later.",
      "## Three rules",
      "When I worked on a policy retrieval system, the design came down to three rules.",
      "First, only search what the person is allowed to see. Permissions have to be applied before anything reaches the model, not filtered out of the answer afterwards. If a document is outside your access, the system should behave as if it doesn't exist.",
      "Second, every answer cites its source. Not a vague reference to a document, but the passage the answer relies on, so the reader can check it in seconds.",
      "Third, abstain when the evidence isn't there. If the retrieved sources are missing, weak or contradictory, the right response is to say so plainly and point the person somewhere useful.",
      "## Abstaining builds trust",
      "Teams sometimes worry that “I couldn't find reliable evidence for that” will make the system look weak. In practice it does the opposite. Once people see the system decline when it should, they start trusting the answers it does give.",
      "Testing has to reflect this too. A good test set includes questions the documents cannot answer, and counts a correct abstention as a pass.",
    ],
  },
  {
    slug: "designing-for-the-security-review",
    title: "Designing AI for the security review, not the demo",
    summary: "Enterprise AI usually stalls at approval, not at the model. Design for the person who has to say yes.",
    date: "2026-11-17",
    body: [
      "A lot of enterprise AI projects don't fail technically. They stall in a meeting with security and compliance, where three questions go unanswered: where does our data live, who can reach it, and what is the AI allowed to see?",
      "When those questions don't have clear answers, one of two things happens. Adoption stops, or people start using unapproved tools on their own, which is worse.",
      "## Isolation by design",
      "On a private, multi-tenant AI platform, the first requirement was that one organization's data could never reach another, in storage, in search or in what the AI could see. That separation needs to be enforced by the system itself, not by convention or careful coding in every feature.",
      "## Access that follows existing rules",
      "Organizations already have opinions about who can see what. The platform should follow them: users, and the AI acting on their behalf, only reach data their role allows. Inventing a new permission model just for AI is a fast way to lose the review.",
      "## Governance people can actually use",
      "Controls that slow down everyday work push people back to tools nobody approved. Good governance is mostly invisible to the user and very visible to the reviewer: clear records of where data is stored, how it's accessed and what happened.",
      "The test of this kind of system isn't the demo. It's whether a cautious organization can look at the design and say yes.",
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
