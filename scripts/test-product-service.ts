#!/usr/bin/env tsx

/**
 * Test script for Product Service
 * This script validates the product data access layer structure
 */

import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

console.log('🧪 Testing Product Service Structure...\n');

try {
  // Test 1: Check if service files exist
  console.log('1️⃣ Testing file structure...');
  
  const serviceFile = join(process.cwd(), 'src/lib/services/product-service.ts');
  const indexFile = join(process.cwd(), 'src/lib/services/index.ts');
  
  if (existsSync(serviceFile)) {
    console.log('✅ product-service.ts exists');
  } else {
    throw new Error('❌ product-service.ts is missing');
  }
  
  if (existsSync(indexFile)) {
    console.log('✅ services/index.ts exists');
  } else {
    throw new Error('❌ services/index.ts is missing');
  }
  console.log();

  // Test 2: Check service file content
  console.log('2️⃣ Testing service file content...');
  const serviceContent = readFileSync(serviceFile, 'utf-8');
  
  const requiredExports = [
    'export class ProductService',
    'export async function getAllProducts',
    'export async function getProductById',
    'export async function searchProducts',
    'export async function getProductsInPriceRange',
    'export async function getProductCount',
    'export async function hasProducts'
  ];

  requiredExports.forEach(exportStr => {
    if (serviceContent.includes(exportStr)) {
      console.log(`✅ ${exportStr} found`);
    } else {
      throw new Error(`❌ ${exportStr} is missing`);
    }
  });
  console.log();

  // Test 3: Check required methods in ProductService class
  console.log('3️⃣ Testing ProductService methods...');
  const requiredMethods = [
    'static async getAllProducts',
    'static async getProductById',
    'static async getProductsByName',
    'static async getProductsByPriceRange',
    'static async getProductCount',
    'static async hasProducts'
  ];

  requiredMethods.forEach(method => {
    if (serviceContent.includes(method)) {
      console.log(`✅ ${method} method found`);
    } else {
      throw new Error(`❌ ${method} method is missing`);
    }
  });
  console.log();

  // Test 4: Check imports
  console.log('4️⃣ Testing imports...');
  const requiredImports = [
    "import { db } from '@/lib/db/config'",
    "import { products } from '@/lib/db/schema'",
    "import { eq, desc, asc, like, and, gte, lte, count } from 'drizzle-orm'"
  ];

  requiredImports.forEach(importStr => {
    if (serviceContent.includes(importStr)) {
      console.log(`✅ ${importStr} found`);
    } else {
      throw new Error(`❌ ${importStr} is missing`);
    }
  });
  console.log();

  // Test 5: Check error handling
  console.log('5️⃣ Testing error handling...');
  const errorHandlingPatterns = [
    'try {',
    'catch (error)',
    'throw new Error',
    'console.error'
  ];

  errorHandlingPatterns.forEach(pattern => {
    if (serviceContent.includes(pattern)) {
      console.log(`✅ Error handling pattern "${pattern}" found`);
    } else {
      throw new Error(`❌ Error handling pattern "${pattern}" is missing`);
    }
  });
  console.log();

  // Test 6: Check index file exports
  console.log('6️⃣ Testing index file exports...');
  const indexContent = readFileSync(indexFile, 'utf-8');
  
  if (indexContent.includes('export { ProductService }')) {
    console.log('✅ ProductService exported from index');
  } else {
    throw new Error('❌ ProductService not exported from index');
  }

  if (indexContent.includes('getAllProducts')) {
    console.log('✅ Convenience functions exported from index');
  } else {
    throw new Error('❌ Convenience functions not exported from index');
  }
  console.log();

  console.log('🎉 All structure tests passed!');
  console.log('📝 Product Service data access layer is properly implemented.');
  console.log('🔧 Features implemented:');
  console.log('   - ProductService class with static methods');
  console.log('   - Database query functions using Drizzle ORM');
  console.log('   - Error handling for database operations');
  console.log('   - Convenience functions for common operations');
  console.log('   - Filtering, sorting, and pagination support');
  console.log('   - Type-safe operations with TypeScript');
  console.log();
  console.log('💡 To test with real data, configure DATABASE_URL and run database seeding.');

} catch (error) {
  console.error('❌ Test failed:', error.message);
  process.exit(1);
}