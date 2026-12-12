import { createMiddleware } from "hono/factory";

import type { AppEnv } from "../lib/app-env";
import type { Logger } from "../lib/logger";

/** Exposes a logger bound to the request id and logs one line per request. */
export function requestLogger(logger: Logger) {
  return createMiddleware<AppEnv>(async (c, next) => {
    const startedAt = performance.now();
    const requestLog = logger.child({ requestId: c.get("requestId") });
    c.set("logger", requestLog);

    await next();

    requestLog.info(
      {
        method: c.req.method,
        path: c.req.path,
        status: c.res.status,
        durationMs: Math.round(performance.now() - startedAt),
      },
      "request completed",
    );
  });
}
