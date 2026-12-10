"use client";
// Contador en vivo de la campaña demo, visible sin scroll en la portada.
import { useEffect, useState } from "react";
import Link from "next/link";
import { ContadorDonantes } from "@/components/campana/ContadorDonantes";
import { useCompromisosEnVivo } from "@/lib/useCompromisosEnVivo";
import { obtenerCampana, type Campana } from "@/lib/campanas";
import { supabaseConfigurado } from "@/lib/supabase";

export const SLUG_DEMO = "maria";

export function ContadorDemo() {
  const [campana, setCampana] = useState<Campana | null>(null);
  const [error, setError] = useState(false);
  const { compromisos } = useCompromisosEnVivo(campana?.id ?? null);

  useEffect(() => {
    if (!supabaseConfigurado()) return setError(true);
    obtenerCampana(SLUG_DEMO).then(setCampana).catch(() => setError(true));
  }, []);

  if (error) return null;

  return (
    <div className="rounded-[2rem] border border-red-100 bg-white p-6 shadow-[0_20px_60px_-30px_rgba(220,38,38,0.35)] sm:p-8">
      <div className="mb-4 flex items-center gap-2 text-sm font-medium text-stone-500">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-600" />
        </span>
        En vivo · Campaña de ejemplo
      </div>
      {campana ? (
        <>
          <p className="mb-2 text-xl font-semibold">Para {campana.nombre_pila} · {campana.hospital}</p>
          <ContadorDonantes total={compromisos.length} meta={campana.meta} />
          <Link href={`/c/${SLUG_DEMO}`} className="mt-5 inline-block font-semibold text-red-700 underline-offset-4 hover:underline">
            Ver campaña y sumarme →
          </Link>
        </>
      ) : (
        <div className="h-48 animate-pulse rounded-2xl bg-stone-100" aria-label="Cargando contador" />
      )}
    </div>
  );
}
