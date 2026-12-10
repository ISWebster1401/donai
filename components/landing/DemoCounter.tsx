"use client";
// Live counter for the demo campaign, visible above the fold on the landing page.
import { useEffect, useState } from "react";
import Link from "next/link";
import { DonorCounter } from "@/components/campaign/DonorCounter";
import { getCampaign, type Campaign } from "@/lib/campaigns";
import { t } from "@/lib/i18n";
import { isSupabaseConfigured } from "@/lib/supabase";
import { useLivePledges } from "@/lib/use-live-pledges";

export const DEMO_SLUG = "maria";

export function DemoCounter() {
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [failed, setFailed] = useState(false);
  const { pledges } = useLivePledges(campaign?.id ?? null);

  useEffect(() => {
    if (!isSupabaseConfigured()) return setFailed(true);
    getCampaign(DEMO_SLUG).then(setCampaign).catch(() => setFailed(true));
  }, []);

  if (failed) return null;

  return (
    <div className="rounded-[2rem] border border-red-100 bg-white p-6 shadow-[0_20px_60px_-30px_rgba(220,38,38,0.35)] sm:p-8">
      <div className="mb-4 flex items-center gap-2 text-sm font-medium text-stone-500">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-600" />
        </span>
        {t.landing.liveBadge}
      </div>
      {campaign ? (
        <>
          <p className="mb-2 text-xl font-semibold">{t.landing.liveFor(campaign.first_name, campaign.hospital)}</p>
          <DonorCounter total={pledges.length} goal={campaign.goal} />
          <Link href={`/c/${DEMO_SLUG}`} className="mt-5 inline-block font-semibold text-red-700 underline-offset-4 hover:underline">
            {t.landing.viewCampaign}
          </Link>
        </>
      ) : (
        <div className="h-48 animate-pulse rounded-2xl bg-stone-100" aria-label={t.landing.loadingCounter} />
      )}
    </div>
  );
}
