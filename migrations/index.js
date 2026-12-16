import db from "../db.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const migrate = async () => {
  const migrations = [
    "users-ddl.sql",
    "articles-ddl.sql",
    "tags-ddl.sql",
    "articles-tags-ddl.sql",
  ];

  try {
    for (const file of migrations) {
      const sql = fs.readFileSync(path.resolve(__dirname, file), "utf-8");

      await db.query(sql);

      console.log(`${file} migrated successfully!`);
    }

    console.log("All migrations completed successfully!");
  } catch (err) {
    console.error("Migration Error:", err);
    process.exitCode = 1;
  } finally {
    await db.end();
  }
};

migrate();
