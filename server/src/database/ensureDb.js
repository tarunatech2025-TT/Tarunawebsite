import 'dotenv/config';
import pg from 'pg';

const { Client } = pg;

export async function ensureDatabase() {
  const rawUrl = process.env.DATABASE_URL;
  const isLocalDb = rawUrl.includes('localhost') || rawUrl.includes('127.0.0.1');
  if (!isLocalDb) {
    console.log('Remote database configured; skipping local CREATE DATABASE check.');
    return;
  }

  const dbUrl = new URL(rawUrl);
  const dbName = dbUrl.pathname.replace(/^\//, '');
  dbUrl.pathname = '/postgres';

  const client = new Client({ connectionString: dbUrl.toString() });
  await client.connect();
  const res = await client.query('SELECT 1 FROM pg_database WHERE datname = $1', [dbName]);
  if (res.rowCount === 0) {
    await client.query(`CREATE DATABASE "${dbName}"`);
    console.log(`Created database ${dbName}`);
  } else {
    console.log(`Database ${dbName} already exists`);
  }
  await client.end();
}

if (process.argv[1]?.endsWith('ensureDb.js')) {
  ensureDatabase().catch((err) => {
    console.error('Database init error:', err.message);
    process.exit(1);
  });
}
