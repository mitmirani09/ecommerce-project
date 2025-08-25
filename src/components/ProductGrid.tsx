'use client';

import { Product } from '@/types/product';
import { ProductCard } from './ProductCard';

/**
 * Props interface for the ProductGrid component
 */
export interface ProductGridProps {
  /** Array of products to display in the grid */
  products: Product[];
  /** Loading state indicator */
  loading?: boolean;
  /** Optional callback when user wants to add product to cart */
  onAddToCart?: (productId: string) => void;
  /** Optional className for additional styling */
  className?: string;
}

/**
 * ProductGrid component renders a collection of ProductCard components
 * in a responsive grid layout with loading and empty state handling
 */
export function ProductGrid({ 
  products, 
  loading = false, 
  onAddToCart, 
  className = '' 
}: ProductGridProps) {
  // Loading state
  if (loading) {
    return (
      <div className={`w-full ${className}`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {/* Loading skeleton cards */}
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={`skeleton-${index}`}
              className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse"
            >
              {/* Skeleton image */}
              <div className="aspect-square w-full bg-gray-200" />
              
              {/* Skeleton content */}
              <div className="p-4">
                {/* Skeleton title */}
                <div className="h-6 bg-gray-200 rounded mb-2" />
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-3" />
                
                {/* Skeleton price */}
                <div className="h-6 bg-gray-200 rounded w-1/3 mb-3" />
                
                {/* Skeleton description */}
                <div className="h-4 bg-gray-200 rounded mb-2" />
                <div className="h-4 bg-gray-200 rounded w-2/3 mb-4" />
                
                {/* Skeleton button */}
                <div className="h-10 bg-gray-200 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Empty state
  if (!products || products.length === 0) {
    return (
      <div className={`w-full ${className}`}>
        <div className="flex flex-col items-center justify-center py-16 px-4">
          {/* Empty state icon */}
          <div className="w-24 h-24 mb-6 text-gray-300">
            <svg
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M9 9h.01M15 9h.01M9 15h.01M15 15h.01"
              />
            </svg>
          </div>
          
          {/* Empty state text */}
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No products found
          </h3>
          <p className="text-gray-600 text-center max-w-md">
            We couldn&apos;t find any products to display. Please check back later or try refreshing the page.
          </p>
        </div>
      </div>
    );
  }

  // Products grid
  return (
    <div className={`w-full ${className}`}>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  );
}