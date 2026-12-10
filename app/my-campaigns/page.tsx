import Link from "next/link";
import { MyCampaigns } from "@/components/auth/MyCampaigns";
import { t } from "@/lib/i18n";

export const metadata = { title: t.campaign.auth.myCampaignsPageTitle };

export default function MyCampaignsPage() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-12">
      <Link href="/" className="font-semibold text-red-600">{t.common.brand}</Link>
      <h1 className="text-4xl font-bold tracking-tight">{t.campaign.auth.myCampaignsHeading}</h1>
      <MyCampaigns />
    </main>
  );
}
