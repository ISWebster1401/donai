import Link from "next/link";
import { t } from "@/lib/i18n";
import type { PublicCampaign } from "@/lib/public-campaigns";

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("es-CL", { day: "numeric", month: "long" });

export function CampaignCard({ campaign }: { campaign: PublicCampaign }) {
  const percent = Math.min(100, Math.round((campaign.pledgeCount / campaign.goal) * 100));
  const reached = campaign.pledgeCount >= campaign.goal;
  return (
    <Link href={`/c/${campaign.slug}`}
      className="group block rounded-[2rem] bg-white p-7 ring-1 ring-stone-200/70 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-red-600/10 focus-visible:outline focus-visible:outline-4 focus-visible:outline-red-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-9">
      <p className="text-3xl font-bold leading-tight sm:text-4xl">{t.campaigns.needs(campaign.first_name, campaign.goal)}</p>
      <p className="mt-2 text-xl text-stone-500">{campaign.hospital}</p>
      <div className="mt-6 flex items-baseline justify-between gap-4">
        <p className="text-5xl font-bold tabular-nums text-red-600">{campaign.pledgeCount}<span className="text-2xl text-stone-300"> / {campaign.goal}</span></p>
        <p className="text-lg font-medium text-stone-600">{reached ? t.campaigns.goalReached : t.campaigns.progress(campaign.pledgeCount)}</p>
      </div>
      <div className="mt-4 h-4 overflow-hidden rounded-full bg-red-100" role="progressbar" aria-valuemin={0} aria-valuemax={campaign.goal} aria-valuenow={campaign.pledgeCount}>
        <div className="h-full rounded-full bg-red-600 transition-[width] duration-700 ease-out" style={{ width: `${percent}%` }} />
      </div>
      <div className="mt-6 flex items-center justify-between text-lg">
        <span className="text-stone-500">{campaign.deadline ? t.campaigns.deadline(formatDate(campaign.deadline)) : ""}</span>
        <span className="font-semibold text-red-700 group-hover:underline">{t.campaigns.cta} →</span>
      </div>
    </Link>
  );
}
