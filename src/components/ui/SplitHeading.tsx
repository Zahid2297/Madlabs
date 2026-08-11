"use client";

import { useRef } from "react";
import { gsap, registerGsap, SplitText, useGSAP } from "@/lib/gsap";

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  type?: "chars" | "words" | "lines" | "block";
  delay?: number;
};

export default function SplitHeading({
  text,
  as: Tag = "h2",
  className = "",
  type = "words",
  delay = 0,
}: Props) {
  const ref = useRef<HTMLHeadingElement | HTMLParagraphElement>(null);
  registerGsap();

  const isColossal = className.includes("colossal");
  const mode = type === "block" || isColossal ? "block" : type;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      // Always visible by default — animation is progressive enhancement
      gsap.set(el, { autoAlpha: 1, y: 0, clearProps: "visibility" });

      const run = () => {
        if (mode === "block") {
          gsap.fromTo(
            el,
            { y: 36, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 1,
              ease: "power3.out",
              delay,
              immediateRender: false,
              scrollTrigger: {
                trigger: el,
                start: "top 92%",
                toggleActions: "play none none none",
                once: true,
              },
            },
          );
          return;
        }

        const splitType =
          mode === "chars" ? "chars,words" : mode === "lines" ? "lines,words" : "words,lines";

        SplitText.create(el, {
          type: splitType,
          autoSplit: true,
          linesClass: "split-line",
          wordsClass: "split-word",
          charsClass: "split-char",
          onSplit(self) {
            const targets =
              mode === "chars" ? self.chars : mode === "lines" ? self.lines : self.words;

            gsap.set(targets, { autoAlpha: 1, yPercent: 0 });

            return gsap.fromTo(
              targets,
              { yPercent: 120, autoAlpha: 0 },
              {
                yPercent: 0,
                autoAlpha: 1,
                duration: 1,
                ease: "power3.out",
                stagger: mode === "chars" ? 0.02 : 0.05,
                delay,
                immediateRender: false,
                scrollTrigger: {
                  trigger: el,
                  start: "top 92%",
                  toggleActions: "play none none none",
                  once: true,
                },
              },
            );
          },
        });
      };

      if (document.fonts?.ready) {
        void document.fonts.ready.then(run);
      } else {
        run();
      }
    },
    { scope: ref, dependencies: [text, mode, delay], revertOnUpdate: true },
  );

  return (
    <Tag ref={ref as never} className={`split-parent ${className}`}>
      {text}
    </Tag>
  );
}
