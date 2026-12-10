import 'dotenv/config';
import { pool } from './db.js';

async function resetDatabase() {
  await pool.query('DROP SCHEMA public CASCADE; CREATE SCHEMA public;');
  await pool.end();
  console.log('Database schema reset cleanly (public schema recreated)');
}

resetDatabase().catch((err) => {
  console.error('Database reset error:', err.message);
  process.exit(1);
});
