"use client";
// Full flow: phrase → confirmable form → insert → /c/[slug]. Never creates without confirmation.
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PhraseCampaign } from "@/components/ai/PhraseCampaign";
import { CampaignForm } from "@/components/campaign/CampaignForm";
import { ensureAnonSession } from "@/lib/supabase";
import { createCampaign, saveLocalMessage, validateCampaign, type NewCampaign } from "@/lib/campaigns";
import type { ExtractedCampaign } from "@/lib/ai/invoke";
import { t } from "@/lib/i18n";

const EMPTY: NewCampaign = { first_name: "", hospital: "", goal: 10, deadline: null, blood_type: null, is_public: false };

export function CreateCampaign() {
  const router = useRouter();
  const [step, setStep] = useState<"phrase" | "form">("phrase");
  const [initial, setInitial] = useState<NewCampaign>(EMPTY);
  const [aiMessage, setAiMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    ensureAnonSession().catch((e: unknown) => {
      console.error("anonymous session failed", e);
      setError(t.campaign.create.sessionError);
    });
  }, []);

  function handleExtracted(c: ExtractedCampaign | null) {
    if (c) {
      const { whatsapp_message, ...fields } = c;
      setInitial({ ...EMPTY, ...fields });
      setAiMessage(whatsapp_message || null);
    }
    setStep("form");
  }

  async function handleConfirm(c: NewCampaign) {
    const invalid = validateCampaign(c);
    if (invalid) return setError(invalid);
    setIsSubmitting(true);
    setError(null);
    try {
      await ensureAnonSession();
      const slug = await createCampaign(c);
      if (aiMessage) saveLocalMessage(slug, aiMessage);
      router.push(`/c/${slug}`);
    } catch (e: unknown) {
      console.error("create campaign failed", e);
      setError(t.campaign.create.createError);
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {step === "phrase" ? (
        <PhraseCampaign onExtracted={handleExtracted} />
      ) : (
        <>
          <p className="text-stone-600">{t.campaign.create.reviewHint}</p>
          <CampaignForm key={JSON.stringify(initial)} initial={initial} isSubmitting={isSubmitting} onConfirm={handleConfirm} />
        </>
      )}
      {error && <p role="alert" className="text-red-700">{error}</p>}
    </div>
  );
}
