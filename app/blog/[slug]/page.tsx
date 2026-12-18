import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/Doodles";
import { ScrollFadeText } from "@/components/ScrollFadeText";
import { formatPostDate, getAllPosts, getPost } from "@/lib/posts";
import { OG_IMAGE, SITE_NAME } from "@/lib/site";

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const path = `/blog/${post.slug}`;
  const title = `${post.title} — zormlabs`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      siteName: SITE_NAME,
      title,
      description: post.description,
      publishedTime: `${post.date}T00:00:00.000Z`,
      authors: [SITE_NAME],
      tags: post.tags,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.description,
      images: [OG_IMAGE.url],
    },
  };
}

export default async function BlogPostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const posts = getAllPosts();
  const index = posts.findIndex((item) => item.slug === post.slug);
  const newer = index > 0 ? posts[index - 1] : null;
  const older = index >= 0 && index < posts.length - 1 ? posts[index + 1] : null;

  return (
    <article className="nb-wrap post">
      <Link className="blog-back" href="/blog">
        <ArrowLeft /> all posts
      </Link>

      <header className="post-head">
        <p className="post-meta">
          <span>{formatPostDate(post.date)}</span>
          <span aria-hidden="true">·</span>
          <span>{post.readingMinutes} min read</span>
        </p>
        <h1>{post.title}</h1>
        <ScrollFadeText className="nb-lede" text={post.description} />
        {post.tags.length > 0 ? <p className="post-tags">{post.tags.join(" · ")}</p> : null}
      </header>

      <div className="post-body prose" dangerouslySetInnerHTML={{ __html: post.html }} />

      <footer className="post-foot" data-reveal="0">
        <nav className="post-nav" aria-label="More posts">
          {newer ? (
            <Link href={`/blog/${newer.slug}`} className="post-nav-link">
              <span>
                <ArrowLeft /> newer
              </span>
              {newer.title}
            </Link>
          ) : (
            <span />
          )}
          {older ? (
            <Link href={`/blog/${older.slug}`} className="post-nav-link post-nav-next">
              <span>
                older <ArrowRight />
              </span>
              {older.title}
            </Link>
          ) : null}
        </nav>
        <div className="post-base">
          <span>written at zormlabs</span>
          <Link href="/blog">
            back to blog <ArrowUpRight />
          </Link>
        </div>
      </footer>
    </article>
  );
}
