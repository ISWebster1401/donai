"use client";
// Flujo completo: frase → formulario confirmable → insert → /c/[slug]. Nunca crea sin confirmación.
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FraseCampana } from "@/components/ia/FraseCampana";
import { FormCampana } from "@/components/campana/FormCampana";
import { ensureAnonSession } from "@/lib/supabase";
import { crearCampana, guardarMensajeLocal, validarCampana, type NuevaCampana } from "@/lib/campanas";
import type { CampanaExtraida } from "@/lib/ia/invocar";

const VACIA: NuevaCampana = { nombre_pila: "", hospital: "", meta: 10, fecha_limite: null, tipo_sangre: null };

export function CrearCampana() {
  const router = useRouter();
  const [paso, setPaso] = useState<"frase" | "form">("frase");
  const [inicial, setInicial] = useState<NuevaCampana>(VACIA);
  const [mensajeIa, setMensajeIa] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    ensureAnonSession().catch((e: unknown) => setError(e instanceof Error ? e.message : "No se pudo iniciar sesión"));
  }, []);

  function handleExtraida(c: CampanaExtraida | null) {
    if (c) {
      const { mensaje_whatsapp, ...datos } = c;
      setInicial({ ...VACIA, ...datos });
      setMensajeIa(mensaje_whatsapp || null);
    }
    setPaso("form");
  }

  async function handleConfirmar(c: NuevaCampana) {
    const invalido = validarCampana(c);
    if (invalido) return setError(invalido);
    setEnviando(true);
    setError(null);
    try {
      await ensureAnonSession();
      const slug = await crearCampana(c);
      if (mensajeIa) guardarMensajeLocal(slug, mensajeIa);
      router.push(`/c/${slug}`);
    } catch (e: unknown) {
      console.error("crear campaña", e);
      setError("No pudimos crear la campaña. Intenta de nuevo.");
      setEnviando(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {paso === "frase" ? (
        <FraseCampana onExtraida={handleExtraida} />
      ) : (
        <>
          <p className="text-stone-600">Revisa y corrige los datos antes de crear.</p>
          <FormCampana key={JSON.stringify(inicial)} inicial={inicial} enviando={enviando} onConfirmar={handleConfirmar} />
        </>
      )}
      {error && <p role="alert" className="text-red-700">{error}</p>}
    </div>
  );
}
