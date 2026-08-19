import { Skeleton } from '@/components/Skeleton';

export default function OrdersLoading() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-subtle-pulse">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-gray-200">
        <div className="space-y-2">
          <Skeleton className="h-7 w-60" />
          <Skeleton className="h-3.5 w-80" />
        </div>
      </div>

      <div className="flex gap-3 pb-2 border-b border-gray-200">
        <Skeleton className="h-10 w-36 rounded-xl" />
        <Skeleton className="h-10 w-36 rounded-xl" />
      </div>

      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="bg-white rounded-3xl border border-gray-200 p-6 space-y-4 shadow-xs">
            <div className="flex justify-between items-center pb-4 border-b border-gray-100">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-6 w-28 rounded-full" />
            </div>
            <div className="flex items-center gap-4">
              <Skeleton className="w-20 h-20 rounded-2xl shrink-0" />
              <div className="space-y-2 flex-1">
                <Skeleton className="h-5 w-48" />
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3 w-36" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
