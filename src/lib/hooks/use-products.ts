import { useCallback } from 'react';
import { useProductStore } from '@/lib/stores/product-store';
import { Product } from '@/types/product';

/**
 * Custom hook that provides product operations and state management
 * This hook integrates with the Zustand store and provides a clean API
 * for components to interact with product data
 */
export const useProducts = () => {
  const {
    products,
    loading,
    error,
    setProducts,
    setLoading,
    setError,
    addProduct,
    updateProduct,
    removeProduct,
    clearProducts,
    reset,
  } = useProductStore();

  // Fetch products from API and update store
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      // This will be implemented when we create the API layer
      const response = await fetch('/api/products');
      
      if (!response.ok) {
        throw new Error(`Failed to fetch products: ${response.statusText}`);
      }
      
      const data = await response.json();
      setProducts(data.products || data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch products';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [setProducts, setLoading, setError]);

  // Create a new product
  const createProduct = useCallback(async (productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData),
      });
      
      if (!response.ok) {
        throw new Error(`Failed to create product: ${response.statusText}`);
      }
      
      const newProduct = await response.json();
      addProduct(newProduct);
      return newProduct;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create product';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [addProduct, setLoading, setError]);

  // Update an existing product
  const updateProductById = useCallback(async (id: string, updates: Partial<Product>) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`/api/products/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });
      
      if (!response.ok) {
        throw new Error(`Failed to update product: ${response.statusText}`);
      }
      
      const updatedProduct = await response.json();
      updateProduct(id, updatedProduct);
      return updatedProduct;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update product';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [updateProduct, setLoading, setError]);

  // Delete a product
  const deleteProduct = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error(`Failed to delete product: ${response.statusText}`);
      }
      
      removeProduct(id);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete product';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [removeProduct, setLoading, setError]);

  return {
    // State
    products,
    loading,
    error,
    
    // Actions
    fetchProducts,
    createProduct,
    updateProduct: updateProductById,
    deleteProduct,
    clearProducts,
    reset,
    
    // Direct store actions for local state management
    setProducts,
    addProduct,
    updateProductLocal: updateProduct,
    removeProductLocal: removeProduct,
  };
};