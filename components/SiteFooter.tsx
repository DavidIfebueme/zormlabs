import Link from "next/link";
import { ArrowUpRight } from "@/components/Doodles";
import { CONTACT_EMAIL, GITHUB_URL } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="nb-foot" data-reveal="0">
      <div className="nb-wrap">
        <h2>say hi</h2>
        <p>
          building something odd, teaching something hard, or just want to compare notes? write to
          us.
        </p>
        <div className="nb-links">
          <a href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL} <ArrowUpRight />
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer">
            github <ArrowUpRight />
          </a>
          <Link href="/blog">
            blog <ArrowUpRight />
          </Link>
        </div>
        <div className="nb-base">
          <span>© 2026 zormlabs</span>
          <span>ink, paper &amp; a little javascript</span>
        </div>
      </div>
    </footer>
  );
}
