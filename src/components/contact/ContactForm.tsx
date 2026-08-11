"use client";

import { FormEvent, useState } from "react";
import { services } from "@/data/services";
import BorderGlow from "@/components/BorderGlow";
import { useTheme } from "@/lib/theme";

export default function ContactForm() {
  const { theme } = useTheme();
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

  function onFormInteract() {
    if (status === "success" || status === "error") {
      setStatus("idle");
      setError("");
    }
  }

  const isLight = theme === "light";

  return (
    <BorderGlow
      className="contact-glow w-full"
      edgeSensitivity={30}
      glowColor={isLight ? "95 104 174" : "40 80 80"}
      backgroundColor={isLight ? "#f7f8fc" : "#120F17"}
      borderRadius={28}
      glowRadius={40}
      glowIntensity={1.0}
      coneSpread={25}
      animated={false}
      colors={["#c084fc", "#f472b6", "#38bdf8"]}
    >
      <form
        onSubmit={onSubmit}
        onInput={onFormInteract}
        className="contact-form"
        noValidate
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="contact-field">
            <span>Name</span>
            <input name="name" required autoComplete="name" placeholder="Jane Doe" />
          </label>
          <label className="contact-field">
            <span>Email</span>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="jane@company.com"
            />
          </label>
          <label className="contact-field">
            <span>
              Company <em>optional</em>
            </span>
            <input name="company" autoComplete="organization" placeholder="Company name" />
          </label>
          <label className="contact-field">
            <span>
              Focus <em>optional</em>
            </span>
            <select name="service" defaultValue="">
              <option value="">Select a service</option>
              {services.map((service) => (
                <option
                  key={service.slug}
                  value={service.title}
                  className="bg-[var(--surface)] text-[var(--fg)]"
                >
                  {service.title}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="contact-field mt-5">
          <span>Message</span>
          <textarea
            name="message"
            required
            rows={4}
            placeholder="Briefly describe your project or hiring need."
          />
        </label>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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
          </button>

          <p
            className={`min-h-[1.25rem] text-sm ${
              status === "success"
                ? "text-emerald-500"
                : status === "error"
                  ? "text-red-400"
                  : "text-[var(--muted)]"
            }`}
            role="status"
            aria-live="polite"
          >
            {status === "success"
              ? "Sent — we’ll reply soon."
              : status === "error"
                ? error
                : "Usually replies within one business day."}
          </p>
        </div>
      </form>
    </BorderGlow>
  );
}
