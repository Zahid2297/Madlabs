"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const markRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncEnabled = () => {
      const on = finePointer.matches && !reducedMotion.matches;
      setEnabled(on);
      document.documentElement.classList.toggle("has-custom-cursor", on);
    };

    syncEnabled();
    finePointer.addEventListener("change", syncEnabled);
    reducedMotion.addEventListener("change", syncEnabled);

    return () => {
      finePointer.removeEventListener("change", syncEnabled);
      reducedMotion.removeEventListener("change", syncEnabled);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const mark = markRef.current;
    const trail = trailRef.current;
    if (!mark || !trail) return;

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const trailPos = { x: mouse.x, y: mouse.y };
    let hovering = false;
    let visible = false;
    let frame = 0;

    const interactiveSelector =
      "a, button, [role='button'], input, textarea, select, summary, label, .cta-started";

    const onMove = (event: PointerEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      if (!visible) {
        visible = true;
        mark.style.opacity = "1";
        trail.style.opacity = "0.45";
        trailPos.x = mouse.x;
        trailPos.y = mouse.y;
      }

      const target = event.target as Element | null;
      hovering = Boolean(target?.closest(interactiveSelector));
    };

    const onLeave = () => {
      visible = false;
      mark.style.opacity = "0";
      trail.style.opacity = "0";
    };

    const tick = () => {
      trailPos.x += (mouse.x - trailPos.x) * 0.12;
      trailPos.y += (mouse.y - trailPos.y) * 0.12;

      const scale = hovering ? 1.35 : 1;
      mark.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%) rotate(45deg) scale(${scale})`;
      trail.style.transform = `translate3d(${trailPos.x}px, ${trailPos.y}px, 0) translate(-50%, -50%) rotate(45deg) scale(${hovering ? 1.8 : 1.15})`;
      mark.classList.toggle("is-hot", hovering);
      trail.classList.toggle("is-hot", hovering);

      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    document.addEventListener("mouseleave", onLeave);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden>
      <div ref={trailRef} className="cursor-trail" />
      <div ref={markRef} className="cursor-mark" />
    </div>
  );
}
