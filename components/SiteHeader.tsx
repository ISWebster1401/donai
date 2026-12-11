"use client";
// Global header: brand, public campaigns and a session-aware account link (anonymous counts as signed out).
import { useEffect, useState } from "react";
import Link from "next/link";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { resumeGoogleIfIdentityExists } from "@/lib/auth";
import { t } from "@/lib/i18n";

export function SiteHeader() {
  const copy = t.campaign.header;
  const [isSignedIn, setIsSignedIn] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    const supabase = getSupabase();
    const isPermanent = (user: { is_anonymous?: boolean } | null | undefined) => Boolean(user && !user.is_anonymous);
    supabase.auth.getSession().then(({ data }) => setIsSignedIn(isPermanent(data.session?.user)));
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setIsSignedIn(isPermanent(session?.user)));
    // Every Google redirect lands on a page with this header, so the "already linked" fallback lives here once.
    resumeGoogleIfIdentityExists(`${window.location.origin}${window.location.pathname}`)
      .catch((e: unknown) => console.error("google fallback sign-in failed", e));
    return () => data.subscription.unsubscribe();
  }, []);

  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
      <Link href="/" className="flex items-center gap-2 text-lg font-bold text-red-600">
        <img src="/drop.svg" alt="" className="h-6 w-6" /> {t.common.brand}
      </Link>
      <nav className="flex items-center gap-5 text-base font-medium text-stone-600">
        <Link href="/campaigns" className="hover:text-stone-900">{copy.campaigns}</Link>
        <Link href={isSignedIn ? "/my-campaigns" : "/login"} className="hover:text-stone-900">
          {isSignedIn ? copy.myCampaigns : copy.signIn}
        </Link>
      </nav>
    </header>
  );
}
