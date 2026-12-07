import { Suspense } from "react";

import { PageLoading } from "@/components/shared/page-loading";

/** Pages for reading: no sidebar or header, so the page gets the whole screen. */
export default function ReaderLayout({ children }: LayoutProps<"/">) {
  return (
    <main>
      <Suspense fallback={<PageLoading />}>{children}</Suspense>
    </main>
  );
}
