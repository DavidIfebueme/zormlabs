import Link from "next/link";
import { GITHUB_URL } from "@/lib/site";
import { RingMark } from "@/components/Doodles";
import { ThemeToggle } from "@/components/ThemeToggle";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="nb-wrap nb-top">
        <Link href="/" className="nb-brand" aria-label="zormlabs home">
          <RingMark className="ring-mark" />
          <span className="nb-brand-text">zormlabs</span>
        </Link>
        <nav className="nb-nav" aria-label="Main">
          <Link href="/#work" className="nb-nav-link nb-nav-extra">
            work
          </Link>
          <Link href="/#projects" className="nb-nav-link nb-nav-extra">
            projects
          </Link>
          <Link href="/blog" className="nb-nav-link">
            blog
          </Link>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="nb-nav-link nb-nav-github"
          >
            github <span aria-hidden="true">↗</span>
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
