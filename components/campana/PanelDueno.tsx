"use client";
// Panel de la familia: teléfonos, marcar "Donó", eliminar compromisos o la campaña.
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ensureAnonSession } from "@/lib/supabase";
import { obtenerCampana, type Campana } from "@/lib/campanas";
import { eliminarCampana, eliminarCompromiso, listarTelefonos, marcarDono } from "@/lib/panel";
import { useCompromisosEnVivo } from "@/lib/useCompromisosEnVivo";

type Props = { slug: string };

export function PanelDueno({ slug }: Props) {
  const router = useRouter();
  const [campana, setCampana] = useState<Campana | null>(null);
  const [acceso, setAcceso] = useState<"cargando" | "ok" | "denegado">("cargando");
  const [telefonos, setTelefonos] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const { compromisos } = useCompromisosEnVivo(acceso === "ok" ? campana?.id ?? null : null);
  const ids = compromisos.map((c) => c.id).join(",");

  useEffect(() => {
    Promise.all([obtenerCampana(slug), ensureAnonSession()])
      .then(([c, uid]) => {
        setCampana(c);
        setAcceso(c && c.owner === uid ? "ok" : "denegado");
      })
      .catch(() => setAcceso("denegado"));
  }, [slug]);

  useEffect(() => {
    if (acceso !== "ok" || !ids) return;
    listarTelefonos(ids.split(","))
      .then(setTelefonos)
      .catch(() => setError("No pudimos cargar los teléfonos."));
  }, [acceso, ids]);

  async function ejecutar(accion: () => Promise<void>) {
    setError(null);
    try {
      await accion();
    } catch (e: unknown) {
      console.error("panel", e);
      setError("No se pudo completar la acción.");
    }
  }

  async function handleEliminarCampana() {
    if (!campana || !window.confirm("¿Eliminar la campaña y todos sus compromisos? No se puede deshacer.")) return;
    await ejecutar(async () => {
      await eliminarCampana(campana.id);
      router.push("/");
    });
  }

  if (acceso === "cargando") return <p className="p-12 text-center text-xl text-stone-500">Cargando…</p>;
  if (acceso === "denegado" || !campana) {
    return <p className="p-12 text-center text-xl text-stone-600">Solo quien creó la campaña puede ver este panel, desde el mismo navegador.</p>;
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-10">
      <Link href={`/c/${slug}`} className="font-semibold text-red-600">← Volver a la campaña</Link>
      <h1 className="text-3xl font-bold">Panel de {campana.nombre_pila}</h1>
      <p className="text-stone-600">{compromisos.length} de {campana.meta} comprometidos · {compromisos.filter((c) => c.estado === "dono").length} donaron</p>
      {error && <p role="alert" className="text-red-700">{error}</p>}
      <ul className="flex flex-col gap-3">
        {compromisos.map((c) => (
          <li key={c.id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-stone-200 bg-white p-4">
            <div className="flex-1">
              <p className="text-lg font-semibold">{c.nombre_pila}</p>
              {telefonos[c.id] ? (
                <a href={`tel:${telefonos[c.id].replace(/\s/g, "")}`} className="text-stone-600 underline">{telefonos[c.id]}</a>
              ) : (
                <p className="text-stone-400">Sin teléfono</p>
              )}
            </div>
            {c.estado === "dono" ? (
              <span className="rounded-full bg-red-50 px-3 py-1 font-medium text-red-700">Donó{c.verificado_ia ? " · verificado" : ""}</span>
            ) : (
              <button onClick={() => ejecutar(() => marcarDono(c.id))} className="rounded-full bg-red-600 px-4 py-2 font-semibold text-white">Donó</button>
            )}
            <button onClick={() => ejecutar(() => eliminarCompromiso(c.id))} className="rounded-full border border-stone-300 px-4 py-2 text-stone-600">Eliminar</button>
          </li>
        ))}
      </ul>
      {compromisos.length === 0 && <p className="text-stone-500">Aún no hay compromisos. Comparte el link.</p>}
      <button onClick={handleEliminarCampana} className="w-fit text-sm text-stone-500 underline">Eliminar campaña</button>
    </main>
  );
}
