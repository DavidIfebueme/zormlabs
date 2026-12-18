"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowDownSmall, ArrowUpRight } from "@/components/Doodles";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CONTACT_EMAIL, GITHUB_URL } from "@/lib/site";

type NavLink = {
  href: string;
  label: string;
  number: string;
  arrow: "down" | "up-right";
  extra: boolean;
};

const navLinks: NavLink[] = [
  { href: "/#work", label: "work", number: "01", arrow: "down", extra: true },
  { href: "/#projects", label: "projects", number: "02", arrow: "down", extra: true },
  { href: "/blog", label: "blog", number: "03", arrow: "up-right", extra: false },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;

    const close = () => setOpen(false);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      if (panelRef.current?.contains(event.target)) return;
      if (buttonRef.current?.contains(event.target)) return;
      setOpen(false);
    };

    const desktop = window.matchMedia("(min-width: 681px)");
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) close();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", onBreakpoint);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <nav className="nb-nav" aria-label="Main">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`nb-nav-link${link.extra ? " nb-nav-extra" : ""}`}
          >
            {link.label}
          </Link>
        ))}
        <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="nb-nav-link nb-nav-github">
          github <ArrowUpRight />
        </a>
        <ThemeToggle />
        <button
          ref={buttonRef}
          type="button"
          className={`menu-toggle${open ? " is-open" : ""}`}
          aria-label={open ? "close menu" : "open menu"}
          aria-expanded={open}
          aria-controls="nb-mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="menu-bars" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </button>
      </nav>

      {open ? (
        <nav ref={panelRef} id="nb-mobile-menu" className="nb-mobile-menu" aria-label="Mobile">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="nb-menu-link" onClick={closeMenu}>
              <span className="nb-menu-no">{link.number}</span>
              <span>{link.label}</span>
              <span className="nb-menu-arrow" aria-hidden="true">
                {link.arrow === "down" ? <ArrowDownSmall /> : <ArrowUpRight />}
              </span>
            </Link>
          ))}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="nb-menu-link"
            onClick={closeMenu}
          >
            <span className="nb-menu-no">04</span>
            <span>github</span>
            <span className="nb-menu-arrow" aria-hidden="true">
              <ArrowUpRight />
            </span>
          </a>
          <div className="nb-menu-foot">
            <span>say hi</span>
            <a href={`mailto:${CONTACT_EMAIL}`} onClick={closeMenu}>
              {CONTACT_EMAIL} <ArrowUpRight />
            </a>
          </div>
        </nav>
      ) : null}
    </>
  );
}
