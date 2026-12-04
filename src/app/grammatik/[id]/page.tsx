import { notFound } from "next/navigation";
import { GrammarLesson } from "@/features/grammar/grammar-lesson";
import { lessonById, lessons } from "@/lib/grammar-lessons";

export function generateStaticParams() {
  return lessons.map((l) => ({ id: l.id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lesson = lessonById(id);
  if (!lesson) notFound();
  return <GrammarLesson lesson={lesson} />;
}
