'use client';

import React from 'react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import { useMarketplace } from '@/lib/store';

export default function ToastContainer() {
  const { toast, dismissToast } = useMarketplace();

  if (!toast) return null;

  const getIcon = () => {
    switch (toast.type) {
      case 'success':
        return <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />;
      default:
        return <Info className="w-4 h-4 text-indigo-600 shrink-0" />;
    }
  };

  const getBg = () => {
    switch (toast.type) {
      case 'success':
        return 'bg-emerald-50 border-emerald-200 text-emerald-950';
      case 'error':
        return 'bg-rose-50 border-rose-200 text-rose-950';
      case 'warning':
        return 'bg-amber-50 border-amber-200 text-amber-950';
      default:
        return 'bg-indigo-50 border-indigo-200 text-indigo-950';
    }
  };

  return (
    <div className="fixed top-20 right-4 z-50 max-w-sm w-full animate-in slide-in-from-top-4 fade-in duration-200">
      <div className={`p-3.5 rounded-2xl border shadow-xl flex items-center justify-between gap-3 ${getBg()}`}>
        <div className="flex items-center gap-2.5">
          {getIcon()}
          <span className="text-xs font-semibold leading-snug">{toast.message}</span>
        </div>
        <button
          onClick={dismissToast}
          className="p-1 rounded-lg hover:bg-black/5 text-slate-500 transition-colors"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
