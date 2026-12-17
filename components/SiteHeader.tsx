import Link from "next/link";
import { RingMark } from "@/components/Doodles";
import { SiteNav } from "@/components/SiteNav";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="nb-wrap nb-top">
        <Link href="/" className="nb-brand" aria-label="zormlabs home">
          <RingMark className="ring-mark" />
          <span className="nb-brand-text">zormlabs</span>
        </Link>
        <SiteNav />
      </div>
    </header>
  );
}
