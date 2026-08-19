import { SkeletonGrid, Skeleton } from '@/components/Skeleton';

export default function MarketplaceLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-subtle-pulse">
      {/* Header Skeleton */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-4 w-80" />
          </div>
          <Skeleton className="h-10 w-44 rounded-full" />
        </div>

        {/* Filter / Search bar skeleton */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Skeleton className="h-12 flex-1 rounded-2xl" />
          <Skeleton className="h-12 w-32 rounded-2xl" />
          <Skeleton className="h-12 w-36 rounded-2xl" />
        </div>

        {/* Category horizontal pills skeleton */}
        <div className="flex gap-2 overflow-hidden py-1">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-10 w-24 rounded-full shrink-0" />
          ))}
        </div>
      </div>

      {/* Grid Skeleton */}
      <SkeletonGrid count={8} />
    </div>
  );
}
