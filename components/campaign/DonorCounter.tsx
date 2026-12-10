"use client";
// Giant animated counter + progress bar + a restrained celebration when the goal is reached.
import { useEffect, useRef, useState } from "react";
import { t } from "@/lib/i18n";

type Props = { total: number; goal: number };

const ANIMATION_MS = 600;

function useAnimatedNumber(target: number): number {
  const [value, setValue] = useState(target);
  const from = useRef(target);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      from.current = target;
      setValue(target);
      return;
    }
    const start = performance.now();
    const origin = from.current;
    let frame = 0;
    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / ANIMATION_MS);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(origin + (target - origin) * eased));
      if (progress < 1) frame = requestAnimationFrame(step);
      else from.current = target;
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return value;
}

export function DonorCounter({ total, goal }: Props) {
  const value = useAnimatedNumber(total);
  const percent = Math.min(100, Math.round((total / goal) * 100));
  const isComplete = total >= goal;

  return (
    <section aria-live="polite" className="flex flex-col gap-4">
      <p className="text-[clamp(4rem,18vw,11rem)] font-bold leading-none tracking-tight tabular-nums">
        <span className="text-red-600">{value}</span>
        <span className="text-stone-300">{t.campaign.counter.of(goal)}</span>
      </p>
      <p className="text-2xl font-medium text-stone-600">{t.campaign.counter.label}</p>
      <div className="h-5 w-full overflow-hidden rounded-full bg-red-100" role="progressbar"
        aria-valuemin={0} aria-valuemax={goal} aria-valuenow={total}>
        <div className="h-full rounded-full bg-red-600 transition-[width] duration-700 ease-out" style={{ width: `${percent}%` }} />
      </div>
      {isComplete && (
        <p className="animate-celebrar rounded-3xl bg-red-50 px-5 py-4 text-xl font-semibold text-red-700">
          {t.campaign.counter.goalReached}
        </p>
      )}
    </section>
  );
}
