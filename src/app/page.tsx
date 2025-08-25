import { Suspense } from 'react';
import { ProductGrid } from '@/components/ProductGrid';
import { getAllProducts } from '@/lib/services/product-service';
import { ErrorBoundary } from '@/components/ErrorBoundary';

/**
 * Loading component for the product grid
 */
function ProductGridLoading() {
  return (
    <div className="w-full">
      <ProductGrid products={[]} loading={true} />
    </div>
  );
}

/**
 * Server component that fetches and displays products
 */
async function ProductCatalog() {
  try {
    const products = await getAllProducts();
    
    return (
      <div className="w-full">
        <ProductGrid products={products} />
      </div>
    );
  } catch (error) {
    console.error('Error fetching products:', error);
    throw new Error('Failed to load products. Please try again later.');
  }
}

/**
 * Homepage component - displays Nike product catalog
 */
export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Nike Product Catalog
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover the latest Nike products. From running shoes to athletic wear, 
            find everything you need to elevate your performance.
          </p>
        </header>

        <ErrorBoundary
          fallback={
            <div className="text-center py-16">
              <div className="text-red-500 mb-4">
                <svg
                  className="w-16 h-16 mx-auto mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Something went wrong
              </h2>
              <p className="text-gray-600 mb-4">
                We couldn&apos;t load the products. Please try refreshing the page.
              </p>
              <button
                onClick={() => window.location.reload()}
                className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition-colors"
              >
                Refresh Page
              </button>
            </div>
          }
        >
          <Suspense fallback={<ProductGridLoading />}>
            <ProductCatalog />
          </Suspense>
        </ErrorBoundary>
      </div>
    </main>
  );
}