// Export database configuration and connection
export { db, sql } from './config';

// Export database schema and types
export { products } from './schema';
export type { Product, NewProduct } from './schema';

// Export connection utilities
export { 
  testConnection, 
  isDatabaseReady, 
  getConnectionInfo 
} from './connection';

// Export database utilities
export { 
  initializeDatabase, 
  getProductsCount 
} from './utils';

// Export seeding functions
export { 
  seedProducts, 
  clearProducts, 
  getProductCount 
} from './seed';