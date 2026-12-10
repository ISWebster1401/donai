"use client";
// Pledges for a campaign, kept in sync through Supabase Realtime.
import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase";
import { listPledges, type Pledge } from "@/lib/campaigns";

type RealtimeChange = {
  eventType: "INSERT" | "UPDATE" | "DELETE";
  new: Partial<Pledge>;
  old: Partial<Pledge>;
};

function applyChange(list: Pledge[], change: RealtimeChange): Pledge[] {
  if (change.eventType === "DELETE") return list.filter((p) => p.id !== change.old.id);
  const incoming = change.new as Pledge;
  if (change.eventType === "UPDATE") return list.map((p) => (p.id === incoming.id ? incoming : p));
  return list.some((p) => p.id === incoming.id) ? list : [...list, incoming];
}

export function useLivePledges(campaignId: string | null) {
  const [pledges, setPledges] = useState<Pledge[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!campaignId) return;
    const supabase = getSupabase();
    let active = true;
    listPledges(campaignId)
      .then((list) => active && setPledges(list))
      .catch((e: unknown) => active && setError(e instanceof Error ? e.message : "Load error"));

    const onChange = (payload: unknown) => setPledges((list) => applyChange(list, payload as RealtimeChange));
    // DELETE events cannot be filtered server-side; unknown ids are ignored by applyChange.
    const channel = supabase
      .channel(`pledges-${campaignId}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "pledges", filter: `campaign_id=eq.${campaignId}` }, onChange)
      .on("postgres_changes", { event: "DELETE", schema: "public", table: "pledges" }, onChange)
      .subscribe();

    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }, [campaignId]);

  return { pledges, error };
}
