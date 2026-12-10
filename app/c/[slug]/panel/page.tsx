import { PanelDueno } from "@/components/campana/PanelDueno";

export const metadata = { title: "Panel de la familia · DonAI" };

type Props = { params: Promise<{ slug: string }> };

export default async function PanelPage({ params }: Props) {
  const { slug } = await params;
  return <PanelDueno slug={slug} />;
}
