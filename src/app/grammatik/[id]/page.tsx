import { notFound } from "next/navigation";
import { GrammarLesson } from "@/features/grammar/grammar-lesson";

// Im Prototyp gibt es eine ausgearbeitete Lektion; die übrigen folgen in Schritt 3.
export function generateStaticParams() {
  return [{ id: "ser-estar" }];
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (id !== "ser-estar") notFound();
  return <GrammarLesson />;
}
