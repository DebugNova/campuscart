'use client';

import React, { useState } from 'react';
import { ShieldAlert, AlertTriangle, CheckCircle2, X } from 'lucide-react';
import { ReportReason } from '@/lib/types';
import { useMarketplace } from '@/lib/store';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  listingId?: string;
  reportedUserId?: string;
  itemTitle?: string;
}

export default function ReportModal({ isOpen, onClose, listingId, reportedUserId, itemTitle }: ReportModalProps) {
  const { submitReport } = useMarketplace();

  const [reason, setReason] = useState<ReportReason>('scam');
  const [description, setDescription] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitReport(reason, description, listingId, reportedUserId);
    setIsSubmitted(true);
  };

  const reportReasons: { value: ReportReason; label: string; desc: string }[] = [
    { value: 'scam', label: 'Potential Scam / Asking advance money', desc: 'Seller asking to send money outside campus or share OTP' },
    { value: 'fake_product', label: 'Fake / Misleading Listing', desc: 'Pictures do not match item or condition is misrepresented' },
    { value: 'prohibited', label: 'Prohibited Campus Item', desc: 'Item violates college hostel guidelines or university rules' },
    { value: 'price_gouging', label: 'Unfair / Inflated Price', desc: 'Listing price is significantly higher than retail value' },
    { value: 'spam', label: 'Duplicate / Commercial Spam', desc: 'Commercial dealer pretending to be a student' },
    { value: 'inappropriate', label: 'Inappropriate or Offensive Content', desc: 'Contains offensive images, text, or harassment' },
    { value: 'other', label: 'Other Campus Safety Issue', desc: 'Any other safety or trust concern' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[90vh]"
        id="report-modal"
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-rose-50/50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-600 text-white flex items-center justify-center shadow-xs">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-black text-sm text-slate-900">Report Listing or User</h2>
              <p className="text-xs text-rose-800 font-medium">
                {itemTitle ? `Reporting "${itemTitle}"` : 'Help keep CampusMart safe'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="p-5 overflow-y-auto space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Select Reason for Report
              </label>
              <div className="space-y-2">
                {reportReasons.map((item) => (
                  <label
                    key={item.value}
                    className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                      reason === item.value
                        ? 'bg-rose-50/60 border-rose-400 ring-1 ring-rose-400'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="reportReason"
                      value={item.value}
                      checked={reason === item.value}
                      onChange={() => setReason(item.value)}
                      className="mt-0.5 text-rose-600 focus:ring-rose-500"
                    />
                    <div>
                      <div className="text-xs font-bold text-slate-900">{item.label}</div>
                      <div className="text-[11px] text-slate-500">{item.desc}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Additional Details (Optional)
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Explain what happened or why this should be reviewed..."
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>

            <div className="pt-1">
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-md shadow-rose-200 transition-colors"
              >
                Submit Report to Campus Moderators
              </button>
            </div>
          </form>
        ) : (
          <div className="p-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Report Received</h3>
            <p className="text-xs text-slate-600 max-w-sm mx-auto">
              Thank you. Our campus security and moderation team reviews reports within 24 hours.
            </p>
            <button
              onClick={onClose}
              className="mt-2 py-2 px-6 rounded-xl bg-slate-900 text-white text-xs font-semibold"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
