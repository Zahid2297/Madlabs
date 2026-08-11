"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { navLinks, site } from "@/data/content";
import ThemeToggle from "@/components/layout/ThemeToggle";
import AnchorLink from "@/components/ui/AnchorLink";
import { scrollToId } from "@/lib/scroll";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    lastY.current = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;

      if (open || y < 48) {
        setHidden(false);
      } else if (delta > 6) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }

      lastY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="shell flex h-[4.25rem] items-center justify-between bg-transparent md:h-[5rem]">
          <AnchorLink
            href="/#home"
            className="group relative z-[60] inline-flex items-center"
            onNavigate={closeMenu}
            onClick={(e) => {
              closeMenu();
              if (window.location.pathname === "/" || window.location.pathname === "") {
                e.preventDefault();
                scrollToId("home");
              }
            }}
            aria-label={`${site.name} — Home`}
          >
            <Image
              src="/brand/logo.png"
              alt=""
              width={160}
              height={83}
              priority
              className="h-8 w-auto object-contain transition duration-300 group-hover:opacity-95 md:h-10 lg:h-11"
            />
          </AnchorLink>

          <div className="relative z-[60] flex items-center gap-2 md:gap-3">
            <ThemeToggle />
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex h-11 w-11 items-center justify-center"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="flex w-7 flex-col gap-[7px]">
                <span
                  className={`h-px w-full bg-[var(--fg)] transition duration-300 ${
                    open ? "translate-y-[4px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`h-px w-full bg-[var(--fg)] transition duration-300 ${
                    open ? "-translate-y-[4px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`menu-overlay fixed inset-0 z-40 overflow-hidden transition-[opacity,visibility] duration-500 ${
          open
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="menu-glow" aria-hidden />
        <nav className="shell relative flex h-full flex-col justify-center pb-16 pt-28">
          <ul className="flex flex-col">
            {navLinks.map((link, i) => (
              <li key={link.href}>
                <AnchorLink
                  href={link.href}
                  onNavigate={closeMenu}
                  tabIndex={open ? 0 : -1}
                  className={`menu-link group flex items-baseline gap-4 border-b border-[var(--line)] py-4 md:py-5 ${
                    open ? "menu-link-enter" : ""
                  }`}
                  style={{
                    transitionDelay: open ? `${80 + i * 55}ms` : "0ms",
                    animationDelay: open ? `${80 + i * 55}ms` : "0ms",
                  }}
                >
                  <span className="display relative text-[clamp(2.2rem,7.5vw,4.6rem)] leading-none tracking-[-0.04em]">
                    <span className="menu-link-label">{link.label}</span>
                    <span className="menu-link-underline" aria-hidden />
                  </span>
                </AnchorLink>
              </li>
            ))}
          </ul>
          <a
            href={`mailto:${site.email}`}
            tabIndex={open ? 0 : -1}
            className={`mt-12 inline-flex w-fit text-sm text-[var(--muted)] transition hover:text-[var(--fg)] ${
              open ? "menu-link-enter" : ""
            }`}
            style={{ transitionDelay: open ? `${80 + navLinks.length * 55}ms` : "0ms" }}
          >
            {site.email}
          </a>
        </nav>
      </div>
    </>
  );
}
