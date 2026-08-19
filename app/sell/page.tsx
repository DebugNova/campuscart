'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Camera, 
  Upload, 
  Plus, 
  Trash2, 
  Check, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  ShieldCheck, 
  MapPin, 
  Building2, 
  Info, 
  Image as ImageIcon 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useMarketplace } from '@/lib/store';
import { ItemCondition } from '@/lib/types';

export default function SellPage() {
  const router = useRouter();
  const { currentCollege, categories, createListing, currentUser, showToast } = useMarketplace();

  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Listing form state
  const [images, setImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&auto=format&fit=crop&q=80'
  ]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('furniture');
  const [condition, setCondition] = useState<ItemCondition>('Good');
  const [price, setPrice] = useState<number | ''>('');
  const [originalPrice, setOriginalPrice] = useState<number | ''>('');
  const [negotiable, setNegotiable] = useState(true);
  const [location, setLocation] = useState(currentCollege.popularLocations[0] || 'Hostel Block A');
  const [urgency, setUrgency] = useState<'immediate' | 'flexible' | 'leaving_campus'>('flexible');
  const [brand, setBrand] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [isPublishing, setIsPublishing] = useState(false);

  // Photo presets for quick testing
  const samplePhotoPresets = [
    { label: 'Study Table', url: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&auto=format&fit=crop&q=80' },
    { label: 'Gaming Monitor', url: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80' },
    { label: 'Engineering Books', url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=80' },
    { label: 'Bicycle', url: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800&auto=format&fit=crop&q=80' },
    { label: 'Hostel Kettle', url: 'https://images.unsplash.com/photo-1594818379496-da1e345b0ded?w=800&auto=format&fit=crop&q=80' },
    { label: 'Office Chair', url: 'https://images.unsplash.com/photo-1580481077197-2a54316d2f3a?w=800&auto=format&fit=crop&q=80' }
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = () => {
          if (reader.result) {
            setImages(prev => [...prev, reader.result as string]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const addPresetImage = (url: string) => {
    if (!images.includes(url)) {
      setImages(prev => [...prev, url]);
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const selectedCategory = categories.find(c => c.id === categoryId) || categories[0];

  const handlePublish = async () => {
    if (!title.trim() || !price || images.length === 0) {
      showToast('Please fill in title, price, and add at least one photo.', 'error');
      return;
    }

    setIsPublishing(true);

    try {
      const tags = tagsInput
        .split(',')
        .map(t => t.trim().toLowerCase())
        .filter(t => t.length > 0);

      const newListing = createListing({
        title: title.trim(),
        description: description.trim() || 'No additional description provided.',
        category_id: categoryId,
        category_name: selectedCategory.name,
        price: Number(price),
        original_price: originalPrice ? Number(originalPrice) : undefined,
        condition,
        location,
        negotiable,
        images,
        tags,
        brand: brand.trim() || undefined,
        urgency,
        slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        college_id: currentCollege.id
      });

      try {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.5 }
        });
      } catch (err) {}

      setIsPublishing(false);
      router.push(`/listing/${newListing.slug || newListing.id}`);
    } catch (err) {
      console.error(err);
      setIsPublishing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-28 md:pb-12 space-y-6 sm:space-y-8">
      
      {/* Header */}
      <div className="text-center max-w-lg mx-auto space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
          Peer-to-Peer Campus Marketplace
        </span>
        <h1 className="text-3xl font-black text-slate-900">
          Sell Something on Campus
        </h1>
        <p className="text-xs text-slate-500">
          Listing to verified students at <strong>{currentCollege.name}</strong>
        </p>
      </div>

      {/* Progress Steps Header */}
      <div className="flex items-center justify-center gap-2 sm:gap-4 max-w-md mx-auto">
        <button
          type="button"
          onClick={() => setStep(1)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            step === 1 
              ? 'bg-indigo-600 text-white shadow-sm' 
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[10px]">1</span>
          <span>Photos</span>
        </button>

        <div className="w-6 h-0.5 bg-slate-200" />

        <button
          type="button"
          onClick={() => {
            if (images.length > 0) setStep(2);
            else showToast('Please upload at least 1 photo', 'warning');
          }}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            step === 2 
              ? 'bg-indigo-600 text-white shadow-sm' 
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[10px]">2</span>
          <span>Details</span>
        </button>

        <div className="w-6 h-0.5 bg-slate-200" />

        <button
          type="button"
          onClick={() => {
            if (images.length > 0 && title && price) setStep(3);
            else showToast('Please fill out photos, title, and price first', 'warning');
          }}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            step === 3 
              ? 'bg-indigo-600 text-white shadow-sm' 
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[10px]">3</span>
          <span>Preview & Publish</span>
        </button>
      </div>

      {/* STEP 1: PHOTOS */}
      {step === 1 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6 animate-in fade-in duration-150">
          <div>
            <h2 className="text-lg font-black text-slate-900">Step 1 — Upload Product Photos</h2>
            <p className="text-xs text-slate-500 mt-1">
              Add clear pictures from multiple angles. Good photos sell 3x faster on campus!
            </p>
          </div>

          {/* Upload Drop Area */}
          <label className="border-2 border-dashed border-indigo-200 hover:border-indigo-500 rounded-3xl p-8 flex flex-col items-center justify-center cursor-pointer bg-indigo-50/30 hover:bg-indigo-50/60 transition-all text-center">
            <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-3">
              <Camera className="w-7 h-7" />
            </div>
            <span className="font-bold text-sm text-slate-800">
              Click to select photos or drag & drop here
            </span>
            <span className="text-xs text-slate-400 mt-1">
              Supports JPG, PNG, WebP up to 10MB each
            </span>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>

          {/* Preset Photo Helpers */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
              Or pick sample campus product photos:
            </span>
            <div className="flex items-center gap-2 flex-wrap">
              {samplePhotoPresets.map(preset => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => addPresetImage(preset.url)}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-indigo-50 text-xs font-semibold text-slate-700 hover:text-indigo-700 transition-colors flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{preset.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Images preview grid */}
          {images.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Selected Photos ({images.length})
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {images.map((img, i) => (
                  <div key={i} className="relative aspect-square rounded-2xl overflow-hidden border border-slate-200 group">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img} alt={`Preview ${i + 1}`} className="w-full h-full object-cover" />
                    {i === 0 && (
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-indigo-600 text-white text-[10px] font-bold">
                        Cover Photo
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      className="absolute top-2 right-2 p-1.5 rounded-lg bg-rose-600 text-white hover:bg-rose-700 shadow transition-colors"
                      title="Remove image"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Next CTA */}
          <div className="pt-4 flex justify-end">
            <button
              type="button"
              onClick={() => {
                if (images.length === 0) {
                  showToast('Please upload at least 1 image', 'warning');
                  return;
                }
                setStep(2);
              }}
              className="px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md flex items-center gap-2"
            >
              <span>Next: Product Details</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: DETAILS */}
      {step === 2 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6 animate-in fade-in duration-150">
          <div>
            <h2 className="text-lg font-black text-slate-900">Step 2 — Product Details & Price</h2>
            <p className="text-xs text-slate-500 mt-1">
              Give your peer buyers accurate details about the item&apos;s condition and campus pickup spot.
            </p>
          </div>

          <div className="space-y-4">
            
            {/* Title */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Product Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Solid Engineered Wood Study Table with Bookshelf"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Category & Condition Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Category *
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500 font-medium"
                >
                  {categories.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Condition *
                </label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value as ItemCondition)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500 font-medium"
                >
                  <option value="New">New (Unopened / Tagged)</option>
                  <option value="Like New">Like New (Flawless condition)</option>
                  <option value="Good">Good (Minor normal hostel wear)</option>
                  <option value="Fair">Fair (Fully working, visible signs)</option>
                  <option value="Used">Used</option>
                </select>
              </div>
            </div>

            {/* Pricing Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Selling Price (INR ₹) *
                </label>
                <input
                  type="number"
                  required
                  value={price}
                  onChange={(e) => setPrice(e.target.value ? Number(e.target.value) : '')}
                  placeholder="e.g. 1500"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-black text-slate-900 focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Original Purchase Price (Optional)
                </label>
                <input
                  type="number"
                  value={originalPrice}
                  onChange={(e) => setOriginalPrice(e.target.value ? Number(e.target.value) : '')}
                  placeholder="e.g. 3500"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {/* Negotiable & Urgency Toggles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
                <div>
                  <div className="text-xs font-bold text-slate-900">Price Negotiable</div>
                  <div className="text-[10px] text-slate-500">Open to reasonable student offers</div>
                </div>
                <input
                  type="checkbox"
                  checked={negotiable}
                  onChange={(e) => setNegotiable(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                />
              </label>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Selling Urgency
                </label>
                <select
                  value={urgency}
                  onChange={(e) => setUrgency(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="flexible">Flexible Timeline</option>
                  <option value="immediate">Immediate / Urgent Need</option>
                  <option value="leaving_campus">Moving Out of Hostel / Graduating</option>
                </select>
              </div>
            </div>

            {/* Campus Pickup Spot */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Campus Pickup Location Landmark *
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-2">
                {currentCollege.popularLocations.slice(0, 6).map(loc => (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => setLocation(loc)}
                    className={`p-2 rounded-xl border text-[11px] font-semibold text-left truncate transition-colors ${
                      location === loc 
                        ? 'bg-indigo-50 border-indigo-500 text-indigo-900 font-bold' 
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    📍 {loc}
                  </button>
                ))}
              </div>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Or type specific room / landmark (e.g. Hostel Block B, Room 204)"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-900 focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Detailed Description
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Mention inclusions (cables, manuals, keys), any scratches, reason for selling, and pickup availability..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Tags */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Search Tags (comma separated)
              </label>
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="e.g. study table, hostel furniture, wooden desk"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs text-slate-900 focus:ring-2 focus:ring-indigo-500"
              />
            </div>

          </div>

          {/* Navigation Buttons */}
          <div className="pt-4 flex items-center justify-between border-t border-slate-100">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-5 py-2.5 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Photos</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (!title.trim() || !price) {
                  showToast('Please provide a title and valid price', 'warning');
                  return;
                }
                setStep(3);
              }}
              className="px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md flex items-center gap-2"
            >
              <span>Next: Preview Listing</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: PREVIEW & PUBLISH */}
      {step === 3 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6 animate-in fade-in duration-150">
          <div>
            <h2 className="text-lg font-black text-slate-900">Step 3 — Review & Publish</h2>
            <p className="text-xs text-slate-500 mt-1">
              Verify how your listing will appear to other students on CampusMart.
            </p>
          </div>

          {/* Live Preview Card */}
          <div className="max-w-md mx-auto bg-slate-50 p-4 rounded-3xl border border-slate-200 space-y-4">
            <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-slate-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={images[0] || 'https://picsum.photos/seed/item/600/400'}
                alt={title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-bold">
                {condition}
              </span>
              {negotiable && (
                <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-slate-900/80 text-white text-[10px] font-bold">
                  Negotiable
                </span>
              )}
            </div>

            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-slate-900">₹{price}</span>
                {originalPrice && Number(originalPrice) > Number(price) && (
                  <span className="text-xs text-slate-400 line-through">₹{originalPrice}</span>
                )}
              </div>
              <h3 className="font-bold text-sm text-slate-900 mt-1">{title || 'Untitled Item'}</h3>
              <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                <MapPin className="w-3.5 h-3.5 text-indigo-600" />
                <span>{location} • {currentCollege.shortName}</span>
              </p>
            </div>

            <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={currentUser.avatar} alt={currentUser.name} className="w-6 h-6 rounded-full object-cover" />
                <span className="font-semibold text-slate-800">{currentUser.name}</span>
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <span className="text-slate-400 text-[11px]">Just now</span>
            </div>
          </div>

          {/* Terms checkbox */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-2">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="mt-1 w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
              />
              <span className="text-xs text-slate-600 leading-snug">
                I confirm that this item is lawfully owned by me, safe for campus hostel exchange, and complies with {currentCollege.name} student safety code.
              </span>
            </label>
          </div>

          {/* Final CTA Buttons */}
          <div className="pt-4 flex items-center justify-between border-t border-slate-100">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="px-5 py-2.5 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Edit Details</span>
            </button>

            <button
              type="button"
              disabled={isPublishing || !agreeTerms}
              onClick={handlePublish}
              className="px-8 py-3.5 rounded-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-black text-sm shadow-xl shadow-indigo-200 transition-all flex items-center gap-2 hover:-translate-y-0.5"
            >
              {isPublishing ? (
                <span>Publishing to Campus...</span>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Publish Listing</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
