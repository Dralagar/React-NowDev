"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Stagger delay in seconds — pass index * 0.08 in a .map() for a cascade. */
  delay?: number;
  /** HTML tag to render — defaults to div, use "span" for inline text. */
  as?: "div" | "span" | "li";
}

/**
 * Gently lifts content into place as it enters the viewport without ever
 * trapping sections at opacity: 0 on tall blocks, mobile screens, or iframes.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  as = "div",
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const el = ref.current;
    if (!el) return;

    const checkPosition = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 120) {
        setEntered(true);
        return true;
      }
      return false;
    };

    if (checkPosition()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "120px 0px" }
    );

    observer.observe(el);

    const onScroll = () => {
      if (checkPosition()) {
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [shouldReduceMotion]);

  const Tag = as;
  const active = shouldReduceMotion || entered;

  return (
    <Tag
      ref={ref as never}
      className={className}
      style={{
        opacity: 1,
        transform: active ? "translateY(0)" : "translateY(14px)",
        transition: shouldReduceMotion
          ? "none"
          : `transform 0.55s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
      }}
    >
      {children}
    </Tag>
  );
}
