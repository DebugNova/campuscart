'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, MapPin, ShieldCheck, CheckCircle2, Sparkles } from 'lucide-react';
import { Listing } from '@/lib/types';
import { useMarketplace } from '@/lib/store';
import { formatCurrency, formatTimeAgo } from '@/lib/utils';

interface ProductCardProps {
  listing: Listing;
  showCollegeBadge?: boolean;
}

export default function ProductCard({ listing, showCollegeBadge = false }: ProductCardProps) {
  const { isFavorite, toggleFavorite } = useMarketplace();
  const favorited = isFavorite(listing.id);
  const [imageLoaded, setImageLoaded] = React.useState(false);

  return (
    <div 
      className="bg-white rounded-2xl border border-gray-200/90 shadow-xs overflow-hidden flex flex-col group transition-all duration-200 cursor-pointer hover:shadow-md hover:border-gray-300 h-full"
      id={`product-card-${listing.id}`}
    >
      {/* Image container with exoskeleton shimmer */}
      <div className="h-44 sm:h-48 bg-slate-200 relative overflow-hidden">
        {/* Shimmer Placeholder while loading */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-slate-200">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-shimmer-sweep pointer-events-none" />
          </div>
        )}

        <Link href={`/listing/${listing.slug || listing.id}`} className="block w-full h-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={listing.images[0] || 'https://picsum.photos/seed/default/600/400'}
            alt={listing.title}
            className={`w-full h-full object-cover group-hover:scale-105 transition-all duration-500 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
          />
        </Link>

        {/* Condition Badge in top-left */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide text-gray-800 shadow-xs">
          {listing.condition}
        </div>

        {/* Status Overlay if Sold / Reserved */}
        {listing.status === 'sold' && (
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] flex items-center justify-center pointer-events-none">
            <span className="px-3 py-1 bg-rose-600 text-white font-black text-xs rounded-full uppercase tracking-wider shadow">
              Sold Out
            </span>
          </div>
        )}
        {listing.status === 'reserved' && (
          <div className="absolute inset-0 bg-amber-950/40 backdrop-blur-[1px] flex items-center justify-center pointer-events-none">
            <span className="px-3 py-1 bg-amber-500 text-white font-bold text-xs rounded-full uppercase tracking-wider shadow">
              Reserved
            </span>
          </div>
        )}

        {/* Favorite heart button in top-right */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(listing.id);
          }}
          className={`absolute top-3 right-3 p-1.5 rounded-full backdrop-blur-md transition-all active:scale-90 ${
            favorited 
              ? 'bg-rose-500 text-white shadow-md shadow-rose-200' 
              : 'bg-white/80 text-gray-400 hover:text-red-500 hover:bg-white shadow-xs'
          }`}
          title={favorited ? 'Remove from Saved' : 'Save Item'}
          aria-label="Favorite item"
          suppressHydrationWarning
        >
          <Heart className={`w-4 h-4 ${favorited ? 'fill-current' : ''}`} />
        </button>

        {/* Urgent tag if leaving campus */}
        {listing.urgency === 'leaving_campus' && (
          <div className="absolute bottom-2 left-3">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-rose-600 text-white shadow-xs">
              <Sparkles className="w-2.5 h-2.5" /> Moving Out
            </span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          {/* Title & Price Header */}
          <div className="flex justify-between items-start mb-1 gap-2">
            <Link href={`/listing/${listing.slug || listing.id}`} className="flex-1 min-w-0">
              <h3 className="font-bold text-gray-900 line-clamp-1 group-hover:text-indigo-600 transition-colors text-sm">
                {listing.title}
              </h3>
            </Link>
            <span className="text-indigo-600 font-bold text-sm shrink-0" suppressHydrationWarning>
              {formatCurrency(listing.price)}
            </span>
          </div>

          {/* Location & Time */}
          <p className="text-xs text-gray-500 mb-3 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-gray-400 shrink-0" />
            <span className="truncate">{listing.location}</span>
            <span>•</span>
            <span className="shrink-0" suppressHydrationWarning>{formatTimeAgo(listing.created_at)}</span>
          </p>
        </div>

        {/* Seller Info & Verified Badge */}
        <div className="mt-auto pt-2.5 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden shrink-0 border border-gray-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={listing.seller.avatar || 'https://picsum.photos/seed/user/100/100'}
                alt={listing.seller.name}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xs text-gray-700 font-medium truncate max-w-[80px]">
              {listing.seller.name.split(' ')[0]}
            </span>
          </div>

          {listing.seller.verification_status === 'verified' && (
            <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-tighter flex items-center shrink-0">
              <CheckCircle2 className="w-3 h-3 mr-0.5" />
              Verified Student
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
