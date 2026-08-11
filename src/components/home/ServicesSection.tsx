"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { services } from "@/data/services";
import SplitHeading from "@/components/ui/SplitHeading";
import { gsap, registerGsap, useGSAP } from "@/lib/gsap";

export default function ServicesSection() {
  const root = useRef<HTMLElement>(null);
  registerGsap();

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-svc-card]", root.current!);
      gsap.from(cards, {
        y: 48,
        autoAlpha: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root.current,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: root },
  );

  return (
    <section
      id="services"
      ref={root}
      className="section section-bg-black scroll-mt-20 !pb-24 md:!pb-32"
    >
      <div className="shell">
        <div className="relative mb-10 overflow-visible md:mb-14">
          <SplitHeading text="Services" className="colossal" type="block" />
        </div>

        <div className="svc-sticky-stack relative">
          {services.map((service, i) => (
            <article
              key={service.slug}
              data-svc-card
              className="svc-sticky-card group mb-6 overflow-hidden rounded-[1.75rem] border md:mb-8 md:rounded-[2rem]"
              style={{
                position: "sticky",
                top: `calc(5.5rem + ${i * 14}px)`,
                zIndex: i + 1,
              }}
            >
              <div className="grid min-h-[22rem] md:min-h-[26rem] md:grid-cols-[1.05fr_0.95fr]">
                <div className="relative min-h-[13rem] overflow-hidden md:min-h-full">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-[1.04]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="svc-sticky-fade absolute inset-0" aria-hidden />
                </div>

                <div className="svc-sticky-card-panel flex flex-col justify-center p-6 md:p-9 lg:p-11">
                  <h3 className="display text-heading-gradient text-[clamp(1.55rem,3.2vw,2.55rem)] leading-[1.05]">
                    {service.title}
                  </h3>
                  <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-[var(--muted)] md:text-base">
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
                  <div className="mt-8">
                    <Link href={`/services/${service.slug}`} className="cta-started">
                      <span className="cta-started-bg" aria-hidden />
                      <span className="cta-started-shine" aria-hidden />
                      <span className="relative z-10">Learn More</span>
                      <span className="cta-started-arrow relative z-10" aria-hidden>
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
