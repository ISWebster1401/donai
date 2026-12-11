"use client";
// Pledge to donate: informational requirements + name + phone + explicit, unchecked consent.
import { isValidChileanMobile, normalizePhone } from "@/lib/validation";
import { useState } from "react";
import { PledgeThanks } from "@/components/campaign/PledgeThanks";
import { createPledge } from "@/lib/campaigns";
import { t } from "@/lib/i18n";

type Props = { campaignId: string; patientName: string; campaignUrl: string };
type SubmitState = "idle" | "sending" | "done" | "error";

const FIELD = "w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-lg focus:border-red-500 focus:outline-none";

export function PledgeForm({ campaignId, patientName, campaignUrl }: Props) {
  const copy = t.campaign.pledge;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [hasConsent, setHasConsent] = useState(false);
  const [state, setState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!hasConsent) return;
    if (!isValidChileanMobile(phone)) {
      setState("error");
      setMessage(copy.phoneInvalid);
      return;
    }
    setState("sending");
    try {
      await createPledge(campaignId, name, normalizePhone(phone));
      setState("done");
    } catch (err: unknown) {
      console.error("pledge failed", err);
      setState("error");
      setMessage(copy.error);
    }
  }

  if (state === "done") return <PledgeThanks patientName={patientName} campaignUrl={campaignUrl} />;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-3xl border border-stone-200 bg-white p-6">
      <h2 className="text-2xl font-bold">{copy.heading}</h2>
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1 text-sm font-medium text-stone-500">{copy.requirementsLegend}</legend>
        {t.common.requirements.map((r) => (
          <label key={r} className="flex items-start gap-3">
            <input type="checkbox" className="mt-1 h-5 w-5 accent-red-600" />
            {r}
          </label>
        ))}
        <p className="text-sm text-stone-500">{t.common.medicalDisclaimer}</p>
      </fieldset>
      <label className="flex flex-col gap-1 font-medium">
        {copy.firstName}
        <input required maxLength={40} value={name} onChange={(e) => setName(e.target.value)} className={FIELD} />
      </label>
      <label className="flex flex-col gap-1 font-medium">
        {copy.phone}
        <input required type="tel" inputMode="tel" placeholder={copy.phonePlaceholder} value={phone}
          onChange={(e) => setPhone(e.target.value)} className={FIELD} />
      </label>
      <label className="flex items-start gap-3">
        <input type="checkbox" checked={hasConsent} onChange={(e) => setHasConsent(e.target.checked)} className="mt-1 h-5 w-5 accent-red-600" />
        {copy.consent}
      </label>
      <button disabled={!hasConsent || state === "sending"} className="rounded-full bg-red-600 px-6 py-4 text-lg font-semibold text-white disabled:opacity-50">
        {state === "sending" ? copy.submitting : copy.submit}
      </button>
      {state === "error" && <p role="alert" className="text-red-700">{message}</p>}
    </form>
  );
}
