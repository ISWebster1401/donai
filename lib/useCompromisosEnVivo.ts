"use client";
// Lista de compromisos de una campaña, sincronizada por Supabase Realtime.
import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase";
import { listarCompromisos, type Compromiso } from "@/lib/campanas";

type CambioRealtime = {
  eventType: "INSERT" | "UPDATE" | "DELETE";
  new: Partial<Compromiso>;
  old: Partial<Compromiso>;
};

function aplicarCambio(lista: Compromiso[], cambio: CambioRealtime): Compromiso[] {
  if (cambio.eventType === "DELETE") return lista.filter((c) => c.id !== cambio.old.id);
  const nuevo = cambio.new as Compromiso;
  if (cambio.eventType === "UPDATE") return lista.map((c) => (c.id === nuevo.id ? nuevo : c));
  return lista.some((c) => c.id === nuevo.id) ? lista : [...lista, nuevo];
}

export function useCompromisosEnVivo(campanaId: string | null) {
  const [compromisos, setCompromisos] = useState<Compromiso[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!campanaId) return;
    const supabase = getSupabase();
    let activo = true;
    listarCompromisos(campanaId)
      .then((lista) => activo && setCompromisos(lista))
      .catch((e: unknown) => activo && setError(e instanceof Error ? e.message : "Error al cargar"));

    const canal = supabase
      .channel(`compromisos-${campanaId}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "compromisos", filter: `campana_id=eq.${campanaId}` },
        (payload) => setCompromisos((lista) => aplicarCambio(lista, payload as unknown as CambioRealtime)))
      .on("postgres_changes", { event: "DELETE", schema: "public", table: "compromisos" },
        (payload) => setCompromisos((lista) => aplicarCambio(lista, payload as unknown as CambioRealtime)))
      .subscribe();

    return () => {
      activo = false;
      supabase.removeChannel(canal);
    };
  }, [campanaId]);

  return { compromisos, setCompromisos, error };
}
