import { getDb } from './server/db.ts';
import { sql } from 'drizzle-orm';

async function migrate() {
  const db = await getDb();
  if (!db) {
    console.error('Database not available');
    process.exit(1);
  }

  try {
    // Create the table if it doesn't exist
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS \`termsAndConditions\` (
        \`id\` int AUTO_INCREMENT NOT NULL,
        \`content\` text NOT NULL,
        \`updatedAt\` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
        \`updatedBy\` int,
        CONSTRAINT \`termsAndConditions_id\` PRIMARY KEY(\`id\`)
      )
    `);
    console.log('✓ termsAndConditions table created/verified');
  } catch (error) {
    console.error('Migration error:', error.message);
    process.exit(1);
  }
}

migrate();
