"use client";

import { useId, useRef, useState } from "react";
import { faqs } from "@/data/content";
import SplitHeading from "@/components/ui/SplitHeading";
import AnchorLink from "@/components/ui/AnchorLink";
import { gsap, registerGsap, useGSAP } from "@/lib/gsap";

export default function FAQSection() {
  const baseId = useId();
  const root = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  registerGsap();

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>("[data-faq-item]", root.current!);
      gsap.from(items, {
        y: 28,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root.current,
          start: "top 78%",
          once: true,
        },
      });
    },
    { scope: root },
  );

  return (
    <section id="faq" ref={root} className="section section-bg-black scroll-mt-20">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] lg:gap-16 xl:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SplitHeading text="FAQ" className="colossal" type="chars" />
            <p className="mt-5 max-w-sm text-[0.98rem] leading-relaxed text-[var(--muted)] md:mt-6 md:text-[1.05rem]">
              Straight answers on how we work, staff and ship no fluff.
            </p>
            <AnchorLink
              href="/#contact"
              className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[var(--fg)] transition hover:text-[var(--purple)] md:mt-8"
            >
              Still unsure? Talk to us
              <span
                className="inline-block h-px w-8 bg-gradient-to-r from-[var(--purple)] to-[var(--blue)]"
                aria-hidden
              />
            </AnchorLink>
          </div>

          <div className="faq-list relative">
            <div className="faq-list-glow" aria-hidden />
            <ul className="relative m-0 list-none p-0">
              {faqs.map((item, index) => {
                const open = openIndex === index;
                const panelId = `${baseId}-panel-${index}`;
                const buttonId = `${baseId}-btn-${index}`;

                return (
                  <li
                    key={item.q}
                    data-faq-item
                    className={`faq-row ${open ? "is-open" : ""}`}
                  >
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(open ? null : index)}
                      className="faq-trigger group flex w-full items-start gap-4 py-5 text-left sm:gap-5 sm:py-6 md:py-7"
                    >
                      <span className="faq-mark mt-1.5" aria-hidden />
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block text-[1.02rem] leading-snug transition duration-300 sm:text-[1.12rem] md:text-[1.22rem] md:leading-[1.35] ${
                            open
                              ? "heading-gradient font-medium"
                              : "text-[var(--fg)] group-hover:text-[color-mix(in_srgb,var(--fg)_82%,var(--purple))]"
                          }`}
                        >
                          {item.q}
                        </span>
                      </span>
                      <span
                        className={`faq-icon mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center transition duration-300 ${
                          open ? "is-open" : ""
                        }`}
                        aria-hidden
                      >
                        <span className="faq-icon-bar faq-icon-bar-h" />
                        <span className="faq-icon-bar faq-icon-bar-v" />
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="faq-answer pb-6 pl-[1.35rem] pr-2 text-[0.95rem] leading-[1.7] text-[var(--muted)] sm:pb-7 sm:pl-[1.6rem] sm:text-[0.98rem] md:pr-12">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
