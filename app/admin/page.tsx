'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ShieldAlert, 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Building2, 
  Users, 
  Package, 
  Eye, 
  Trash2,
  Lock
} from 'lucide-react';
import { useMarketplace } from '@/lib/store';
import { formatDate } from '@/lib/utils';

export default function AdminPage() {
  const { 
    isAuthenticated,
    currentUser,
    loginWithDemo,
    reports, 
    resolveReport, 
    listings, 
    deleteListing, 
    updateListingStatus, 
    availableUsers, 
    adminVerifyUser,
    colleges
  } = useMarketplace();

  const [activeSection, setActiveSection] = useState<'reports' | 'verifications' | 'listings'>('reports');

  const pendingReports = reports.filter(r => r.status === 'pending');
  const pendingUsers = availableUsers.filter(u => u.verification_status === 'pending');

  if (!isAuthenticated || currentUser?.role !== 'admin') {
    return (
      <div className="max-w-md mx-auto my-16 px-4 text-center space-y-4">
        <div className="w-16 h-16 rounded-3xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
          <Lock className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-black text-gray-900">Administrator Access Required</h1>
        <p className="text-sm text-gray-600">
          The Moderation Hub is restricted to verified campus administrators. Kaustab Borah (RGU) is configured as the default platform administrator.
        </p>
        <div className="pt-2 flex flex-col gap-2">
          <button
            onClick={() => loginWithDemo('user_kaustab')}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-sm shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>👑 Log In as Kaustab Borah (Admin)</span>
          </button>
          <Link
            href="/login?redirect=/admin"
            className="w-full py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-2xl font-bold text-xs transition-colors"
          >
            Go to Standard Login Page
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <h1 className="text-2xl font-black text-gray-900 uppercase tracking-tight">
              Campus Moderator Hub
            </h1>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Safety oversight, student ID verifications, and marketplace trust moderation.
          </p>
        </div>

        {/* Section Pill Switcher */}
        <div className="flex items-center p-1 bg-gray-100 rounded-2xl border border-gray-200 self-start sm:self-auto">
          <button
            onClick={() => setActiveSection('reports')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeSection === 'reports' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Incident Reports ({pendingReports.length})
          </button>
          <button
            onClick={() => setActiveSection('verifications')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeSection === 'verifications' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Student ID Queue ({pendingUsers.length})
          </button>
          <button
            onClick={() => setActiveSection('listings')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeSection === 'listings' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            All Campus Listings ({listings.length})
          </button>
        </div>
      </div>

      {/* SECTION 1: INCIDENT REPORTS */}
      {activeSection === 'reports' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-gray-900">Flagged Incidents & Scam Reports</h2>
            <span className="text-xs text-gray-500">{pendingReports.length} pending moderation</span>
          </div>

          {pendingReports.length > 0 ? (
            <div className="space-y-3">
              {pendingReports.map(report => (
                <div key={report.id} className="p-5 bg-white rounded-2xl border border-rose-200 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-rose-100 text-rose-800">
                      Reason: {report.reason.replace('_', ' ')}
                    </span>
                    <span className="text-[11px] text-gray-400" suppressHydrationWarning>
                      Reported {formatDate(report.created_at)}
                    </span>
                  </div>

                  <p className="text-xs text-gray-700 font-medium">
                    {report.description || 'No detailed description provided by reporter.'}
                  </p>

                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-100">
                    <button
                      onClick={() => resolveReport(report.id, 'dismissed')}
                      className="px-3 py-1.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-bold"
                    >
                      Dismiss Report
                    </button>
                    <button
                      onClick={() => resolveReport(report.id, 'actioned', 'Item removed & warning sent')}
                      className="px-4 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow"
                    >
                      Takedown & Ban
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center bg-white rounded-3xl border border-gray-200 text-xs text-gray-400 space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
              <p className="font-bold text-gray-800 text-sm">No Pending Reports</p>
              <p>Campus marketplace is clean and safely operating!</p>
            </div>
          )}
        </div>
      )}

      {/* SECTION 2: VERIFICATIONS QUEUE */}
      {activeSection === 'verifications' && (
        <div className="space-y-4">
          <h2 className="text-base font-bold text-gray-900">Student ID Verification Queue</h2>
          
          <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden divide-y divide-gray-100">
            {availableUsers.map(user => (
              <div key={user.id} className="p-4 sm:p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover border border-gray-200" />
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm text-gray-900">{user.name}</h4>
                      <span className="font-mono text-xs text-gray-400">ID: {user.student_id_number || '2301049'}</span>
                    </div>
                    <p className="text-xs text-gray-500">{user.college_name} • {user.department || 'Computer Science'}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {user.verification_status === 'verified' ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                      <ShieldCheck className="w-3.5 h-3.5" /> Verified
                    </span>
                  ) : (
                    <button
                      onClick={() => adminVerifyUser(user.id)}
                      className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow transition-colors flex items-center gap-1.5"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Approve ID Badge</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 3: ALL LISTINGS */}
      {activeSection === 'listings' && (
        <div className="space-y-4">
          <h2 className="text-base font-bold text-gray-900">All Live Campus Listings</h2>
          
          <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden divide-y divide-gray-100">
            {listings.map(item => (
              <div key={item.id} className="p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.images[0]} alt={item.title} className="w-12 h-12 rounded-xl object-cover border border-gray-200 shrink-0" />
                  <div className="min-w-0">
                    <h4 className="font-bold text-sm text-gray-900 truncate">{item.title}</h4>
                    <p className="text-xs text-gray-500">₹{item.price} • By {item.seller.name} • {item.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href={`/listing/${item.slug || item.id}`}
                    className="p-2 text-gray-500 hover:text-indigo-600 text-xs font-bold underline"
                  >
                    Inspect
                  </Link>
                  <button
                    onClick={() => deleteListing(item.id)}
                    className="p-2 text-rose-600 hover:bg-rose-50 rounded-xl"
                    title="Remove from campus"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
