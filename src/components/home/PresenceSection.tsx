"use client";

import { useRef } from "react";
import { presence } from "@/data/locations";
import Reveal from "@/components/ui/Reveal";
import SplitHeading from "@/components/ui/SplitHeading";
import { gsap, registerGsap, useGSAP } from "@/lib/gsap";

const pillars = [
  {
    title: "Talent that ships",
    body: "200+ resources across engineering, CX, security, and growth — ready when you are.",
  },
  {
    title: "Systems thinking",
    body: "We connect strategy, product, and delivery so change compounds instead of fragmenting.",
  },
  {
    title: "Global presence",
    body: "Follow-the-sun coverage across six regions with local context and global standards.",
  },
];

export default function PresenceSection() {
  const root = useRef<HTMLElement>(null);
  registerGsap();

  useGSAP(
    () => {
      const places = gsap.utils.toArray<HTMLElement>("[data-place]", root.current!);
      gsap.from(places, {
        y: 40,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-places]",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative py-24 md:py-32">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">Presence</p>
        </Reveal>
        <SplitHeading
          text="Built for teams that move globally"
          className="display mt-4 max-w-4xl text-[clamp(2.2rem,6vw,4.5rem)]"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pillars.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08} className="border-t border-[var(--line)] pt-6">
              <p className="font-mono text-sm text-[var(--gold)]">0{i + 1}</p>
              <h3 className="display mt-3 text-2xl md:text-3xl">{item.title}</h3>
              <p className="mt-3 text-[var(--muted)]">{item.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 overflow-hidden border border-[var(--line)] bg-[var(--surface)] px-6 py-8 md:px-10">
          <p className="text-sm uppercase tracking-[0.18em] text-[var(--muted)]">
            Operating across
          </p>
          <div data-places className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
            {presence.map((place) => (
              <span key={place} data-place className="display text-2xl md:text-4xl">
                {place}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
