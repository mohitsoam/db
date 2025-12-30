import "dotenv/config";
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import * as schema from "../schema";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Resolve database path relative to the root directory (parent of server/)
const databaseURL = process.env.DATABASE_URL || join(__dirname, "..", "db.db");

const sqlite = new Database(databaseURL);
sqlite.pragma("journal_mode = WAL");
sqlite.pragma("synchronous = NORMAL");
sqlite.pragma("cache_size = -65536");
sqlite.pragma("foreign_keys = ON");
sqlite.pragma("temp_store = MEMORY");

export const db = drizzle(sqlite, { schema });
export type DB = typeof db;

