import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="paper-grid flex min-h-dvh flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-4xl font-bold">
        <span className="highlighter">Page not found</span>
      </h1>
      <p className="max-w-sm text-muted-foreground">
        This page doesn’t exist or was moved. Go back to your dashboard to keep learning.
      </p>
      <Button asChild>
        <Link href="/dashboard">Go to dashboard</Link>
      </Button>
    </main>
  );
}
