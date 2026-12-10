// Acciones solo para el dueño de la campaña. RLS las bloquea para cualquier otra persona.
import { getSupabase } from "@/lib/supabase";

export async function listarTelefonos(compromisoIds: string[]): Promise<Record<string, string>> {
  if (compromisoIds.length === 0) return {};
  const { data, error } = await getSupabase()
    .from("contactos")
    .select("compromiso_id, telefono")
    .in("compromiso_id", compromisoIds);
  if (error) throw new Error(error.message);
  return Object.fromEntries((data ?? []).map((c) => [c.compromiso_id as string, c.telefono as string]));
}

async function sinError(promesa: PromiseLike<{ error: { message: string } | null }>): Promise<void> {
  const { error } = await promesa;
  if (error) throw new Error(error.message);
}

export const marcarDono = (id: string) =>
  sinError(getSupabase().from("compromisos").update({ estado: "dono" }).eq("id", id));

export const eliminarCompromiso = (id: string) =>
  sinError(getSupabase().from("compromisos").delete().eq("id", id));

export const eliminarCampana = (id: string) =>
  sinError(getSupabase().from("campanas").delete().eq("id", id));
