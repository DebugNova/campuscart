'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Search, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight, 
  Plus, 
  MapPin, 
  Users, 
  Clock, 
  Building2, 
  Lock, 
  MessageSquare, 
  ShoppingBag,
  Zap,
  TrendingUp
} from 'lucide-react';
import { useMarketplace } from '@/lib/store';
import ProductCard from '@/components/ProductCard';
import CategoryCard from '@/components/CategoryCard';
import HorizontalScrollContainer from '@/components/HorizontalScrollContainer';

export default function HomePage() {
  const router = useRouter();
  const { currentCollege, categories, filteredListings, setFilter } = useMarketplace();
  const [heroSearch, setHeroSearch] = useState('');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('all');

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroSearch.trim()) {
      setFilter(prev => ({ ...prev, searchQuery: heroSearch.trim() }));
      router.push(`/marketplace?q=${encodeURIComponent(heroSearch.trim())}`);
    } else {
      router.push('/marketplace');
    }
  };

  const displayedListings = filteredListings
    .filter(l => activeCategoryFilter === 'all' || l.category_id === activeCategoryFilter)
    .slice(0, 8);

  const quickSearchTags = ['Study Table', 'Roadeo Cycle', 'Engineering Books', '24" Monitor', 'RGB Keyboard', 'Hostel Kettle'];

  return (
    <div className="flex flex-col gap-10 sm:gap-16 pb-28 md:pb-16 bg-[#F9FAFB]">
      
      {/* 1. VISUAL HERO SECTION WITH BACKGROUND GRAPHICS & SHOWCASE */}
      <header className="relative pt-10 sm:pt-14 pb-6 px-4 sm:px-6 lg:px-8 text-center shrink-0 overflow-hidden" suppressHydrationWarning>
        
        {/* Ambient Atmospheric Background Graphics */}
        <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
          {/* Top Radial Glow Spot */}
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[380px] bg-gradient-to-b from-indigo-200/50 via-violet-100/30 to-transparent blur-3xl opacity-80" />
          
          {/* Accent Side Glowing Orbs */}
          <div className="absolute top-1/4 -left-20 w-80 h-80 bg-indigo-300/20 rounded-full blur-3xl" />
          <div className="absolute top-1/3 -right-20 w-80 h-80 bg-violet-300/20 rounded-full blur-3xl" />

          {/* Micro-Dot Matrix Pattern */}
          <div 
            className="absolute inset-0 opacity-[0.25] [background-image:radial-gradient(#4f46e5_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,#000_60%,transparent_100%)]" 
          />

          {/* Subtle Decorative Geometric Circles */}
          <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[850px] h-[850px] border border-indigo-500/10 rounded-full [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,#000_40%,transparent_80%)]" />
          <div className="absolute top-28 left-1/2 -translate-x-1/2 w-[600px] h-[600px] border border-indigo-500/10 rounded-full [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,#000_40%,transparent_80%)]" />
        </div>

        <div className="max-w-5xl mx-auto space-y-6">
          
          {/* Active Campus Verification Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-indigo-800 text-xs font-bold border border-indigo-100/80 shadow-xs hover:border-indigo-200 transition-all">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0" />
            <span className="truncate max-w-[280px] sm:max-w-none" suppressHydrationWarning>
              Verified Student Marketplace • {currentCollege.name}
            </span>
          </div>
          
          {/* Main Hero Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[0.95] text-slate-900 uppercase">
            YOUR CAMPUS.<br />
            <span className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-600 bg-clip-text text-transparent">
              YOUR MARKETPLACE.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base md:text-lg text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
            Buy, sell, and trade textbooks, cycles, dorm furniture, and electronics safely with fellow students inside your campus.
          </p>

          {/* Hero Search Box */}
          <form onSubmit={handleHeroSearch} className="max-w-2xl mx-auto pt-1" suppressHydrationWarning>
            <div className="p-1.5 sm:p-2 bg-white rounded-2xl sm:rounded-full shadow-xl shadow-indigo-950/5 border border-slate-200/90 hover:border-indigo-300 transition-all flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <div className="flex items-center gap-2 flex-1 px-3 py-1">
                <Search className="w-5 h-5 text-indigo-600 shrink-0" />
                <input
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder="Search study tables, cycles, engineering books, monitors..."
                  className="w-full bg-transparent py-1.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  suppressHydrationWarning
                />
              </div>
              <button
                type="submit"
                className="px-7 py-3 rounded-xl sm:rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all shrink-0 cursor-pointer"
                suppressHydrationWarning
              >
                Search Campus
              </button>
            </div>

            {/* Quick search tags slider */}
            <div className="flex items-center justify-center gap-2 mt-3.5 text-xs text-slate-500">
              <span className="font-bold text-slate-400 text-[11px] uppercase tracking-wider shrink-0">Popular:</span>
              <div className="max-w-md">
                <HorizontalScrollContainer
                  className="gap-1.5"
                  containerClassName="w-full"
                  step={150}
                  showChevrons={false}
                  gradientFades={true}
                >
                  {quickSearchTags.map(tag => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => {
                        setFilter(f => ({ ...f, searchQuery: tag }));
                        router.push(`/marketplace?q=${encodeURIComponent(tag)}`);
                      }}
                      className="px-3 py-1 rounded-full bg-white hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 border border-slate-200 text-[11px] font-semibold text-slate-600 transition-colors shrink-0 shadow-2xs cursor-pointer whitespace-nowrap"
                      suppressHydrationWarning
                    >
                      {tag}
                    </button>
                  ))}
                </HorizontalScrollContainer>
              </div>
            </div>
          </form>

          {/* Quick 3-point Trust Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-left max-w-5xl mx-auto">
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">Student Verified</h4>
                <p className="text-[11px] text-slate-500 leading-tight mt-0.5">Strict campus-only student access</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">Instant Handover</h4>
                <p className="text-[11px] text-slate-500 leading-tight mt-0.5">Trade in hostel lobbies or library</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-violet-50 border border-violet-100 flex items-center justify-center text-violet-600 shrink-0">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">Zero Fees</h4>
                <p className="text-[11px] text-slate-500 leading-tight mt-0.5">Keep 100% of your selling price</p>
              </div>
            </div>
          </div>

        </div>
      </header>

      {/* 2. FRESH ON CAMPUS GRID SECTION */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col">
        
        {/* Section Header with Category Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-gray-900">
              Fresh on Campus
            </h2>
            <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-100" suppressHydrationWarning>
              {displayedListings.length} Available
            </span>
          </div>

          {/* Category Filter Pills */}
          <HorizontalScrollContainer
            className="gap-2 pb-1"
            containerClassName="max-w-full"
            step={220}
            showChevrons={true}
            gradientFades={true}
          >
            <button
              onClick={() => setActiveCategoryFilter('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer shadow-xs ${
                activeCategoryFilter === 'all'
                  ? 'border border-indigo-600 bg-indigo-600 text-white shadow-indigo-200'
                  : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
              }`}
              suppressHydrationWarning
            >
              All Items
            </button>
            <button
              onClick={() => setActiveCategoryFilter('electronics')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer shadow-xs ${
                activeCategoryFilter === 'electronics'
                  ? 'border border-indigo-600 bg-indigo-600 text-white shadow-indigo-200'
                  : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
              }`}
              suppressHydrationWarning
            >
              Electronics
            </button>
            <button
              onClick={() => setActiveCategoryFilter('furniture')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer shadow-xs ${
                activeCategoryFilter === 'furniture'
                  ? 'border border-indigo-600 bg-indigo-600 text-white shadow-indigo-200'
                  : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
              }`}
              suppressHydrationWarning
            >
              Furniture
            </button>
            <button
              onClick={() => setActiveCategoryFilter('cycles')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer shadow-xs ${
                activeCategoryFilter === 'cycles'
                  ? 'border border-indigo-600 bg-indigo-600 text-white shadow-indigo-200'
                  : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
              }`}
              suppressHydrationWarning
            >
              Bikes
            </button>
            <button
              onClick={() => setActiveCategoryFilter('academics')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer shadow-xs ${
                activeCategoryFilter === 'academics'
                  ? 'border border-indigo-600 bg-indigo-600 text-white shadow-indigo-200'
                  : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
              }`}
              suppressHydrationWarning
            >
              Books
            </button>
            <Link
              href="/marketplace"
              className="px-3.5 py-1.5 rounded-xl border border-gray-200 text-xs font-bold bg-white text-gray-700 hover:text-indigo-600 hover:border-indigo-200 shrink-0 shadow-xs"
            >
              View All →
            </Link>
          </HorizontalScrollContainer>
        </div>

        {/* 4-Column Product Grid */}
        {displayedListings.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {displayedListings.map((listing) => (
              <ProductCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          <div className="p-12 text-center bg-white rounded-2xl border border-gray-200">
            <h3 className="font-bold text-gray-900 text-base">No items found in this category</h3>
            <p className="text-xs text-gray-500 mt-1">Be the first student to post an item in {activeCategoryFilter}!</p>
            <Link
              href="/sell"
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-indigo-600 text-white text-xs font-bold shadow"
            >
              <Plus className="w-4 h-4" />
              Sell an Item
            </Link>
          </div>
        )}

      </main>

      {/* 3. POPULAR CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-gray-900">
              Browse Categories
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">Explore gear sorted by campus needs</p>
          </div>
          <Link
            href="/marketplace"
            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
          >
            <span>All Categories</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* 4. HOW CAMPUSMART WORKS - ADVANCED INTERACTIVE GRAPHIC SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-6">
        <div className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50/50 to-white rounded-3xl border border-slate-200/90 p-6 sm:p-12 shadow-sm">
          
          {/* Subtle Ambient Background Gradients */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-200/25 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-violet-200/25 rounded-full blur-3xl pointer-events-none" />

          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 relative">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-100/80 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Peer-to-Peer Campus Simplicity</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 uppercase tracking-tight">
              How CampusMart Works
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 font-normal">
              Three seamless steps designed specifically for college hostel life and zero-scam handovers.
            </p>
          </div>

          {/* 3 Step Interactive Visual Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 relative">
            
            {/* Step 1: Find What You Need */}
            <div className="group relative bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs hover:shadow-xl hover:border-indigo-200 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-100/60 to-transparent rounded-bl-full pointer-events-none -mr-4 -mt-4 transition-transform group-hover:scale-125 duration-500" />
              
              <div className="space-y-4 relative">
                {/* Header with Step Number Badge */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-600 to-indigo-700 text-white flex items-center justify-center font-black text-lg shadow-md shadow-indigo-500/25 group-hover:rotate-6 transition-transform">
                    01
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                    Hostel Scoped
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    Find What You Need
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mt-1">
                    Search study tables, textbooks, electronics, and bikes listed by students right in your college blocks.
                  </p>
                </div>

                {/* Rich Graphic Visual Preview: Search Mockup */}
                <div className="pt-2">
                  <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-2.5 shadow-2xs group-hover:bg-indigo-50/40 group-hover:border-indigo-100 transition-colors">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600">
                      <span className="flex items-center gap-1.5 text-indigo-600 font-bold">
                        <Search className="w-3.5 h-3.5" /> Study Table & Chair
                      </span>
                      <span className="text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
                        ₹850
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-200/60">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-indigo-500" /> Block B Hostel
                      </span>
                      <span className="text-indigo-600 font-medium">2 mins walk</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer Feature Chips */}
              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-600 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                <span>Zero shipping cost · Direct in-campus pickup</span>
              </div>
            </div>

            {/* Step 2: Chat & Negotiate with Peer */}
            <div className="group relative bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs hover:shadow-xl hover:border-violet-200 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-violet-100/60 to-transparent rounded-bl-full pointer-events-none -mr-4 -mt-4 transition-transform group-hover:scale-125 duration-500" />
              
              <div className="space-y-4 relative">
                {/* Header with Step Number Badge */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-700 text-white flex items-center justify-center font-black text-lg shadow-md shadow-violet-500/25 group-hover:rotate-6 transition-transform">
                    02
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-violet-50 text-violet-700 border border-violet-100">
                    Live Chat & Offer
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-violet-600 transition-colors">
                    Chat & Agree on Price
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mt-1">
                    Directly make price offers and fix a safe campus meetup point like the Central Library, Food Court, or Canteen.
                  </p>
                </div>

                {/* Rich Graphic Visual Preview: Chat Mockup */}
                <div className="pt-2">
                  <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3 space-y-2 shadow-2xs group-hover:bg-violet-50/40 group-hover:border-violet-100 transition-colors">
                    <div className="flex items-start gap-2">
                      <div className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[9px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        B
                      </div>
                      <div className="bg-white border border-slate-200/80 rounded-xl rounded-tl-none px-2.5 py-1 text-[11px] text-slate-700 shadow-2xs">
                        Can we meet at Canteen at 4 PM? ☕
                      </div>
                    </div>
                    <div className="flex items-center justify-between bg-violet-100/70 border border-violet-200 rounded-xl px-2.5 py-1.5 text-[10px]">
                      <span className="font-bold text-violet-900 flex items-center gap-1">
                        <Zap className="w-3 h-3 text-violet-600" /> Price Offer Accepted
                      </span>
                      <span className="font-black text-violet-700">₹650</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer Feature Chips */}
              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-600 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                <span>No phone number sharing required</span>
              </div>
            </div>

            {/* Step 3: Inspect & Pay on Pickup */}
            <div className="group relative bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs hover:shadow-xl hover:border-emerald-200 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-100/60 to-transparent rounded-bl-full pointer-events-none -mr-4 -mt-4 transition-transform group-hover:scale-125 duration-500" />
              
              <div className="space-y-4 relative">
                {/* Header with Step Number Badge */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex items-center justify-center font-black text-lg shadow-md shadow-emerald-500/25 group-hover:rotate-6 transition-transform">
                    03
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                    OTP Verified
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                    Inspect & Pay on Pickup
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mt-1">
                    Test the physical item in person on campus grounds and complete safe payment via UPI, Escrow, or Cash.
                  </p>
                </div>

                {/* Rich Graphic Visual Preview: Safety Escrow PIN */}
                <div className="pt-2">
                  <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3 space-y-2 shadow-2xs group-hover:bg-emerald-50/40 group-hover:border-emerald-100 transition-colors">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-slate-800 flex items-center gap-1">
                        <Lock className="w-3 h-3 text-emerald-600" /> Handover Code
                      </span>
                      <span className="font-mono font-black tracking-widest text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded border border-emerald-200">
                        8492
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-emerald-700 font-semibold bg-white p-1 rounded-lg border border-emerald-100">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Item inspected & verified by student</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer Feature Chips */}
              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-600 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>100% scam-free physical verification</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. CALL TO ACTION BANNER - ADVANCED MODERN DARK SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-4">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white p-8 sm:p-14 shadow-2xl border border-slate-800">
          
          {/* Glowing Ambient Mesh Background FX */}
          <div className="absolute top-0 right-1/4 w-[500px] h-[300px] bg-gradient-to-b from-indigo-500/20 via-purple-500/10 to-transparent blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />
          
          {/* Subtle Grid Matrix Pattern */}
          <div 
            className="absolute inset-0 opacity-[0.15] [background-image:radial-gradient(#818cf8_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" 
          />

          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
            
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-400/30 text-indigo-300 text-xs font-bold tracking-wide backdrop-blur-md">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500" />
              </span>
              <span>60-Second Student Seller Studio</span>
            </div>

            {/* Main Headline with Gradient Glow */}
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[1.05]">
                Got Something Collecting Dust? <br />
                <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-purple-400 bg-clip-text text-transparent drop-shadow-sm">
                  Turn It Into Instant Cash.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
                List your engineering books, hostel kettle, monitor, chair, or cycle in under 60 seconds with <span className="text-white font-bold underline decoration-indigo-400 underline-offset-4">0% student commission</span>.
              </p>
            </div>

            {/* Interactive Floating Live Ticker Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto pt-2">
              <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-3 text-left flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0">
                  ⚡ 8m
                </div>
                <div>
                  <p className="text-[11px] font-bold text-white leading-tight">Average Sale Time</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Campus items move fast</p>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-3 text-left flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-indigo-500/20 border border-indigo-400/30 text-indigo-400 flex items-center justify-center font-bold text-xs shrink-0">
                  ₹0
                </div>
                <div>
                  <p className="text-[11px] font-bold text-white leading-tight">Zero Platform Fees</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Keep 100% profit</p>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-3 text-left flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-violet-500/20 border border-violet-400/30 text-violet-400 flex items-center justify-center font-bold text-xs shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-white leading-tight">Hostel-to-Hostel</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Zero packing or courier</p>
                </div>
              </div>
            </div>

            {/* Action CTA Buttons */}
            <div className="flex items-center justify-center gap-4 flex-wrap pt-4">
              <Link
                href="/sell"
                className="group relative inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-indigo-500 via-indigo-600 to-violet-600 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:scale-105 transition-all duration-200 cursor-pointer"
              >
                <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
                <span>+ List Your Item Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/marketplace"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/10 hover:bg-white/15 text-white font-bold text-sm transition-all border border-white/20 hover:border-white/40 backdrop-blur-md"
              >
                <ShoppingBag className="w-4 h-4 text-indigo-300" />
                <span>Explore Campus Deals</span>
              </Link>
            </div>

            {/* Bottom Campus Community Note */}
            <div className="pt-2 text-xs text-slate-400 flex items-center justify-center gap-2">
              <Users className="w-4 h-4 text-indigo-400" />
              <span>Active in Royal Global University, IIT Guwahati, NIT Silchar, AEC & more</span>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
