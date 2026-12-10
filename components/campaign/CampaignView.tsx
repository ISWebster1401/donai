"use client";
// Public campaign page: live counter, pledge form, donor list, sharing and assistant.
import { useEffect, useState } from "react";
import Link from "next/link";
import { DonorCounter } from "@/components/campaign/DonorCounter";
import { PledgeForm } from "@/components/campaign/PledgeForm";
import { DonorList } from "@/components/campaign/DonorList";
import { ShareCampaign } from "@/components/campaign/ShareCampaign";
import { CanIDonateChat } from "@/components/ai/CanIDonateChat";
import { SupportPlatform } from "@/components/SupportPlatform";
import { ensureAnonSession } from "@/lib/supabase";
import { getCampaign, readLocalMessage, type Campaign } from "@/lib/campaigns";
import { useLivePledges } from "@/lib/use-live-pledges";
import { t } from "@/lib/i18n";

type Props = { slug: string };
type LoadState = "loading" | "ok" | "not-found" | "error";

function formatDate(date: string): string {
  return new Date(`${date}T12:00:00`).toLocaleDateString(t.campaign.view.dateLocale, { weekday: "long", day: "numeric", month: "long" });
}

export function CampaignView({ slug }: Props) {
  const copy = t.campaign.view;
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [isOwner, setIsOwner] = useState(false);
  const [url, setUrl] = useState("");
  const [template, setTemplate] = useState<string | null>(null);
  const { pledges } = useLivePledges(campaign?.id ?? null);

  useEffect(() => {
    setUrl(`${window.location.origin}/c/${slug}`);
    setTemplate(readLocalMessage(slug));
    getCampaign(slug)
      .then(async (c) => {
        if (!c) return setLoadState("not-found");
        setCampaign(c);
        setLoadState("ok");
        const userId = await ensureAnonSession().catch(() => null);
        setIsOwner(userId === c.owner);
      })
      .catch((e: unknown) => {
        console.error("load campaign failed", e);
        setLoadState("error");
      });
  }, [slug]);

  if (loadState === "loading") return <p className="p-12 text-center text-xl text-stone-500">{t.common.loading}</p>;
  if (loadState !== "ok" || !campaign) {
    const text = loadState === "not-found" ? copy.notFound : copy.loadError;
    return <p className="p-12 text-center text-xl text-stone-600">{text}</p>;
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-10 px-6 py-10">
      <header className="flex flex-col gap-2">
        <Link href="/" className="font-semibold text-red-600">{t.common.brand}</Link>
        <h1 className="text-3xl font-bold sm:text-4xl">{copy.heading(campaign.first_name)}</h1>
        <p className="text-xl text-stone-600">
          {campaign.hospital}
          {campaign.deadline && copy.until(formatDate(campaign.deadline))}
          {campaign.blood_type && ` · ${campaign.blood_type}`}
        </p>
        {isOwner && (
          <Link href={`/c/${slug}/panel`} className="w-fit rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white">
            {copy.openPanel}
          </Link>
        )}
      </header>
      <DonorCounter total={pledges.length} goal={campaign.goal} />
      <DonorList pledges={pledges} />
      <PledgeForm campaignId={campaign.id} patientName={campaign.first_name} campaignUrl={url} />
      <CanIDonateChat />
      {url && <ShareCampaign url={url} firstName={campaign.first_name} hospital={campaign.hospital} template={template} />}
      <p className="text-sm text-stone-500">{copy.voluntary}</p>
      <SupportPlatform />
    </main>
  );
}
