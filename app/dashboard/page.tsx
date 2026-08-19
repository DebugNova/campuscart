'use client';

import React from 'react';
import Link from 'next/link';
import { 
  BarChart3, 
  Package, 
  Eye, 
  MessageSquare, 
  IndianRupee, 
  Plus, 
  CheckCircle2, 
  Clock, 
  Trash2, 
  ExternalLink,
  ShieldCheck,
  TrendingUp,
  Tag
} from 'lucide-react';
import { useMarketplace } from '@/lib/store';
import { ListingStatus } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';

export default function DashboardPage() {
  const { isAuthenticated, myListings, updateListingStatus, deleteListing, orders, currentUser } = useMarketplace();

  if (!isAuthenticated || !currentUser) {
    return (
      <div className="max-w-md mx-auto my-16 px-4 text-center space-y-4">
        <div className="w-16 h-16 rounded-3xl bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto">
          <BarChart3 className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-black text-gray-900">Seller Studio</h1>
        <p className="text-sm text-gray-600">
          Please log in to view your campus sales analytics, inventory status, and buyer messages.
        </p>
        <Link
          href="/login?redirect=/dashboard"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold text-sm shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all"
        >
          <span>Log In to CampusMart</span>
        </Link>
      </div>
    );
  }

  const totalViews = myListings.reduce((sum, item) => sum + (item.views || 0), 0);
  const activeCount = myListings.filter(l => l.status === 'active').length;
  const soldCount = myListings.filter(l => l.status === 'sold').length;

  const totalEarned = orders
    .filter(o => o.seller_id === currentUser.id && o.order_status === 'completed')
    .reduce((sum, o) => sum + o.amount, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-28 md:pb-12 space-y-6 sm:space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
              <BarChart3 className="w-4 h-4" />
            </div>
            <h1 className="text-2xl font-black text-slate-900">Seller Studio & Analytics</h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Manage your campus inventory, monitor product views, and track peer earnings.
          </p>
        </div>

        <Link
          href="/sell"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-indigo-200 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Listing</span>
        </Link>
      </div>

      {/* Analytics KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Active Items</span>
            <Package className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900">{activeCount}</div>
          <p className="text-[11px] text-slate-500">{myListings.length} Total items created</p>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Total Views</span>
            <Eye className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900">{totalViews}</div>
          <p className="text-[11px] text-emerald-600 font-semibold flex items-center gap-0.5">
            <TrendingUp className="w-3 h-3" /> Campus student impressions
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Items Sold</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-600">{soldCount}</div>
          <p className="text-[11px] text-slate-500">Completed hostel handovers</p>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Total Earned</span>
            <IndianRupee className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900" suppressHydrationWarning>
            {formatCurrency(totalEarned)}
          </div>
          <p className="text-[11px] text-slate-500">0% platform commission retained</p>
        </div>

      </div>

      {/* My Listings Table / Management View */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="font-black text-base text-slate-900">Your Campus Inventory</h2>
            <p className="text-xs text-slate-500">Control availability, mark items sold, or remove old posts.</p>
          </div>
          <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
            {myListings.length} Listings
          </span>
        </div>

        {myListings.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {myListings.map((item) => (
              <div key={item.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors">
                
                {/* Thumbnail & Title */}
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.images[0] || 'https://picsum.photos/seed/item/100/100'}
                    alt={item.title}
                    className="w-14 h-14 rounded-2xl object-cover border border-slate-200 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-sm text-slate-900 truncate">{item.title}</h3>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        item.status === 'active'
                          ? 'bg-emerald-100 text-emerald-800'
                          : item.status === 'sold'
                          ? 'bg-slate-200 text-slate-700'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {item.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                      <span className="font-black text-indigo-600" suppressHydrationWarning>
                        {formatCurrency(item.price)}
                      </span>
                      <span>•</span>
                      <span>{item.category_name}</span>
                      <span>•</span>
                      <span>{item.views || 0} views</span>
                      <span>•</span>
                      <span>📍 {item.location}</span>
                    </div>
                  </div>
                </div>

                {/* Status Toggles & Actions */}
                <div className="flex items-center gap-2 self-end sm:self-auto flex-wrap">
                  {item.status !== 'sold' ? (
                    <button
                      onClick={() => updateListingStatus(item.id, 'sold')}
                      className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold border border-emerald-200 transition-colors"
                    >
                      Mark as Sold
                    </button>
                  ) : (
                    <button
                      onClick={() => updateListingStatus(item.id, 'active')}
                      className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold border border-indigo-200 transition-colors"
                    >
                      Re-activate
                    </button>
                  )}

                  {item.status !== 'reserved' && item.status !== 'sold' && (
                    <button
                      onClick={() => updateListingStatus(item.id, 'reserved')}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
                    >
                      Hold / Reserve
                    </button>
                  )}

                  <Link
                    href={`/listing/${item.slug || item.id}`}
                    className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                    title="View Listing Page"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Link>

                  <button
                    onClick={() => deleteListing(item.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    title="Delete Listing"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center text-xs text-slate-400 space-y-3">
            <Package className="w-10 h-10 mx-auto text-slate-300" />
            <p>You haven&apos;t created any listings yet.</p>
            <Link
              href="/sell"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-indigo-600 text-white font-bold"
            >
              <Plus className="w-4 h-4" />
              Sell Your First Item
            </Link>
          </div>
        )}
      </div>

    </div>
  );
}
