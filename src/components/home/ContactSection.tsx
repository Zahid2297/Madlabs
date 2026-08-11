"use client";

import { site } from "@/data/content";
import SplitHeading from "@/components/ui/SplitHeading";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/contact/ContactForm";

export default function ContactSection() {
  return (
    <section id="contact" className="section section-bg-black scroll-mt-20">
      <div className="shell">
        <div className="mb-10 md:mb-14">
          <SplitHeading text="Contact" className="colossal" type="chars" />
        </div>

        <div className="grid gap-10 md:gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:items-start">
          <div>
            <Reveal>
              <p className="display heading-gradient max-w-md text-[clamp(1.45rem,3vw,2.35rem)] leading-[1.12]">
                Tell us what you&apos;re building.
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-[var(--muted)] md:text-[0.98rem]">
                Share a short brief — we&apos;ll come back with a clear next step.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-8 space-y-5 md:mt-9 md:space-y-6">
              <div>
                <p className="text-[0.68rem] font-medium uppercase tracking-[0.18em] text-[var(--blue)]">
                  Email
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-2 inline-block break-all text-[1rem] text-[var(--fg)] transition hover:text-[var(--purple)] md:text-[1.05rem]"
                >
                  {site.email}
                </a>
              </div>
              <div>
                <p className="text-[0.68rem] font-medium uppercase tracking-[0.18em] text-[var(--blue)]">
                  Phone
                </p>
                <div className="mt-2 space-y-1">
                  {site.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="block text-[1rem] text-[var(--fg)] transition hover:text-[var(--purple)] md:text-[1.05rem]"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08} className="min-w-0">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
