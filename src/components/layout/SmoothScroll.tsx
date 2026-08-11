"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap";

function preferNativeScroll() {
  if (typeof window === "undefined") return true;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const noHover = window.matchMedia("(hover: none)").matches;
  const narrow = window.matchMedia("(max-width: 900px)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return coarse || noHover || narrow || reduced;
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    registerGsap();

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    void document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });

    // Native scroll on touch/mobile — Lenis often feels stuck on direction changes
    if (preferNativeScroll()) {
      document.documentElement.classList.add("native-scroll");
      ScrollTrigger.refresh();
      return () => {
        window.removeEventListener("resize", onResize);
        document.documentElement.classList.remove("native-scroll");
      };
    }

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1,
      autoRaf: false,
    });

    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener("resize", onResize);
      gsap.ticker.remove(ticker);
      window.__lenis = null;
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
