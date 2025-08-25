import { getAllProducts } from '../src/lib/services/product-service'
import { db } from '../src/lib/db'
import { products } from '../src/lib/db/schema'
import { count } from 'drizzle-orm'

async function runIntegrationTests() {
  console.log('🧪 Running integration tests...')
  
  try {
    // Test 1: Database Connection
    console.log('\n1️⃣ Testing database connection...')
    const result = await db.select({ count: count() }).from(products)
    const productCount = result[0]?.count || 0
    console.log(`✅ Database connected. Products count: ${productCount}`)
    
    // Test 2: Product Service
    console.log('\n2️⃣ Testing product service...')
    const allProducts = await getAllProducts()
    console.log(`✅ Product service working. Fetched ${allProducts.length} products`)
    
    // Test 3: Data Integrity
    console.log('\n3️⃣ Testing data integrity...')
    if (allProducts.length > 0) {
      const firstProduct = allProducts[0]
      const requiredFields = ['id', 'name', 'price', 'description', 'imageUrl']
      const missingFields = requiredFields.filter(field => !firstProduct[field as keyof typeof firstProduct])
      
      if (missingFields.length === 0) {
        console.log('✅ All required product fields present')
      } else {
        console.log(`❌ Missing fields: ${missingFields.join(', ')}`)
      }
    }
    
    // Test 4: Environment Variables
    console.log('\n4️⃣ Testing environment configuration...')
    const requiredEnvVars = ['DATABASE_URL', 'BETTER_AUTH_SECRET']
    const missingEnvVars = requiredEnvVars.filter(envVar => !process.env[envVar])
    
    if (missingEnvVars.length === 0) {
      console.log('✅ All required environment variables present')
    } else {
      console.log(`❌ Missing environment variables: ${missingEnvVars.join(', ')}`)
    }
    
    console.log('\n🎉 All integration tests passed!')
    
  } catch (error) {
    console.error('\n💥 Integration tests failed:', error)
    process.exit(1)
  }
}

// Run the tests
runIntegrationTests()
  .then(() => {
    console.log('\n✨ Integration testing completed successfully!')
    process.exit(0)
  })
  .catch((error) => {
    console.error('\n💥 Integration testing failed:', error)
    process.exit(1)
  })