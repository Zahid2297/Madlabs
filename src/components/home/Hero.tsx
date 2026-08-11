"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import DepthText from "@/components/DepthText";
import SkilledIn from "@/components/home/SkilledIn";
import { useTheme } from "@/lib/theme";

const GradientWaves = dynamic(() => import("@/components/GradientWaves"), {
  ssr: false,
  loading: () => null,
});

export default function Hero() {
  const [reveal, setReveal] = useState(false);
  const { theme } = useTheme();
  const isLight = theme === "light";

  const onWavesReady = useCallback(() => {
    requestAnimationFrame(() => setReveal(true));
  }, []);

  useEffect(() => {
    const fallback = window.setTimeout(() => setReveal(true), 1000);
    return () => window.clearTimeout(fallback);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col bg-[var(--section-solid)] pt-24 md:pt-28"
    >
      <div
        className="absolute inset-0 z-0 overflow-hidden transition-opacity duration-700 ease-out"
        style={{ opacity: reveal ? 1 : 0 }}
      >
        {isLight ? (
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `
                radial-gradient(ellipse 80% 55% at 50% 85%, rgba(137, 78, 159, 0.35) 0%, transparent 62%),
                radial-gradient(ellipse 70% 50% at 15% 70%, rgba(95, 104, 174, 0.32) 0%, transparent 58%),
                radial-gradient(ellipse 65% 45% at 85% 75%, rgba(95, 104, 174, 0.28) 0%, transparent 55%)
              `,
            }}
            aria-hidden
          />
        ) : null}
        <GradientWaves
          key={theme}
          horizonColor={isLight ? "#4a5290" : "#2a2450"}
          waveColor={isLight ? "#7a4a8c" : "#4a2a58"}
          crestColor={isLight ? "#5F68AE" : "#894E9F"}
          speed={0.4}
          amplitude={isLight ? 3.2 : 2.5}
          waveScale={isLight ? 0.72 : 0.6}
          waveRatio={0.9}
          swell={isLight ? 42 : 35}
          turbulence={isLight ? 26 : 20}
          tilt={1.11}
          zoom={isLight ? 0.92 : 1}
          height={isLight ? 6.2 : 5.5}
          fogDepth={isLight ? 28 : 15}
          detail="medium"
          brightness={isLight ? 1.45 : 1}
          opacity={1}
          mouseInteraction
          parallaxStrength={0.5}
          grain
          grainIntensity={isLight ? 0.04 : 0.05}
          onReady={onWavesReady}
        />
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-48 bg-gradient-to-t from-[var(--bg)] via-[color-mix(in_srgb,var(--bg)_60%,transparent)] to-transparent"
        aria-hidden
      />

      <div
        className="relative z-10 flex flex-1 flex-col justify-center pb-16 pt-[clamp(5rem,16vh,9rem)] transition-[opacity,transform] duration-500 ease-out md:pb-24"
        style={{
          opacity: reveal ? 1 : 0,
          transform: reveal ? "translateY(0)" : "translateY(8px)",
          visibility: reveal ? "visible" : "hidden",
        }}
      >
        <div className="mx-auto flex w-full max-w-[100vw] translate-y-2 items-center justify-center overflow-visible px-[clamp(0.5rem,3vw,2rem)] py-6 md:translate-y-4 md:py-8">
          <h1 className="overflow-visible leading-none">
            <span className="sr-only">MadLabs</span>
            <DepthText
              text="MADLABS"
              layers={32}
              depth={2.1}
              faceColor={isLight ? "#7A4A8F" : "#FFFFFF"}
              faceGradient={
                isLight
                  ? "linear-gradient(160deg, #9B5BB0 0%, #6E4A9A 45%, #4F5FA8 100%)"
                  : ""
              }
              depthColor={isLight ? "#3E4A7A" : "#5F68AE"}
              tilt={5.5}
              pointerTracking
              smoothing={0.14}
              perspective={1100}
              autoOrbit
              orbitSpeed={0.28}
              fontSize="clamp(2.8rem, 11.5vw, 8.25rem)"
              fontWeight={900}
              shadow
              className="font-[family-name:var(--font-syne)] !overflow-visible"
              style={{ contain: "none", overflow: "visible" }}
            />
          </h1>
        </div>

        <div className="shell mx-auto mt-10 w-full max-w-2xl text-center md:mt-14">
          <SkilledIn />

          <p
            className={`mt-7 text-[clamp(0.95rem,2vw,1.125rem)] leading-relaxed md:mt-8 ${
              isLight ? "text-[#2E3450]" : "text-[var(--muted)]"
            }`}
          >
            We are a global IT consulting firm connecting top tech talent to drive
            innovation. Our team empowers digital transformation through strategic
            expertise and future-ready solutions.
          </p>

          <div className="mt-9 flex justify-center md:mt-10">
            <Link href="/#contact" className="cta-started">
              <span className="cta-started-bg" aria-hidden />
              <span className="cta-started-shine" aria-hidden />
              <span className="relative z-10">Get Started Now</span>
              <span className="cta-started-arrow relative z-10" aria-hidden>
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
