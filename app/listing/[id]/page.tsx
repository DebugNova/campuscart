'use client';

import React, { useState, useEffect, useRef, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Heart, 
  MapPin, 
  ShieldCheck, 
  Clock, 
  Eye, 
  Share2, 
  ShieldAlert, 
  MessageSquare, 
  Lock, 
  CheckCircle2, 
  ArrowLeft, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight,
  Maximize2,
  X,
  BadgePercent,
  Calendar,
  AlertTriangle
} from 'lucide-react';
import { useMarketplace } from '@/lib/store';
import PaymentModal from '@/components/PaymentModal';
import { formatCurrency, formatDate } from '@/lib/utils';
import ReportModal from '@/components/ReportModal';
import ProductCard from '@/components/ProductCard';
import HorizontalScrollContainer from '@/components/HorizontalScrollContainer';

export default function ListingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const { 
    getListingById, 
    currentUser, 
    isFavorite, 
    toggleFavorite, 
    startOrGetConversation, 
    incrementListingViews, 
    listings,
    showToast 
  } = useMarketplace();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const [offerAmount, setOfferAmount] = useState<number | ''>('');
  const hasIncrementedViewRef = useRef<string | null>(null);

  const listing = getListingById(resolvedParams.id);

  // Increment view count once per listing visit
  useEffect(() => {
    if (resolvedParams.id && hasIncrementedViewRef.current !== resolvedParams.id) {
      hasIncrementedViewRef.current = resolvedParams.id;
      incrementListingViews(resolvedParams.id);
    }
  }, [resolvedParams.id, incrementListingViews]);

  if (!listing) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-black text-slate-900">Listing Not Found</h2>
        <p className="text-sm text-slate-500">
          This product might have been sold or removed by the seller.
        </p>
        <Link
          href="/marketplace"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-indigo-600 text-white font-bold text-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Marketplace</span>
        </Link>
      </div>
    );
  }

  const isOwner = currentUser.id === listing.seller_id;
  const favorited = isFavorite(listing.id);

  const discountPercent = listing.original_price && listing.original_price > listing.price
    ? Math.round(((listing.original_price - listing.price) / listing.original_price) * 100)
    : 0;

  const handleStartChat = () => {
    const conv = startOrGetConversation(listing.id, `Hi ${listing.seller.name.split(' ')[0]}! I'm interested in your "${listing.title}". Is it still available?`);
    router.push('/messages');
  };

  const handleSendOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!offerAmount || Number(offerAmount) <= 0) return;
    startOrGetConversation(
      listing.id, 
      `Hey! Would you take ₹${offerAmount} for this?`
    );
    showToast(`Offer of ₹${offerAmount} sent to seller`, 'success');
    setIsOfferModalOpen(false);
    router.push('/messages');
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Listing link copied to clipboard!', 'info');
    }
  };

  const relatedListings = listings
    .filter(l => l.id !== listing.id && (l.category_id === listing.category_id || l.college_id === listing.college_id))
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-28 md:pb-12 space-y-8 sm:space-y-12">
      
      {/* Breadcrumb Navigation */}
      <div className="flex items-center justify-between text-xs text-slate-500">
        <Link href="/marketplace" className="hover:text-slate-900 flex items-center gap-1 font-medium">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Marketplace</span>
        </Link>
        <div className="flex items-center gap-3">
          <button
            onClick={handleShare}
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors flex items-center gap-1"
            title="Share listing"
          >
            <Share2 className="w-4 h-4" />
            <span className="text-[11px] font-semibold">Share</span>
          </button>
          <button
            onClick={() => setIsReportModalOpen(true)}
            className="p-1.5 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-colors flex items-center gap-1"
            title="Report listing"
          >
            <ShieldAlert className="w-4 h-4" />
            <span className="text-[11px]">Report</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Main Display Image */}
          <div className="relative aspect-4/3 rounded-3xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-xs">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={listing.images[selectedImageIndex] || 'https://picsum.photos/seed/item/900/600'}
              alt={listing.title}
              className="w-full h-full object-cover cursor-zoom-in"
              onClick={() => setIsLightboxOpen(true)}
            />

            {/* Status Overlay */}
            {listing.status === 'sold' && (
              <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center pointer-events-none">
                <span className="px-4 py-1.5 bg-rose-600 text-white font-black text-sm rounded-full uppercase tracking-wider shadow">
                  Item Sold
                </span>
              </div>
            )}

            {/* Lightbox button */}
            <button
              onClick={() => setIsLightboxOpen(true)}
              className="absolute bottom-3 right-3 p-2 rounded-xl bg-slate-900/80 backdrop-blur-xs text-white hover:bg-slate-900 transition-colors shadow"
              title="Fullscreen Gallery"
            >
              <Maximize2 className="w-4 h-4" />
            </button>

            {/* Multi-image slide controls */}
            {listing.images.length > 1 && (
              <>
                <button
                  onClick={() => setSelectedImageIndex(prev => (prev === 0 ? listing.images.length - 1 : prev - 1))}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/85 text-slate-800 hover:bg-white shadow transition-all"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setSelectedImageIndex(prev => (prev === listing.images.length - 1 ? 0 : prev + 1))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/85 text-slate-800 hover:bg-white shadow transition-all"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails Row */}
          {listing.images.length > 1 && (
            <HorizontalScrollContainer
              className="gap-3 pb-1"
              containerClassName="max-w-full"
              step={180}
              showChevrons={true}
              gradientFades={true}
            >
              {listing.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                    selectedImageIndex === idx
                      ? 'border-indigo-600 ring-2 ring-indigo-500/20 scale-105'
                      : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt={`Thumb ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </HorizontalScrollContainer>
          )}

          {/* Campus Handover & Safety Protocol Box */}
          <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-2.5 text-xs text-amber-950">
            <div className="flex items-center gap-2 font-bold text-amber-900">
              <ShieldCheck className="w-4 h-4 text-amber-700" />
              <span>CampusMart Safe Handover Checklist</span>
            </div>
            <ul className="space-y-1.5 text-amber-900/90 pl-5 list-disc leading-relaxed">
              <li>Meet in public campus areas (Central Library, Food Court, SAC, or Hostel Lobby).</li>
              <li>Inspect physical condition, power on electronic items, and test ports before completing payment.</li>
              <li>Never wire money outside campus before inspecting the product.</li>
            </ul>
          </div>

        </div>

        {/* Right Column: Listing Details & Actions */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Header Info */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {listing.category_name}
                </span>
                <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-slate-100 text-slate-800 border border-slate-200">
                  {listing.condition} Condition
                </span>
              </div>
              <button
                onClick={() => toggleFavorite(listing.id)}
                className={`p-2 rounded-full border transition-all ${
                  favorited 
                    ? 'bg-rose-500 border-rose-500 text-white shadow-md shadow-rose-200' 
                    : 'bg-white border-slate-200 text-slate-600 hover:text-rose-600 hover:bg-slate-50'
                }`}
                title={favorited ? 'Remove from Saved' : 'Save Item'}
              >
                <Heart className={`w-5 h-5 ${favorited ? 'fill-current' : ''}`} />
              </button>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
              {listing.title}
            </h1>

            {/* Price section */}
            <div className="flex items-baseline gap-3 pt-1">
              <span className="text-3xl sm:text-4xl font-black text-slate-900" suppressHydrationWarning>
                {formatCurrency(listing.price)}
              </span>
              {listing.original_price && listing.original_price > listing.price && (
                <div className="flex items-center gap-2">
                  <span className="text-base text-slate-400 line-through font-medium" suppressHydrationWarning>
                    {formatCurrency(listing.original_price)}
                  </span>
                  <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md text-xs font-extrabold bg-emerald-100 text-emerald-800">
                    <BadgePercent className="w-3.5 h-3.5" /> {discountPercent}% OFF
                  </span>
                </div>
              )}
            </div>

            {listing.negotiable && (
              <span className="inline-block text-xs font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                Price is negotiable • Open to student offers
              </span>
            )}
          </div>

          {/* Campus Location & Meta */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2 text-xs text-slate-600">
            <div className="flex items-center gap-2 text-slate-900 font-semibold">
              <MapPin className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>Campus Pickup Spot: {listing.location}</span>
            </div>
            <div className="flex items-center gap-4 text-slate-500 text-[11px] pt-1">
              <span className="flex items-center gap-1" suppressHydrationWarning>
                <Clock className="w-3.5 h-3.5" /> Listed {formatDate(listing.created_at, { month: 'short', day: 'numeric' })}
              </span>
              <span className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" /> {listing.views || 1} views
              </span>
              <span className="flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 text-rose-500" /> {listing.favorites_count || 0} saves
              </span>
            </div>
          </div>

          {/* Action CTAs */}
          {!isOwner ? (
            <div className="space-y-2.5 pt-2">
              <button
                onClick={() => setIsPaymentModalOpen(true)}
                disabled={listing.status === 'sold'}
                className="w-full py-3.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-black text-sm shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5"
              >
                <Lock className="w-4 h-4" />
                <span suppressHydrationWarning>Buy Now ({formatCurrency(listing.price)})</span>
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={handleStartChat}
                  className="py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Message Seller</span>
                </button>

                <button
                  onClick={() => setIsOfferModalOpen(true)}
                  disabled={listing.status === 'sold'}
                  className="py-3 px-4 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-900 font-bold text-xs shadow-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>Make an Offer</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="p-4 bg-indigo-50/70 border border-indigo-200 rounded-2xl space-y-2 text-center">
              <span className="text-xs font-bold text-indigo-900">This is your active listing</span>
              <div className="flex gap-2 justify-center">
                <Link
                  href="/dashboard"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-xl font-bold text-xs shadow"
                >
                  Manage in Seller Dashboard
                </Link>
              </div>
            </div>
          )}

          {/* Seller Profile Card */}
          <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Seller Information
              </span>
              {listing.seller.verification_status === 'verified' && (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  <ShieldCheck className="w-3.5 h-3.5" /> Verified Student
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={listing.seller.avatar || 'https://picsum.photos/seed/avatar/120/120'}
                alt={listing.seller.name}
                className="w-12 h-12 rounded-full object-cover border border-slate-200"
              />
              <div className="min-w-0 flex-1">
                <h4 className="font-bold text-sm text-slate-900">{listing.seller.name}</h4>
                <p className="text-xs text-slate-500 truncate">{listing.seller.college_name}</p>
                {listing.seller.hostel_block && (
                  <p className="text-[11px] text-slate-400 truncate">{listing.seller.hostel_block}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-center text-xs">
              <div className="p-2 bg-slate-50 rounded-xl">
                <span className="text-slate-400 text-[10px] block">Rating</span>
                <span className="font-black text-slate-900">★ {listing.seller.rating} ({listing.seller.rating_count})</span>
              </div>
              <div className="p-2 bg-slate-50 rounded-xl">
                <span className="text-slate-400 text-[10px] block">Avg Response</span>
                <span className="font-black text-indigo-600">&lt; 15 mins</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="font-bold text-sm text-slate-900">Item Description</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
              {listing.description}
            </p>
          </div>

          {/* Tags */}
          {listing.tags && listing.tags.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap pt-2">
              {listing.tags.map(t => (
                <span key={t} className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-medium">
                  #{t}
                </span>
              ))}
            </div>
          )}

        </div>

      </div>

      {/* Related items */}
      {relatedListings.length > 0 && (
        <div className="pt-12 border-t border-slate-200 space-y-6">
          <h3 className="text-xl font-bold text-slate-900">
            More from {listing.seller.college_name}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedListings.map(item => (
              <ProductCard key={item.id} listing={item} />
            ))}
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
          <button
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-4 right-4 p-2 text-white hover:text-slate-300 rounded-full bg-white/10"
          >
            <X className="w-6 h-6" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={listing.images[selectedImageIndex]}
            alt={listing.title}
            className="max-h-[85vh] max-w-[90vw] object-contain rounded-xl"
          />
        </div>
      )}

      {/* Make an Offer Modal */}
      {isOfferModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 space-y-4 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-slate-900">Make an Offer</h3>
              <button onClick={() => setIsOfferModalOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <p className="text-xs text-slate-500">
              Listed at <strong>{formatCurrency(listing.price)}</strong>. Suggest a reasonable price for both of you.
            </p>
            <form onSubmit={handleSendOffer} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Your Offer (INR ₹)
                </label>
                <input
                  type="number"
                  required
                  value={offerAmount}
                  onChange={(e) => setOfferAmount(Number(e.target.value))}
                  placeholder={`e.g. ${Math.round(listing.price * 0.85)}`}
                  className="w-full p-3 rounded-xl border border-slate-200 text-lg font-black text-slate-900 focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow"
              >
                Send Offer to Seller
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Mobile Sticky Quick-Action Bar */}
      {!isOwner && (
        <div className="md:hidden fixed bottom-14 left-0 right-0 p-3 bg-white/95 backdrop-blur-md border-t border-slate-200 z-30 shadow-2xl flex items-center gap-2">
          <div className="flex flex-col shrink-0">
            <span className="text-[10px] text-slate-500 font-semibold leading-none">Price</span>
            <span className="text-base font-black text-indigo-600 leading-tight" suppressHydrationWarning>
              {formatCurrency(listing.price)}
            </span>
          </div>
          
          <button
            onClick={handleStartChat}
            className="flex-1 py-2.5 px-3 rounded-xl bg-slate-900 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Chat</span>
          </button>

          <button
            onClick={() => setIsPaymentModalOpen(true)}
            disabled={listing.status === 'sold'}
            className="flex-1 py-2.5 px-3 rounded-xl bg-indigo-600 text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-md shadow-indigo-200"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Buy Now</span>
          </button>
        </div>
      )}

      {/* Payment Modal */}
      <PaymentModal
        listing={listing}
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
      />

      {/* Report Modal */}
      <ReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        listingId={listing.id}
        itemTitle={listing.title}
        reportedUserId={listing.seller_id}
      />

    </div>
  );
}
