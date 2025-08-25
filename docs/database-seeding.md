# Database Seeding

This document explains how to use the database seeding functionality for the Nike Product Catalog.

## Overview

The seeding system provides sample Nike product data to populate the database for development and testing purposes. It includes 10 realistic Nike products with proper names, prices, descriptions, and image URLs.

## Available Scripts

### Test Seed Data (No Database Required)
```bash
npm run db:seed:test
```
Validates the seed data structure without requiring a database connection.

### Seed Database
```bash
npm run db:seed
```
Adds sample Nike products to the database. Skips seeding if products already exist.

### Clear Database
```bash
npm run db:seed:clear
```
Removes all products from the database.

### Check Product Count
```bash
npm run db:seed:count
```
Shows the current number of products in the database.

### Reset Database
```bash
npm run db:seed:reset
```
Clears all products and re-seeds with fresh data.

## Prerequisites

Before running database seeding commands, ensure you have:

1. **Environment Variables**: Create a `.env` file with your database URL:
   ```
   DATABASE_URL="postgresql://username:password@host:port/database?sslmode=require"
   ```

2. **Database Schema**: Run migrations to create the products table:
   ```bash
   npm run db:migrate:run
   ```

## Sample Data

The seeding system includes 10 Nike products:

1. Nike Air Max 270 - $150.00
2. Nike Air Force 1 '07 - $110.00
3. Nike Dunk Low - $100.00
4. Nike React Infinity Run Flyknit 3 - $160.00
5. Nike Blazer Mid '77 Vintage - $100.00
6. Nike Air Jordan 1 Low - $90.00
7. Nike Air Max 90 - $120.00
8. Nike Pegasus 40 - $130.00
9. Nike SB Dunk Low Pro - $95.00
10. Nike Air Max Plus - $170.00

Each product includes:
- Unique ID (auto-generated)
- Product name
- Price (decimal format)
- Detailed description
- High-quality image URL from Nike's CDN
- Created/updated timestamps

## Usage in Development

1. **Initial Setup**: After setting up your database, run the seed command to populate it with sample data:
   ```bash
   npm run db:seed
   ```

2. **Testing**: Use the test command to validate seed data without database access:
   ```bash
   npm run db:seed:test
   ```

3. **Reset During Development**: If you need fresh data during development:
   ```bash
   npm run db:seed:reset
   ```

## File Structure

```
src/lib/db/
├── seed.ts          # Main seeding functions
├── seed-data.ts     # Sample product data
└── schema.ts        # Database schema

scripts/
├── seed.ts          # CLI seeding script
└── test-seed.ts     # Data validation script
```

## Error Handling

The seeding system includes comprehensive error handling:

- **Connection Errors**: Tests database connection before attempting operations
- **Duplicate Prevention**: Checks for existing products before seeding
- **Validation**: Ensures all required fields are present and properly formatted
- **Graceful Failures**: Provides clear error messages and exits gracefully

## Integration with Application

The seeding functions are exported from `src/lib/db/index.ts` and can be used programmatically:

```typescript
import { seedProducts, clearProducts, getProductCount } from '@/lib/db';

// Seed products
await seedProducts();

// Get count
const count = await getProductCount();

// Clear products
await clearProducts();
```