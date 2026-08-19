'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { 
  Search, 
  Filter, 
  SlidersHorizontal, 
  X, 
  ChevronDown, 
  Sparkles, 
  Building2, 
  ShieldCheck, 
  MapPin, 
  ArrowUpDown, 
  RefreshCcw,
  Plus
} from 'lucide-react';
import { useMarketplace } from '@/lib/store';
import ProductCard from '@/components/ProductCard';
import CategoryCard from '@/components/CategoryCard';
import HorizontalScrollContainer from '@/components/HorizontalScrollContainer';
import { SkeletonGrid, Skeleton } from '@/components/Skeleton';
import { ItemCondition, ListingStatus } from '@/lib/types';
import Link from 'next/link';
import { Layers } from 'lucide-react';

function MarketplaceContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { 
    currentCollege, 
    colleges, 
    categories, 
    filter, 
    setFilter, 
    resetFilter, 
    filteredListings 
  } = useMarketplace();

  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(() => searchParams.get('q') || filter.searchQuery || '');

  // Read URL query params on initial mount
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    const queryParam = searchParams.get('q');
    const collegeParam = searchParams.get('college');

    if (categoryParam || queryParam !== null || collegeParam) {
      setFilter(prev => {
        let changed = false;
        const next = { ...prev };
        if (categoryParam && next.categoryId !== categoryParam) {
          next.categoryId = categoryParam;
          changed = true;
        }
        if (queryParam !== null && next.searchQuery !== queryParam) {
          next.searchQuery = queryParam;
          changed = true;
        }
        if (collegeParam && next.collegeId !== collegeParam) {
          next.collegeId = collegeParam;
          changed = true;
        }
        return changed ? next : prev;
      });
    }
  }, [searchParams, setFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFilter(prev => ({ ...prev, searchQuery: localSearch.trim() }));
  };

  const handleCategorySelect = (categoryId: string) => {
    setFilter(prev => ({
      ...prev,
      categoryId: prev.categoryId === categoryId ? 'all' : categoryId
    }));
  };

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filter.categoryId !== 'all') count++;
    if (filter.condition !== 'all') count++;
    if (filter.minPrice !== undefined || filter.maxPrice !== undefined) count++;
    if (filter.location !== 'all' && filter.location !== undefined) count++;
    if (filter.verifiedOnly) count++;
    if (filter.negotiableOnly) count++;
    if (filter.status !== 'active') count++;
    return count;
  }, [filter]);

  const pricePresets = [
    { label: 'Under ₹500', min: undefined, max: 500 },
    { label: '₹500 - ₹2,000', min: 500, max: 2000 },
    { label: '₹2,000 - ₹5,000', min: 2000, max: 5000 },
    { label: 'Above ₹5,000', min: 5000, max: undefined }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-28 md:pb-12 space-y-6 sm:space-y-8">
      
      {/* Top Banner / Heading */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200/80">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              Campus Marketplace
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-700">
              {filteredListings.length} {filteredListings.length === 1 ? 'item' : 'items'}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Browse authentic listings from verified students at <strong>{filter.collegeId === 'all' ? 'All Campuses' : currentCollege.name}</strong>.
          </p>
        </div>

        {/* Sell CTA button */}
        <Link
          href="/sell"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-indigo-200 transition-all self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Sell an Item</span>
        </Link>
      </div>

      {/* Search & Horizontal Filters Bar */}
      <div className="space-y-4">
        
        <div className="flex items-center gap-3">
          {/* Main Search */}
          <form onSubmit={handleSearchSubmit} className="flex-1 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search for tables, books, laptops, cycles..."
              className="w-full bg-white border border-slate-200 rounded-2xl pl-10 pr-20 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-xs"
            />
            {localSearch && (
              <button
                type="button"
                onClick={() => {
                  setLocalSearch('');
                  setFilter(f => ({ ...f, searchQuery: '' }));
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 hover:text-slate-600"
              >
                Clear
              </button>
            )}
          </form>

          {/* Filter toggle button (Mobile & Quick access) */}
          <button
            onClick={() => setIsFilterDrawerOpen(true)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border text-xs font-bold transition-all shadow-xs shrink-0 ${
              activeFiltersCount > 0 
                ? 'bg-indigo-50 border-indigo-300 text-indigo-700 ring-1 ring-indigo-300' 
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
            <span>Filters</span>
            {activeFiltersCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[10px] flex items-center justify-center font-bold">
                {activeFiltersCount}
              </span>
            )}
          </button>

          {/* Sort Dropdown */}
          <div className="relative shrink-0 hidden sm:block">
            <select
              value={filter.sortBy}
              onChange={(e) => setFilter(f => ({ ...f, sortBy: e.target.value as any }))}
              aria-label="Sort marketplace listings"
              className="bg-white border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 shadow-xs pr-8 appearance-none cursor-pointer"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="newest">Sort: Newest First</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="popular">Most Popular</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Horizontal Category Scroll Bar */}
        <HorizontalScrollContainer 
          className="gap-2 pb-1"
          containerClassName="my-1"
          step={280}
          showChevrons={true}
          gradientFades={true}
        >
          <button
            type="button"
            onClick={() => setFilter(f => ({ ...f, categoryId: 'all' }))}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border text-xs font-bold whitespace-nowrap transition-all duration-150 cursor-pointer shadow-xs ${
              filter.categoryId === 'all'
                ? 'bg-slate-900 text-white border-slate-900 shadow-slate-300 ring-2 ring-slate-900/10'
                : 'bg-white text-slate-700 border-slate-200/90 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>All Categories</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
              filter.categoryId === 'all' ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-500 font-semibold'
            }`}>
              {filteredListings.length}
            </span>
          </button>

          {categories.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              isActive={filter.categoryId === cat.id}
              onClick={() => handleCategorySelect(cat.id)}
            />
          ))}
        </HorizontalScrollContainer>

      </div>

      {/* Active filter badges bar */}
      {activeFiltersCount > 0 && (
        <div className="flex items-center gap-2 flex-wrap text-xs bg-slate-100/70 p-3 rounded-2xl">
          <span className="font-bold text-slate-600 text-[11px] uppercase tracking-wider">Active Filters:</span>

          {filter.categoryId !== 'all' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-800 font-medium">
              Category: {categories.find(c => c.id === filter.categoryId)?.name}
              <button onClick={() => setFilter(f => ({ ...f, categoryId: 'all' }))}><X className="w-3 h-3 text-slate-400 hover:text-slate-700" /></button>
            </span>
          )}

          {filter.condition !== 'all' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-800 font-medium">
              Condition: {filter.condition}
              <button onClick={() => setFilter(f => ({ ...f, condition: 'all' }))}><X className="w-3 h-3 text-slate-400 hover:text-slate-700" /></button>
            </span>
          )}

          {(filter.minPrice !== undefined || filter.maxPrice !== undefined) && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-800 font-medium">
              Price: ₹{filter.minPrice || 0} - ₹{filter.maxPrice || 'Any'}
              <button onClick={() => setFilter(f => ({ ...f, minPrice: undefined, maxPrice: undefined }))}><X className="w-3 h-3 text-slate-400 hover:text-slate-700" /></button>
            </span>
          )}

          {filter.verifiedOnly && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-800 font-medium">
              Verified Sellers Only
              <button onClick={() => setFilter(f => ({ ...f, verifiedOnly: false }))}><X className="w-3 h-3 text-slate-400 hover:text-slate-700" /></button>
            </span>
          )}

          {filter.negotiableOnly && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-800 font-medium">
              Negotiable Only
              <button onClick={() => setFilter(f => ({ ...f, negotiableOnly: false }))}><X className="w-3 h-3 text-slate-400 hover:text-slate-700" /></button>
            </span>
          )}

          <button
            onClick={resetFilter}
            className="text-xs text-indigo-600 hover:text-indigo-800 font-bold underline ml-auto"
          >
            Clear all filters
          </button>
        </div>
      )}

      {/* Main Products Grid or Empty State */}
      {filteredListings.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredListings.map((listing) => (
            <ProductCard key={listing.id} listing={listing} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="p-12 sm:p-16 text-center bg-white rounded-3xl border border-slate-200/80 shadow-xs max-w-lg mx-auto space-y-4">
          <div className="w-16 h-16 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
            <Search className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">
              Nothing matched your search
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
              We couldn&apos;t find any items matching your exact filters. Try broadening your keywords or reset active filters.
            </p>
          </div>
          <div className="pt-2 flex items-center justify-center gap-3">
            <button
              onClick={resetFilter}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors"
            >
              Reset Filters
            </button>
            <Link
              href="/sell"
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow transition-colors"
            >
              Sell What You&apos;re Looking For
            </Link>
          </div>
        </div>
      )}

      {/* Comprehensive Filter Modal / Drawer */}
      {isFilterDrawerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div 
            className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[90vh]"
            id="filters-modal"
          >
            {/* Drawer Header */}
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-indigo-600" />
                <h3 className="font-bold text-base text-slate-900">Filter Marketplace</h3>
              </div>
              <button
                onClick={() => setIsFilterDrawerOpen(false)}
                className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Filter controls */}
            <div className="p-6 overflow-y-auto space-y-6">
              
              {/* Campus Scope */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Campus Scope
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFilter(f => ({ ...f, collegeId: currentCollege.id }))}
                    className={`p-3 rounded-xl border text-xs font-semibold text-left transition-colors ${
                      filter.collegeId !== 'all' 
                        ? 'bg-indigo-50 border-indigo-500 text-indigo-900 font-bold' 
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="truncate">{currentCollege.shortName}</div>
                    <div className="text-[10px] text-slate-500 font-normal">Campus Only</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFilter(f => ({ ...f, collegeId: 'all' }))}
                    className={`p-3 rounded-xl border text-xs font-semibold text-left transition-colors ${
                      filter.collegeId === 'all' 
                        ? 'bg-indigo-50 border-indigo-500 text-indigo-900 font-bold' 
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div>All Campuses</div>
                    <div className="text-[10px] text-slate-500 font-normal">India-wide</div>
                  </button>
                </div>
              </div>

              {/* Price Range */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Price Range (INR ₹)
                </label>
                <div className="grid grid-cols-2 gap-3 mb-2">
                  <div>
                    <span className="text-[11px] text-slate-500 mb-1 block">Min Price</span>
                    <input
                      type="number"
                      placeholder="₹ 0"
                      value={filter.minPrice || ''}
                      onChange={(e) => setFilter(f => ({ ...f, minPrice: e.target.value ? Number(e.target.value) : undefined }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-500 mb-1 block">Max Price</span>
                    <input
                      type="number"
                      placeholder="₹ Any"
                      value={filter.maxPrice || ''}
                      onChange={(e) => setFilter(f => ({ ...f, maxPrice: e.target.value ? Number(e.target.value) : undefined }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                {/* Quick Price Presets */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  {pricePresets.map(preset => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setFilter(f => ({ ...f, minPrice: preset.min, maxPrice: preset.max }))}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-50 text-[11px] font-medium text-slate-700 hover:text-indigo-600 transition-colors"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Item Condition */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Condition
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['all', 'New', 'Like New', 'Good', 'Fair', 'Used'].map(cond => (
                    <button
                      key={cond}
                      type="button"
                      onClick={() => setFilter(f => ({ ...f, condition: cond as any }))}
                      className={`p-2 rounded-xl border text-xs font-semibold transition-colors ${
                        filter.condition === cond 
                          ? 'bg-indigo-600 text-white border-indigo-600' 
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {cond === 'all' ? 'Any Condition' : cond}
                    </button>
                  ))}
                </div>
              </div>

              {/* Toggles */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <label className="flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <div>
                      <div className="text-xs font-bold text-slate-900">Verified Students Only</div>
                      <div className="text-[11px] text-slate-500">Only show sellers with verified student ID</div>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={filter.verifiedOnly}
                    onChange={(e) => setFilter(f => ({ ...f, verifiedOnly: e.target.checked }))}
                    className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                  />
                </label>

                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <div className="text-xs font-bold text-slate-900">Negotiable Items Only</div>
                    <div className="text-[11px] text-slate-500">Listings open to offers</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={filter.negotiableOnly}
                    onChange={(e) => setFilter(f => ({ ...f, negotiableOnly: e.target.checked }))}
                    className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                  />
                </label>
              </div>

            </div>

            {/* Footer Buttons */}
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center gap-3">
              <button
                type="button"
                onClick={resetFilter}
                className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 transition-colors"
              >
                Reset All
              </button>
              <button
                type="button"
                onClick={() => setIsFilterDrawerOpen(false)}
                className="flex-1 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-xs font-bold text-white shadow transition-colors"
              >
                Show Results ({filteredListings.length})
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default function MarketplacePage() {
  return (
    <Suspense 
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-subtle-pulse">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Skeleton className="h-8 w-64" />
              <Skeleton className="h-10 w-36 rounded-full" />
            </div>
            <Skeleton className="h-12 w-full rounded-2xl" />
          </div>
          <SkeletonGrid count={8} />
        </div>
      }
    >
      <MarketplaceContent />
    </Suspense>
  );
}
