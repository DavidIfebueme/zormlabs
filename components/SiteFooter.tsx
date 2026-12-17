import Link from "next/link";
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
            {CONTACT_EMAIL} <span aria-hidden="true">↗</span>
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer">
            github <span aria-hidden="true">↗</span>
          </a>
          <Link href="/blog">
            blog <span aria-hidden="true">↗</span>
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
