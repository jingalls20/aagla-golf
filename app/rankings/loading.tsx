import { Skeleton, SkeletonCard } from '@/components/skeleton';

/**
 * The world ranking is the slowest page in the app -- it reads every round
 * both chapters have ever played and rates them -- so it is the one that
 * most needs to say "working on it" rather than nothing.
 */
export default function Loading() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <Skeleton className="h-7 w-52" />
      <div className="mt-4 space-y-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-11/12" />
        <Skeleton className="h-3 w-4/5" />
      </div>
      <div className="mt-8">
        <SkeletonCard rows={10} />
      </div>
    </main>
  );
}
