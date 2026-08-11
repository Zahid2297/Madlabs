"use client";

import { useEffect, useState } from "react";
import { services } from "@/data/services";
import { useTheme } from "@/lib/theme";

const skills = [
  "SAP CX",
  ...services.filter((s) => s.shortTitle !== "SAP CX").map((s) => s.title),
];

export default function SkilledIn() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const { theme } = useTheme();
  const isLight = theme === "light";

  useEffect(() => {
    const id = window.setInterval(() => {
      setVisible(false);
      window.setTimeout(() => {
        setIndex((i) => (i + 1) % skills.length);
        setVisible(true);
      }, 320);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div>
      <p
        className={`text-[clamp(1rem,2.2vw,1.25rem)] font-medium tracking-[0.04em] ${
          isLight ? "text-[#5C647C]" : "text-[var(--muted)]"
        }`}
      >
        We are Skilled in
      </p>
      <p
        className={`mt-2 font-[family-name:var(--font-syne)] text-[clamp(1.6rem,4.5vw,2.85rem)] font-semibold leading-[1.12] tracking-[-0.03em] transition-all duration-300 ${
          isLight ? "text-[#3F4768]" : ""
        }`}
        style={
          isLight
            ? {
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(10px)",
              }
            : {
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(10px)",
                backgroundImage: "linear-gradient(105deg, #FFFFFF 0%, #5F68AE 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }
        }
        aria-live="polite"
      >
        {skills[index]}
      </p>
    </div>
  );
}
