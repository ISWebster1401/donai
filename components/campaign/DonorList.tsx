// Public live list: first names only.
import type { Pledge } from "@/lib/campaigns";
import { t } from "@/lib/i18n";

type Props = { pledges: Pledge[] };

export function DonorList({ pledges }: Props) {
  if (pledges.length === 0) {
    return <p className="text-lg text-stone-500">{t.campaign.donors.empty}</p>;
  }
  return (
    <ul className="flex flex-wrap gap-2">
      {[...pledges].reverse().map((p) => (
        <li key={p.id} className="animate-entrada rounded-full bg-white px-4 py-2 text-lg font-medium shadow-sm ring-1 ring-stone-200">
          {p.first_name}
          {p.status === "donated" && <span className="ml-2 text-red-600" aria-label={t.campaign.donors.donatedLabel}>●</span>}
        </li>
      ))}
    </ul>
  );
}
