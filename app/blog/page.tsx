import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Squiggle } from "@/components/Doodles";
import { ScrollFadeText } from "@/components/ScrollFadeText";
import { formatPostDate, getAllPosts } from "@/lib/posts";
import { OG_IMAGE, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "blog",
  description: "notes from the zormlabs bench: what we're building, what broke, and what we figured out.",
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    url: "/blog",
    siteName: SITE_NAME,
    title: "blog — zormlabs",
    description: "notes from the zormlabs bench: what we're building, what broke, and what we figured out.",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "blog — zormlabs",
    description: "notes from the zormlabs bench: what we're building, what broke, and what we figured out.",
    images: [OG_IMAGE.url],
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="nb-wrap blog-index">
      <header className="blog-head">
        <Link className="blog-back" href="/">
          <ArrowLeft /> back to zormlabs
        </Link>
        <h1>
          notes from
          <br />
          <span className="nb-name">the bench.</span>
        </h1>
        <ScrollFadeText
          className="nb-lede"
          text="short write-ups on what we're building, what broke, and what we figured out."
        />
      </header>

      <section aria-label="All posts">
        <div className="nb-sec-head" data-reveal="0">
          <h2>all posts</h2>
          <Squiggle className="nb-squiggle" />
          <span className="nb-side">
            {posts.length} {posts.length === 1 ? "entry" : "entries"}
          </span>
        </div>
        {posts.length > 0 ? (
          <ol className="blog-list">
            {posts.map((post, index) => (
              <li key={post.slug} data-reveal={String(index)}>
                <Link href={`/blog/${post.slug}`} className="blog-row">
                  <span className="blog-row-top">
                    <span className="nb-idx">{formatPostDate(post.date)}</span>
                    <span className="blog-row-meta">{post.readingMinutes} min read</span>
                  </span>
                  <span className="blog-row-title">{post.title}</span>
                  <span className="blog-row-desc">{post.description}</span>
                  {post.tags.length > 0 ? (
                    <span className="blog-row-tags">{post.tags.join(" · ")}</span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ol>
        ) : (
          <p className="nb-empty">first notes are coming soon.</p>
        )}
      </section>

      <div className="blog-foot-link">
        <Link className="nb-go" href="/">
          back to the lab <ArrowUpRight />
        </Link>
        <a className="blog-rss" href="/blog/rss.xml">
          rss <ArrowUpRight />
        </a>
      </div>
    </div>
  );
}
