'use client';

import React from 'react';
import Link from 'next/link';
import { 
  ShoppingBag, 
  ShieldCheck, 
  MapPin, 
  MessageSquare, 
  ArrowRight, 
  Plus, 
  CreditCard, 
  CheckCircle2,
  Building2,
  Sparkles
} from 'lucide-react';
import { useMarketplace } from '@/lib/store';

export default function HowItWorksPage() {
  const { currentCollege } = useMarketplace();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Title */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider border border-indigo-200">
          <Sparkles className="w-4 h-4 text-indigo-600" />
          Campus Exchange Guide
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-gray-900 uppercase tracking-tight">
          How CampusMart Works
        </h1>
        <p className="text-sm text-gray-500 max-w-xl mx-auto">
          The step-by-step handbook for buying and selling safely within {currentCollege.name}.
        </p>
      </div>

      {/* For Buyers vs For Sellers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* For Buyers */}
        <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-gray-900 uppercase tracking-tight">For Campus Buyers</h2>
              <p className="text-xs text-gray-500">Save up to 80% on semester essentials</p>
            </div>
          </div>

          <div className="space-y-4 text-xs text-gray-600">
            <div className="flex gap-3">
              <span className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 font-bold flex items-center justify-center shrink-0">1</span>
              <div>
                <strong className="text-gray-900 block font-bold">Browse or Search Items</strong>
                <p>Filter by hostel blocks, price range, and verified student sellers.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 font-bold flex items-center justify-center shrink-0">2</span>
              <div>
                <strong className="text-gray-900 block font-bold">Chat & Fix Campus Spot</strong>
                <p>Send direct messages to negotiate price and set up a meeting spot (Library, Canteen, Hostel).</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 font-bold flex items-center justify-center shrink-0">3</span>
              <div>
                <strong className="text-gray-900 block font-bold">Inspect & Confirm Handover</strong>
                <p>Verify product condition in person, provide your 6-digit pickup PIN, and complete payment.</p>
              </div>
            </div>
          </div>

          <Link
            href="/marketplace"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-indigo-600 text-white font-bold text-xs shadow-md shadow-indigo-200 hover:bg-indigo-700 transition-colors w-full justify-center"
          >
            <span>Browse Active Listings</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* For Sellers */}
        <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gray-900 text-white flex items-center justify-center font-bold">
              <Plus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-gray-900 uppercase tracking-tight">For Campus Sellers</h2>
              <p className="text-xs text-gray-500">Fast cash with 0% student commission</p>
            </div>
          </div>

          <div className="space-y-4 text-xs text-gray-600">
            <div className="flex gap-3">
              <span className="w-6 h-6 rounded-full bg-gray-100 text-gray-900 font-bold flex items-center justify-center shrink-0">1</span>
              <div>
                <strong className="text-gray-900 block font-bold">Snap Photos & List in 60s</strong>
                <p>Upload photos, set condition, specify your hostel location, and publish instantly.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="w-6 h-6 rounded-full bg-gray-100 text-gray-900 font-bold flex items-center justify-center shrink-0">2</span>
              <div>
                <strong className="text-gray-900 block font-bold">Receive Instant Inquiries</strong>
                <p>Get notified when peers on campus inquire or make counter-offers.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="w-6 h-6 rounded-full bg-gray-100 text-gray-900 font-bold flex items-center justify-center shrink-0">3</span>
              <div>
                <strong className="text-gray-900 block font-bold">Collect Direct Payment</strong>
                <p>Meet the buyer, enter their verified PIN or collect UPI/Cash, and mark item as Sold.</p>
              </div>
            </div>
          </div>

          <Link
            href="/sell"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gray-900 text-white font-bold text-xs shadow hover:bg-black transition-colors w-full justify-center"
          >
            <Plus className="w-4 h-4" />
            <span>List an Item to Sell</span>
          </Link>
        </div>

      </div>

    </div>
  );
}
