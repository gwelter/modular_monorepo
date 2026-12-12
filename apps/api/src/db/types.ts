import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";

import type * as schema from "./schema";

/**
 * Any Postgres connection or transaction. Repositories depend on this instead of the Bun driver,
 * which also keeps Bun's global types out of the declarations shared with the clients.
 */
export type Database = PgDatabase<PgQueryResultHKT, typeof schema>;
