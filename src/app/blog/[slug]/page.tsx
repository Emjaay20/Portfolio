import Image from "next/image";
import { db } from "@/lib/db";
import { blogPosts } from "@/lib/schema";
import { eq, and } from "drizzle-orm";
import { notFound } from "next/navigation";
import Link from "next/link";
import { logEvent } from "@/lib/analytics";
import { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import PortfolioShell from "@/app/_portfolio/PortfolioShell";
import BlogContactCta from "../BlogContactCta";
import b from "../blog.module.css";

export const dynamic = "force-dynamic";

function estimateReadingMinutes(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const result = await db
    .select()
    .from(blogPosts)
    .where(and(eq(blogPosts.slug, slug), eq(blogPosts.published, true)));

  const post = result[0];

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: `${post.title} — Yusuf Saka`,
    description: post.excerpt || post.content.slice(0, 160),
    openGraph: {
      title: post.title,
      description: post.excerpt || post.content.slice(0, 160),
      type: "article",
      publishedTime: post.createdAt ? post.createdAt.toISOString() : undefined,
      images: post.imageUrl ? [{ url: post.imageUrl }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt || post.content.slice(0, 160),
      images: post.imageUrl ? [post.imageUrl] : [],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const result = await db
    .select()
    .from(blogPosts)
    .where(and(eq(blogPosts.slug, slug), eq(blogPosts.published, true)));

  const post = result[0];

  if (!post) notFound();

  await logEvent("page_view", `/blog/${slug}`);

  const dateLabel = post.createdAt
    ? new Date(post.createdAt).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";
  const mins = estimateReadingMinutes(post.content || "");

  return (
    <PortfolioShell reader>
      <article className={b.readerWrap}>
        <Link href="/blog" className={b.back}>
          ← All writing &amp; notes
        </Link>

        <header className={b.readerHeader}>
          <div className={b.readerEyebrow}>
            {dateLabel && <b>{dateLabel}</b>}
            <span aria-hidden="true">/</span>
            <span>{mins} min read</span>
          </div>
          <h1>{post.title}</h1>
          {post.excerpt && <p className={b.readerLead}>{post.excerpt}</p>}
        </header>

        {post.imageUrl && (
          <figure className={b.coverFrame}>
            <Image src={post.imageUrl} alt="" unoptimized width={1280} height={720} />
          </figure>
        )}

        <div className={b.articleGrid}>
          <div className={b.markdown}>
            <ReactMarkdown rehypePlugins={[rehypeRaw]}>{post.content}</ReactMarkdown>
          </div>

          <aside className={b.articleAside} aria-label="Article navigation">
            <div className={b.asideLabel}>Explore more</div>
            <Link href="/blog" className={`${b.asideLink} ${b.asideLinkAccent}`}>
              All articles &amp; notes →
            </Link>
            <Link href="/#products" className={b.asideLink}>
              Live products →
            </Link>
            <Link href="/#projects" className={b.asideLink}>
              Personal projects →
            </Link>
          </aside>
        </div>

        <nav className={b.readerNav} aria-label="Article footer navigation">
          <Link href="/blog">← Back to writing</Link>
          <Link href="/">Back to portfolio →</Link>
        </nav>
      </article>
      <BlogContactCta about={post.title} />
    </PortfolioShell>
  );
}
