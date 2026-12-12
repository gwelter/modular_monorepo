import type { RequestIdVariables } from "hono/request-id";

import type { Logger } from "./logger";

/** Hono context variables available in every handler. */
export interface AppEnv {
  Variables: RequestIdVariables & { logger: Logger };
}
