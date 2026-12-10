"use client";
// Confirmable campaign form, prefilled by AI or empty.
import { useState } from "react";
import { MAX_GOAL, type NewCampaign } from "@/lib/campaigns";
import { t } from "@/lib/i18n";

type Props = {
  initial: NewCampaign;
  isSubmitting: boolean;
  onConfirm: (c: NewCampaign) => void;
};

const FIELD = "w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-lg focus:border-red-500 focus:outline-none";

export function CampaignForm({ initial, isSubmitting, onConfirm }: Props) {
  const copy = t.campaign.form;
  const [campaign, setCampaign] = useState<NewCampaign>(initial);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const update = (change: Partial<NewCampaign>) => setCampaign((c) => ({ ...c, ...change }));

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isAuthorized) onConfirm(campaign);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1 font-medium">
        {copy.firstName}
        <input required maxLength={40} value={campaign.first_name} onChange={(e) => update({ first_name: e.target.value })} className={FIELD} />
      </label>
      <label className="flex flex-col gap-1 font-medium">
        {copy.hospital}
        <input required maxLength={120} value={campaign.hospital} onChange={(e) => update({ hospital: e.target.value })} className={FIELD} />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="flex flex-col gap-1 font-medium">
          {copy.goal}
          <input required type="number" min={1} max={MAX_GOAL} value={campaign.goal}
            onChange={(e) => update({ goal: Number(e.target.value) })} className={FIELD} />
        </label>
        <label className="flex flex-col gap-1 font-medium">
          {copy.deadline}
          <input type="date" value={campaign.deadline ?? ""} onChange={(e) => update({ deadline: e.target.value || null })} className={FIELD} />
        </label>
      </div>
      <label className="flex flex-col gap-1 font-medium">
        {copy.bloodType}
        <input maxLength={8} placeholder={copy.bloodTypePlaceholder} value={campaign.blood_type ?? ""}
          onChange={(e) => update({ blood_type: e.target.value || null })} className={FIELD} />
      </label>
      <label className="flex items-start gap-3 text-base">
        <input type="checkbox" checked={campaign.is_public} onChange={(e) => update({ is_public: e.target.checked })} className="mt-1 h-5 w-5 accent-red-600" />
        {copy.publicListing}
      </label>
      <label className="flex items-start gap-3 text-base">
        <input type="checkbox" checked={isAuthorized} onChange={(e) => setIsAuthorized(e.target.checked)} className="mt-1 h-5 w-5 accent-red-600" />
        {copy.authorization}
      </label>
      <button disabled={!isAuthorized || isSubmitting} className="rounded-full bg-red-600 px-6 py-4 text-lg font-semibold text-white disabled:opacity-50">
        {isSubmitting ? copy.submitting : copy.submit}
      </button>
    </form>
  );
}
