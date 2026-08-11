"use client";

import { site } from "@/data/content";
import SplitHeading from "@/components/ui/SplitHeading";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/contact/ContactForm";

export default function ContactSection() {
  return (
    <section id="contact" className="section scroll-mt-20">
      <div className="shell">
        <div className="relative mb-10 md:mb-14">
          <SplitHeading text="Contact" className="colossal" type="chars" />
          <div className="pointer-events-none absolute inset-x-0 bottom-[0.18em] h-px bg-[var(--line)]" />
        </div>

        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="display heading-gradient max-w-md text-[clamp(1.5rem,3vw,2.4rem)] leading-[1.1]">
                Have a project? Write to us — we&apos;ll reply soon.
              </p>
            </Reveal>
            <Reveal delay={0.08} className="mt-8 space-y-5 text-[var(--muted)]">
              <div className="group">
                <p className="text-xs uppercase tracking-[0.16em] text-[var(--gold)]">Email</p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-1 block text-lg text-[var(--fg)] transition duration-300 group-hover:translate-x-1 hover:text-[var(--purple)]"
                >
                  {site.email}
                </a>
              </div>
              <div className="group">
                <p className="text-xs uppercase tracking-[0.16em] text-[var(--gold)]">Phone</p>
                {site.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="mt-1 block text-lg text-[var(--fg)] transition duration-300 hover:translate-x-1 hover:text-[var(--purple)]"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
