#!/usr/bin/env tsx

/**
 * Database seeding script
 * Run with: npm run db:seed or tsx scripts/seed.ts
 */

import { config } from 'dotenv';
import { seedProducts, clearProducts, getProductCount } from '../src/lib/db/seed';
import { testConnection } from '../src/lib/db/connection';

// Load environment variables
config();

async function main() {
  const args = process.argv.slice(2);
  const command = args[0] || 'seed';

  console.log('🚀 Nike Product Catalog - Database Seeding Script');
  console.log('================================================');

  // Test database connection first
  console.log('🔌 Testing database connection...');
  const isConnected = await testConnection();
  
  if (!isConnected) {
    console.error('❌ Database connection failed. Please check your DATABASE_URL environment variable.');
    process.exit(1);
  }
  
  console.log('✅ Database connection successful!');

  try {
    switch (command) {
      case 'seed':
        await seedProducts();
        break;
        
      case 'clear':
        await clearProducts();
        break;
        
      case 'count':
        const count = await getProductCount();
        console.log(`📊 Current product count: ${count}`);
        break;
        
      case 'reset':
        await clearProducts();
        await seedProducts();
        break;
        
      default:
        console.log('Available commands:');
        console.log('  seed  - Add sample Nike products to database');
        console.log('  clear - Remove all products from database');
        console.log('  count - Show current product count');
        console.log('  reset - Clear and re-seed database');
        break;
    }
  } catch (error) {
    console.error('❌ Script failed:', error);
    process.exit(1);
  }

  console.log('🎉 Script completed successfully!');
}

// Run the script
main().catch((error) => {
  console.error('💥 Unexpected error:', error);
  process.exit(1);
});