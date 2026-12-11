"use client";
// Google first; a magic link by email as the secondary option. Both return to "My campaigns".
import { EmailLinkForm } from "@/components/auth/EmailLinkForm";
import { GoogleButton } from "@/components/auth/GoogleButton";
import { OrDivider } from "@/components/auth/OrDivider";
import { sendLoginLink } from "@/lib/auth";
import { t } from "@/lib/i18n";

const RETURN_PATH = "/my-campaigns";

export function LoginFlow() {
  const handleSend = (email: string) => sendLoginLink(email, `${window.location.origin}${RETURN_PATH}`);
  return (
    <div className="flex flex-col gap-6">
      <GoogleButton redirectPath={RETURN_PATH} />
      <OrDivider />
      <EmailLinkForm onSend={handleSend} sentText={t.campaign.auth.signInLinkSent} />
    </div>
  );
}
