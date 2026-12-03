import { Suspense } from "react";
import { GeneratedArticle } from "@/features/reading/generated-article";

export default function Page() {
  return (
    <Suspense>
      <GeneratedArticle />
    </Suspense>
  );
}
