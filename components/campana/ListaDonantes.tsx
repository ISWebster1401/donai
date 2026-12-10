// Lista pública en vivo: solo nombres de pila.
import type { Compromiso } from "@/lib/campanas";

type Props = { compromisos: Compromiso[] };

export function ListaDonantes({ compromisos }: Props) {
  if (compromisos.length === 0) {
    return <p className="text-lg text-stone-500">Sé la primera persona en sumarte.</p>;
  }
  return (
    <ul className="flex flex-wrap gap-2">
      {[...compromisos].reverse().map((c) => (
        <li key={c.id} className="animate-entrada rounded-full bg-white px-4 py-2 text-lg font-medium shadow-sm ring-1 ring-stone-200">
          {c.nombre_pila}
          {c.estado === "dono" && <span className="ml-2 text-red-600" aria-label="donó">●</span>}
        </li>
      ))}
    </ul>
  );
}
