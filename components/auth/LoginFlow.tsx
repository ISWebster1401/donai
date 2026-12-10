"use client";
// Sign in or create an account with a magic link that returns to "My campaigns".
import { EmailLinkForm } from "@/components/auth/EmailLinkForm";
import { sendLoginLink } from "@/lib/auth";
import { t } from "@/lib/i18n";

export function LoginFlow() {
  const handleSend = (email: string) => sendLoginLink(email, `${window.location.origin}/my-campaigns`);
  return <EmailLinkForm onSend={handleSend} sentText={t.campaign.auth.signInLinkSent} />;
}
