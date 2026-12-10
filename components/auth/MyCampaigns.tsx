"use client";
// Campaigns owned by the signed-in user.
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getSessionInfo, listMyCampaigns, signOut } from "@/lib/auth";
import type { Campaign } from "@/lib/campaigns";
import { t } from "@/lib/i18n";

type LoadState = "loading" | "ok" | "signed-out" | "error";

export function MyCampaigns() {
  const copy = t.campaign.auth;
  const router = useRouter();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loadState, setLoadState] = useState<LoadState>("loading");

  useEffect(() => {
    getSessionInfo()
      .then(async (session) => {
        if (!session || session.isAnonymous) return setLoadState("signed-out");
        setCampaigns(await listMyCampaigns(session.userId));
        setLoadState("ok");
      })
      .catch((e: unknown) => {
        console.error("load my campaigns failed", e);
        setLoadState("error");
      });
  }, []);

  async function handleSignOut() {
    await signOut().catch((e: unknown) => console.error("sign out failed", e));
    router.push("/");
  }

  if (loadState === "loading") return <p className="text-xl text-stone-500">{t.common.loading}</p>;
  if (loadState === "error") return <p role="alert" className="text-red-700">{copy.loadError}</p>;
  if (loadState === "signed-out") {
    return (
      <p className="text-lg text-stone-600">
        {copy.myCampaignsSignedOut} <Link href="/login" className="font-semibold text-red-600 underline">{copy.signInLink}</Link>
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {campaigns.length === 0 && <p className="text-lg text-stone-500">{copy.myCampaignsEmpty}</p>}
      <ul className="flex flex-col gap-3">
        {campaigns.map((c) => (
          <li key={c.id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-stone-200 bg-white p-4">
            <div className="flex-1">
              <p className="text-lg font-semibold">{c.first_name}</p>
              <p className="text-stone-500">{c.hospital}</p>
            </div>
            <Link href={`/c/${c.slug}`} className="rounded-full border border-stone-300 px-4 py-2 text-stone-700">{copy.openCampaign}</Link>
            <Link href={`/c/${c.slug}/panel`} className="rounded-full bg-red-600 px-4 py-2 font-semibold text-white">{copy.openPanel}</Link>
          </li>
        ))}
      </ul>
      <button onClick={handleSignOut} className="w-fit text-sm text-stone-500 underline">{copy.signOut}</button>
    </div>
  );
}
