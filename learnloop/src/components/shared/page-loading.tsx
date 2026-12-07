export function PageLoading() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-label="লোড হচ্ছে">
      <div className="h-9 w-64 animate-pulse rounded-lg bg-muted" />
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="h-56 animate-pulse rounded-xl bg-muted lg:col-span-2" />
        <div className="h-56 animate-pulse rounded-xl bg-muted" />
      </div>
      <div className="h-40 animate-pulse rounded-xl bg-muted" />
    </div>
  );
}
