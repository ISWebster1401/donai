"use client";
// Family panel: phones, mark "Donated", delete pledges or the whole campaign.
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SaveCampaignEmail } from "@/components/auth/SaveCampaignEmail";
import { ensureAnonSession } from "@/lib/supabase";
import { getCampaign, type Campaign, type Pledge } from "@/lib/campaigns";
import { deleteCampaign, deletePledge, listPhones, markDonated } from "@/lib/owner-panel";
import { useLivePledges } from "@/lib/use-live-pledges";
import { t } from "@/lib/i18n";

type Props = { slug: string };
type Access = "loading" | "ok" | "denied";

type RowProps = {
  pledge: Pledge;
  phone: string | undefined;
  onAction: (action: () => Promise<void>) => void;
};

function PledgeRow({ pledge, phone, onAction }: RowProps) {
  const copy = t.campaign.panel;
  return (
    <li className="flex flex-wrap items-center gap-3 rounded-2xl border border-stone-200 bg-white p-4">
      <div className="flex-1">
        <p className="text-lg font-semibold">{pledge.first_name}</p>
        {phone ? (
          <a href={`tel:${phone.replace(/\s/g, "")}`} className="text-stone-600 underline">{phone}</a>
        ) : (
          <p className="text-stone-400">{copy.noPhone}</p>
        )}
      </div>
      {pledge.status === "donated" ? (
        <span className="rounded-full bg-red-50 px-3 py-1 font-medium text-red-700">
          {copy.donated}{pledge.ai_verified ? copy.verified : ""}
        </span>
      ) : (
        <button onClick={() => onAction(() => markDonated(pledge.id))} className="rounded-full bg-red-600 px-4 py-2 font-semibold text-white">
          {copy.markDonated}
        </button>
      )}
      <button onClick={() => onAction(() => deletePledge(pledge.id))} className="rounded-full border border-stone-300 px-4 py-2 text-stone-600">
        {copy.remove}
      </button>
    </li>
  );
}

export function OwnerPanel({ slug }: Props) {
  const copy = t.campaign.panel;
  const router = useRouter();
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [access, setAccess] = useState<Access>("loading");
  const [phones, setPhones] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const { pledges } = useLivePledges(access === "ok" ? campaign?.id ?? null : null);
  const pledgeIds = pledges.map((p) => p.id).join(",");
  const donatedCount = pledges.filter((p) => p.status === "donated").length;

  useEffect(() => {
    Promise.all([getCampaign(slug), ensureAnonSession()])
      .then(([c, userId]) => {
        setCampaign(c);
        setAccess(c && c.owner === userId ? "ok" : "denied");
      })
      .catch(() => setAccess("denied"));
  }, [slug]);

  useEffect(() => {
    if (access !== "ok" || !pledgeIds) return;
    listPhones(pledgeIds.split(","))
      .then(setPhones)
      .catch(() => setError(copy.phonesError));
  }, [access, pledgeIds, copy.phonesError]);

  async function runAction(action: () => Promise<void>) {
    setError(null);
    try {
      await action();
    } catch (e: unknown) {
      console.error("owner action failed", e);
      setError(copy.actionError);
    }
  }

  async function handleDeleteCampaign() {
    if (!campaign || !window.confirm(copy.confirmDelete)) return;
    await runAction(async () => {
      await deleteCampaign(campaign.id);
      router.push("/");
    });
  }

  if (access === "loading") return <p className="p-12 text-center text-xl text-stone-500">{t.common.loading}</p>;
  if (access === "denied" || !campaign) {
    return (
      <p className="p-12 text-center text-xl text-stone-600">
        {copy.denied} <Link href="/login" className="font-semibold text-red-600 underline">{t.campaign.auth.signInLink}</Link>
      </p>
    );
  }

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-10">
      <Link href={`/c/${slug}`} className="font-semibold text-red-600">{copy.back}</Link>
      <h1 className="text-3xl font-bold">{copy.heading(campaign.first_name)}</h1>
      <p className="text-stone-600">{copy.summary(pledges.length, campaign.goal, donatedCount)}</p>
      {error && <p role="alert" className="text-red-700">{error}</p>}
      <ul className="flex flex-col gap-3">
        {pledges.map((p) => (
          <PledgeRow key={p.id} pledge={p} phone={phones[p.id]} onAction={runAction} />
        ))}
      </ul>
      {pledges.length === 0 && <p className="text-stone-500">{copy.empty}</p>}
      <SaveCampaignEmail slug={slug} />
      <button onClick={handleDeleteCampaign} className="w-fit text-sm text-stone-500 underline">{copy.deleteCampaign}</button>
    </main>
  );
}
