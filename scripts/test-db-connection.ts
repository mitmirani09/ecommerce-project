import { db } from '../src/lib/db'
import { products } from '../src/lib/db/schema'
import { count } from 'drizzle-orm'

async function testDatabaseConnection() {
  console.log('🔍 Testing database connection...')
  
  try {
    // Test basic connection
    console.log('📡 Connecting to database...')
    
    // Test simple query
    const result = await db.select({ count: count() }).from(products)
    const productCount = result[0]?.count || 0
    
    console.log('✅ Database connection successful!')
    console.log(`📊 Products in database: ${productCount}`)
    
    // Test product fetching
    console.log('🔍 Testing product fetching...')
    const allProducts = await db.select().from(products).limit(5)
    
    console.log(`📦 Fetched ${allProducts.length} products (showing first 5):`)
    allProducts.forEach((product, index) => {
      console.log(`  ${index + 1}. ${product.name} - $${product.price}`)
    })
    
    console.log('✅ All database tests passed!')
    
  } catch (error) {
    console.error('❌ Database connection failed:', error)
    process.exit(1)
  }
}

// Run the test
testDatabaseConnection()
  .then(() => {
    console.log('🎉 Database testing completed successfully!')
    process.exit(0)
  })
  .catch((error) => {
    console.error('💥 Database testing failed:', error)
    process.exit(1)
  })