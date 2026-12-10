// Shown after pledging: thanks, requirement reminder and a WhatsApp invite. No automated messages are sent.
import { whatsappUrl } from "@/lib/ai/invoke";
import { t } from "@/lib/i18n";

type Props = { patientName: string; campaignUrl: string };

export function PledgeThanks({ patientName, campaignUrl }: Props) {
  const copy = t.campaign.thanks;
  return (
    <section aria-live="polite" className="animate-celebrar flex flex-col gap-5 rounded-3xl bg-red-50 p-6">
      <h2 className="text-2xl font-bold text-red-700">{copy.heading(patientName)}</h2>
      <p className="text-lg text-stone-700">{copy.familyWillCall}</p>
      <div className="flex flex-col gap-2">
        <p className="font-semibold">{copy.remember}</p>
        <ul className="flex flex-col gap-1 text-stone-700">
          {t.common.requirements.map((r) => (
            <li key={r}>• {r}</li>
          ))}
        </ul>
        <p className="text-sm text-stone-500">{t.common.medicalDisclaimer}</p>
      </div>
      <a href={whatsappUrl(copy.inviteMessage(patientName, campaignUrl))} target="_blank" rel="noopener noreferrer"
        className="rounded-full bg-red-600 px-6 py-4 text-center text-lg font-semibold text-white">
        {copy.inviteButton}
      </a>
    </section>
  );
}
