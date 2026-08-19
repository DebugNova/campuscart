'use client';

import React from 'react';
import Link from 'next/link';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  href?: string;
}

export default function Logo({
  className = '',
  size = 'md',
  showSubtitle = false,
  href = '/'
}: LogoProps) {
  const iconSizeClasses = {
    sm: 'w-7 h-7 rounded-lg',
    md: 'w-9 h-9 rounded-xl',
    lg: 'w-11 h-11 rounded-2xl'
  };

  const textSizeClasses = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl'
  };

  const Content = (
    <div className={`inline-flex items-center gap-2.5 group cursor-pointer select-none ${className}`}>
      {/* Dynamic Geometric Brand Icon */}
      <div className={`relative ${iconSizeClasses[size]} bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 flex items-center justify-center shadow-md shadow-indigo-500/25 ring-1 ring-white/30 group-hover:scale-105 group-hover:shadow-indigo-500/40 transition-all duration-200 shrink-0`}>
        {/* Modern Monogram SVG */}
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-5/7 h-5/7 text-white drop-shadow-xs"
        >
          {/* Stylized geometric C with forward arrow / exchange loop */}
          <path
            d="M23 10.5C21.2 7.8 18 6 14.5 6C9.25 6 5 10.25 5 15.5C5 20.75 9.25 25 14.5 25C18 25 21.2 23.2 23 20.5"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M17 12L23 10.5L21.5 16.5"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Inner spark dot */}
          <circle cx="15" cy="15.5" r="2.2" fill="#38bdf8" />
        </svg>

        {/* Ambient top light */}
        <div className="absolute inset-0 rounded-inherit bg-gradient-to-t from-transparent via-transparent to-white/20 pointer-events-none" />
      </div>

      {/* Brand Text */}
      <div className="flex flex-col">
        <div className="flex items-center leading-none gap-0.5">
          <span className={`font-black tracking-tight text-slate-900 ${textSizeClasses[size]}`}>
            C<span className="text-indigo-600">Mart</span>
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 mb-1 ml-0.5" />
        </div>
        {showSubtitle && (
          <span className="text-[9px] font-bold tracking-widest text-slate-600 uppercase leading-none mt-0.5 group-hover:text-indigo-600 transition-colors">
            Campus Marketplace
          </span>
        )}
      </div>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex items-center">
        {Content}
      </Link>
    );
  }

  return Content;
}
