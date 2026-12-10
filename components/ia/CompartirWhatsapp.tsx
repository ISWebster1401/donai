"use client";
// Mensaje editable antes de enviar. `plantilla` viene de la IA (con {{LINK}}) o del texto por defecto.
import { useState } from "react";
import { mensajeWhatsapp, urlWhatsapp } from "@/lib/ia/invocar";

type Props = { plantilla?: string | null; link: string; nombrePila: string; hospital: string };

const porDefecto = (nombre: string, hospital: string) =>
  `Hola! ${nombre} necesita donantes de sangre en ${hospital}. Si puedes, súmate aquí (es voluntario): {{LINK}}`;

export function CompartirWhatsapp({ plantilla, link, nombrePila, hospital }: Props) {
  const [texto, setTexto] = useState(() => mensajeWhatsapp(plantilla || porDefecto(nombrePila, hospital), link));
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="msg-wa" className="text-sm font-medium text-stone-600">Mensaje para compartir (puedes editarlo)</label>
      <textarea id="msg-wa" value={texto} onChange={(e) => setTexto(e.target.value)} rows={4}
        className="w-full rounded-2xl border border-stone-200 bg-white p-3 text-base focus:border-red-500 focus:outline-none" />
      <a href={urlWhatsapp(texto)} target="_blank" rel="noopener noreferrer"
        className="rounded-full bg-red-600 px-6 py-3 text-center font-semibold text-white">
        Compartir por WhatsApp
      </a>
    </div>
  );
}
