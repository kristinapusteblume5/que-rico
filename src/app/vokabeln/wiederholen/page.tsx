import { Suspense } from "react";
import { ReviewSession } from "@/features/vocab/review-session";

export default function Page() {
  return (
    <Suspense>
      <ReviewSession />
    </Suspense>
  );
}
