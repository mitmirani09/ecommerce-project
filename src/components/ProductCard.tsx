'use client';

import Image from 'next/image';
import { Product } from '@/types/product';

/**
 * Props interface for the ProductCard component
 */
export interface ProductCardProps {
  /** The product data to display */
  product: Product;
  /** Optional callback when user wants to add product to cart */
  onAddToCart?: (productId: string) => void;
  /** Optional className for additional styling */
  className?: string;
}

/**
 * ProductCard component displays individual product information
 * in a responsive card layout with TailwindCSS styling
 */
export function ProductCard({ product, onAddToCart, className = '' }: ProductCardProps) {
  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product.id);
    }
  };

  // Format price to display as currency
  const formattedPrice = `$${parseFloat(product.price).toFixed(2)}`;

  return (
    <div className={`bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 ${className}`}>
      {/* Product Image */}
      <div className="relative aspect-square w-full bg-gray-100">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            <svg
              className="w-16 h-16"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Product Information */}
      <div className="p-4">
        {/* Product Name */}
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {product.name}
        </h3>

        {/* Product Price */}
        <div className="text-xl font-bold text-gray-900 mb-3">
          {formattedPrice}
        </div>

        {/* Product Description */}
        {product.description && (
          <p className="text-sm text-gray-600 mb-4 line-clamp-3">
            {product.description}
          </p>
        )}

        {/* Add to Cart Button */}
        {onAddToCart && (
          <button
            onClick={handleAddToCart}
            className="w-full bg-black text-white py-2 px-4 rounded-md hover:bg-gray-800 transition-colors duration-200 font-medium"
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}