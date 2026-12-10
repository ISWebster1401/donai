"use client";
// Public campaign feed. Refreshes counts whenever any pledge changes (Realtime on `pledges`).
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { CampaignCard } from "@/components/campaigns/CampaignCard";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { t } from "@/lib/i18n";
import { listPublicCampaigns, sortByNeed, type PublicCampaign } from "@/lib/public-campaigns";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";

type Props = { limit?: number };

export function CampaignDirectory({ limit }: Props) {
  const [campaigns, setCampaigns] = useState<PublicCampaign[] | null>(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(() => {
    listPublicCampaigns()
      .then((list) => { setCampaigns(sortByNeed(list)); setFailed(false); })
      .catch((err: unknown) => { console.error("listPublicCampaigns", err); setFailed(true); });
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured()) return setFailed(true);
    load();
    const channel = getSupabase()
      .channel("public-directory")
      .on("postgres_changes", { event: "*", schema: "public", table: "pledges" }, load)
      .subscribe();
    return () => { getSupabase().removeChannel(channel); };
  }, [load]);

  if (failed) return <p role="alert" className="text-xl text-red-700">{t.campaigns.error}</p>;
  if (!campaigns) return <div className="h-64 animate-pulse rounded-[2rem] bg-stone-100" aria-label={t.campaigns.loading} />;
  if (campaigns.length === 0) {
    return <p className="text-xl text-stone-600">{t.campaigns.empty} <Link href="/create" className="font-semibold text-red-700 underline">{t.common.createCampaign}</Link></p>;
  }

  const visible = limit ? campaigns.slice(0, limit) : campaigns;
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {visible.map((campaign, i) => (
        <ScrollReveal key={campaign.id} delay={Math.min(i, 3) * 0.08}>
          <CampaignCard campaign={campaign} />
        </ScrollReveal>
      ))}
    </div>
  );
}
