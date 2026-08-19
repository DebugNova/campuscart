'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Building2, 
  Search, 
  Heart, 
  MessageSquare, 
  Bell, 
  Plus, 
  ChevronDown, 
  ShieldCheck, 
  User, 
  Store, 
  LogOut, 
  LogIn,
  ShieldAlert,
  Sparkles,
  Check,
  Menu,
  X,
  ExternalLink
} from 'lucide-react';
import { useMarketplace } from '@/lib/store';
import Logo from './Logo';

interface NavbarProps {
  onOpenCollegeSelector?: () => void;
  onOpenVerification?: () => void;
}

export default function Navbar({ onOpenCollegeSelector, onOpenVerification }: NavbarProps) {
  const router = useRouter();
  const { 
    isAuthenticated,
    currentCollege, 
    currentUser, 
    favorites, 
    conversations,
    notifications,
    unreadNotificationCount,
    markAllNotificationsAsRead,
    filter,
    setFilter,
    logout
  } = useMarketplace();

  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState('');

  // Total unread messages count for current user
  const unreadMessagesCount = isAuthenticated && currentUser ? conversations.reduce((acc, conv) => {
    const isBuyer = conv.buyer_id === currentUser.id;
    return acc + (isBuyer ? conv.unread_count_buyer : conv.unread_count_seller);
  }, 0) : 0;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (localSearch.trim()) {
      setFilter(prev => ({ ...prev, searchQuery: localSearch.trim() }));
      router.push(`/marketplace?q=${encodeURIComponent(localSearch.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-gray-200 shadow-xs transition-all" suppressHydrationWarning>
      {/* Top micro-announcement banner */}
      <div className="bg-slate-900 text-slate-200 px-4 py-1 text-xs font-medium flex items-center justify-between" suppressHydrationWarning>
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="inline-flex items-center px-1.5 py-0.2 rounded text-[10px] font-bold uppercase tracking-wider bg-indigo-500/30 text-indigo-300 border border-indigo-500/40">
              Campus Safe
            </span>
            <span className="text-slate-300 text-xs" suppressHydrationWarning>
              Verified marketplace for <strong>{currentCollege.name}</strong> students.
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-[11px] text-slate-400">
            <button 
              onClick={onOpenCollegeSelector} 
              className="hover:text-white flex items-center gap-1 font-semibold transition-colors"
              suppressHydrationWarning
            >
              Switch Campus ({currentCollege.shortName})
            </button>
            <span className="text-slate-600">|</span>
            <Link href="/safety" className="hover:text-white transition-colors">
              Safety Rules
            </Link>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Left Brand + Navigation Links */}
          <div className="flex items-center gap-6 lg:gap-8">
            <Logo size="md" showSubtitle={false} href="/" />

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-500">
              <Link href="/marketplace" className="hover:text-indigo-600 transition-colors">
                Marketplace
              </Link>
              <Link href="/marketplace" className="hover:text-indigo-600 transition-colors">
                Categories
              </Link>
              <Link href="/safety" className="hover:text-indigo-600 transition-colors">
                Safety
              </Link>
            </div>
          </div>

          {/* Center / Right Search Input & Actions */}
          <div className="flex items-center gap-3 sm:gap-4">
            
            {/* Search Box */}
            <form 
              onSubmit={handleSearchSubmit} 
              className="relative hidden sm:block"
              suppressHydrationWarning
            >
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Search study tables, books..."
                className="bg-gray-100 border-none rounded-full pl-9 pr-4 py-2 text-sm w-48 lg:w-64 focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all"
                suppressHydrationWarning
              />
            </form>

            <div className="flex items-center gap-2 sm:gap-3 border-l pl-3 sm:pl-4 border-gray-200">
              
              {/* Saved Items */}
              <Link 
                href="/saved" 
                className="relative p-2 text-gray-400 hover:text-indigo-600 transition-colors rounded-full hover:bg-gray-50"
                title="Saved Items"
              >
                <Heart className="w-5 h-5" />
                {favorites.length > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </Link>

              {/* Messages button */}
              <Link 
                href="/messages" 
                className="relative p-2 text-gray-400 hover:text-indigo-600 transition-colors rounded-full hover:bg-gray-50"
                title="Messages"
              >
                <MessageSquare className="w-5 h-5" />
                {unreadMessagesCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-indigo-600 text-white rounded-full text-[10px] font-bold flex items-center justify-center">
                    {unreadMessagesCount}
                  </span>
                )}
              </Link>

              {/* Notifications */}
              <div className="relative hidden sm:block">
                <button
                  onClick={() => setIsNotifOpen(!isNotifOpen)}
                  className="relative p-2 text-gray-400 hover:text-indigo-600 transition-colors rounded-full hover:bg-gray-50"
                  title="Notifications"
                  suppressHydrationWarning
                >
                  <Bell className="w-5 h-5" />
                  {unreadNotificationCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-600 rounded-full ring-2 ring-white"></span>
                  )}
                </button>

                {/* Notifications Dropdown */}
                {isNotifOpen && (
                  <div 
                    className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 z-50 animate-in fade-in zoom-in-95 duration-150"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                      <h4 className="font-bold text-gray-900 text-sm">Notifications</h4>
                      <button 
                        onClick={markAllNotificationsAsRead}
                        className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold"
                      >
                        Mark all read
                      </button>
                    </div>

                    <div className="max-h-72 overflow-y-auto divide-y divide-gray-50 mt-2">
                      {notifications.length === 0 ? (
                        <p className="text-center text-xs text-gray-400 py-6">No notifications yet</p>
                      ) : (
                        notifications.map(item => (
                          <Link
                            key={item.id}
                            href={item.link}
                            onClick={() => setIsNotifOpen(false)}
                            className={`block p-2.5 rounded-xl hover:bg-gray-50 transition-colors ${!item.read ? 'bg-indigo-50/40' : ''}`}
                          >
                            <span className="font-bold text-xs text-gray-900 block">{item.title}</span>
                            <p className="text-xs text-gray-600 mt-0.5 line-clamp-2">
                              {item.message}
                            </p>
                          </Link>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Sell Something Bold Pill Button */}
              <Link
                href="/sell"
                className="bg-indigo-600 text-white px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center gap-1.5 shrink-0 hover:-translate-y-0.5"
              >
                <Plus className="w-4 h-4" />
                <span>Sell Something</span>
              </Link>

              {/* User Profile or Login Button */}
              {isAuthenticated && currentUser ? (
                <div className="relative" suppressHydrationWarning>
                  <button
                    onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                    className="w-8 h-8 rounded-full border border-white ring-1 ring-gray-200 overflow-hidden cursor-pointer hover:ring-indigo-400 transition-all flex items-center justify-center bg-indigo-50"
                    id="user-profile-menu-button"
                    title={currentUser.name}
                    suppressHydrationWarning
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="w-full h-full object-cover"
                    />
                  </button>

                  {/* Profile Dropdown */}
                  {isProfileMenuOpen && (
                    <div 
                      className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 p-2 z-50 animate-in fade-in zoom-in-95 duration-150"
                    >
                      <div className="p-3 bg-gray-50 rounded-xl mb-2">
                        <div className="flex items-center gap-2.5">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={currentUser.avatar} alt={currentUser.name} className="w-10 h-10 rounded-full object-cover" />
                          <div className="overflow-hidden">
                            <div className="flex items-center gap-1">
                              <p className="font-bold text-sm text-gray-900 truncate">{currentUser.name}</p>
                              {currentUser.verification_status === 'verified' && (
                                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                              )}
                            </div>
                            <p className="text-xs text-gray-500 truncate">{currentUser.college_name}</p>
                          </div>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          {currentUser.verification_status === 'verified' ? (
                            <div className="inline-flex items-center gap-1 text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded uppercase tracking-tighter">
                              <ShieldCheck className="w-3 h-3 text-indigo-600" /> Verified Student
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                setIsProfileMenuOpen(false);
                                if (onOpenVerification) onOpenVerification();
                              }}
                              className="text-xs font-bold text-indigo-600 hover:text-indigo-700 underline"
                            >
                              Verify Student ID
                            </button>
                          )}
                          {currentUser.role === 'admin' && (
                            <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded">
                              Admin 👑
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="space-y-0.5 text-xs text-gray-700 font-medium">
                        <Link
                          href="/profile"
                          onClick={() => setIsProfileMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          <User className="w-4 h-4 text-gray-500" />
                          <span>My Profile & Listings</span>
                        </Link>
                        <Link
                          href="/dashboard"
                          onClick={() => setIsProfileMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          <Store className="w-4 h-4 text-gray-500" />
                          <span>Seller Dashboard</span>
                        </Link>
                        <Link
                          href="/orders"
                          onClick={() => setIsProfileMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          <ShieldCheck className="w-4 h-4 text-gray-500" />
                          <span>My Orders & Pickups</span>
                        </Link>
                        {currentUser.role === 'admin' && (
                          <Link
                            href="/admin"
                            onClick={() => setIsProfileMenuOpen(false)}
                            className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-indigo-50 text-indigo-700 font-bold transition-colors"
                          >
                            <ShieldAlert className="w-4 h-4 text-indigo-600" />
                            <span>Admin & Moderation Hub</span>
                          </Link>
                        )}
                      </div>

                      {/* Logout Action */}
                      <div className="mt-2 pt-2 border-t border-gray-100">
                        <button
                          onClick={() => {
                            setIsProfileMenuOpen(false);
                            logout();
                            router.push('/login');
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
                          id="navbar-logout-button"
                        >
                          <LogOut className="w-4 h-4 text-rose-500" />
                          <span>Log Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/login"
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-indigo-600 border border-indigo-200 hover:bg-indigo-50 transition-colors"
                  id="navbar-login-button"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Log In</span>
                </Link>
              )}

              {/* Mobile hamburger */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
                suppressHydrationWarning
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

            </div>

          </div>

        </div>

        {/* Mobile menu view */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4 pt-2 space-y-3 border-t border-gray-100">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Search tables, books, cycles..."
                className="w-full bg-gray-100 border-none rounded-full pl-10 pr-4 py-2 text-sm text-gray-900 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </form>
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              <Link
                href="/marketplace"
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2.5 bg-gray-50 rounded-xl text-center text-gray-700 hover:bg-gray-100"
              >
                Marketplace
              </Link>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  if (onOpenCollegeSelector) onOpenCollegeSelector();
                }}
                className="p-2.5 bg-gray-50 rounded-xl text-center text-indigo-700 hover:bg-indigo-50 font-bold"
              >
                Switch Campus
              </button>
              <Link
                href="/dashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2.5 bg-gray-50 rounded-xl text-center text-gray-700 hover:bg-gray-100"
              >
                Seller Studio
              </Link>
              <Link
                href="/admin"
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2.5 bg-gray-50 rounded-xl text-center text-gray-700 hover:bg-gray-100"
              >
                Moderation Hub
              </Link>
            </div>

            {/* Mobile Auth Button */}
            <div className="pt-2 border-t border-gray-100">
              {isAuthenticated && currentUser ? (
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={currentUser.avatar} alt={currentUser.name} className="w-8 h-8 rounded-full object-cover" />
                    <div>
                      <p className="text-xs font-bold text-gray-900">{currentUser.name}</p>
                      <p className="text-[10px] text-gray-500">{currentUser.college_name}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      logout();
                      router.push('/login');
                    }}
                    className="text-xs font-bold text-rose-600 hover:text-rose-700 px-2 py-1"
                  >
                    Log Out
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-100"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Log In to CampusMart</span>
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
