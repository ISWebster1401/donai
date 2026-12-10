"use client";
// Editable share message. `template` comes from the AI (with {{LINK}}) or falls back to the default copy.
import { useState } from "react";
import { fillShareMessage, whatsappUrl } from "@/lib/ai/invoke";
import { t } from "@/lib/i18n";

type Props = { template?: string | null; link: string; firstName: string; hospital: string };

export function ShareWhatsapp({ template, link, firstName, hospital }: Props) {
  const [text, setText] = useState(() => fillShareMessage(template || t.ai.shareDefault(firstName, hospital), link));
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="share-message" className="text-sm font-medium text-stone-600">{t.ai.shareLabel}</label>
      <textarea id="share-message" value={text} onChange={(e) => setText(e.target.value)} rows={4}
        className="w-full rounded-2xl border border-stone-200 bg-white p-3 text-base focus:border-red-500 focus:outline-none" />
      <a href={whatsappUrl(text)} target="_blank" rel="noopener noreferrer"
        className="rounded-full bg-red-600 px-6 py-3 text-center font-semibold text-white">{t.ai.shareButton}</a>
    </div>
  );
}
