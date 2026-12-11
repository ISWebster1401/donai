// Based on "Marquee" from 21st.dev (Spell / tom_ui). Pure CSS loop; stops under prefers-reduced-motion.
import { Children, type ReactNode } from "react";

type Props = { children: ReactNode; durationSeconds?: number; className?: string };

const FADE_MASK = "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)";

export function Marquee({ children, durationSeconds = 30, className = "" }: Props) {
  const items = Children.toArray(children);
  return (
    <div className={`flex w-full overflow-hidden ${className}`} style={{ maskImage: FADE_MASK, WebkitMaskImage: FADE_MASK }}>
      <div className="marquee-track flex shrink-0" style={{ animationDuration: `${durationSeconds}s` }}>
        {[...items, ...items].map((item, i) => (
          <div key={i} className="flex shrink-0" aria-hidden={i >= items.length || undefined}>{item}</div>
        ))}
      </div>
    </div>
  );
}
