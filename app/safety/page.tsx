'use client';

import React from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, 
  MapPin, 
  CreditCard, 
  Users, 
  AlertTriangle, 
  Phone, 
  Lock, 
  ArrowRight,
  Plus
} from 'lucide-react';
import { useMarketplace } from '@/lib/store';

export default function SafetyPage() {
  const { currentCollege } = useMarketplace();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Title */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider border border-emerald-200">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          Campus Trust & Safety Protocol
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-gray-900 uppercase tracking-tight">
          Safe Campus Exchanges
        </h1>
        <p className="text-sm text-gray-500 max-w-xl mx-auto">
          CampusMart is designed to protect students from off-campus scams, fake buyers, and unsafe meetups.
        </p>
      </div>

      {/* 4 Golden Rules */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div className="p-6 bg-white rounded-3xl border border-gray-200 space-y-3 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
            <MapPin className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-gray-900">1. Meet in Designated Campus Zones</h3>
          <p className="text-xs text-gray-600 leading-relaxed">
            Always meet inside your college campus boundaries: University Library, Student Canteen, Main Academic Gate, or Hostel Common Rooms. Never meet in secluded off-campus alleyways.
          </p>
        </div>

        <div className="p-6 bg-white rounded-3xl border border-gray-200 space-y-3 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-gray-900">2. Look for the Verified Student Badge</h3>
          <p className="text-xs text-gray-600 leading-relaxed">
            Users with the purple/green &ldquo;Verified Student&rdquo; badge have had their official college ID or .edu email validated by campus moderators.
          </p>
        </div>

        <div className="p-6 bg-white rounded-3xl border border-gray-200 space-y-3 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
            <CreditCard className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-gray-900">3. Test Before Final UPI / Cash Payment</h3>
          <p className="text-xs text-gray-600 leading-relaxed">
            When buying electronics, monitors, laptops, or bicycles, plug them in and test all functions on the spot before transferring payment or sharing your pickup escrow PIN.
          </p>
        </div>

        <div className="p-6 bg-white rounded-3xl border border-gray-200 space-y-3 shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-gray-900">4. Report Suspicious Activity Immediately</h3>
          <p className="text-xs text-gray-600 leading-relaxed">
            If someone requests upfront deposits via external links or acts suspiciously, use the &ldquo;Report&rdquo; button on their listing. Our student moderators take action within minutes.
          </p>
        </div>

      </div>

      {/* College specific safety helpline */}
      <div className="p-6 bg-gray-900 text-white rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-base">{currentCollege.name} Security Contacts</h3>
          <p className="text-xs text-gray-400">Campus Security & Main Gate Control Room: Available 24/7</p>
        </div>
        <a
          href="tel:112"
          className="px-5 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors flex items-center gap-2 shrink-0"
        >
          <Phone className="w-4 h-4" />
          <span>Call Campus Guard</span>
        </a>
      </div>

    </div>
  );
}
