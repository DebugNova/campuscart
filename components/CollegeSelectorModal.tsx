'use client';

import React, { useState } from 'react';
import { Building2, MapPin, Users, Package, Check, Search, X } from 'lucide-react';
import { useMarketplace } from '@/lib/store';

interface CollegeSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CollegeSelectorModal({ isOpen, onClose }: CollegeSelectorModalProps) {
  const { colleges, currentCollege, setCurrentCollegeId, filter, setFilter } = useMarketplace();
  const [search, setSearch] = useState('');

  if (!isOpen) return null;

  const filteredColleges = colleges.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.city.toLowerCase().includes(search.toLowerCase()) ||
    c.domain.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[88vh]"
        id="college-selector-modal"
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold tracking-wider uppercase text-indigo-600">
              Campus Selection
            </span>
            <h2 className="text-xl font-black text-slate-900 mt-0.5">
              Select Your College Campus
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Listings are prioritized for students in your immediate college community.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search input */}
        <div className="p-4 border-b border-slate-100 bg-slate-50">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search university by name, city, or domain..."
              className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>

          {/* Quick toggle to browse all campuses */}
          <div className="mt-3 flex items-center justify-between">
            <span className="text-xs text-slate-500">Want to see all listings across India?</span>
            <button
              onClick={() => {
                setFilter(f => ({ ...f, collegeId: 'all' }));
                onClose();
              }}
              className={`text-xs font-semibold px-3 py-1 rounded-lg border transition-colors ${
                filter.collegeId === 'all' 
                  ? 'bg-indigo-600 text-white border-indigo-600' 
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              Browse All Campuses
            </button>
          </div>
        </div>

        {/* Colleges List */}
        <div className="p-4 overflow-y-auto space-y-3">
          {filteredColleges.map((college) => {
            const isSelected = currentCollege.id === college.id && filter.collegeId === college.id;
            return (
              <button
                key={college.id}
                onClick={() => {
                  setCurrentCollegeId(college.id);
                  onClose();
                }}
                className={`w-full p-4 rounded-2xl border text-left flex items-start justify-between gap-3 transition-all duration-150 ${
                  isSelected 
                    ? 'bg-indigo-50/70 border-indigo-300 ring-2 ring-indigo-500/20 shadow-xs' 
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/80'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={college.logo}
                    alt={college.name}
                    className="w-12 h-12 rounded-xl object-cover border border-slate-100 shadow-xs shrink-0"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-sm text-slate-900">{college.name}</h3>
                      {isSelected && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-600 text-white">
                          Active
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{college.city}, {college.state}</span>
                      <span className="text-slate-300">•</span>
                      <span className="font-mono text-[11px] text-slate-400">@{college.domain}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-2 text-[11px] font-medium text-slate-600">
                      <span className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-indigo-500" />
                        {college.studentCount.toLocaleString()} Students
                      </span>
                      <span className="flex items-center gap-1">
                        <Package className="w-3.5 h-3.5 text-emerald-500" />
                        {college.activeListingsCount} Active Listings
                      </span>
                    </div>
                  </div>
                </div>

                <div className="shrink-0 mt-1">
                  {isSelected ? (
                    <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                      <Check className="w-4 h-4" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full border border-slate-200" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 text-center text-xs text-slate-500">
          Don&apos;t see your university? Contact <a href="mailto:campuses@campusmart.in" className="text-indigo-600 font-semibold underline">support@campusmart.in</a> to onboard your college.
        </div>
      </div>
    </div>
  );
}
