import { db } from './config';
import { sql } from './config';

/**
 * Test the database connection
 * @returns Promise<boolean> - true if connection is successful
 */
export async function testConnection(): Promise<boolean> {
    try {
        await sql`SELECT 1`;
        return true;
    } catch (error) {
        console.error('Database connection failed:', error);
        return false;
    }
}

/**
 * Check if the database is ready and tables exist
 * @returns Promise<boolean> - true if database is ready
 */
export async function isDatabaseReady(): Promise<boolean> {
    try {
        // Check if products table exists
        const result = await sql`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_schema = 'public' 
        AND table_name = 'products'
      );
    `;
        return result[0]?.exists || false;
    } catch (error) {
        console.error('Database readiness check failed:', error);
        return false;
    }
}

/**
 * Get database connection info (for debugging)
 */
export async function getConnectionInfo() {
    try {
        const result = await sql`SELECT version()`;
        return result[0];
    } catch (error) {
        console.error('Failed to get connection info:', error);
        return null;
    }
}

// Export the database instance for use in other modules
export { db };