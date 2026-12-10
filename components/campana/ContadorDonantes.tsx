"use client";
// Contador gigante animado + barra de progreso + celebración sobria al llegar a la meta.
import { useEffect, useRef, useState } from "react";

type Props = { total: number; meta: number };

const DURACION_MS = 600;

function useNumeroAnimado(objetivo: number): number {
  const [valor, setValor] = useState(objetivo);
  const desde = useRef(objetivo);

  useEffect(() => {
    const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducido) {
      desde.current = objetivo;
      setValor(objetivo);
      return;
    }
    const inicio = performance.now();
    const origen = desde.current;
    let frame = 0;
    const paso = (ahora: number) => {
      const t = Math.min(1, (ahora - inicio) / DURACION_MS);
      const suave = 1 - Math.pow(1 - t, 3);
      setValor(Math.round(origen + (objetivo - origen) * suave));
      if (t < 1) frame = requestAnimationFrame(paso);
      else desde.current = objetivo;
    };
    frame = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(frame);
  }, [objetivo]);

  return valor;
}

export function ContadorDonantes({ total, meta }: Props) {
  const valor = useNumeroAnimado(total);
  const porcentaje = Math.min(100, Math.round((total / meta) * 100));
  const completa = total >= meta;

  return (
    <section aria-live="polite" className="flex flex-col gap-4">
      <p className="text-[clamp(4rem,18vw,11rem)] font-bold leading-none tracking-tight tabular-nums">
        <span className="text-red-600">{valor}</span>
        <span className="text-stone-300"> de {meta}</span>
      </p>
      <p className="text-2xl font-medium text-stone-600">donantes comprometidos</p>
      <div className="h-5 w-full overflow-hidden rounded-full bg-red-100" role="progressbar"
        aria-valuemin={0} aria-valuemax={meta} aria-valuenow={total}>
        <div className="h-full rounded-full bg-red-600 transition-[width] duration-700 ease-out" style={{ width: `${porcentaje}%` }} />
      </div>
      {completa && (
        <p className="animate-celebrar rounded-3xl bg-red-50 px-5 py-4 text-xl font-semibold text-red-700">
          ¡Meta cumplida! Gracias a cada persona que se sumó.
        </p>
      )}
    </section>
  );
}
