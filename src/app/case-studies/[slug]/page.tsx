import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { after } from "next/server";
import { cache } from "react";
import { and, eq } from "drizzle-orm";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import { db } from "@/lib/db";
import { caseStudies } from "@/lib/schema";
import { logEvent } from "@/lib/analytics";
import PortfolioShell from "@/app/_portfolio/PortfolioShell";
import ContactFooter from "@/app/_portfolio/ContactFooter";
import b from "../../blog/blog.module.css";

const getStudy = cache(async (slug: string) => {
  const [study] = await db
    .select()
    .from(caseStudies)
    .where(and(eq(caseStudies.slug, slug), eq(caseStudies.published, true)))
    .limit(1);
  return study ?? notFound();
});

type Props = PageProps<"/case-studies/[slug]">;
export async function generateMetadata({ params }: Props) {
  const study = await getStudy((await params).slug);
  const title = study.title + " — Yusuf Saka";
  const description = study.summary ?? undefined;
  const images = study.imageUrl ? [study.imageUrl] : [];
  return {
    title,
    description,
    openGraph: { title, description, type: "article", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
export default async function CaseStudyDetail({ params }: Props) {
  const { slug } = await params;
  const study = await getStudy(slug);
  after(() => logEvent("page_view", "/case-studies/" + slug));
  return (
    <PortfolioShell reader>
      <article className={b.readerWrap}>
        <Link className={b.back} href="/case-studies">
          ← All case studies
        </Link>
        <header className={b.readerHeader}>
          <div className={b.readerEyebrow}>
            Case study{" "}
            {study.createdAt && (
              <span>{study.createdAt.toLocaleDateString("en-GB", { dateStyle: "long" })}</span>
            )}
          </div>
          <h1>{study.title}</h1>
          {study.summary && <p className={b.readerLead}>{study.summary}</p>}
        </header>
        {study.imageUrl && (
          <figure className={b.coverFrame}>
            <Image src={study.imageUrl} width={1280} height={720} unoptimized alt="" />
          </figure>
        )}
        <div className={b.markdown}>
          <ReactMarkdown rehypePlugins={[rehypeRaw]}>{study.content}</ReactMarkdown>
        </div>
      </article>
      <ContactFooter about={study.title} />
    </PortfolioShell>
  );
}
