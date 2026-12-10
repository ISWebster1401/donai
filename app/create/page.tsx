import Link from "next/link";
import { CreateCampaign } from "@/components/campaign/CreateCampaign";
import { t } from "@/lib/i18n";

export const metadata = { title: t.campaign.create.pageTitle };

export default function CreatePage() {
  return (
    <main className="mx-auto flex max-w-xl flex-col gap-8 px-6 py-12">
      <Link href="/" className="font-semibold text-red-600">{t.common.brand}</Link>
      <h1 className="text-4xl font-bold tracking-tight">{t.campaign.create.heading}</h1>
      <CreateCampaign />
    </main>
  );
}
