'use client';

import React from 'react';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  shimmer?: boolean;
}

export function Skeleton({ className = '', shimmer = true, ...props }: SkeletonProps) {
  return (
    <div
      className={`relative overflow-hidden bg-slate-200/80 rounded-xl ${className}`}
      {...props}
    >
      {shimmer && (
        <div 
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-shimmer-sweep pointer-events-none" 
        />
      )}
    </div>
  );
}

export function SkeletonProductCard() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200/90 shadow-xs overflow-hidden flex flex-col h-full animate-subtle-pulse">
      {/* Image box skeleton */}
      <div className="h-44 sm:h-48 bg-slate-200 relative overflow-hidden">
        <Skeleton className="w-full h-full rounded-none" />
        <div className="absolute top-3 left-3">
          <Skeleton className="w-16 h-5 rounded-md bg-white/70" />
        </div>
        <div className="absolute top-3 right-3">
          <Skeleton className="w-7 h-7 rounded-full bg-white/70" />
        </div>
      </div>

      {/* Card body skeleton */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div className="space-y-2">
          <div className="flex justify-between items-start gap-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-12" />
          </div>
          <Skeleton className="h-3 w-1/2" />
        </div>

        {/* Footer seller row */}
        <div className="pt-2.5 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Skeleton className="w-5 h-5 rounded-full" />
            <Skeleton className="w-14 h-3" />
          </div>
          <Skeleton className="w-20 h-3 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonProductCard key={`skel-card-${i}`} />
      ))}
    </div>
  );
}

export function SkeletonListingDetail() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8 animate-subtle-pulse">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2">
        <Skeleton className="w-16 h-4" />
        <span className="text-gray-300">/</span>
        <Skeleton className="w-24 h-4" />
        <span className="text-gray-300">/</span>
        <Skeleton className="w-36 h-4" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="aspect-4/3 rounded-3xl overflow-hidden bg-slate-200 relative border border-gray-200">
            <Skeleton className="w-full h-full rounded-none" />
          </div>
          <div className="flex gap-3 overflow-hidden">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="w-20 h-20 rounded-2xl shrink-0" />
            ))}
          </div>
        </div>

        {/* Right Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Skeleton className="w-20 h-6 rounded-full" />
                <Skeleton className="w-24 h-6 rounded-full" />
              </div>
              <Skeleton className="h-8 w-4/5" />
              <Skeleton className="h-10 w-1/3" />
            </div>

            <div className="space-y-2 pt-4 border-t border-gray-100">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-4/6" />
            </div>

            {/* Action buttons */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-100">
              <Skeleton className="h-12 rounded-2xl" />
              <Skeleton className="h-12 rounded-2xl" />
            </div>
          </div>

          {/* Seller Card Skeleton */}
          <div className="bg-white rounded-3xl border border-gray-200 p-6 space-y-4 shadow-xs">
            <div className="flex items-center gap-4">
              <Skeleton className="w-14 h-14 rounded-full shrink-0" />
              <div className="space-y-2 flex-1">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-48" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SkeletonMessages() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 h-[calc(100vh-8rem)] min-h-[500px]">
      <div className="bg-white rounded-3xl border border-gray-200 h-full overflow-hidden shadow-xs grid grid-cols-1 md:grid-cols-12">
        {/* Left Sidebar */}
        <div className="md:col-span-5 lg:col-span-4 border-r border-gray-200 p-4 space-y-4">
          <Skeleton className="h-10 w-full rounded-2xl" />
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-2xl bg-gray-50/50">
                <Skeleton className="w-12 h-12 rounded-full shrink-0" />
                <div className="space-y-2 flex-1">
                  <div className="flex justify-between">
                    <Skeleton className="h-3.5 w-24" />
                    <Skeleton className="h-3 w-10" />
                  </div>
                  <Skeleton className="h-3 w-36" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Chat Area */}
        <div className="hidden md:flex md:col-span-7 lg:col-span-8 flex-col justify-between p-6 bg-slate-50/50">
          <div className="flex items-center justify-between pb-4 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <Skeleton className="w-10 h-10 rounded-full" />
              <div className="space-y-1.5">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-3 w-20" />
              </div>
            </div>
            <Skeleton className="w-24 h-8 rounded-full" />
          </div>

          <div className="space-y-4 py-8">
            <div className="flex justify-start">
              <Skeleton className="h-12 w-64 rounded-2xl rounded-tl-sm" />
            </div>
            <div className="flex justify-end">
              <Skeleton className="h-14 w-72 rounded-2xl rounded-tr-sm bg-indigo-200/70" />
            </div>
            <div className="flex justify-start">
              <Skeleton className="h-10 w-48 rounded-2xl rounded-tl-sm" />
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200 flex gap-2">
            <Skeleton className="h-12 flex-1 rounded-2xl" />
            <Skeleton className="h-12 w-12 rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function SkeletonDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-subtle-pulse">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-gray-200">
        <div className="space-y-2">
          <Skeleton className="h-7 w-56" />
          <Skeleton className="h-3.5 w-80" />
        </div>
        <Skeleton className="h-10 w-36 rounded-full" />
      </div>

      {/* 4 Stat Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-white rounded-3xl border border-gray-200 p-6 space-y-3">
            <div className="flex justify-between items-center">
              <Skeleton className="h-3.5 w-24" />
              <Skeleton className="w-8 h-8 rounded-xl" />
            </div>
            <Skeleton className="h-8 w-20" />
            <Skeleton className="h-3 w-32" />
          </div>
        ))}
      </div>

      {/* Main Listings Table Skeleton */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 space-y-4">
        <div className="flex justify-between items-center pb-4 border-b border-gray-100">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-8 w-24 rounded-full" />
        </div>
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-2xl bg-gray-50/70">
              <div className="flex items-center gap-3">
                <Skeleton className="w-14 h-14 rounded-xl shrink-0" />
                <div className="space-y-1.5">
                  <Skeleton className="h-4 w-44" />
                  <Skeleton className="h-3 w-28" />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="h-8 w-16 rounded-xl" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SkeletonProfile() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-subtle-pulse">
      {/* Profile Header */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4 sm:gap-6">
            <Skeleton className="w-20 h-20 sm:w-24 sm:h-24 rounded-full shrink-0" />
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Skeleton className="h-6 w-36" />
                <Skeleton className="h-5 w-24 rounded-full" />
              </div>
              <Skeleton className="h-4 w-48" />
              <div className="flex gap-3">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-9 w-28 rounded-full" />
            <Skeleton className="h-9 w-24 rounded-full" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-3 pb-2 border-b border-gray-200">
        <Skeleton className="h-10 w-32 rounded-xl" />
        <Skeleton className="h-10 w-32 rounded-xl" />
      </div>

      {/* Grid of items */}
      <SkeletonGrid count={4} />
    </div>
  );
}
