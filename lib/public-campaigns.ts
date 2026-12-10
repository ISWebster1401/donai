// Read model for the opt-in public directory: active public campaigns with their pledge count.
import { getSupabase } from "@/lib/supabase";

export type PublicCampaign = {
  id: string;
  slug: string;
  first_name: string;
  hospital: string;
  goal: number;
  deadline: string | null;
  pledgeCount: number;
};

type Row = Omit<PublicCampaign, "pledgeCount"> & { pledges: { count: number }[] };

const DIRECTORY_LIMIT = 50;

export async function listPublicCampaigns(): Promise<PublicCampaign[]> {
  const today = new Date().toISOString().slice(0, 10);
  const { data, error } = await getSupabase()
    .from("campaigns")
    .select("id, slug, first_name, hospital, goal, deadline, pledges(count)")
    .eq("is_public", true)
    .or(`deadline.is.null,deadline.gte.${today}`)
    .order("created_at", { ascending: false })
    .limit(DIRECTORY_LIMIT);
  if (error) throw new Error(error.message);
  return ((data ?? []) as Row[]).map(({ pledges, ...campaign }) => ({
    ...campaign,
    pledgeCount: pledges[0]?.count ?? 0,
  }));
}

// Campaigns furthest from their goal come first, so donors see who needs help most.
export function sortByNeed(list: PublicCampaign[]): PublicCampaign[] {
  const remaining = (c: PublicCampaign) => Math.max(0, c.goal - c.pledgeCount);
  return [...list].sort((a, b) => remaining(b) - remaining(a));
}
