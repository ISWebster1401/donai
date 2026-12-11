"use client";
// Based on "Number Ticker" from 21st.dev (danielpetho / fancycomponents). Counts up once when scrolled into view.
import { useEffect, useRef } from "react";
import { animate, useInView, useMotionValue, useReducedMotion, useTransform, motion } from "motion/react";

type Props = { target: number; decimals?: number; locale?: string; duration?: number; className?: string };

const DEFAULT_DURATION_SECONDS = 2;

export function NumberTicker({ target, decimals = 0, locale = "es-CL", duration = DEFAULT_DURATION_SECONDS, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const count = useMotionValue(reduced ? target : 0);
  const formatted = useTransform(count, (v) =>
    v.toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }),
  );

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(count, target, { duration, ease: "easeOut" });
    return () => controls.stop();
  }, [inView, reduced, count, target, duration]);

  return <motion.span ref={ref} className={className}>{formatted}</motion.span>;
}
