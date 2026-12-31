import Image from "next/image";
import Link from "next/link";
import { db } from "@/lib/db";
import { blogPosts } from "@/lib/schema";
import { desc, eq } from "drizzle-orm";
import PortfolioShell from "@/app/_portfolio/PortfolioShell";
import { notes, noteUrl, relatedWork } from "@/app/_portfolio/notes";
import BlogContactCta from "./BlogContactCta";
import b from "./blog.module.css";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Writing & Engineering Notes — Yusuf Saka",
  description:
    "Architecture write-ups, postmortems, and technical notes on cloud platforms, AI systems, and software engineering.",
};

function estimateReadingMinutes(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export default async function BlogPage() {
  const posts = await db
    .select()
    .from(blogPosts)
    .where(eq(blogPosts.published, true))
    .orderBy(desc(blogPosts.createdAt));

  return (
    <PortfolioShell reader>
      <div className={b.page}>
        <Link href="/" className={b.back}>
          ← Back to portfolio
        </Link>

        <header className={b.hero}>
          <div className={b.eyebrow}>
            <i />
            Writing &amp; engineering notes
          </div>
          <h1>
            How I make <em>engineering decisions.</em>
          </h1>
          <p>
            Why I keep the old site running during a deployment, when I trust a cached answer and what I
            missed in a computer vision benchmark.
          </p>
        </header>

        <section className={b.block} aria-labelledby="notes-heading">
          <div className={b.blockHead}>
            <h2 id="notes-heading">
              <small>01</small>Interactive project notes
            </h2>
            <span>{notes.length} notes</span>
          </div>

          <div className={b.notesGrid}>
            {notes.map((note) => {
              const work = relatedWork(note);
              return (
                <article key={note.slug} className={b.noteCard}>
                  <div className={b.noteMeta}>
                    <b>{work.name}</b>
                    <span aria-hidden="true">/</span>
                    <span>{note.category}</span>
                  </div>
                  <h3>
                    <Link href={noteUrl(note)}>{note.title}</Link>
                  </h3>
                  <p>{note.intro}</p>
                  <div className={b.noteFooter}>
                    <Link href={noteUrl(note)}>
                      Read note <span aria-hidden="true">→</span>
                    </Link>
                    <Link href={work.url} className={b.noteProjectLink}>
                      View project ↗
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className={b.block} aria-labelledby="articles-heading">
          <div className={b.blockHead}>
            <h2 id="articles-heading">
              <small>02</small>Published articles
            </h2>
            <span>
              {posts.length} {posts.length === 1 ? "article" : "articles"}
            </span>
          </div>

          {posts.length > 0 ? (
            <div className={b.articleList}>
              {posts.map((post) => {
                const dateLabel = post.createdAt
                  ? new Date(post.createdAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })
                  : "";
                const mins = estimateReadingMinutes(post.content || "");
                return (
                  <article
                    key={post.slug}
                    className={`${b.articleRow} ${post.imageUrl ? "" : b.articleRowNoImage}`}
                  >
                    <div className={b.articleBody}>
                      <div className={b.articleMeta}>
                        {dateLabel && <b>{dateLabel}</b>}
                        <span aria-hidden="true">·</span>
                        <span>{mins} min read</span>
                      </div>
                      <h3>
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>
                      {post.excerpt && <p>{post.excerpt}</p>}
                      <Link href={`/blog/${post.slug}`} className={b.readMore}>
                        Read article <span aria-hidden="true">→</span>
                      </Link>
                    </div>

                    {post.imageUrl && (
                      <Link
                        href={`/blog/${post.slug}`}
                        className={b.articleThumb}
                        aria-label={`Read ${post.title}`}
                      >
                        <Image src={post.imageUrl} alt="" unoptimized width={1280} height={720} />
                      </Link>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className={b.emptyState}>No published articles yet.</div>
          )}
        </section>
        <Link href="/case-studies" className={b.back}>
          Browse case studies →
        </Link>
      </div>
      <BlogContactCta />
    </PortfolioShell>
  );
}
