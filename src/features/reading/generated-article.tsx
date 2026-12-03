"use client";

import { useSearchParams } from "next/navigation";
import { ButtonLink } from "@/components/ui";
import { useProgress } from "@/lib/store";
import { ArticleView } from "./article-view";

/** Von der KI geschriebene Texte liegen im Lernstand auf dem Gerät. */
export function GeneratedArticle() {
  const id = useSearchParams().get("id");
  const { progress, ready } = useProgress();
  if (!ready) return <div className="min-h-dvh" />;
  const article = progress.generated.find((a) => a.slug === id);
  if (!article)
    return (
      <div className="px-5 pt-16 text-center">
        <h1 className="text-[40px] leading-none">Text nicht gefunden</h1>
        <p className="mt-3 text-moss">Er war vielleicht nur auf einem anderen Gerät gespeichert.</p>
        <ButtonLink href="/lesen" className="mt-6">
          Zum Magazin
        </ButtonLink>
      </div>
    );
  return <ArticleView article={article} />;
}
