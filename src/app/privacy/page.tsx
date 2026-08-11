import type { Metadata } from "next";
import Reveal from "@/components/ui/Reveal";
import SplitHeading from "@/components/ui/SplitHeading";
import { site } from "@/data/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="pb-24 pt-32 md:pt-40">
      <section className="shell max-w-3xl">
        <Reveal>
          <p className="eyebrow">Legal</p>
        </Reveal>
        <SplitHeading
          text="Privacy Policy"
          className="display mt-4 text-[clamp(2.4rem,7vw,4.5rem)]"
        />
        <Reveal delay={0.1} className="prose-like mt-10 space-y-6 text-[var(--muted)]">
          <p>
            {site.name} (“we”, “us”) respects your privacy. This policy explains what
            information we collect through our website and how we use it.
          </p>
          <h2 className="display text-2xl text-[var(--fg)]">Information we collect</h2>
          <p>
            When you submit a contact or career form, we collect the details you
            provide — typically name, email, company, service interest, and message
            content.
          </p>
          <h2 className="display text-2xl text-[var(--fg)]">How we use information</h2>
          <p>
            We use submitted information to respond to inquiries, evaluate
            opportunities, and improve our services. We do not sell personal data.
          </p>
          <h2 className="display text-2xl text-[var(--fg)]">Retention & security</h2>
          <p>
            We retain inquiry data only as long as needed for business and legal
            purposes, and apply reasonable safeguards to protect it.
          </p>
          <h2 className="display text-2xl text-[var(--fg)]">Contact</h2>
          <p>
            Questions about this policy can be sent to{" "}
            <a href={`mailto:${site.email}`} className="text-[var(--fg)] underline">
              {site.email}
            </a>
            .
          </p>
        </Reveal>
      </section>
    </div>
  );
}
