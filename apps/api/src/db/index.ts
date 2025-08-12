import Database from 'better-sqlite3-multiple-ciphers';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { logger } from '../utils/logger.js';
import * as fs from 'fs';
import * as path from 'path';

const DB_PATH = process.env.DB_PATH || './data/app.db';
const DB_KEY_PATH = process.env.DB_KEY_PATH || '/run/secrets/db_key';

// Ensure data directory exists
const dataDir = path.dirname(DB_PATH);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize database
const sqlite = new Database(DB_PATH);

// Read encryption key if available
let dbKey: string | undefined;
try {
  if (fs.existsSync(DB_KEY_PATH)) {
    dbKey = fs.readFileSync(DB_KEY_PATH, 'utf-8').trim();
  } else if (process.env.DB_KEY) {
    dbKey = process.env.DB_KEY;
  }
} catch (error) {
  logger.warn('No database encryption key found, running without encryption');
}

// Configure database
if (dbKey) {
  sqlite.pragma(`key = '${dbKey}'`);
  logger.info('Database encryption enabled');
}

// Enable WAL mode for better concurrency
sqlite.pragma('journal_mode = WAL');

// Other recommended pragmas
sqlite.pragma('busy_timeout = 5000');
sqlite.pragma('synchronous = NORMAL');
sqlite.pragma('cache_size = -64000'); // 64MB cache
sqlite.pragma('foreign_keys = ON');
sqlite.pragma('temp_store = MEMORY');

export const db = drizzle(sqlite);
export { sqlite };