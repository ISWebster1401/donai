"use client";
// Sign in on a new device with a magic link that returns to "My campaigns".
import { EmailLinkForm } from "@/components/auth/EmailLinkForm";
import { sendSignInLink } from "@/lib/auth";
import { t } from "@/lib/i18n";

export function LoginFlow() {
  const handleSend = (email: string) => sendSignInLink(email, `${window.location.origin}/my-campaigns`);
  return <EmailLinkForm onSend={handleSend} sentText={t.campaign.auth.signInLinkSent} />;
}
