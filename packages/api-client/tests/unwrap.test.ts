import { expect, test } from "bun:test";

import type { ClientResponse } from "hono/client";

import { ApiError, unwrap } from "../src";

const respond = (body: string, status: number) =>
  Promise.resolve(new Response(body, { status }) as unknown as ClientResponse<{ id: number }>);

test("returns the body of a successful response", async () => {
  expect(await unwrap(respond('{"id":1}', 200))).toEqual({ id: 1 });
});

test("throws the API error body", async () => {
  const body = JSON.stringify({ error: { code: "CONFLICT", message: "Taken", requestId: "r1" } });

  const error = await unwrap(respond(body, 409)).catch((e: unknown) => e);

  expect(error).toBeInstanceOf(ApiError);
  expect(error).toMatchObject({ status: 409, code: "CONFLICT", message: "Taken", requestId: "r1" });
});

test("still throws ApiError when a proxy answers with HTML", async () => {
  const error = await unwrap(respond("<html>", 502)).catch((e: unknown) => e);

  expect(error).toMatchObject({ status: 502, code: "UNKNOWN" });
});
