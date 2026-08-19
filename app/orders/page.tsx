'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ShoppingBag, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  Lock, 
  Package, 
  Plus
} from 'lucide-react';
import { useMarketplace } from '@/lib/store';
import { OrderStatus } from '@/lib/types';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function OrdersPage() {
  const { isAuthenticated, orders, currentUser, completeOrderWithPickupCode, getListingById } = useMarketplace();
  const [tab, setTab] = useState<'purchases' | 'sales'>('purchases');
  const [pinInput, setPinInput] = useState<{ [key: string]: string }>({});

  if (!isAuthenticated || !currentUser) {
    return (
      <div className="max-w-md mx-auto my-16 px-4 text-center space-y-4">
        <div className="w-16 h-16 rounded-3xl bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-black text-gray-900">Campus Orders & Pickups</h1>
        <p className="text-sm text-gray-600">
          Please log in to view your orders, safe pickup OTP codes, and seller handover confirmations.
        </p>
        <Link
          href="/login?redirect=/orders"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold text-sm shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all"
        >
          <span>Log In to CampusMart</span>
        </Link>
      </div>
    );
  }

  const myPurchases = orders.filter(o => o.buyer_id === currentUser.id);
  const mySales = orders.filter(o => o.seller_id === currentUser.id);

  const displayedOrders = tab === 'purchases' ? myPurchases : mySales;

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
            <CheckCircle2 className="w-3.5 h-3.5" /> Handover Completed
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800">
            Cancelled
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
            <Clock className="w-3.5 h-3.5" /> Pending Campus Handover
          </span>
        );
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <h1 className="text-2xl font-black text-gray-900 uppercase tracking-tight">
              Campus Orders & Handovers
            </h1>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Track your purchases, verified pickup PINs, and campus exchange status.
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="flex items-center p-1 bg-gray-100 rounded-2xl border border-gray-200 self-start sm:self-auto">
          <button
            onClick={() => setTab('purchases')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              tab === 'purchases' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            My Purchases ({myPurchases.length})
          </button>
          <button
            onClick={() => setTab('sales')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              tab === 'sales' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            My Sales ({mySales.length})
          </button>
        </div>
      </div>

      {/* Orders List */}
      {displayedOrders.length > 0 ? (
        <div className="space-y-4">
          {displayedOrders.map((order) => {
            return (
              <div
                key={order.id}
                className="bg-white rounded-3xl p-5 sm:p-6 border border-gray-200 shadow-xs space-y-4 transition-all hover:shadow-md"
              >
                {/* Order Top Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-100">
                      {order.order_number}
                    </span>
                    <span className="text-xs text-gray-400" suppressHydrationWarning>
                      {formatDate(order.created_at)}
                    </span>
                  </div>
                  {getStatusBadge(order.order_status)}
                </div>

                {/* Main Content Info */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={order.listing_image || 'https://picsum.photos/seed/item/200/200'}
                    alt={order.listing_title}
                    className="w-20 h-20 rounded-2xl object-cover border border-gray-200 shrink-0"
                  />

                  <div className="min-w-0 flex-1 space-y-1">
                    <h3 className="font-bold text-sm text-gray-900">{order.listing_title}</h3>
                    <div className="text-base font-black text-indigo-600" suppressHydrationWarning>
                      {formatCurrency(order.amount)}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <MapPin className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                      <span>Meetup: <strong>{order.pickup_location}</strong></span>
                    </div>
                  </div>

                  {/* Pickup PIN & Action Area */}
                  <div className="w-full sm:w-auto p-4 bg-gray-900 text-white rounded-2xl text-center space-y-1 shrink-0">
                    <div className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">
                      Campus Handover PIN
                    </div>
                    <div className="text-2xl font-mono font-black text-emerald-400 tracking-widest">
                      {order.pickup_code}
                    </div>
                    <div className="text-[9px] text-gray-400">
                      {tab === 'purchases' ? 'Show to seller at pickup' : 'Ask buyer for PIN to complete'}
                    </div>
                  </div>
                </div>

                {/* Handover Actions for active orders */}
                {order.order_status !== 'completed' && order.order_status !== 'cancelled' && (
                  <div className="pt-2 border-t border-gray-100 flex items-center justify-between gap-3 flex-wrap">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>Payment safely recorded via {order.payment_method.toUpperCase()}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {tab === 'sales' ? (
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            placeholder="Enter Buyer PIN"
                            value={pinInput[order.id] || ''}
                            onChange={(e) => setPinInput({ ...pinInput, [order.id]: e.target.value })}
                            className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-1.5 text-xs font-mono text-center w-32 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          />
                          <button
                            onClick={() => {
                              const code = pinInput[order.id] || order.pickup_code;
                              completeOrderWithPickupCode(order.id, code);
                            }}
                            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors flex items-center gap-1.5 shadow"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Verify PIN & Handover</span>
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => completeOrderWithPickupCode(order.id, order.pickup_code)}
                          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors flex items-center gap-1.5 shadow"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Confirm Handover Received</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-16 text-center bg-white rounded-3xl border border-gray-200 max-w-md mx-auto space-y-3">
          <Package className="w-12 h-12 text-gray-300 mx-auto" />
          <h3 className="text-base font-bold text-gray-800">
            {tab === 'purchases' ? 'No purchases yet' : 'No sales yet'}
          </h3>
          <p className="text-xs text-gray-500">
            {tab === 'purchases' 
              ? 'Find books, tables, or electronics on the marketplace to place an order.'
              : 'List your unused items to start earning from college peers.'}
          </p>
          <Link
            href={tab === 'purchases' ? '/marketplace' : '/sell'}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-indigo-600 text-white font-bold text-xs shadow mt-2"
          >
            {tab === 'purchases' ? 'Browse Campus Deals' : 'List Item for Sale'}
          </Link>
        </div>
      )}

    </div>
  );
}
