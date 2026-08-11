"use client";

import Image from "next/image";
import { useRef } from "react";
import SplitHeading from "@/components/ui/SplitHeading";
import { gsap, registerGsap, useGSAP } from "@/lib/gsap";

const projects = [
  {
    title: "SAP CX Transformation",
    meta: "CRM · Commerce · Service",
    blurb: "Unified customer journeys across marketing, sales, and service.",
    image: "/projects/sap-cx.jpg",
    featured: true,
  },
  {
    title: "Enterprise Web Platforms",
    meta: "Design · Development · SEO",
    blurb: "High-performance sites built to convert and scale.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Global Talent Onboarding",
    meta: "Multi-timezone · 24–48 hrs",
    blurb: "Specialists placed where your product needs momentum.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Brand & Growth Systems",
    meta: "Strategy · Marketing · Ads",
    blurb: "Identity and campaigns that stay sharp in market.",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1400&q=80",
  },
];

export default function ProjectsSection() {
  const root = useRef<HTMLElement>(null);
  registerGsap();

  const featured = projects.find((p) => p.featured)!;
  const rest = projects.filter((p) => !p.featured);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>("[data-project]", root.current!);
      gsap.from(items, {
        y: 40,
        autoAlpha: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 78%" },
      });
    },
    { scope: root },
  );

  return (
    <section id="projects" ref={root} className="section section-bg-black scroll-mt-20">
      <div className="shell">
        <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
          <SplitHeading text="Projects" className="colossal" type="block" />
          <p className="max-w-xs text-sm leading-relaxed text-[var(--muted)] md:pb-2 md:text-right">
            Selected engagements — clarity, craft, and outcomes.
          </p>
        </div>

        {/* Featured */}
        <article data-project className="project-feature group">
          <div className="relative aspect-[16/10] overflow-hidden md:aspect-[21/9]">
            <Image
              src={featured.image}
              alt={featured.title}
              fill
              className="object-cover transition duration-[900ms] ease-out group-hover:scale-[1.03]"
              sizes="(max-width: 1200px) 100vw, 1200px"
              priority={false}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
          </div>
          <div className="mt-6 flex flex-col gap-4 border-t border-[var(--line)] pt-6 md:mt-8 md:flex-row md:items-start md:justify-between md:gap-10 md:pt-8">
            <div className="max-w-xl">
              <div className="mb-3 h-px w-10 bg-[#5F68AE] transition-all duration-500 group-hover:w-16" />
              <h3 className="display text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.05] tracking-[-0.03em]">
                {featured.title}
              </h3>
              <p className="mt-3 text-[var(--muted)] md:text-lg">{featured.blurb}</p>
            </div>
            <p className="shrink-0 text-xs font-medium uppercase tracking-[0.2em] text-[#5F68AE] md:pt-2">
              {featured.meta}
            </p>
          </div>
        </article>

        {/* Gallery row */}
        <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-7">
          {rest.map((project) => (
            <article key={project.title} data-project className="project-tile group">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition duration-[800ms] ease-out group-hover:scale-[1.05]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-[#5F68AE]/0 transition duration-500 group-hover:bg-[#5F68AE]/15" />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
              </div>
              <div className="mt-5">
                <div className="mb-3 h-px w-8 bg-[#5F68AE]/70 transition-all duration-500 group-hover:w-12" />
                <h3 className="display text-[clamp(1.25rem,2.4vw,1.65rem)] leading-[1.1] tracking-[-0.02em]">
                  {project.title}
                </h3>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.18em] text-[var(--muted)]">
                  {project.meta}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
