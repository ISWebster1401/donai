"use client";
// Gentle, optional nudge on /create for visitors without a permanent session.
import { useEffect, useState } from "react";
import Link from "next/link";
import { getSessionInfo } from "@/lib/auth";
import { t } from "@/lib/i18n";

export function CreateSignInNotice() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    getSessionInfo()
      .then((session) => setIsVisible(!session || session.isAnonymous))
      .catch(() => setIsVisible(true));
  }, []);

  if (!isVisible) return null;
  return (
    <Link href="/login" className="rounded-2xl bg-stone-100 px-4 py-3 text-stone-600 hover:bg-stone-200">
      {t.campaign.auth.createNotice}
    </Link>
  );
}
