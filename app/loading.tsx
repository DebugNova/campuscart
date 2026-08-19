import { SkeletonGrid, Skeleton } from '@/components/Skeleton';

export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10 animate-subtle-pulse">
      {/* Hero Banner Skeleton */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-900/90 p-8 sm:p-12 text-white shadow-xl min-h-[320px] flex flex-col justify-between">
        <div className="space-y-4 max-w-xl">
          <Skeleton className="h-6 w-32 rounded-full bg-white/20" />
          <Skeleton className="h-10 w-full bg-white/20" />
          <Skeleton className="h-4 w-3/4 bg-white/20" />
        </div>
        <div className="pt-6 flex gap-3">
          <Skeleton className="h-12 w-40 rounded-2xl bg-white/30" />
          <Skeleton className="h-12 w-32 rounded-2xl bg-white/10" />
        </div>
      </div>

      {/* Category Pills Skeleton */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-4 w-20" />
        </div>
        <div className="flex gap-3 overflow-hidden">
          {Array.from({ length: 7 }).map((_, i) => (
            <Skeleton key={i} className="h-12 w-28 rounded-2xl shrink-0" />
          ))}
        </div>
      </div>

      {/* Product Grid Skeleton */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-8 w-28 rounded-xl" />
        </div>
        <SkeletonGrid count={8} />
      </div>
    </div>
  );
}
