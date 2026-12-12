import { expect, test } from "bun:test";

import { createApp, type AppDependencies } from "../../src/app";
import { createLogger } from "../../src/lib/logger";

const appWithPing = (pingDatabase: AppDependencies["pingDatabase"]) =>
  createApp({
    logger: createLogger("silent"),
    corsOrigins: [],
    pingDatabase,
    usersService: {} as AppDependencies["usersService"],
  });

test("stays live but not ready when the database is down", async () => {
  const app = appWithPing(() => Promise.reject(new Error("down")));

  expect((await app.request("/health")).status).toBe(200);
  expect((await app.request("/health/ready")).status).toBe(503);
});

test("is ready when the database answers", async () => {
  expect((await appWithPing(async () => {}).request("/health/ready")).status).toBe(200);
});
