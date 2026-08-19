'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Armchair, 
  Laptop, 
  BookOpen, 
  Bike, 
  BedDouble, 
  Shirt, 
  Gamepad2, 
  Sparkles,
  Layers
} from 'lucide-react';
import { Category } from '@/lib/types';

interface CategoryCardProps {
  category: Category;
  isActive?: boolean;
  onClick?: () => void;
}

export const getCategoryIcon = (iconName: string, className = 'w-5 h-5') => {
  switch (iconName) {
    case 'Armchair':
      return <Armchair className={className} />;
    case 'Laptop':
      return <Laptop className={className} />;
    case 'BookOpen':
      return <BookOpen className={className} />;
    case 'Bike':
      return <Bike className={className} />;
    case 'BedDouble':
      return <BedDouble className={className} />;
    case 'Shirt':
      return <Shirt className={className} />;
    case 'Gamepad2':
      return <Gamepad2 className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    default:
      return <Layers className={className} />;
  }
};

export default function CategoryCard({ category, isActive = false, onClick }: CategoryCardProps) {
  if (onClick) {
    return (
      <button
        onClick={onClick}
        type="button"
        className={`flex items-center gap-2 px-3.5 py-2.5 rounded-2xl border text-xs font-bold whitespace-nowrap transition-all duration-150 cursor-pointer shadow-xs ${
          isActive
            ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm shadow-indigo-200 ring-2 ring-indigo-500/20'
            : 'bg-white text-slate-700 border-slate-200/90 hover:border-indigo-200 hover:bg-slate-50'
        }`}
      >
        <span className={isActive ? 'text-white' : 'text-indigo-600'}>
          {getCategoryIcon(category.icon, 'w-4 h-4')}
        </span>
        <span>{category.name}</span>
        {category.itemCount > 0 && (
          <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
            isActive ? 'bg-indigo-700/80 text-white' : 'bg-slate-100 text-slate-500'
          }`}>
            {category.itemCount}
          </span>
        )}
      </button>
    );
  }

  return (
    <Link
      href={`/marketplace?category=${category.slug}`}
      className="group relative p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-indigo-300 hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
      id={`category-card-${category.slug}`}
    >
      <div className="flex items-center justify-between">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center border ${category.color} group-hover:scale-110 transition-transform`}>
          {getCategoryIcon(category.icon, 'w-6 h-6')}
        </div>
        <span className="text-xs font-bold text-slate-400 group-hover:text-indigo-600 transition-colors">
          {category.itemCount} items
        </span>
      </div>

      <div className="mt-4">
        <h4 className="font-bold text-sm text-slate-900 group-hover:text-indigo-600 transition-colors">
          {category.name}
        </h4>
        <p className="text-xs text-slate-500 mt-1 line-clamp-1">
          {category.description}
        </p>
      </div>
    </Link>
  );
}
