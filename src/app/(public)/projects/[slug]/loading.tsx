export default function ProjectLoading() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
      <div className="space-y-5 border-b border-border pb-10">
        <div className="h-3 w-40 animate-pulse rounded-full bg-card" />
        <div className="h-14 w-14 animate-pulse rounded-full bg-card" />
        <div className="h-10 w-3/4 animate-pulse rounded-xl bg-card" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-card" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="h-40 animate-pulse rounded-[var(--radius-card)] bg-card" />
        <div className="h-40 animate-pulse rounded-[var(--radius-card)] bg-card" />
      </div>
      <div className="h-96 animate-pulse rounded-[var(--radius-card)] bg-card" />
    </div>
  );
}
