"use client";
// Gentle, optional nudge on /create for visitors without a permanent session: Google first, email as a link.
import { useEffect, useState } from "react";
import Link from "next/link";
import { GoogleButton } from "@/components/auth/GoogleButton";
import { getSessionInfo, isGoogleAuthEnabled } from "@/lib/auth";
import { t } from "@/lib/i18n";

export function CreateSignInNotice() {
  const copy = t.campaign.auth;
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    getSessionInfo()
      .then((session) => setIsVisible(!session || session.isAnonymous))
      .catch(() => setIsVisible(true));
  }, []);

  if (!isVisible) return null;
  return (
    <section className="flex flex-col gap-3 rounded-3xl bg-stone-100 p-5">
      <p className="text-stone-600">{copy.createNotice}</p>
      <GoogleButton redirectPath="/create" />
      <Link href="/login" className="text-center text-sm text-stone-500 underline">{isGoogleAuthEnabled ? copy.useEmailLink : copy.signInLink}</Link>
    </section>
  );
}
