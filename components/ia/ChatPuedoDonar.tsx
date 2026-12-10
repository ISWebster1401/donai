"use client";
// Asistente "¿Puedo donar?". La conversación vive solo en memoria del navegador.
import { useState } from "react";
import { preguntarPuedoDonar, CIERRE_MEDICO, type MensajeChat } from "@/lib/ia/invocar";

export function ChatPuedoDonar() {
  const [abierto, setAbierto] = useState(false);
  const [mensajes, setMensajes] = useState<MensajeChat[]>([]);
  const [entrada, setEntrada] = useState("");
  const [cargando, setCargando] = useState(false);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    const pregunta = entrada.trim();
    if (!pregunta || cargando) return;
    const historial: MensajeChat[] = [...mensajes, { role: "user", content: pregunta }];
    setMensajes(historial);
    setEntrada("");
    setCargando(true);
    const respuesta = await preguntarPuedoDonar(historial);
    setMensajes([...historial, { role: "assistant", content: respuesta }]);
    setCargando(false);
  }

  if (!abierto) {
    return (
      <button onClick={() => setAbierto(true)} className="rounded-full border border-red-200 px-5 py-3 font-medium text-red-700">
        ¿Puedo donar? Pregúntale al asistente
      </button>
    );
  }

  return (
    <section aria-label="Asistente ¿Puedo donar?" className="flex flex-col gap-3 rounded-3xl border border-stone-200 bg-white p-4">
      <h3 className="text-lg font-semibold">¿Puedo donar?</h3>
      <div className="flex max-h-72 flex-col gap-2 overflow-y-auto" aria-live="polite">
        {mensajes.length === 0 && <p className="text-sm text-stone-500">Pregunta por edad, peso o qué documento llevar.</p>}
        {mensajes.map((m, i) => (
          <p key={i} className={`whitespace-pre-line rounded-2xl px-3 py-2 text-sm ${m.role === "user" ? "self-end bg-red-50" : "self-start bg-stone-100"}`}>
            {m.content}
          </p>
        ))}
        {cargando && <p className="text-sm text-stone-500">Escribiendo…</p>}
      </div>
      <form onSubmit={enviar} className="flex gap-2">
        <input value={entrada} onChange={(e) => setEntrada(e.target.value)} maxLength={500} placeholder="Escribe tu pregunta"
          className="flex-1 rounded-full border border-stone-200 px-4 py-2 focus:border-red-500 focus:outline-none" />
        <button disabled={cargando} className="rounded-full bg-red-600 px-4 py-2 font-semibold text-white disabled:opacity-50">Enviar</button>
      </form>
      <p className="text-xs text-stone-500">{CIERRE_MEDICO}</p>
    </section>
  );
}
