import { SkeletonCard } from '@/components/skeleton';

/**
 * Shown the instant a chapter tab is clicked.
 *
 * This sits inside the (chrome) group, so the header and the tab strip --
 * already rendered and unchanged by a tab switch -- stay exactly where they
 * are, and only the content below them is replaced. The tab you pressed
 * highlights at once and the page fills in underneath, instead of the whole
 * screen sitting still until the server is done.
 *
 * Two cards because every tab in this group is one or two tables.
 */
export default function Loading() {
  return (
    <div className="space-y-6">
      <SkeletonCard rows={7} />
      <SkeletonCard rows={4} />
    </div>
  );
}
