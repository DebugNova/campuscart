'use client';

import React from 'react';
import Link from 'next/link';
import { Store, ShieldCheck, Heart, MapPin, Mail, Sparkles, Building2 } from 'lucide-react';
import { useMarketplace } from '@/lib/store';
import Logo from './Logo';

export default function Footer() {
  const { colleges, currentCollege, setCurrentCollegeId } = useMarketplace();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-28 md:pb-12 border-t border-slate-800" suppressHydrationWarning>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1 & 2: Brand and Mission */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <Logo size="md" showSubtitle={false} href="/" className="[&_span]:text-white" />
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              CampusMart is the dedicated college-exclusive peer-to-peer marketplace. We connect verified students to trade study gear, hostel furniture, electronics, and books safely inside campus grounds.
            </p>

            <div className="flex items-center gap-2 pt-1 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Campus Verified • 0% Student Listing Fees • Zero Spam</span>
            </div>
          </div>

          {/* Col 3: Quick Links */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-white mb-3">
              Marketplace
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link href="/marketplace" className="hover:text-white transition-colors">
                  All Campus Listings
                </Link>
              </li>
              <li>
                <Link href="/marketplace?category=furniture" className="hover:text-white transition-colors">
                  Hostel Furniture
                </Link>
              </li>
              <li>
                <Link href="/marketplace?category=electronics" className="hover:text-white transition-colors">
                  Monitors & Keyboards
                </Link>
              </li>
              <li>
                <Link href="/marketplace?category=books" className="hover:text-white transition-colors">
                  Semester Books & Notes
                </Link>
              </li>
              <li>
                <Link href="/marketplace?category=cycles" className="hover:text-white transition-colors">
                  Campus Bicycles
                </Link>
              </li>
              <li>
                <Link href="/sell" className="hover:text-indigo-400 font-semibold transition-colors">
                  + Sell Something
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Trust & Safety */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-white mb-3">
              Safety & Trust
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link href="/safety" className="hover:text-white transition-colors">
                  Campus Safety Guidelines
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-white transition-colors">
                  How CampusMart Works
                </Link>
              </li>
              <li>
                <Link href="/profile" className="hover:text-white transition-colors">
                  Verify Student ID
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-white transition-colors">
                  Moderator Hub
                </Link>
              </li>
              <li>
                <Link href="/safety#report" className="hover:text-white transition-colors">
                  Report a Scam / Fake Item
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Active Campuses */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-white mb-3">
              Active Campuses
            </h4>
            <div className="space-y-1.5" suppressHydrationWarning>
              {colleges.map(col => (
                <button
                  key={col.id}
                  onClick={() => setCurrentCollegeId(col.id)}
                  className={`w-full text-left text-xs px-2 py-1 rounded transition-colors flex items-center justify-between ${
                    currentCollege.id === col.id ? 'bg-indigo-900/60 text-indigo-300 font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                  suppressHydrationWarning
                >
                  <span className="truncate">{col.shortName}</span>
                  {currentCollege.id === col.id && <span className="text-[10px] text-emerald-400">Active</span>}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-1" suppressHydrationWarning>
            <span>© {new Date().getFullYear()} CampusMart Inc. Buy. Sell. Stay on Campus.</span>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/safety" className="hover:text-slate-400">Privacy Policy</Link>
            <Link href="/safety" className="hover:text-slate-400">Terms of Service</Link>
            <Link href="/safety" className="hover:text-slate-400">Hostel Exchange Protocol</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
