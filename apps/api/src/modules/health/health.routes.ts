import { Hono } from "hono";

import type { AppEnv } from "../../lib/app-env";

export function createHealthRoutes(pingDatabase: () => Promise<void>) {
  return (
    new Hono<AppEnv>()
      // Liveness: the process is up. Must not depend on the database.
      .get("/", (c) => c.json({ status: "ok" as const }))
      // Readiness: safe to receive traffic.
      .get("/ready", async (c) => {
        try {
          await pingDatabase();
          return c.json({ status: "ok" as const });
        } catch (error) {
          c.get("logger").warn({ err: error }, "readiness check failed");
          return c.json({ status: "unavailable" as const }, 503);
        }
      })
  );
}
