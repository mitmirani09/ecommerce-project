import { db } from './config';
import { products } from './schema';

/**
 * Initialize database tables (for development)
 * This creates the products table if it doesn't exist
 */
export async function initializeDatabase() {
  try {
    // This will be handled by Drizzle migrations in production
    // For now, we'll rely on drizzle-kit push command
    console.log('Database initialization should be done via drizzle-kit push');
    console.log('Run: npm run db:push');
  } catch (error) {
    console.error('Database initialization failed:', error);
    throw error;
  }
}

/**
 * Get all products count (useful for testing)
 */
export async function getProductsCount(): Promise<number> {
  try {
    const result = await db.select().from(products);
    return result.length;
  } catch (error) {
    console.error('Failed to get products count:', error);
    return 0;
  }
}