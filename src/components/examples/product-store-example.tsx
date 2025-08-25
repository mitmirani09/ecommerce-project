'use client';

import { useEffect } from 'react';
import { useProducts, useProductsLoading, useProductsError } from '@/lib/stores/product-store';
import { useProducts as useProductsHook } from '@/lib/hooks/use-products';

/**
 * Example component demonstrating how to use the Zustand product store
 * This component shows both direct store usage and the custom hook usage
 */
export function ProductStoreExample() {
  // Direct store usage
  const products = useProducts();
  const loading = useProductsLoading();
  const error = useProductsError();
  
  // Custom hook usage (recommended approach)
  const {
    products: hookProducts,
    loading: hookLoading,
    error: hookError,
    fetchProducts,
    setProducts,
  } = useProductsHook();

  // Example of setting products directly (for demonstration)
  useEffect(() => {
    // Simulate loading some products
    const sampleProducts = [
      {
        id: '1',
        name: 'Nike Air Max 90',
        price: '120.00',
        description: 'Classic Nike Air Max with visible air cushioning',
        imageUrl: 'https://example.com/nike-air-max-90.jpg',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '2',
        name: 'Nike React Infinity Run',
        price: '160.00',
        description: 'Responsive running shoe with React foam',
        imageUrl: 'https://example.com/nike-react-infinity.jpg',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
    
    setProducts(sampleProducts);
  }, [setProducts]);

  if (loading || hookLoading) {
    return <div className="p-4">Loading products...</div>;
  }

  if (error || hookError) {
    return <div className="p-4 text-red-600">Error: {error || hookError}</div>;
  }

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Product Store Example</h2>
      
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Direct Store Usage ({products.length} products)</h3>
        <div className="grid gap-2">
          {products.map((product) => (
            <div key={product.id} className="p-2 border rounded">
              <h4 className="font-medium">{product.name}</h4>
              <p className="text-sm text-gray-600">${product.price}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-2">Hook Usage ({hookProducts.length} products)</h3>
        <button
          onClick={fetchProducts}
          className="mb-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Fetch Products (will fail until API is implemented)
        </button>
        <div className="grid gap-2">
          {hookProducts.map((product) => (
            <div key={product.id} className="p-2 border rounded">
              <h4 className="font-medium">{product.name}</h4>
              <p className="text-sm text-gray-600">${product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}