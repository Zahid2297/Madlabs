"use client";

import { useRef } from "react";
import { faqs } from "@/data/content";
import SplitHeading from "@/components/ui/SplitHeading";
import { gsap, registerGsap, useGSAP } from "@/lib/gsap";

export default function FAQSection() {
  const root = useRef<HTMLElement>(null);
  registerGsap();

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>("[data-faq]", root.current!);
      gsap.from(items, {
        y: 24,
        autoAlpha: 0,
        stagger: 0.06,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 78%" },
      });
    },
    { scope: root },
  );

  return (
    <section id="faq" ref={root} className="section scroll-mt-20">
      <div className="shell">
        <div className="relative mb-10 md:mb-14">
          <SplitHeading text="FAQ" className="colossal" type="chars" />
          <div className="pointer-events-none absolute inset-x-0 bottom-[0.18em] h-px bg-[var(--line)]" />
        </div>

        <div className="mx-auto max-w-3xl">
          {faqs.map((item) => (
            <details
              key={item.q}
              data-faq
              className="faq-item group border-b border-[var(--line)] py-5"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                <span className="text-lg transition duration-300 group-hover:text-[var(--mist)] md:text-xl group-open:heading-gradient">
                  {item.q}
                </span>
                <span className="faq-icon mt-1 text-2xl leading-none text-[var(--gold)] transition duration-300 group-hover:rotate-45 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-2xl pb-1 text-[var(--muted)]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
