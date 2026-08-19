'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  User, 
  ShieldCheck, 
  Building2, 
  MapPin, 
  Mail, 
  Phone, 
  Calendar, 
  Star, 
  Edit3, 
  Save, 
  Plus, 
  Package, 
  Clock, 
  CheckCircle2, 
  Heart,
  Store
} from 'lucide-react';
import { useMarketplace } from '@/lib/store';
import { UserProfile } from '@/lib/types';
import ProductCard from '@/components/ProductCard';
import VerificationModal from '@/components/VerificationModal';
import HorizontalScrollContainer from '@/components/HorizontalScrollContainer';
import { formatDate } from '@/lib/utils';

interface EditProfileFormProps {
  user: UserProfile;
  onSave: (updates: Partial<UserProfile>) => void;
  onCancel: () => void;
}

function EditProfileForm({ user, onSave, onCancel }: EditProfileFormProps) {
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone || '');
  const [hostelBlock, setHostelBlock] = useState(user.hostel_block || '');
  const [department, setDepartment] = useState(user.department || '');
  const [yearOfStudy, setYearOfStudy] = useState(user.year_of_study || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name,
      phone,
      hostel_block: hostelBlock,
      department,
      year_of_study: yearOfStudy
    });
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-100">
      <div>
        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Full Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>
      <div>
        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Contact Phone / WhatsApp</label>
        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+91 98765 43210"
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>
      <div>
        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Hostel Block & Room</label>
        <input
          type="text"
          value={hostelBlock}
          onChange={(e) => setHostelBlock(e.target.value)}
          placeholder="e.g. Block A, Room 204"
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>
      <div>
        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Department / Major</label>
        <input
          type="text"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>
      <div className="sm:col-span-2 flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-6 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow flex items-center gap-1.5"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Profile</span>
        </button>
      </div>
    </form>
  );
}

