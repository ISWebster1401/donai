import { CampaignView } from "@/components/campaign/CampaignView";

type Props = { params: Promise<{ slug: string }> };

export default async function CampaignPage({ params }: Props) {
  const { slug } = await params;
  return <CampaignView slug={slug} />;
}
