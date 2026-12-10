"use client";
// Email field that sends a magic link, then tells the user to check their inbox.
import { useState } from "react";
import { isValidEmail } from "@/lib/auth";
import { t } from "@/lib/i18n";

type Props = { onSend: (email: string) => Promise<void>; sentText: (email: string) => string };

const FIELD = "w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-lg focus:border-red-500 focus:outline-none";

export function EmailLinkForm({ onSend, sentText }: Props) {
  const copy = t.campaign.auth;
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValidEmail(email)) return setError(copy.sendError);
    setState("sending");
    setError(null);
    try {
      await onSend(email);
      setState("sent");
    } catch (err: unknown) {
      console.error("magic link failed", err);
      setError(copy.sendError);
      setState("idle");
    }
  }

  if (state === "sent") {
    return (
      <div className="flex flex-col gap-2" aria-live="polite">
        <p className="text-lg font-semibold text-red-700">{sentText(email)}</p>
        <button type="button" onClick={() => setState("idle")} className="w-fit text-sm text-stone-500 underline">{copy.changeEmail}</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <label className="flex flex-col gap-1 font-medium">
        {copy.emailLabel}
        <input required type="email" autoComplete="email" placeholder={copy.emailPlaceholder} value={email}
          onChange={(e) => setEmail(e.target.value)} className={FIELD} />
      </label>
      <button disabled={state === "sending"} className="rounded-full bg-red-600 px-6 py-3 font-semibold text-white disabled:opacity-50">
        {state === "sending" ? copy.sending : copy.sendLink}
      </button>
      {error && <p role="alert" className="text-red-700">{error}</p>}
    </form>
  );
}
