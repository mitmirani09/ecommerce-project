#!/usr/bin/env tsx

/**
 * Test script to validate seeding functionality without database connection
 * This script tests the data structure and logic without requiring DATABASE_URL
 */

import { sampleNikeProducts } from '../src/lib/db/seed-data';

function validateProductData() {
  console.log('🧪 Testing Nike Product Seed Data');
  console.log('================================');
  
  console.log(`📦 Total products: ${sampleNikeProducts.length}`);
  
  // Validate each product has required fields
  let validProducts = 0;
  let errors: string[] = [];
  
  sampleNikeProducts.forEach((product, index) => {
    const productNum = index + 1;
    
    // Check required fields
    if (!product.name || product.name.trim() === '') {
      errors.push(`Product ${productNum}: Missing or empty name`);
    }
    
    if (!product.price || product.price === '0.00') {
      errors.push(`Product ${productNum}: Missing or invalid price`);
    }
    
    if (!product.description || product.description.trim() === '') {
      errors.push(`Product ${productNum}: Missing or empty description`);
    }
    
    if (!product.imageUrl || !product.imageUrl.startsWith('http')) {
      errors.push(`Product ${productNum}: Missing or invalid image URL`);
    }
    
    // Check price format (should be decimal string)
    if (product.price && !/^\d+\.\d{2}$/.test(product.price)) {
      errors.push(`Product ${productNum}: Price should be in format "XXX.XX"`);
    }
    
    if (errors.length === 0) {
      validProducts++;
    }
    
    console.log(`   ${productNum}. ${product.name} - $${product.price}`);
  });
  
  console.log('\n📊 Validation Results:');
  console.log(`✅ Valid products: ${validProducts}/${sampleNikeProducts.length}`);
  
  if (errors.length > 0) {
    console.log(`❌ Errors found: ${errors.length}`);
    errors.forEach(error => console.log(`   - ${error}`));
    return false;
  } else {
    console.log('🎉 All products are valid!');
    return true;
  }
}

// Run the validation
const isValid = validateProductData();
process.exit(isValid ? 0 : 1);