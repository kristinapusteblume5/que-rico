import { Suspense } from "react";
import { VocabView } from "@/features/vocab/vocab-view";

export default function Page() {
  return (
    <Suspense>
      <VocabView />
    </Suspense>
  );
}
