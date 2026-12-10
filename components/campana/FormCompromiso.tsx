"use client";
// Compromiso de donar: requisitos informativos + nombre + teléfono + consentimiento no premarcado.
import { useState } from "react";
import { comprometerse } from "@/lib/campanas";
import { CIERRE_MEDICO } from "@/lib/ia/invocar";

type Props = { campanaId: string };

const REQUISITOS = [
  "Tengo entre 18 y 70 años (17 con autorización escrita).",
  "Peso más de 50 kg.",
  "Llevaré mi documento con RUN.",
];

const CAMPO = "w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-lg focus:border-red-500 focus:outline-none";
const TELEFONO_VALIDO = /^\+?[0-9\s]{8,15}$/;

export function FormCompromiso({ campanaId }: Props) {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [consiento, setConsiento] = useState(false);
  const [estado, setEstado] = useState<"idle" | "enviando" | "listo" | "error">("idle");
  const [mensaje, setMensaje] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!consiento) return;
    if (!TELEFONO_VALIDO.test(telefono.trim())) {
      setEstado("error");
      setMensaje("Revisa el teléfono (ej.: +56 9 1234 5678).");
      return;
    }
    setEstado("enviando");
    try {
      await comprometerse(campanaId, nombre, telefono);
      setEstado("listo");
    } catch (err: unknown) {
      console.error("compromiso", err);
      setEstado("error");
      setMensaje("No pudimos guardar tu compromiso. Intenta de nuevo.");
    }
  }

  if (estado === "listo") {
    return (
      <div className="rounded-3xl bg-red-50 p-6 text-xl font-semibold text-red-700">
        ¡Gracias! La familia te contactará para coordinar.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-3xl border border-stone-200 bg-white p-6">
      <h2 className="text-2xl font-bold">Me comprometo a donar</h2>
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1 text-sm font-medium text-stone-500">Requisitos generales (informativos)</legend>
        {REQUISITOS.map((r) => (
          <label key={r} className="flex items-start gap-3">
            <input type="checkbox" className="mt-1 h-5 w-5 accent-red-600" />
            {r}
          </label>
        ))}
        <p className="text-sm text-stone-500">{CIERRE_MEDICO}</p>
      </fieldset>
      <label className="flex flex-col gap-1 font-medium">
        Tu nombre de pila
        <input required maxLength={40} value={nombre} onChange={(e) => setNombre(e.target.value)} className={CAMPO} />
      </label>
      <label className="flex flex-col gap-1 font-medium">
        Tu teléfono
        <input required type="tel" inputMode="tel" placeholder="+56 9 1234 5678" value={telefono}
          onChange={(e) => setTelefono(e.target.value)} className={CAMPO} />
      </label>
      <label className="flex items-start gap-3">
        <input type="checkbox" checked={consiento} onChange={(e) => setConsiento(e.target.checked)} className="mt-1 h-5 w-5 accent-red-600" />
        Autorizo a compartir mi nombre de pila públicamente y mi teléfono solo con la familia, únicamente para coordinar esta donación.
      </label>
      <button disabled={!consiento || estado === "enviando"} className="rounded-full bg-red-600 px-6 py-4 text-lg font-semibold text-white disabled:opacity-50">
        {estado === "enviando" ? "Enviando…" : "Me comprometo a donar"}
      </button>
      {estado === "error" && <p role="alert" className="text-red-700">{mensaje}</p>}
    </form>
  );
}
