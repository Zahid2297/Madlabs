"use client";

import { FormEvent, useState } from "react";
import { services } from "@/data/services";

export default function ContactForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setError("");

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          company: data.get("company"),
          service: data.get("service"),
          message: data.get("message"),
        }),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Something went wrong.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Unable to send message.");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="contact-panel p-6 md:p-8"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <label className="block">
          <span className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">Name</span>
          <input name="name" required className="input-field" placeholder="Your name" />
        </label>
        <label className="block">
          <span className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">Email</span>
          <input
            name="email"
            type="email"
            required
            className="input-field"
            placeholder="you@company.com"
          />
        </label>
        <label className="block">
          <span className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">Company</span>
          <input name="company" className="input-field" placeholder="Optional" />
        </label>
        <label className="block">
          <span className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">Service</span>
          <select name="service" className="input-field appearance-none bg-transparent">
            <option value="">Select a focus</option>
            {services.map((service) => (
              <option key={service.slug} value={service.title} className="bg-[var(--surface)] text-[var(--fg)]">
                {service.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-6 block">
        <span className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          className="input-field resize-y"
          placeholder="Tell us about the project, timeline, or hiring need."
        />
      </label>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "loading"}
          className="cta-started disabled:pointer-events-none disabled:opacity-60"
        >
          <span className="cta-started-bg" aria-hidden />
          <span className="cta-started-shine" aria-hidden />
          <span className="relative z-10">
            {status === "loading" ? "Sending…" : "Send message"}
          </span>
          {status !== "loading" && (
            <span className="cta-started-arrow relative z-10" aria-hidden>
              →
            </span>
          )}
        </button>
        {status === "success" && (
          <p className="text-sm text-emerald-400">Message sent. We&apos;ll be in touch soon.</p>
        )}
        {status === "error" && <p className="text-sm text-red-400">{error}</p>}
      </div>
    </form>
  );
}
