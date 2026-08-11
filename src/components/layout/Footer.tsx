"use client";

import { site } from "@/data/content";
import AnchorLink from "@/components/ui/AnchorLink";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#projects", label: "Projects" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
] as const;

export default function Footer() {
  return (
    <footer className="footer-shell relative isolate overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-[var(--blue)]/50 to-transparent"
        aria-hidden
      />

      <div className="shell pb-10 pt-16 md:pb-12 md:pt-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between md:gap-12">
          <div>
            <AnchorLink
              href="/#home"
              className="display text-heading-gradient text-3xl transition hover:opacity-90 md:text-4xl"
            >
              {site.shortName.toUpperCase()}
            </AnchorLink>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--footer-fg)]">
              What can we do for you? Write to{" "}
              <a
                href={`mailto:${site.email}`}
                className="text-[var(--fg)] underline decoration-[var(--blue)]/50 underline-offset-4 transition hover:decoration-[var(--purple)]"
              >
                {site.email}
              </a>
              .
            </p>
          </div>

          <nav
            className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[var(--footer-fg)]"
            aria-label="Footer"
          >
            {links.map((link) => (
              <AnchorLink
                key={link.href}
                href={link.href}
                className="transition hover:text-[var(--fg)]"
              >
                {link.label}
              </AnchorLink>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--line)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[var(--footer-muted)]">
            © {new Date().getFullYear()} {site.name}
          </p>
          <div
            className="h-1 w-24 rounded-full bg-gradient-to-r from-[var(--blue)] via-[var(--mist)]/40 to-[var(--purple)]"
            aria-hidden
          />
        </div>
      </div>
    </footer>
  );
}
