
import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('loginapp.db');

export function initDatabase() {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      nama TEXT NOT NULL,
      password TEXT NOT NULL,
      nomor_telepon TEXT NOT NULL
    );
  `);
}

export default db;
