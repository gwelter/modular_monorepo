import { expect, test } from "bun:test";

import { loadEnv } from "../../src/config/env";

test("applies defaults and splits CORS origins", () => {
  const env = loadEnv({
    DATABASE_URL: "postgres://localhost/app",
    CORS_ORIGINS: "http://a.test, http://b.test",
  });

  expect(env).toMatchObject({ PORT: 3000, CORS_ORIGINS: ["http://a.test", "http://b.test"] });
});

test("names the variable that is missing", () => {
  expect(() => loadEnv({})).toThrow("DATABASE_URL");
});
