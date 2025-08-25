import { db } from './config';
import { products } from './schema';
import { sampleNikeProducts } from './seed-data';

/**
 * Seed the database with sample Nike products
 * @returns Promise<void>
 */
export async function seedProducts(): Promise<void> {
  try {
    console.log('🌱 Starting database seeding...');
    
    // Check if products already exist
    const existingProducts = await db.select().from(products).limit(1);
    
    if (existingProducts.length > 0) {
      console.log('⚠️  Products already exist in database. Skipping seed.');
      return;
    }

    // Insert sample products
    console.log(`📦 Inserting ${sampleNikeProducts.length} Nike products...`);
    
    const insertedProducts = await db
      .insert(products)
      .values(sampleNikeProducts)
      .returning();

    console.log(`✅ Successfully seeded ${insertedProducts.length} products!`);
    
    // Log the inserted products for verification
    insertedProducts.forEach((product, index) => {
      console.log(`   ${index + 1}. ${product.name} - $${product.price}`);
    });
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}

/**
 * Clear all products from the database (useful for testing)
 * @returns Promise<void>
 */
export async function clearProducts(): Promise<void> {
  try {
    console.log('🗑️  Clearing all products from database...');
    
    const deletedProducts = await db.delete(products).returning();
    
    console.log(`✅ Successfully deleted ${deletedProducts.length} products!`);
  } catch (error) {
    console.error('❌ Error clearing products:', error);
    throw error;
  }
}

/**
 * Get count of products in database
 * @returns Promise<number>
 */
export async function getProductCount(): Promise<number> {
  try {
    const result = await db.select().from(products);
    return result.length;
  } catch (error) {
    console.error('❌ Error getting product count:', error);
    return 0;
  }
}