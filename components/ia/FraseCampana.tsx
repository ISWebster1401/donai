"use client";
// Paso 1 de "/": un campo grande. Devuelve los datos extraídos al padre, que muestra el formulario para confirmar.
import { useState } from "react";
import { extraerCampana, type CampanaExtraida } from "@/lib/ia/invocar";

type Props = { onExtraida: (c: CampanaExtraida | null) => void };

export function FraseCampana({ onExtraida }: Props) {
  const [texto, setTexto] = useState("");
  const [cargando, setCargando] = useState(false);
  const [aviso, setAviso] = useState("");

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (!texto.trim()) return;
    setCargando(true);
    setAviso("");
    const campana = await extraerCampana(texto.trim());
    setCargando(false);
    if (!campana) setAviso("No pudimos leerlo automáticamente. Completa los datos abajo.");
    onExtraida(campana);
  }

  return (
    <form onSubmit={enviar} className="flex flex-col gap-3">
      <label htmlFor="frase" className="text-2xl font-semibold">Cuéntanos qué pasa</label>
      <textarea
        id="frase"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        maxLength={600}
        rows={3}
        placeholder="Operan a mi mamá María el viernes en el Hospital de ejemplo, necesitamos 8 donantes"
        className="w-full rounded-2xl border border-stone-200 bg-white p-4 text-lg focus:border-red-500 focus:outline-none"
      />
      <p className="text-sm text-stone-500">No incluyas diagnósticos ni datos médicos. Solo el nombre de pila.</p>
      <button disabled={cargando || !texto.trim()} className="rounded-full bg-red-600 px-6 py-4 text-lg font-semibold text-white disabled:opacity-50">
        {cargando ? "Leyendo…" : "Continuar"}
      </button>
      <button type="button" onClick={() => onExtraida(null)} className="text-sm text-stone-500 underline">
        Prefiero llenar el formulario
      </button>
      {aviso && <p role="status" className="text-sm text-red-700">{aviso}</p>}
    </form>
  );
}
