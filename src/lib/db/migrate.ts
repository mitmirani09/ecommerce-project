import { migrate } from 'drizzle-orm/neon-http/migrator';
import { db } from './config';

/**
 * Run database migrations
 * This function applies all pending migrations to the database
 */
export async function runMigrations() {
  try {
    console.log('Running migrations...');
    await migrate(db, { migrationsFolder: './drizzle' });
    console.log('Migrations completed successfully!');
  } catch (error) {
    console.error('Migration failed:', error);
    throw error;
  }
}

/**
 * Migration runner script
 * Can be called directly or imported
 */
if (require.main === module) {
  runMigrations()
    .then(() => {
      console.log('Migration process completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Migration process failed:', error);
      process.exit(1);
    });
}