import { OwnerPanel } from "@/components/campaign/OwnerPanel";
import { t } from "@/lib/i18n";

export const metadata = { title: t.campaign.panel.pageTitle };

type Props = { params: Promise<{ slug: string }> };

export default async function PanelPage({ params }: Props) {
  const { slug } = await params;
  return <OwnerPanel slug={slug} />;
}
