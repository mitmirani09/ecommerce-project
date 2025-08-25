# Product Service

The Product Service provides a data access layer for product operations using Drizzle ORM. It implements the service layer pattern to abstract database operations and provide a clean API for product-related functionality.

## Features

- **Type-safe database operations** using Drizzle ORM and TypeScript
- **Error handling** with proper error messages and logging
- **Filtering and sorting** support for product queries
- **Pagination** support for large datasets
- **Convenience functions** for common operations
- **Static methods** for easy usage without instantiation

## Usage

### Import the service

```typescript
import { ProductService } from '@/lib/services/product-service';
// or use convenience functions
import { getAllProducts, getProductById } from '@/lib/services';
```

### Basic Operations

#### Get all products
```typescript
// Using ProductService class
const response = await ProductService.getAllProducts();
console.log(response.products); // Product[]
console.log(response.total);    // number
console.log(response.page);     // number

// Using convenience function
const products = await getAllProducts();
```

#### Get product by ID
```typescript
// Using ProductService class
const response = await ProductService.getProductById('product-id');
console.log(response.product); // Product | null

// Using convenience function
const product = await getProductById('product-id');
```

#### Search products by name
```typescript
const products = await ProductService.getProductsByName('Nike Air');
```

#### Get products by price range
```typescript
const products = await ProductService.getProductsByPriceRange(50, 150);
```

### Advanced Queries

#### Filtering, sorting, and pagination
```typescript
const response = await ProductService.getAllProducts({
  filters: {
    searchTerm: 'Air Max',
    minPrice: 80,
    maxPrice: 200
  },
  sortBy: 'price',
  sortOrder: 'asc',
  limit: 10,
  offset: 0
});
```

#### Get product count
```typescript
const count = await ProductService.getProductCount();
```

#### Check if products exist
```typescript
const hasProducts = await ProductService.hasProducts();
```

## API Reference

### ProductService Class

#### Static Methods

- `getAllProducts(query?: ProductQuery): Promise<ProductsResponse>`
- `getProductById(id: string): Promise<ProductResponse>`
- `getProductsByName(name: string): Promise<Product[]>`
- `getProductsByPriceRange(minPrice: number, maxPrice: number): Promise<Product[]>`
- `getProductCount(): Promise<number>`
- `hasProducts(): Promise<boolean>`

### Convenience Functions

- `getAllProducts(): Promise<Product[]>`
- `getProductById(id: string): Promise<Product | null>`
- `searchProducts(searchTerm: string): Promise<Product[]>`
- `getProductsInPriceRange(minPrice: number, maxPrice: number): Promise<Product[]>`
- `getProductCount(): Promise<number>`
- `hasProducts(): Promise<boolean>`

## Types

### ProductQuery
```typescript
interface ProductQuery {
  filters?: ProductFilters;
  sortBy?: ProductSortField;
  sortOrder?: ProductSortOrder;
  limit?: number;
  offset?: number;
}
```

### ProductFilters
```typescript
interface ProductFilters {
  minPrice?: number;
  maxPrice?: number;
  searchTerm?: string;
}
```

### ProductsResponse
```typescript
interface ProductsResponse {
  products: Product[];
  total: number;
  page: number;
  limit: number;
}
```

## Error Handling

All methods include proper error handling:

- Database connection errors are caught and logged
- Meaningful error messages are thrown
- Console logging for debugging in development
- Graceful error propagation to calling code

## Requirements Satisfied

This implementation satisfies the following requirements:

- **Requirement 1.2**: Database queries to fetch product data
- **Requirement 3.4**: Database operations using Drizzle ORM

## Testing

Run the structure validation test:

```bash
npm run test:product-service
```

For integration testing with a real database:

1. Configure `DATABASE_URL` in your `.env` file
2. Run database migrations: `npm run db:migrate:run`
3. Seed the database: `npm run db:seed`
4. Test the service with real data

## Dependencies

- `drizzle-orm` - Database ORM
- `@neondatabase/serverless` - Neon PostgreSQL client
- Database schema from `@/lib/db/schema`
- Product types from `@/types/product`