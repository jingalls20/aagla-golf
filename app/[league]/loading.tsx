import { Skeleton, SkeletonCard } from '@/components/skeleton';

/**
 * A cold load of a chapter, before even the chapter is known.
 *
 * This sits outside the (chrome) group on purpose, and the distinction
 * matters. The loading state inside that group covers a tab change, where
 * the header and tab strip are already on screen and only the content
 * beneath them is replaced. This one covers arriving at a chapter from
 * nothing -- a link, a refresh, the "last chapter" redirect -- when the
 * layout itself is still asking which chapter it is, so the header and tabs
 * do not exist yet either.
 *
 * Without it, Next walks up to the nearest boundary it can find, which was
 * the chapter picker's skeleton at the root: two fat rounded rectangles
 * where a header, a tab strip and a table were about to appear. It flashed
 * the wrong page's shape at you. Caught by streaming the page with the
 * database unreachable, which is a fair imitation of a slow one.
 */
export default function Loading() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <header className="mb-6">
        <Skeleton className="h-2.5 w-24" />
        <Skeleton className="mt-2 h-7 w-56" />
        <div className="mt-5 flex flex-wrap gap-2 border-b border-slate-200 pb-2 dark:border-slate-800">
          {/* Roughly the seven tabs, so the strip does not jump when it
              arrives. */}
          {/*
            Written out rather than built from a list: Tailwind generates
            only the class names it can literally see, so a `w-${n}` would
            produce a class that does not exist in the stylesheet.
          */}
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-24" />
        </div>
      </header>
      <div className="space-y-6">
        <SkeletonCard rows={7} />
        <SkeletonCard rows={4} />
      </div>
    </div>
  );
}
