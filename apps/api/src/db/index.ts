import { SQL } from "bun";
import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/bun-sql";

import * as schema from "./schema";

export function createDatabase(url: string) {
  const client = new SQL(url, { max: 10 });
  const db = drizzle({ client, schema, casing: "snake_case" });

  return {
    db,
    ping: async () => {
      await db.execute(sql`select 1`);
    },
    close: () => client.close({ timeout: 5 }),
  };
}
