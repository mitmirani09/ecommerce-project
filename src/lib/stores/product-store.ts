import { create } from 'zustand';
import { Product } from '@/types/product';

interface ProductStore {
  // State
  products: Product[];
  loading: boolean;
  error: string | null;
  
  // Actions
  setProducts: (products: Product[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  addProduct: (product: Product) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  removeProduct: (id: string) => void;
  clearProducts: () => void;
  reset: () => void;
}

const initialState = {
  products: [],
  loading: false,
  error: null,
};

export const useProductStore = create<ProductStore>((set) => ({
  ...initialState,
  
  // Set all products
  setProducts: (products: Product[]) => 
    set({ products, error: null }),
  
  // Set loading state
  setLoading: (loading: boolean) => 
    set({ loading }),
  
  // Set error state
  setError: (error: string | null) => 
    set({ error, loading: false }),
  
  // Add a single product
  addProduct: (product: Product) => 
    set((state) => ({ 
      products: [...state.products, product],
      error: null 
    })),
  
  // Update an existing product
  updateProduct: (id: string, updates: Partial<Product>) => 
    set((state) => ({
      products: state.products.map((product) =>
        product.id === id ? { ...product, ...updates } : product
      ),
      error: null
    })),
  
  // Remove a product
  removeProduct: (id: string) => 
    set((state) => ({
      products: state.products.filter((product) => product.id !== id),
      error: null
    })),
  
  // Clear all products
  clearProducts: () => 
    set({ products: [] }),
  
  // Reset store to initial state
  reset: () => 
    set(initialState),
}));

// Selector hooks for specific state slices
export const useProducts = () => useProductStore((state) => state.products);
export const useProductsLoading = () => useProductStore((state) => state.loading);
export const useProductsError = () => useProductStore((state) => state.error);

// Selector for getting a specific product by ID
export const useProductById = (id: string) => 
  useProductStore((state) => state.products.find((product) => product.id === id));

// Selector for filtered products
export const useFilteredProducts = (searchTerm?: string, minPrice?: number, maxPrice?: number) =>
  useProductStore((state) => {
    let filtered = state.products;
    
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(term) ||
        product.description?.toLowerCase().includes(term)
      );
    }
    
    if (minPrice !== undefined) {
      filtered = filtered.filter((product) => 
        parseFloat(product.price) >= minPrice
      );
    }
    
    if (maxPrice !== undefined) {
      filtered = filtered.filter((product) => 
        parseFloat(product.price) <= maxPrice
      );
    }
    
    return filtered;
  });