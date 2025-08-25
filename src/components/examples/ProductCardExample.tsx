'use client';

import { ProductCard } from '@/components/ProductCard';
import { Product } from '@/types/product';

/**
 * Example component demonstrating the ProductCard component
 * Shows different product card variations and states
 */
export function ProductCardExample() {
  // Sample product data for demonstration
  const sampleProducts: Product[] = [
    {
      id: '1',
      name: 'Nike Air Max 90',
      price: '120.00',
      description: 'Classic Nike Air Max with visible air cushioning technology. Perfect for everyday wear with retro styling and modern comfort.',
      imageUrl: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/99486859-0ff3-46b4-949b-2d16af2ad421/custom-nike-dunk-high-by-you-shoes.png',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '2',
      name: 'Nike React Infinity Run Flyknit 3',
      price: '160.00',
      description: 'Responsive running shoe with React foam technology for maximum energy return and comfort during long runs.',
      imageUrl: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/e777c881-5b62-4250-92a6-362967f54cca/air-force-1-07-shoes-WrLlWX.png',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '3',
      name: 'Nike Dunk Low',
      price: '100.00',
      description: 'Iconic basketball shoe with a low-profile design. Features premium leather upper and classic Nike styling.',
      imageUrl: null, // Test case without image
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  const handleAddToCart = (productId: string) => {
    console.log(`Added product ${productId} to cart`);
    // In a real app, this would trigger cart state updates
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">ProductCard Component Examples</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sampleProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">ProductCard without Add to Cart</h2>
        <div className="max-w-sm">
          <ProductCard
            product={sampleProducts[0]}
            // No onAddToCart prop - button won't show
          />
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">ProductCard with Custom Styling</h2>
        <div className="max-w-sm">
          <ProductCard
            product={sampleProducts[1]}
            onAddToCart={handleAddToCart}
            className="border-2 border-blue-500"
          />
        </div>
      </div>
    </div>
  );
}