"use client";
// Formulario confirmable de campaña. Llega prellenado por la IA o vacío.
import { useState } from "react";
import type { NuevaCampana } from "@/lib/campanas";

type Props = {
  inicial: NuevaCampana;
  enviando: boolean;
  onConfirmar: (c: NuevaCampana) => void;
};

const CAMPO = "w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-lg focus:border-red-500 focus:outline-none";

export function FormCampana({ inicial, enviando, onConfirmar }: Props) {
  const [campana, setCampana] = useState<NuevaCampana>(inicial);
  const [autorizado, setAutorizado] = useState(false);
  const actualizar = (cambio: Partial<NuevaCampana>) => setCampana((c) => ({ ...c, ...cambio }));

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (autorizado) onConfirmar(campana);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1 font-medium">
        Nombre de pila del paciente
        <input required maxLength={40} value={campana.nombre_pila} onChange={(e) => actualizar({ nombre_pila: e.target.value })} className={CAMPO} />
      </label>
      <label className="flex flex-col gap-1 font-medium">
        Hospital
        <input required maxLength={120} value={campana.hospital} onChange={(e) => actualizar({ hospital: e.target.value })} className={CAMPO} />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="flex flex-col gap-1 font-medium">
          Donantes necesarios
          <input required type="number" min={1} max={500} value={campana.meta}
            onChange={(e) => actualizar({ meta: Number(e.target.value) })} className={CAMPO} />
        </label>
        <label className="flex flex-col gap-1 font-medium">
          Fecha límite
          <input type="date" value={campana.fecha_limite ?? ""} onChange={(e) => actualizar({ fecha_limite: e.target.value || null })} className={CAMPO} />
        </label>
      </div>
      <label className="flex flex-col gap-1 font-medium">
        Tipo de sangre (opcional)
        <input maxLength={8} placeholder="Ej.: O+" value={campana.tipo_sangre ?? ""} onChange={(e) => actualizar({ tipo_sangre: e.target.value || null })} className={CAMPO} />
      </label>
      <label className="flex items-start gap-3 text-base">
        <input type="checkbox" checked={autorizado} onChange={(e) => setAutorizado(e.target.checked)} className="mt-1 h-5 w-5 accent-red-600" />
        Declaro que tengo autorización del paciente o su familia.
      </label>
      <button disabled={!autorizado || enviando} className="rounded-full bg-red-600 px-6 py-4 text-lg font-semibold text-white disabled:opacity-50">
        {enviando ? "Creando…" : "Crear campaña"}
      </button>
    </form>
  );
}
