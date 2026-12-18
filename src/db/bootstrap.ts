import { createClient } from "@libsql/client";
import { SCHEMA_SQL, SEED_SQL } from "./bootstrap-data";

/**
 * Makes a fresh database usable without running any command:
 * creates every table that is missing, then adds the starter (draft) courses once if there are no courses yet.
 * Safe to run on every server start: all statements are "IF NOT EXISTS" / "INSERT OR IGNORE".
 */
export async function bootstrapDatabase() {
  const url = process.env.DATABASE_URL ?? "file:./data/app.db";
  const client = createClient({ url, authToken: process.env.DATABASE_AUTH_TOKEN });
  try {
    await client.executeMultiple(SCHEMA_SQL);
    const result = await client.execute("select count(*) as n from courses");
    if (Number(result.rows[0]?.n ?? 0) === 0) {
      await client.executeMultiple(SEED_SQL);
      console.log("[bootstrap] Empty database prepared with starter draft courses.");
    }
  } catch (error) {
    console.error("[bootstrap] Could not prepare the database:", error);
  } finally {
    client.close();
  }
}
