import { notFound } from "next/navigation";
import { PackView } from "@/features/vocab/pack-view";
import { packs } from "@/lib/sample-data";

export function generateStaticParams() {
  return packs.map((p) => ({ id: p.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pack = packs.find((p) => p.id === id);
  if (!pack) notFound();
  return <PackView pack={pack} />;
}
