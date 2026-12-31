import Link from "next/link";
import Image from "next/image";
import { desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { caseStudies } from "@/lib/schema";
import PortfolioShell from "@/app/_portfolio/PortfolioShell";
import ContactFooter from "@/app/_portfolio/ContactFooter";
import b from "../blog/blog.module.css";

export const metadata = { title: "Case studies — Yusuf Saka" };

export default async function CaseStudiesPage() {
  const studies = await db
    .select()
    .from(caseStudies)
    .where(eq(caseStudies.published, true))
    .orderBy(desc(caseStudies.createdAt));
  return (
    <PortfolioShell reader>
      <div className={b.page}>
        <Link className={b.back} href="/#projects">
          ← Personal projects
        </Link>
        <header className={b.hero}>
          <h1>Case studies</h1>
        </header>
        <div className={b.articleList}>
          {studies.map((study) => (
            <article
              key={study.id}
              className={`${b.articleRow} ${study.imageUrl ? "" : b.articleRowNoImage}`}
            >
              <div className={b.articleBody}>
                <h3>
                  <Link href={`/case-studies/${study.slug}`}>{study.title}</Link>
                </h3>
                {study.summary && <p>{study.summary}</p>}
                <Link href={`/case-studies/${study.slug}`} className={b.readMore}>
                  Read case study →
                </Link>
              </div>
              {study.imageUrl && (
                <div className={b.articleThumb}>
                  <Image src={study.imageUrl} alt="" width={620} height={360} unoptimized />
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
      <ContactFooter />
    </PortfolioShell>
  );
}
