"use client";
// Step 1 of campaign creation: one big field. Hands extracted data to the parent, which shows the form to confirm.
import { useState } from "react";
import { extractCampaign, type ExtractedCampaign } from "@/lib/ai/invoke";
import { t } from "@/lib/i18n";

type Props = { onExtracted: (campaign: ExtractedCampaign | null) => void };

const MAX_LENGTH = 600;

export function PhraseCampaign({ onExtracted }: Props) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    setLoading(true);
    setNotice("");
    const campaign = await extractCampaign(text.trim());
    setLoading(false);
    if (!campaign) setNotice(t.ai.phraseFallback);
    onExtracted(campaign);
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      <label htmlFor="phrase" className="text-2xl font-semibold">{t.ai.phraseLabel}</label>
      <textarea id="phrase" value={text} onChange={(e) => setText(e.target.value)} maxLength={MAX_LENGTH} rows={3}
        placeholder={t.ai.phrasePlaceholder}
        className="w-full rounded-2xl border border-stone-200 bg-white p-4 text-lg focus:border-red-500 focus:outline-none" />
      <p className="text-sm text-stone-500">{t.ai.phraseHint}</p>
      <button disabled={loading || !text.trim()} className="rounded-full bg-red-600 px-6 py-4 text-lg font-semibold text-white disabled:opacity-50">
        {loading ? t.ai.phraseReading : t.ai.phraseSubmit}
      </button>
      <button type="button" onClick={() => onExtracted(null)} className="text-sm text-stone-500 underline">{t.ai.phraseManual}</button>
      {notice && <p role="status" className="text-sm text-red-700">{notice}</p>}
    </form>
  );
}
