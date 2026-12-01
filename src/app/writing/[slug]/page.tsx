import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { articles, formatDate, getArticle } from "@/content/writing";
import { Container } from "@/components/ui/Container";
import { ContactCTA } from "@/components/home/ContactCTA";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(props: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: `/writing/${article.slug}` },
    openGraph: { type: "article", title: article.title, description: article.summary, url: `/writing/${article.slug}` },
  };
}

export default async function ArticlePage(props: PageProps<"/writing/[slug]">) {
  const { slug } = await props.params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <>
      <article>
        <Container className="pt-32 pb-8 sm:pt-40">
          <Link
            href="/writing"
            className="inline-flex items-center gap-1.5 text-[0.9375rem] text-paper-dim transition-colors hover:text-paper"
          >
            <ArrowLeft size={15} strokeWidth={1.7} aria-hidden />
            All writing
          </Link>

          <header className="pt-10 pb-12">
            <p className="t-label">{formatDate(article.date)}</p>
            <h1 className="t-display mt-4 max-w-[20ch]">{article.title}</h1>
            <p className="mt-6 max-w-[40rem] text-[1.125rem] text-paper-dim sm:text-[1.1875rem]">{article.summary}</p>
          </header>

          <div className="prose-body border-t border-line pt-10 text-[1.0625rem] leading-relaxed sm:text-[1.125rem]">
            {article.body.map((p) =>
              p.startsWith("## ") ? (
                <h2 key={p} className="!mt-10 text-[1.25rem] font-medium tracking-[-0.015em] text-paper">
                  {p.slice(3)}
                </h2>
              ) : (
                <p key={p}>{p}</p>
              ),
            )}
          </div>
        </Container>
      </article>
      <ContactCTA />
    </>
  );
}
