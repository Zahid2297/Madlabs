"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { gsap, registerGsap, useGSAP } from "@/lib/gsap";
import { site } from "@/data/content";
import Reveal from "@/components/ui/Reveal";
import SplitHeading from "@/components/ui/SplitHeading";

export default function WhoWeAre() {
  const root = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const imageWrap = useRef<HTMLDivElement>(null);
  registerGsap();

  useGSAP(
    () => {
      const counters = gsap.utils.toArray<HTMLElement>("[data-count]", statsRef.current!);
      counters.forEach((node) => {
        const end = Number(node.dataset.count || 0);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: end,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: node,
            start: "top 90%",
            toggleActions: "play none none none",
          },
          onUpdate: () => {
            node.textContent = Math.floor(obj.val).toString();
          },
        });
      });

      const img = imageWrap.current?.querySelector("img");
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.18, yPercent: -6 },
          {
            scale: 1,
            yPercent: 0,
            ease: "none",
            scrollTrigger: {
              trigger: imageWrap.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }
    },
    { scope: root },
  );

  return (
    <section id="about-preview" ref={root} className="relative py-24 md:py-32">
      <div className="shell grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <Reveal>
            <p className="eyebrow">01 · Who we are</p>
          </Reveal>
          <SplitHeading
            text="Where complexity meets clarity"
            className="display mt-4 text-[clamp(2.3rem,6vw,4.5rem)]"
          />
          <Reveal delay={0.08}>
            <p className="mt-6 text-lg leading-relaxed text-[var(--muted)]">
              Welcome to IT consultation at MadLabs — cool, calm expertise for a
              landscape that evolves faster than a playlist on shuffle. We help you
              stay ahead with clarity and confidence.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-4 text-[var(--muted)]">{site.mission}</p>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/about" className="btn btn-ghost">
                Explore us
              </Link>
              <Link href="/contact" className="btn btn-primary">
                Talk to us
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div ref={imageWrap} className="relative overflow-hidden rounded-[1.5rem]">
            <div className="relative aspect-[4/5] md:aspect-[5/6]">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80"
                alt="MadLabs team collaboration"
                fill
                priority
                className="object-cover will-change-transform"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <p className="text-sm uppercase tracking-[0.16em] text-[var(--gold)]">
                  1.8× faster
                </p>
                <p className="display mt-2 text-3xl md:text-4xl">Resource onboard</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div
        ref={statsRef}
        className="shell mt-20 grid gap-8 border-t border-[var(--line)] pt-12 sm:grid-cols-2 lg:grid-cols-4"
      >
        {site.stats.map((stat) => (
          <div key={stat.label} data-stat>
            <p className="stat-value">
              <span data-count={stat.value}>0</span>
              {stat.suffix}
            </p>
            <p className="mt-3 text-sm text-[var(--muted)]">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
