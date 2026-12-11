"use client";
// Primary sign-in button. Keeps the current anonymous uid when possible (see continueWithGoogle).
import { useState } from "react";
import { continueWithGoogle, isGoogleAuthEnabled } from "@/lib/auth";
import { t } from "@/lib/i18n";

type Props = { redirectPath: string };

function GoogleLogo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="h-6 w-6 shrink-0">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

export function GoogleButton({ redirectPath }: Props) {
  const copy = t.campaign.auth;
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isGoogleAuthEnabled) return null;

  async function handleClick() {
    setIsRedirecting(true);
    setError(null);
    try {
      await continueWithGoogle(`${window.location.origin}${redirectPath}`);
    } catch (e: unknown) {
      console.error("google sign-in failed", e);
      setError(copy.googleError);
      setIsRedirecting(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <button type="button" onClick={handleClick} disabled={isRedirecting}
        className="flex w-full items-center justify-center gap-3 rounded-full border border-stone-300 bg-white px-6 py-4 text-lg font-semibold text-stone-800 shadow-sm transition hover:bg-stone-50 focus-visible:outline focus-visible:outline-4 focus-visible:outline-red-300 disabled:opacity-60">
        <GoogleLogo />
        {isRedirecting ? copy.googleRedirecting : copy.google}
      </button>
      {error && <p role="alert" className="text-red-700">{error}</p>}
    </div>
  );
}
