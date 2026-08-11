"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Service } from "@/data/services";
import type { ServicePageContent } from "@/data/servicePages";

type Props = {
  service: Service;
  page: ServicePageContent;
};

export default function ServiceDetail({ service, page }: Props) {
  const [activeId, setActiveId] = useState(page.tabs[0]?.id ?? "");

  useEffect(() => {
    const fromHash = window.location.hash.replace("#", "");
    if (fromHash && page.tabs.some((t) => t.id === fromHash)) {
      setActiveId(fromHash);
    }
  }, [page.tabs]);

  const activeTab = useMemo(
    () => page.tabs.find((t) => t.id === activeId) ?? page.tabs[0],
    [activeId, page.tabs],
  );

  const selectTab = (id: string) => {
    setActiveId(id);
    window.history.replaceState(null, "", `#${id}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!activeTab) return null;

  return (
    <div className="section-bg-black min-h-screen pb-24 pt-28 md:pt-32">
      <div className="shell">
        <Link
          href="/#services"
          className="inline-flex items-center gap-2 text-sm text-[var(--muted)] transition hover:text-[var(--fg)]"
        >
          <span aria-hidden>←</span> All services
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-end lg:gap-14">
          <div>
            <h1 className="display text-heading-gradient text-[clamp(2.4rem,6vw,4.2rem)] leading-[0.95] tracking-[-0.04em]">
              {service.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
              {service.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className="svc-tag rounded-full px-3 py-1.5 text-[0.68rem] font-medium uppercase tracking-[0.12em]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--line)]">
            <Image
              src={service.image}
              alt={service.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
              priority
            />
          </div>
        </div>
      </div>

      {page.tabs.length > 1 ? (
        <div className="sticky top-0 z-30 mt-12 border-y border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_92%,transparent)] backdrop-blur-md">
          <div className="shell">
            <nav
              className="flex gap-1 overflow-x-auto py-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              aria-label="Service sections"
            >
              {page.tabs.map((tab) => {
                const active = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => selectTab(tab.id)}
                    className={`shrink-0 rounded-full px-4 py-2 text-sm transition ${
                      active
                        ? "bg-[var(--blue)] text-white"
                        : "text-[var(--muted)] hover:bg-[var(--accent-soft)] hover:text-[var(--fg)]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      ) : (
        <div className="mt-12" />
      )}

      <div className="shell mt-12 md:mt-16">
        <h2 className="display max-w-4xl text-[clamp(1.6rem,3.5vw,2.6rem)] leading-[1.1] tracking-[-0.03em] text-[var(--fg)]">
          {activeTab.headline}
        </h2>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-[var(--muted)] md:text-lg">
          {activeTab.intro}
        </p>

        <div className="mt-14 space-y-0 border-t border-[var(--line)]">
          {activeTab.items.map((item) => (
            <article
              key={item.title}
              className="group grid gap-4 border-b border-[var(--line)] py-9 transition md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] md:gap-12 md:py-11"
            >
              <h3 className="display text-[clamp(1.3rem,2.4vw,1.7rem)] leading-[1.15] tracking-[-0.03em] text-[var(--fg)] md:pt-1">
                <span className="text-heading-gradient transition-[filter] duration-300 group-hover:brightness-110">
                  {item.title}
                </span>
              </h3>
              <p className="max-w-2xl text-[0.98rem] leading-[1.75] text-[var(--muted)] md:text-[1.02rem]">
                {item.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-4 border-t border-[var(--line)] pt-10">
          <Link href="/#contact" className="cta-started">
            <span className="cta-started-bg" aria-hidden />
            <span className="cta-started-shine" aria-hidden />
            <span className="relative z-10">Get Started Now</span>
            <span className="cta-started-arrow relative z-10" aria-hidden>
              →
            </span>
          </Link>
          <Link
            href="/#services"
            className="text-sm text-[var(--muted)] transition hover:text-[var(--fg)]"
          >
            Back to services
          </Link>
        </div>
      </div>
    </div>
  );
}
