import Database from 'better-sqlite3';
import { join } from 'path';
import { chmodSync, existsSync } from 'fs';

let dbInstance: Database.Database | null = null;

export function getDb() {
  if (dbInstance) {
    return dbInstance;
  }

  const dbPath = join(process.cwd(), 'wall.db');
  const dbExists = existsSync(dbPath);

  // Initialize better-sqlite3 database
  const db = new Database(dbPath, { verbose: console.log });

  // Enable WAL mode for better concurrency and performance
  db.pragma('journal_mode = WAL');

  // If the database was just created, set correct permissions (owner read/write)
  if (!dbExists) {
    try {
      // 0o600: Owner read/write only, secure for database files
      chmodSync(dbPath, 0o600);
    } catch (err) {
      console.warn('Could not set permissions on wall.db file:', err);
    }
  }

  // Create table if it doesn't exist
  db.exec(`
    CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      sender_name TEXT NOT NULL,
      message TEXT NOT NULL,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  dbInstance = db;
  return dbInstance;
}
