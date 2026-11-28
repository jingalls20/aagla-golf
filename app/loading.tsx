import { Skeleton } from '@/components/skeleton';

/** The chapter picker, before the chapters arrive. */
export default function Loading() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <Skeleton className="h-7 w-44" />
      <Skeleton className="mt-3 h-3 w-64" />
      <div className="mt-8 space-y-2">
        <Skeleton className="h-16 rounded-xl" />
        <Skeleton className="h-16 rounded-xl" />
      </div>
    </main>
  );
}
