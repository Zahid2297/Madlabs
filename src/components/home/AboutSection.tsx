"use client";

import Image from "next/image";
import { useRef } from "react";
import { site } from "@/data/content";
import { presence } from "@/data/locations";
import SplitHeading from "@/components/ui/SplitHeading";
import Reveal from "@/components/ui/Reveal";
import { gsap, registerGsap, useGSAP } from "@/lib/gsap";

export default function AboutSection() {
  const root = useRef<HTMLElement>(null);
  registerGsap();

  useGSAP(
    () => {
      const nodes = gsap.utils.toArray<HTMLElement>("[data-count]", root.current!);
      nodes.forEach((node) => {
        const end = Number(node.dataset.count || 0);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: end,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: node, start: "top 90%", once: true },
          onUpdate: () => {
            node.textContent = Math.floor(obj.val).toString();
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="about" ref={root} className="section section-bg-black scroll-mt-20">
      <div className="shell">
        <div className="relative mb-10 overflow-visible md:mb-14">
          <SplitHeading text="Who We Are" className="colossal" type="block" />
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <Reveal className="about-media relative aspect-[4/5] overflow-hidden md:aspect-[5/6]">
            <Image
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1400&q=80"
              alt="MadLabs team collaboration"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.16em] text-[var(--gold)]">Mission</p>
              <p className="display mt-2 max-w-sm text-2xl md:text-3xl">{site.mission}</p>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="display max-w-xl text-[clamp(1.6rem,3.4vw,2.7rem)] leading-[1.08]">
                Helping your brand stand out with smart thinking ahead of the curve.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-6 text-lg leading-relaxed text-[var(--muted)]">{site.description}</p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-4 text-[var(--muted)]">{site.vision}</p>
            </Reveal>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[var(--line)] pt-8">
              {site.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="display bg-gradient-to-br from-[var(--heading-from)] via-[#5F68AE] to-[#894E9F] bg-clip-text text-[clamp(2.2rem,4.5vw,3.4rem)] text-transparent">
                    <span data-count={stat.value}>0</span>
                    {stat.suffix}
                  </p>
                  <p className="mt-2 text-sm text-[var(--muted)]">{stat.label}</p>
                </div>
              ))}
            </div>

            <Reveal className="mt-12">
              <div className="border-t border-[var(--line)] pt-8">
                <p className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[var(--blue)]">
                  Global presence
                </p>
                <p className="mt-4 max-w-md text-[1.05rem] leading-[1.7] text-[var(--muted)]">
                  We keep delivery close to the work teams and partners across
                </p>
                <ul className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-2">
                  {presence.map((place, i) => (
                    <li
                      key={place}
                      className="flex items-baseline gap-3 font-[family-name:var(--font-syne)] text-[clamp(1.75rem,4.2vw,2.65rem)] font-semibold leading-none tracking-[-0.03em] text-[var(--fg)]"
                    >
                      <span className="whitespace-nowrap">{place}</span>
                      {i < presence.length - 1 ? (
                        <span className="select-none text-[0.85em] font-normal text-[var(--blue)]/65" aria-hidden>
                          /
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
