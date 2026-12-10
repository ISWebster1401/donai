// Owner-only actions. RLS rejects them for anyone else.
import { getSupabase } from "@/lib/supabase";

export async function listPhones(pledgeIds: string[]): Promise<Record<string, string>> {
  if (pledgeIds.length === 0) return {};
  const { data, error } = await getSupabase().from("contacts").select("pledge_id, phone").in("pledge_id", pledgeIds);
  if (error) throw new Error(error.message);
  return Object.fromEntries((data ?? []).map((c) => [c.pledge_id as string, c.phone as string]));
}

async function throwOnError(query: PromiseLike<{ error: { message: string } | null }>): Promise<void> {
  const { error } = await query;
  if (error) throw new Error(error.message);
}

export const markDonated = (id: string) =>
  throwOnError(getSupabase().from("pledges").update({ status: "donated" }).eq("id", id));

export const deletePledge = (id: string) => throwOnError(getSupabase().from("pledges").delete().eq("id", id));

export const deleteCampaign = (id: string) => throwOnError(getSupabase().from("campaigns").delete().eq("id", id));
