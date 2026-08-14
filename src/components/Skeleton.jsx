import React from 'react';

// Base Shimmer element
export const Shimmer = ({ className = "" }) => (
  <div className={`animate-pulse bg-gray-200 dark:bg-gray-700 rounded ${className}`}></div>
);

// Skeleton for a Product Card
export function SkeletonCard() {
  return (
    <div className="bg-bg-surface border border-border-main rounded-lg overflow-hidden shadow-sm flex flex-col h-full">
      {/* Image Placeholder */}
      <Shimmer className="h-48 w-full rounded-none border-b border-border-main" />
      
      {/* Content Placeholder */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Brand */}
        <Shimmer className="h-3 w-1/3 mb-2" />
        
        {/* Title (2 lines) */}
        <Shimmer className="h-5 w-full mb-1" />
        <Shimmer className="h-5 w-2/3 mb-3" />
        
        {/* Rating Placeholder */}
        <div className="flex space-x-1 mb-4">
          <Shimmer className="h-4 w-4 rounded-full" />
          <Shimmer className="h-4 w-4 rounded-full" />
          <Shimmer className="h-4 w-4 rounded-full" />
          <Shimmer className="h-4 w-4 rounded-full" />
          <Shimmer className="h-4 w-4 rounded-full" />
        </div>
        
        {/* Price & Button Row */}
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-border-main">
          <Shimmer className="h-6 w-20" />
          <Shimmer className="h-10 w-10 rounded-md" />
        </div>
      </div>
    </div>
  );
}

// Skeleton for a generic text block
export function SkeletonText({ lines = 3 }) {
  return (
    <div className="space-y-3">
      {[...Array(lines)].map((_, i) => (
        <Shimmer key={i} className={`h-4 ${i === lines - 1 ? 'w-2/3' : 'w-full'}`} />
      ))}
    </div>
  );
}
