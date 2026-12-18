import Link from "next/link";
import { ArrowUpRight } from "@/components/Doodles";

export default function NotFound() {
  return (
    <div className="nb-wrap not-found">
      <p className="nb-fig">404</p>
      <h1>this page wandered off.</h1>
      <p className="nb-lede">we looked under the bench. it isn&apos;t there.</p>
      <Link className="nb-go" href="/">
        back to zormlabs <ArrowUpRight />
      </Link>
    </div>
  );
}
