'use client';

import React, { useState } from 'react';
import { 
  CreditCard, 
  QrCode, 
  Banknote, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle, 
  X, 
  Lock, 
  Sparkles,
  MapPin,
  Clock,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Listing, Order } from '@/lib/types';
import { useMarketplace } from '@/lib/store';
import { formatCurrency } from '@/lib/utils';

interface PaymentModalProps {
  listing: Listing;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (order: Order) => void;
}

export default function PaymentModal({ listing, isOpen, onClose, onSuccess }: PaymentModalProps) {
  const { currentUser, createOrder, currentCollege } = useMarketplace();

  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'razorpay' | 'cash_on_pickup'>('upi');
  const [upiId, setUpiId] = useState(`${currentUser.email.split('@')[0]}@okaxis`);
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  if (!isOpen) return null;

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      // Call server verification route
      const res = await fetch('/api/verify-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          razorpay_order_id: `order_rzp_${Date.now()}`,
          razorpay_payment_id: `pay_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
          razorpay_signature: 'sig_verified_mock_sha256',
          amount: listing.price,
          isDemoMode: true
        })
      });

      const verificationData = await res.json();
      const newOrder = createOrder(
        listing.id,
        paymentMethod,
        verificationData.transaction_id || `tx_${Date.now()}`
      );

      // Trigger celebration confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // Ignored if canvas-confetti fails
      }

      setCompletedOrder(newOrder);
      if (onSuccess) onSuccess(newOrder);
    } catch (err) {
      console.error('Payment error:', err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[92vh]"
        id="payment-modal"
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-500 flex items-center justify-center text-white font-bold">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-sm">Campus Secure Checkout</h2>
              <p className="text-[11px] text-slate-300">Powered by Razorpay & CampusMart Escrow</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!completedOrder ? (
          <form onSubmit={handlePay} className="p-5 overflow-y-auto space-y-4">
            
            {/* Product Summary Mini Card */}
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={listing.images[0] || 'https://picsum.photos/seed/item/200/200'}
                alt={listing.title}
                className="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <h4 className="font-bold text-xs text-slate-900 line-clamp-1">{listing.title}</h4>
                <div className="flex items-center gap-1 text-[11px] text-slate-500 mt-0.5">
                  <MapPin className="w-3 h-3 text-indigo-500 shrink-0" />
                  <span className="truncate">{listing.location}</span>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-sm font-black text-slate-900">{formatCurrency(listing.price)}</span>
                  <span className="text-[10px] text-emerald-700 bg-emerald-100 font-semibold px-2 py-0.5 rounded-full">
                    Student Direct Price
                  </span>
                </div>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Choose Payment Mode
              </label>

              <div className="grid grid-cols-3 gap-2">
                {/* UPI Option */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-1.5 ${
                    paymentMethod === 'upi'
                      ? 'bg-indigo-50/80 border-indigo-600 text-indigo-900 ring-2 ring-indigo-500/20 font-bold'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <QrCode className="w-5 h-5 text-indigo-600" />
                  <span className="text-xs">UPI / QR</span>
                  <span className="text-[9px] text-indigo-600 font-bold">GPay/PhonePe</span>
                </button>

                {/* Cards & NetBanking Option */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('razorpay')}
                  className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-1.5 ${
                    paymentMethod === 'razorpay'
                      ? 'bg-indigo-50/80 border-indigo-600 text-indigo-900 ring-2 ring-indigo-500/20 font-bold'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-indigo-600" />
                  <span className="text-xs">Card / NetBank</span>
                  <span className="text-[9px] text-slate-400">Razorpay</span>
                </button>

                {/* Cash on Pickup */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cash_on_pickup')}
                  className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-1.5 ${
                    paymentMethod === 'cash_on_pickup'
                      ? 'bg-indigo-50/80 border-indigo-600 text-indigo-900 ring-2 ring-indigo-500/20 font-bold'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Banknote className="w-5 h-5 text-emerald-600" />
                  <span className="text-xs">Cash at Pickup</span>
                  <span className="text-[9px] text-slate-400">On Campus</span>
                </button>
              </div>
            </div>

            {/* UPI Details if selected */}
            {paymentMethod === 'upi' && (
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2.5">
                <label className="block text-xs font-semibold text-slate-700">
                  Enter VPA / UPI ID
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="yourname@okhdfcbank"
                    className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono"
                  />
                </div>
                <div className="flex items-center gap-2 text-[11px] text-slate-500">
                  <Sparkles className="w-3 h-3 text-amber-500" />
                  <span>Instant UPI collect request will be sent to your UPI app</span>
                </div>
              </div>
            )}

            {/* Fee Breakdown */}
            <div className="space-y-1.5 text-xs text-slate-600 border-t border-slate-100 pt-3">
              <div className="flex justify-between">
                <span>Item Subtotal</span>
                <span className="font-semibold text-slate-900">{formatCurrency(listing.price)}</span>
              </div>
              <div className="flex justify-between text-emerald-700">
                <span>Campus Student Discount / Platform Fee</span>
                <span className="font-bold">₹0 (Free)</span>
              </div>
              <div className="flex justify-between text-slate-500 text-[11px]">
                <span>Campus Handover Guarantee</span>
                <span className="text-indigo-600 font-medium">Included</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-slate-900 border-t border-slate-200 pt-2">
                <span>Total Amount</span>
                <span className="text-base text-indigo-600 font-black">{formatCurrency(listing.price)}</span>
              </div>
            </div>

            {/* Campus Safety Reminder */}
            <div className="bg-amber-50/70 border border-amber-200/80 p-3 rounded-xl flex items-start gap-2 text-xs text-amber-900">
              <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <p className="leading-snug">
                You will receive a unique <strong>4-digit Pickup PIN</strong>. Share it with {listing.seller.name.split(' ')[0]} only after inspecting the item at the campus location.
              </p>
            </div>

            {/* Submit Action */}
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full py-3.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5"
            >
              {isProcessing ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Processing Payment via Razorpay...</span>
                </div>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>
                    {paymentMethod === 'cash_on_pickup' ? 'Confirm Campus Pickup' : `Pay ${formatCurrency(listing.price)}`}
                  </span>
                </>
              )}
            </button>
          </form>
        ) : (
          /* Success Screen */
          <div className="p-6 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto ring-8 ring-emerald-50">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-700 uppercase tracking-wider">
                Order {completedOrder.order_number}
              </span>
              <h3 className="text-xl font-black text-slate-900 mt-1">
                Purchase Confirmed!
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                The seller has been notified to meet you on campus.
              </p>
            </div>

            {/* Pickup PIN Box */}
            <div className="p-4 bg-slate-900 text-white rounded-2xl space-y-1">
              <span className="text-[11px] uppercase tracking-widest text-indigo-400 font-bold">
                Your Secret Pickup PIN
              </span>
              <div className="text-3xl font-mono font-black tracking-widest text-emerald-400">
                {completedOrder.pickup_code}
              </div>
              <p className="text-[10px] text-slate-400">
                Share this 4-digit code with {listing.seller.name.split(' ')[0]} when you meet at {completedOrder.pickup_location}.
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={onClose}
                className="flex-1 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
