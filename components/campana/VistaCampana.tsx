"use client";
// Página pública de campaña: contador en vivo, compromiso, lista, compartir y asistente.
import { useEffect, useState } from "react";
import Link from "next/link";
import { ContadorDonantes } from "@/components/campana/ContadorDonantes";
import { FormCompromiso } from "@/components/campana/FormCompromiso";
import { ListaDonantes } from "@/components/campana/ListaDonantes";
import { CompartirCampana } from "@/components/campana/CompartirCampana";
import { ChatPuedoDonar } from "@/components/ia/ChatPuedoDonar";
import { ApoyarPlataforma } from "@/components/ApoyarPlataforma";
import { ensureAnonSession } from "@/lib/supabase";
import { leerMensajeLocal, obtenerCampana, type Campana } from "@/lib/campanas";
import { useCompromisosEnVivo } from "@/lib/useCompromisosEnVivo";

type Props = { slug: string };

function formatearFecha(fecha: string): string {
  return new Date(`${fecha}T12:00:00`).toLocaleDateString("es-CL", { weekday: "long", day: "numeric", month: "long" });
}

export function VistaCampana({ slug }: Props) {
  const [campana, setCampana] = useState<Campana | null>(null);
  const [estado, setEstado] = useState<"cargando" | "ok" | "no-existe" | "error">("cargando");
  const [esDueno, setEsDueno] = useState(false);
  const [url, setUrl] = useState("");
  const [plantilla, setPlantilla] = useState<string | null>(null);
  const { compromisos } = useCompromisosEnVivo(campana?.id ?? null);

  useEffect(() => {
    setUrl(`${window.location.origin}/c/${slug}`);
    setPlantilla(leerMensajeLocal(slug));
    obtenerCampana(slug)
      .then(async (c) => {
        if (!c) return setEstado("no-existe");
        setCampana(c);
        setEstado("ok");
        const uid = await ensureAnonSession().catch(() => null);
        setEsDueno(uid === c.owner);
      })
      .catch((e: unknown) => {
        console.error("campaña", e);
        setEstado("error");
      });
  }, [slug]);

  if (estado === "cargando") return <p className="p-12 text-center text-xl text-stone-500">Cargando…</p>;
  if (estado !== "ok" || !campana) {
    const texto = estado === "no-existe" ? "Esta campaña no existe o fue eliminada." : "No pudimos cargar la campaña.";
    return <p className="p-12 text-center text-xl text-stone-600">{texto}</p>;
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-10 px-6 py-10">
      <header className="flex flex-col gap-2">
        <Link href="/" className="font-semibold text-red-600">DonAI</Link>
        <h1 className="text-3xl font-bold sm:text-4xl">{campana.nombre_pila} necesita donantes de sangre</h1>
        <p className="text-xl text-stone-600">
          {campana.hospital}
          {campana.fecha_limite && ` · hasta el ${formatearFecha(campana.fecha_limite)}`}
          {campana.tipo_sangre && ` · ${campana.tipo_sangre}`}
        </p>
        {esDueno && (
          <Link href={`/c/${slug}/panel`} className="w-fit rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white">
            Abrir panel de la familia
          </Link>
        )}
      </header>
      <ContadorDonantes total={compromisos.length} meta={campana.meta} />
      <ListaDonantes compromisos={compromisos} />
      <FormCompromiso campanaId={campana.id} />
      <ChatPuedoDonar />
      {url && <CompartirCampana url={url} nombrePila={campana.nombre_pila} hospital={campana.hospital} plantilla={plantilla} />}
      <p className="text-sm text-stone-500">La donación de sangre es voluntaria y no remunerada.</p>
      <ApoyarPlataforma />
    </main>
  );
}
