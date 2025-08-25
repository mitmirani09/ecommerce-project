import { Product, NewProduct } from '@/lib/db/schema';

// Re-export the base types from schema
export type { Product, NewProduct };

// Additional utility types for the Product model
export type ProductId = Product['id'];

export type ProductWithoutTimestamps = Omit<Product, 'createdAt' | 'updatedAt'>;

export type ProductUpdate = Partial<Omit<Product, 'id' | 'createdAt' | 'updatedAt'>>;

export type ProductCreateInput = Omit<NewProduct, 'id' | 'createdAt' | 'updatedAt'>;

// Product display types for UI components
export type ProductCardData = Pick<Product, 'id' | 'name' | 'price' | 'imageUrl'>;

export type ProductListItem = Pick<Product, 'id' | 'name' | 'price' | 'imageUrl' | 'description'>;

// Product filtering and sorting types
export type ProductSortField = 'name' | 'price' | 'createdAt';
export type ProductSortOrder = 'asc' | 'desc';

export interface ProductFilters {
  minPrice?: number;
  maxPrice?: number;
  searchTerm?: string;
}

export interface ProductQuery {
  filters?: ProductFilters;
  sortBy?: ProductSortField;
  sortOrder?: ProductSortOrder;
  limit?: number;
  offset?: number;
}

// API response types
export interface ProductsResponse {
  products: Product[];
  total: number;
  page: number;
  limit: number;
}

export interface ProductResponse {
  product: Product | null;
}