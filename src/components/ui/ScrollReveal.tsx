"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useBreakpoint } from "@/lib/useBreakpoint";

type RevealState = "idle" | "waiting" | "shown";

// The server sends the content visible. Only a running script may hide it, and
// only while it is still below the window, so nothing is lost without one.
export function ScrollReveal({
  children,
  delay = 0,
  y = 22,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState<RevealState>("idle");
  const { prefersReducedMotion } = useBreakpoint();

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion || !("IntersectionObserver" in window)) {
      setState("idle");
      return;
    }
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setState("waiting");
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setState("shown");
        observer.disconnect();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return (
    <div
      ref={ref}
      data-reveal={state}
      className={className}
      style={
        {
          "--reveal-y": `${y}px`,
          "--reveal-delay": `${delay}s`,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}
