/**
 * The shape of a page, drawn before its data arrives.
 *
 * Every page here is rendered on the server from live queries, and until
 * this existed Next.js had nothing to show while that happened: a tab click
 * left the old page on screen, inert, for as long as the round trips took.
 * On a phone on mobile data that reads as a broken button, and the usual
 * response is to press it again.
 *
 * A skeleton costs nothing and changes the feel entirely, because the click
 * now paints immediately. It earns its place twice over: Next only
 * prefetches a dynamic route when there is a loading state to prefetch, so
 * these also let the shell arrive before the finger does.
 *
 * Deliberately a rough likeness rather than an exact one. It should say
 * "a table is coming" and be gone before anyone studies it; a skeleton
 * detailed enough to be mistaken for content is worse than a plain one.
 */

export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded bg-slate-200/70 dark:bg-slate-800 ${className}`}
    />
  );
}

/** A card-shaped block with a title bar and some rows. */
export function SkeletonCard({ rows = 6 }: { rows?: number }) {
  return (
    <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
      <Skeleton className="h-3 w-40" />
      <div className="mt-4 space-y-2.5">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="flex items-center gap-3">
            <Skeleton className="h-7 w-7 shrink-0 rounded-full" />
            {/*
              Varying widths rather than a uniform grid. A block of
              identical bars reads as a loading graphic; uneven ones read as
              names and numbers, which is what is actually arriving.
            */}
            <Skeleton
              className={`h-3 ${i % 3 === 0 ? 'w-2/5' : i % 3 === 1 ? 'w-1/3' : 'w-1/2'}`}
            />
            <Skeleton className="h-3 w-10 shrink-0" />
            <Skeleton className="h-3 w-8 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
