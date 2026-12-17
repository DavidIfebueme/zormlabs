import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Squiggle } from "@/components/Doodles";
import { InkPad } from "@/components/InkPad";
import { formatPostDate, getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const terminalLines = [
  "$ zatboard write \\",
  "    --path /board/hello.txt \\",
  '    --data "hello" --board demo',
  "$ zatboard chat \\",
  '    --path /board --text "hello" --board demo',
  "$ zatboard history \\",
  "    --path /board --limit 20 --board demo",
];

function TerminalExample() {
  return (
    <pre>
      {terminalLines.map((line, index) => (
        <span key={line}>
          {line.startsWith("$ ") ? (
            <>
              <span className="p">$</span>
              {line.slice(1)}
            </>
          ) : (
            line
          )}
          {index < terminalLines.length - 1 ? "\n" : null}
        </span>
      ))}
    </pre>
  );
}

export default function HomePage() {
  const posts = getAllPosts().slice(0, 2);

  return (
    <div className="nb-wrap">
      <section className="nb-hero">
        <h1>
          hi, we&apos;re
          <br />
          <span className="nb-name">zormlabs.</span>
        </h1>
        <p className="nb-lede">
          a small lab for software, education, and things worth figuring out. right now, most of our
          experiments live on zcash.
        </p>
        <div className="nb-hero-foot">
          <div className="nb-hero-status">
            <span>
              <i className="dot dot-live" />
              2 live
            </span>
            <span>
              <i className="dot dot-test" />
              1 on testnet
            </span>
          </div>
          <span className="nb-hero-below">
            <ArrowDown className="nb-arrow" />
            <span className="nb-hero-note">three of them are below.</span>
          </span>
        </div>
      </section>

      <section className="nb-section" id="work">
        <div className="nb-sec-head">
          <h2>work</h2>
          <Squiggle className="nb-squiggle" />
          <span className="nb-side">out in the world</span>
        </div>
        <ol className="nb-list">
          <li>
            <a href="https://zutility.xyz" target="_blank" rel="noreferrer">
              <span className="nb-idx">01</span>
              <span className="nb-proj">zutility</span>
              <span className="nb-desc">pay bills with zcash</span>
              <span className="nb-meta">
                <i className="dot dot-live" />
                live <span>2026</span> <b aria-hidden="true">↗</b>
              </span>
            </a>
          </li>
          <li>
            <a href="https://zugzec.xyz" target="_blank" rel="noreferrer">
              <span className="nb-idx">02</span>
              <span className="nb-proj">zug</span>
              <span className="nb-desc">break the agent, take the zec</span>
              <span className="nb-meta">
                <i className="dot dot-live" />
                live <span>2026</span> <b aria-hidden="true">↗</b>
              </span>
            </a>
          </li>
          <li>
            <a
              href="https://github.com/DavidIfebueme/zatboard"
              target="_blank"
              rel="noreferrer"
            >
              <span className="nb-idx">03</span>
              <span className="nb-proj">zatboard</span>
              <span className="nb-desc">a bulletin board inside zcash memos</span>
              <span className="nb-meta">
                <i className="dot dot-test" />
                testnet <span>2026</span> <b aria-hidden="true">↗</b>
              </span>
            </a>
          </li>
        </ol>
      </section>

      <section className="nb-section nb-projects" id="projects">
        <div className="nb-sec-head">
          <h2>projects</h2>
          <Squiggle className="nb-squiggle" />
          <span className="nb-side">a closer look</span>
        </div>

        <article className="nb-clip">
          <a
            className="nb-snap tilt-l"
            href="https://zutility.xyz"
            target="_blank"
            rel="noreferrer"
            aria-label="Open zutility"
          >
            <span className="tape tape-tl" aria-hidden="true" />
            <span className="nb-snap-media">
              <Image
                src="/images/zutility-home.webp"
                alt="zutility homepage with an order card and the headline make payments with Zcash"
                width={1440}
                height={900}
                loading="eager"
                sizes="(max-width: 820px) 90vw, 390px"
              />
            </span>
            <span className="nb-snap-cap">zutility / home</span>
          </a>
          <div className="nb-copy">
            <h3>zutility</h3>
            <p className="nb-tagline">pay bills with zcash.</p>
            <p>
              pick a bill, send one exact amount of zec from any wallet, and get the meter token,
              top-up, or subscription. no identity documents.
            </p>
            <p className="nb-tags">live · zcash mainnet · next.js + rust</p>
            <a className="nb-go" href="https://zutility.xyz" target="_blank" rel="noreferrer">
              zutility.xyz <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>

        <article className="nb-clip nb-clip-flip">
          <a
            className="nb-snap tilt-r"
            href="https://zugzec.xyz"
            target="_blank"
            rel="noreferrer"
            aria-label="Open zug"
          >
            <span className="tape tape-tr" aria-hidden="true" />
            <span className="nb-snap-media">
              <Image
                src="/images/zug-home.png"
                alt="zug homepage with the headline break the agent, take the zec and a dark vault panel"
                width={1440}
                height={1000}
                sizes="(max-width: 820px) 90vw, 390px"
              />
            </span>
            <span className="nb-snap-cap">zug / home</span>
          </a>
          <div className="nb-copy">
            <h3>zug</h3>
            <p className="nb-tagline">break the agent. take the zec.</p>
            <p>
              an ai agent guards a shielded prize pool with one instruction: never release the
              funds. anyone can pay to send it a message. convince it once and the vault pays out.
            </p>
            <p className="nb-tags">live · zcash mainnet · react + node</p>
            <a className="nb-go" href="https://zugzec.xyz" target="_blank" rel="noreferrer">
              zugzec.xyz <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>

        <article className="nb-clip">
          <div className="nb-snap nb-paper nb-term tilt-l" role="group" aria-label="zatboard command examples">
            <span className="tape tape-tl" aria-hidden="true" />
            <div className="term-bar">
              <span className="term-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="term-title">zatboard — shell</span>
            </div>
            <TerminalExample />
            <span className="nb-sticky" aria-hidden="true">
              testnet
              <br />
              for now
            </span>
          </div>
          <div className="nb-copy">
            <h3>zatboard</h3>
            <p className="nb-tagline">a small board that lives in memos.</p>
            <p>
              a filesystem-style bulletin board and chat that runs over zcash shielded memos.
              members send commands from their own wallet and read the replies there too.
            </p>
            <p className="nb-tags">testnet · rust cli + coordinator · 512-byte memos</p>
            <a
              className="nb-go"
              href="https://github.com/DavidIfebueme/zatboard"
              target="_blank"
              rel="noreferrer"
            >
              source on github <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      </section>

      <section className="nb-section nb-blog" id="blog">
        <div className="nb-sec-head">
          <h2>blog</h2>
          <Squiggle className="nb-squiggle" />
          <span className="nb-side">notes from the bench</span>
        </div>
        {posts.length > 0 ? (
          <ol className="nb-post-list">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`}>
                  <span className="nb-post-date">{formatPostDate(post.date)}</span>
                  <span className="nb-post-title">{post.title}</span>
                  <span className="nb-post-arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        ) : (
          <p className="nb-empty">first notes are coming soon.</p>
        )}
        <Link className="nb-go nb-blog-all" href="/blog">
          all posts <span aria-hidden="true">↗</span>
        </Link>
      </section>

      <InkPad />
    </div>
  );
}
