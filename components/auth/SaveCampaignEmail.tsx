"use client";
// Lets an anonymous owner attach an email so the campaign survives a device change.
import { useEffect, useState } from "react";
import { EmailLinkForm } from "@/components/auth/EmailLinkForm";
import { GoogleButton } from "@/components/auth/GoogleButton";
import { OrDivider } from "@/components/auth/OrDivider";
import { getSessionInfo, sendSaveCampaignLink, type SessionInfo } from "@/lib/auth";
import { t } from "@/lib/i18n";

type Props = { slug: string };

export function SaveCampaignEmail({ slug }: Props) {
  const copy = t.campaign.auth;
  const [session, setSession] = useState<SessionInfo | null>(null);

  useEffect(() => {
    getSessionInfo().then(setSession).catch((e: unknown) => console.error("session lookup failed", e));
  }, []);

  const handleSend = (email: string) => sendSaveCampaignLink(email, `${window.location.origin}/c/${slug}/panel`);

  if (!session) return null;
  if (!session.isAnonymous && session.email) {
    return <p className="text-sm text-stone-500">{copy.savedAs(session.email)}</p>;
  }

  return (
    <section className="flex flex-col gap-3 rounded-3xl border border-stone-200 bg-white p-6">
      <h2 className="text-xl font-bold">{copy.saveHeading}</h2>
      <p className="text-stone-600">{copy.saveHint}</p>
      <GoogleButton redirectPath={`/c/${slug}/panel`} />
      <OrDivider />
      <EmailLinkForm onSend={handleSend} sentText={copy.saveLinkSent} />
    </section>
  );
}
