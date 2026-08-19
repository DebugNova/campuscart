'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, ArrowLeft, ShoppingBag, Trash2 } from 'lucide-react';
import { useMarketplace } from '@/lib/store';
import ProductCard from '@/components/ProductCard';
import { formatCurrency } from '@/lib/utils';

export default function SavedPage() {
  const { savedListings, clearFavorites, favorites } = useMarketplace();

  const totalSavedValue = savedListings.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-28 md:pb-12 space-y-6 sm:space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <Heart className="w-4 h-4 fill-current" />
            </div>
            <h1 className="text-2xl font-black text-gray-900 uppercase tracking-tight">
              Saved Items ({savedListings.length})
            </h1>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Keep track of campus items you want to buy or compare later.
          </p>
        </div>

        {savedListings.length > 0 && (
          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold block">
                Total Saved Value
              </span>
              <span className="text-sm font-black text-gray-900" suppressHydrationWarning>
                {formatCurrency(totalSavedValue)}
              </span>
            </div>
            <button
              onClick={clearFavorites}
              className="p-2 rounded-xl text-gray-400 hover:text-rose-600 hover:bg-rose-50 border border-gray-200 transition-colors"
              title="Clear all saved items"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Listings Grid */}
      {savedListings.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {savedListings.map((listing) => (
            <ProductCard key={listing.id} listing={listing} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="p-16 text-center bg-white rounded-3xl border border-gray-200 shadow-xs max-w-md mx-auto space-y-4">
          <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">Your wishlist is empty</h3>
            <p className="text-xs text-gray-500 mt-1">
              Click the heart icon on any product in the marketplace to save it here for later.
            </p>
          </div>
          <Link
            href="/marketplace"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md shadow-indigo-200 transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Explore Campus Deals</span>
          </Link>
        </div>
      )}

    </div>
  );
}
