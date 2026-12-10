// Voluntary platform support via a Stripe Payment Link (test mode). Hidden when no link is configured.
import { t } from "@/lib/i18n";

export function SupportPlatform() {
  const link = process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK;
  if (!link || !link.startsWith("https://")) return null;
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <a href={link} target="_blank" rel="noopener noreferrer"
        className="rounded-full border border-stone-300 px-5 py-2 font-medium text-stone-700">
        {t.campaign.support.button}
      </a>
      <p className="text-xs text-stone-500">{t.campaign.support.note}</p>
    </div>
  );
}
