import * as fs from 'fs'
import * as path from 'path'

async function verifySetup() {
  console.log('🔍 Verifying application setup...')
  
  const checks = [
    {
      name: 'Environment file exists',
      check: () => fs.existsSync('.env'),
    },
    {
      name: 'Package.json has required dependencies',
      check: () => {
        const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'))
        const requiredDeps = ['next', 'react', 'drizzle-orm', 'better-auth', 'zustand']
        return requiredDeps.every(dep => pkg.dependencies[dep])
      },
    },
    {
      name: 'TypeScript configuration exists',
      check: () => fs.existsSync('tsconfig.json'),
    },
    {
      name: 'TailwindCSS configuration exists',
      check: () => fs.existsSync('tailwind.config.ts'),
    },
    {
      name: 'Jest configuration exists',
      check: () => fs.existsSync('jest.config.js'),
    },
    {
      name: 'Product components exist',
      check: () => {
        return fs.existsSync('src/components/ProductCard.tsx') && 
               fs.existsSync('src/components/ProductGrid.tsx')
      },
    },
    {
      name: 'Database schema exists',
      check: () => fs.existsSync('src/lib/db/schema.ts'),
    },
    {
      name: 'Product service exists',
      check: () => fs.existsSync('src/lib/services/product-service.ts'),
    },
    {
      name: 'Zustand store exists',
      check: () => fs.existsSync('src/lib/stores/product-store.ts'),
    },
    {
      name: 'Test files exist',
      check: () => {
        return fs.existsSync('src/components/__tests__/ProductCard.test.tsx') &&
               fs.existsSync('src/components/__tests__/ProductGrid.test.tsx') &&
               fs.existsSync('src/lib/stores/__tests__/product-store.test.ts')
      },
    },
  ]

  let allPassed = true
  
  for (const check of checks) {
    try {
      const passed = check.check()
      console.log(`${passed ? '✅' : '❌'} ${check.name}`)
      if (!passed) allPassed = false
    } catch (error) {
      console.log(`❌ ${check.name} - Error: ${error}`)
      allPassed = false
    }
  }
  
  console.log('\n📊 Environment Variables Check:')
  const envVars = ['DATABASE_URL', 'BETTER_AUTH_SECRET', 'BETTER_AUTH_URL']
  
  if (fs.existsSync('.env')) {
    const envContent = fs.readFileSync('.env', 'utf8')
    envVars.forEach(envVar => {
      const hasVar = envContent.includes(`${envVar}=`)
      console.log(`${hasVar ? '✅' : '❌'} ${envVar} configured`)
    })
  }
  
  console.log('\n🧪 Test Scripts Available:')
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'))
  const testScripts = Object.keys(pkg.scripts).filter(script => script.includes('test'))
  testScripts.forEach(script => {
    console.log(`✅ npm run ${script}`)
  })
  
  if (allPassed) {
    console.log('\n🎉 All setup checks passed! The application is properly configured.')
  } else {
    console.log('\n⚠️  Some setup checks failed. Please review the issues above.')
  }
  
  return allPassed
}

verifySetup()
  .then((success) => {
    process.exit(success ? 0 : 1)
  })
  .catch((error) => {
    console.error('💥 Setup verification failed:', error)
    process.exit(1)
  })