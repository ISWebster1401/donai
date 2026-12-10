import type { Metadata } from "next";
import { CampaignDirectory } from "@/components/campaigns/CampaignDirectory";
import { t } from "@/lib/i18n";

export const metadata: Metadata = { title: `${t.campaigns.title} · ${t.common.brand}`, description: t.campaigns.subtitle };

export default function CampaignsPage() {
  return (
    <main className="min-h-screen bg-[#fffaf5] px-4 py-16 text-stone-900 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-[clamp(2.75rem,7vw,5rem)] font-bold leading-[1.05] tracking-tight">{t.campaigns.title}</h1>
        <p className="mt-6 max-w-3xl text-2xl leading-relaxed text-stone-600">{t.campaigns.subtitle}</p>
        <p className="mt-4 flex items-center gap-2 text-lg font-medium text-stone-500">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-red-600" /> {t.campaigns.liveNote}
        </p>
        <div className="mt-12"><CampaignDirectory /></div>
        <p className="mt-16 text-base text-stone-500">{t.common.medicalDisclaimer}</p>
      </div>
    </main>
  );
}
