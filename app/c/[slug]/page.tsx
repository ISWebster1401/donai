import { VistaCampana } from "@/components/campana/VistaCampana";

type Props = { params: Promise<{ slug: string }> };

export default async function CampanaPage({ params }: Props) {
  const { slug } = await params;
  return <VistaCampana slug={slug} />;
}
