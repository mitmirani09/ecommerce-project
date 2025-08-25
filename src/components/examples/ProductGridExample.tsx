'use client';

import { useState } from 'react';
import { ProductGrid } from '../ProductGrid';
import { Product } from '@/types/product';

// Sample product data for demonstration
const sampleProducts: Product[] = [
  {
    id: '1',
    name: 'Nike Air Max 270',
    price: '150.00',
    description: 'The Nike Air Max 270 delivers visible cushioning under every step.',
    imageUrl: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/99486859-0ff3-46b4-949b-2d16af2ad421/custom-nike-air-max-90-shoes-by-you.png',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    name: 'Nike React Infinity Run',
    price: '160.00',
    description: 'A running shoe designed to help reduce injury and keep you on the run.',
    imageUrl: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/99486859-0ff3-46b4-949b-2d16af2ad421/custom-nike-air-max-90-shoes-by-you.png',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    name: 'Nike Blazer Mid 77',
    price: '100.00',
    description: 'Styled for the 70s. Loved in the 80s. Classic in the 90s. Ready for the future.',
    imageUrl: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/99486859-0ff3-46b4-949b-2d16af2ad421/custom-nike-air-max-90-shoes-by-you.png',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '4',
    name: 'Nike Dunk Low',
    price: '110.00',
    description: 'Created for the hardwood but taken to the streets, the basketball icon returns.',
    imageUrl: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/99486859-0ff3-46b4-949b-2d16af2ad421/custom-nike-air-max-90-shoes-by-you.png',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

/**
 * Example component demonstrating ProductGrid usage with different states
 */
export function ProductGridExample() {
  const [currentView, setCurrentView] = useState<'products' | 'loading' | 'empty'>('products');

  const handleAddToCart = (productId: string) => {
    console.log('Add to cart clicked for product:', productId);
    alert(`Added product ${productId} to cart!`);
  };

  const renderGrid = () => {
    switch (currentView) {
      case 'loading':
        return <ProductGrid products={[]} loading={true} onAddToCart={handleAddToCart} />;
      case 'empty':
        return <ProductGrid products={[]} loading={false} onAddToCart={handleAddToCart} />;
      case 'products':
      default:
        return <ProductGrid products={sampleProducts} loading={false} onAddToCart={handleAddToCart} />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">ProductGrid Example</h1>
        <p className="text-gray-600 mb-6">
          This example demonstrates the ProductGrid component with different states: products, loading, and empty.
        </p>
        
        {/* State toggle buttons */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setCurrentView('products')}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              currentView === 'products'
                ? 'bg-black text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Show Products
          </button>
          <button
            onClick={() => setCurrentView('loading')}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              currentView === 'loading'
                ? 'bg-black text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Show Loading
          </button>
          <button
            onClick={() => setCurrentView('empty')}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              currentView === 'empty'
                ? 'bg-black text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Show Empty
          </button>
        </div>
      </div>

      {/* ProductGrid demonstration */}
      {renderGrid()}
    </div>
  );
}