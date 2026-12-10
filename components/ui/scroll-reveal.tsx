"use client";
// Basado en "Scroll Reveal" de 21st.dev (cnippet-dev). Respeta prefers-reduced-motion.
import { motion, useInView, useReducedMotion, type Transition, type Variant } from "motion/react";
import { type ReactNode, useRef } from "react";

type Props = {
  children: ReactNode;
  variants?: { hidden: Variant; visible: Variant };
  transition?: Transition;
  className?: string;
  delay?: number;
};

const SUBIR = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } };

export function ScrollReveal({ children, variants = SUBIR, transition, className, delay = 0 }: Props) {
  const ref = useRef(null);
  const visto = useInView(ref, { once: true, amount: 0.3 });
  const reducido = useReducedMotion();
  if (reducido) return <div className={className}>{children}</div>;
  return (
    <motion.div ref={ref} className={className} initial="hidden" animate={visto ? "visible" : "hidden"}
      variants={variants} transition={transition ?? { duration: 0.6, ease: "easeOut", delay }}>
      {children}
    </motion.div>
  );
}
