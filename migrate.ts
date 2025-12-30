import path from "path";
import { fileURLToPath } from "url";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";

import { db } from "./drizzle";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const migrationsFolder = path.resolve(__dirname, "./drizzle");

try {
  migrate(db, { migrationsFolder });
  console.log("Applied migrations from", migrationsFolder);
} catch (err) {
  console.error("Migration error:", err);
  throw err;
}
