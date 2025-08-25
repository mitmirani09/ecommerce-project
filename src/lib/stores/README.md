# Zustand Store Documentation

This directory contains Zustand stores for managing application state.

## Product Store

The product store (`product-store.ts`) manages the state of Nike products in the application.

### Store Structure

```typescript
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
```

### Usage Examples

#### Direct Store Usage

```typescript
import { useProductStore, useProducts, useProductsLoading } from '@/lib/stores/product-store';

function MyComponent() {
  const products = useProducts();
  const loading = useProductsLoading();
  const { setProducts, addProduct } = useProductStore();
  
  // Use the state and actions...
}
```

#### Using the Custom Hook (Recommended)

```typescript
import { useProducts } from '@/lib/hooks/use-products';

function MyComponent() {
  const {
    products,
    loading,
    error,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct
  } = useProducts();
  
  // Use the hook methods...
}
```

### Available Selectors

- `useProducts()` - Get all products
- `useProductsLoading()` - Get loading state
- `useProductsError()` - Get error state
- `useProductById(id)` - Get a specific product by ID
- `useFilteredProducts(searchTerm, minPrice, maxPrice)` - Get filtered products

### Store Actions

#### State Management
- `setProducts(products)` - Set the entire products array
- `setLoading(loading)` - Set loading state
- `setError(error)` - Set error state

#### Product Management
- `addProduct(product)` - Add a single product to the store
- `updateProduct(id, updates)` - Update an existing product
- `removeProduct(id)` - Remove a product from the store
- `clearProducts()` - Clear all products
- `reset()` - Reset store to initial state

### Integration with API

The custom hook (`use-products.ts`) provides methods that integrate with API endpoints:

- `fetchProducts()` - Fetch products from `/api/products`
- `createProduct(data)` - Create a new product via POST `/api/products`
- `updateProduct(id, updates)` - Update a product via PATCH `/api/products/:id`
- `deleteProduct(id)` - Delete a product via DELETE `/api/products/:id`

These methods automatically update the Zustand store with the API responses and handle loading/error states.

### Best Practices

1. **Use the custom hook** (`useProducts`) for components that need to interact with APIs
2. **Use direct selectors** (`useProducts()`, `useProductsLoading()`) for components that only need to read state
3. **Handle loading and error states** in your components
4. **Use TypeScript** for type safety with all store operations
5. **Keep store actions pure** - side effects should be handled in the custom hooks

### Requirements Fulfilled

This implementation satisfies the following requirements:

- **5.1**: Zustand provides centralized state management for the application
- **5.2**: Components can access shared state through Zustand stores and selectors
- **5.3**: State management remains performant and maintainable as the application scales