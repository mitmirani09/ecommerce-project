import { db } from '@/lib/db';
import { products } from '@/lib/db/schema';
import { eq, desc, asc, like, and, gte, lte, count } from 'drizzle-orm';
import type { 
  Product, 
  ProductQuery, 
  ProductFilters, 
  ProductsResponse,
  ProductResponse,
  ProductSortField,
  ProductSortOrder 
} from '@/types/product';

/**
 * Product Service
 * Provides data access functions for product operations using Drizzle ORM
 */
export class ProductService {
  /**
   * Get all products with optional filtering, sorting, and pagination
   */
  static async getAllProducts(query?: ProductQuery): Promise<ProductsResponse> {
    try {
      const {
        filters,
        sortBy = 'createdAt',
        sortOrder = 'desc',
        limit = 50,
        offset = 0
      } = query || {};

      // Build where conditions
      const whereConditions = this.buildWhereConditions(filters);

      // Build order by clause
      const orderBy = this.buildOrderBy(sortBy, sortOrder);

      // Execute query with conditions
      const productResults = await db
        .select()
        .from(products)
        .where(whereConditions)
        .orderBy(orderBy)
        .limit(limit)
        .offset(offset);

      // Get total count for pagination
      const totalResult = await db
        .select({ count: count() })
        .from(products)
        .where(whereConditions);

      const total = totalResult[0]?.count || 0;
      const page = Math.floor(offset / limit) + 1;

      return {
        products: productResults,
        total,
        page,
        limit
      };
    } catch (error) {
      console.error('Error fetching products:', error);
      throw new Error('Failed to fetch products from database');
    }
  }

  /**
   * Get a single product by ID
   */
  static async getProductById(id: string): Promise<ProductResponse> {
    try {
      const result = await db
        .select()
        .from(products)
        .where(eq(products.id, id))
        .limit(1);

      return {
        product: result[0] || null
      };
    } catch (error) {
      console.error('Error fetching product by ID:', error);
      throw new Error(`Failed to fetch product with ID: ${id}`);
    }
  }

  /**
   * Get products by name (partial match)
   */
  static async getProductsByName(name: string): Promise<Product[]> {
    try {
      const result = await db
        .select()
        .from(products)
        .where(like(products.name, `%${name}%`))
        .orderBy(asc(products.name));

      return result;
    } catch (error) {
      console.error('Error searching products by name:', error);
      throw new Error(`Failed to search products by name: ${name}`);
    }
  }

  /**
   * Get products within a price range
   */
  static async getProductsByPriceRange(minPrice: number, maxPrice: number): Promise<Product[]> {
    try {
      const result = await db
        .select()
        .from(products)
        .where(
          and(
            gte(products.price, minPrice.toString()),
            lte(products.price, maxPrice.toString())
          )
        )
        .orderBy(asc(products.price));

      return result;
    } catch (error) {
      console.error('Error fetching products by price range:', error);
      throw new Error(`Failed to fetch products in price range: ${minPrice} - ${maxPrice}`);
    }
  }

  /**
   * Get total count of products
   */
  static async getProductCount(): Promise<number> {
    try {
      const result = await db
        .select({ count: count() })
        .from(products);

      return result[0]?.count || 0;
    } catch (error) {
      console.error('Error getting product count:', error);
      throw new Error('Failed to get product count');
    }
  }

  /**
   * Check if products exist in the database
   */
  static async hasProducts(): Promise<boolean> {
    try {
      const count = await this.getProductCount();
      return count > 0;
    } catch (error) {
      console.error('Error checking if products exist:', error);
      return false;
    }
  }

  /**
   * Build where conditions based on filters
   */
  private static buildWhereConditions(filters?: ProductFilters) {
    if (!filters) return undefined;

    const conditions = [];

    if (filters.searchTerm) {
      conditions.push(like(products.name, `%${filters.searchTerm}%`));
    }

    if (filters.minPrice !== undefined) {
      conditions.push(gte(products.price, filters.minPrice.toString()));
    }

    if (filters.maxPrice !== undefined) {
      conditions.push(lte(products.price, filters.maxPrice.toString()));
    }

    return conditions.length > 0 ? and(...conditions) : undefined;
  }

  /**
   * Build order by clause based on sort field and order
   */
  private static buildOrderBy(sortBy: ProductSortField, sortOrder: ProductSortOrder) {
    const column = products[sortBy];
    return sortOrder === 'asc' ? asc(column) : desc(column);
  }
}

/**
 * Convenience functions for common operations
 */

/**
 * Get all products (simple version without pagination)
 */
export async function getAllProducts(): Promise<Product[]> {
  const response = await ProductService.getAllProducts();
  return response.products;
}

/**
 * Get product by ID (simple version)
 */
export async function getProductById(id: string): Promise<Product | null> {
  const response = await ProductService.getProductById(id);
  return response.product;
}

/**
 * Search products by name
 */
export async function searchProducts(searchTerm: string): Promise<Product[]> {
  return ProductService.getProductsByName(searchTerm);
}

/**
 * Get products in price range
 */
export async function getProductsInPriceRange(minPrice: number, maxPrice: number): Promise<Product[]> {
  return ProductService.getProductsByPriceRange(minPrice, maxPrice);
}

/**
 * Get product count
 */
export async function getProductCount(): Promise<number> {
  return ProductService.getProductCount();
}

/**
 * Check if any products exist
 */
export async function hasProducts(): Promise<boolean> {
  return ProductService.hasProducts();
}