export default function ProfilePage() {
  const { isAuthenticated, currentUser, updateCurrentUser, myListings, savedListings, currentCollege } = useMarketplace();

  const [activeTab, setActiveTab] = useState<'listings' | 'saved' | 'settings'>('listings');
  const [isEditing, setIsEditing] = useState(false);
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);

  if (!isAuthenticated || !currentUser) {
    return (
      <div className="max-w-md mx-auto my-16 px-4 text-center space-y-4">
        <div className="w-16 h-16 rounded-3xl bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto">
          <User className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-black text-gray-900">Student Profile</h1>
        <p className="text-sm text-gray-600">
          Please log in to manage your campus listings, view saved items, and edit your student profile.
        </p>
        <Link
          href="/login?redirect=/profile"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold text-sm shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all"
        >
          <span>Log In to CampusMart</span>
        </Link>
      </div>
    );
  }

  const handleSaveProfile = (updates: Partial<UserProfile>) => {
    updateCurrentUser(updates);
    setIsEditing(false);
  };

  const activeItems = myListings.filter(l => l.status === 'active');
  const soldItems = myListings.filter(l => l.status === 'sold');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-28 md:pb-12 space-y-6 sm:space-y-8">
      
      {/* Profile Header Card */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-xs relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="relative shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-4 border-white shadow-md ring-1 ring-gray-200"
              />
              {currentUser.verification_status === 'verified' && (
                <span className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center ring-4 ring-white shadow">
                  <ShieldCheck className="w-4 h-4" />
                </span>
              )}
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl font-black text-gray-900">{currentUser.name}</h1>
                {currentUser.verification_status === 'verified' ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    <ShieldCheck className="w-3 h-3 text-indigo-600" /> Verified Student
                  </span>
                ) : (
                  <button
                    onClick={() => setIsVerificationModalOpen(true)}
                    className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full uppercase tracking-wider hover:bg-amber-100 transition-colors"
                  >
                    Verify Student ID
                  </button>
                )}
              </div>

              <p className="text-xs font-semibold text-indigo-600 flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5" />
                <span>{currentUser.college_name}</span>
                {currentUser.department && <span>• {currentUser.department}</span>}
              </p>

              <div className="flex items-center gap-4 text-xs text-gray-500 pt-1 flex-wrap">
                {currentUser.hostel_block && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-gray-400" />
                    {currentUser.hostel_block}
                  </span>
                )}
                <span className="flex items-center gap-1" suppressHydrationWarning>
                  <Calendar className="w-3.5 h-3.5 text-gray-400" />
                  Joined {formatDate(currentUser.joined_date, { month: 'short', year: 'numeric' })}
                </span>
                <span className="flex items-center gap-1 font-bold text-gray-800">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  {currentUser.rating} ({currentUser.rating_count} reviews)
                </span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-2 self-stretch sm:self-auto justify-end">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="px-4 py-2 rounded-full border border-gray-200 hover:bg-gray-50 text-gray-700 font-bold text-xs flex items-center gap-1.5 transition-colors shadow-2xs"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{isEditing ? 'Cancel Edit' : 'Edit Profile'}</span>
            </button>

            <Link
              href="/sell"
              className="px-5 py-2 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-200 transition-all flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Sell Item</span>
            </Link>
          </div>

        </div>

        {/* Edit Form if toggled */}
        {isEditing && (
          <EditProfileForm
            key={currentUser.id}
            user={currentUser}
            onSave={handleSaveProfile}
            onCancel={() => setIsEditing(false)}
          />
        )}
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 pb-2">
        <HorizontalScrollContainer
          className="gap-2"
          containerClassName="w-full"
          step={200}
          showChevrons={true}
          gradientFades={true}
        >
          <button
            onClick={() => setActiveTab('listings')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-xs ${
              activeTab === 'listings'
                ? 'bg-gray-900 text-white shadow-slate-300'
                : 'bg-white text-gray-600 border border-gray-200/80 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>My Listings ({myListings.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('saved')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-xs ${
              activeTab === 'saved'
                ? 'bg-gray-900 text-white shadow-slate-300'
                : 'bg-white text-gray-600 border border-gray-200/80 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>Saved Wishlist ({savedListings.length})</span>
          </button>
        </HorizontalScrollContainer>
      </div>

      {/* Tab Content */}
      {activeTab === 'listings' && (
        <div className="space-y-6">
          {myListings.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {myListings.map(listing => (
                <ProductCard key={listing.id} listing={listing} />
              ))}
            </div>
          ) : (
            <div className="p-12 text-center bg-white rounded-3xl border border-gray-200">
              <Package className="w-10 h-10 text-gray-300 mx-auto mb-2" />
              <h3 className="text-base font-bold text-gray-900">No active listings</h3>
              <p className="text-xs text-gray-500 mt-1">Declutter your hostel room by selling unused items.</p>
              <Link
                href="/sell"
                className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-indigo-600 text-white text-xs font-bold shadow"
              >
                <Plus className="w-4 h-4" />
                <span>Create Listing</span>
              </Link>
            </div>
          )}
        </div>
      )}

      {activeTab === 'saved' && (
        <div className="space-y-6">
          {savedListings.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {savedListings.map(listing => (
                <ProductCard key={listing.id} listing={listing} />
              ))}
            </div>
          ) : (
            <div className="p-12 text-center bg-white rounded-3xl border border-gray-200">
              <Heart className="w-10 h-10 text-gray-300 mx-auto mb-2" />
              <h3 className="text-base font-bold text-gray-900">No saved items</h3>
              <p className="text-xs text-gray-500 mt-1">Tap the heart on any product card in the marketplace to save it.</p>
            </div>
          )}
        </div>
      )}

      {/* Verification modal */}
      <VerificationModal
        isOpen={isVerificationModalOpen}
        onClose={() => setIsVerificationModalOpen(false)}
      />

    </div>
  );
}
