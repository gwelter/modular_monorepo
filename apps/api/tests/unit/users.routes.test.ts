import { beforeEach, describe, expect, test } from "bun:test";

import { createApp } from "../../src/app";
import type { UserRow } from "../../src/db/schema";
import { createLogger } from "../../src/lib/logger";
import type { UsersRepository } from "../../src/modules/users/users.repository";
import { createUsersService } from "../../src/modules/users/users.service";

function createInMemoryUsersRepository(): UsersRepository {
  const rows: UserRow[] = [];
  return {
    findMany: async ({ cursor, limit }) =>
      rows
        .filter((row) => !cursor || row.id < cursor)
        .toSorted((a, b) => b.id.localeCompare(a.id))
        .slice(0, limit),
    findById: async (id) => rows.find((row) => row.id === id),
    create: async (data) => {
      if (rows.some((row) => row.email === data.email)) return undefined;
      const now = new Date();
      const row = { ...data, id: Bun.randomUUIDv7(), createdAt: now, updatedAt: now };
      rows.push(row);
      return row;
    },
  };
}

let app: ReturnType<typeof createApp>;

beforeEach(() => {
  app = createApp({
    logger: createLogger("silent"),
    corsOrigins: ["http://localhost:5173"],
    pingDatabase: async () => {},
    usersService: createUsersService(createInMemoryUsersRepository()),
  });
});

const createUser = (body: unknown) =>
  app.request("/v1/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });

describe("POST /v1/users", () => {
  test("creates a user that can then be fetched", async () => {
    const created = await createUser({ name: "Ada", email: "Ada@Example.com" });
    expect(created.status).toBe(201);
    const user = (await created.json()) as { id: string };
    expect(user).toMatchObject({ name: "Ada", email: "ada@example.com" });

    const fetched = await app.request(`/v1/users/${user.id}`);
    expect(fetched.status).toBe(200);
    expect(await fetched.json()).toEqual(user);
  });

  test("returns the failing fields when the body is invalid", async () => {
    const response = await createUser({ name: "", email: "nope" });

    expect(response.status).toBe(422);
    expect(await response.json()).toMatchObject({
      error: { code: "VALIDATION_ERROR", issues: [{ path: "name" }, { path: "email" }] },
    });
  });

  test("returns 400 for malformed JSON", async () => {
    const response = await createUser("{");

    expect(response.status).toBe(400);
    expect(await response.json()).toMatchObject({ error: { code: "BAD_REQUEST" } });
  });

  test("returns 409 when the email is taken", async () => {
    await createUser({ name: "Ada", email: "ada@example.com" });
    const response = await createUser({ name: "Other", email: "ADA@example.com" });

    expect(response.status).toBe(409);
    expect(await response.json()).toMatchObject({ error: { code: "CONFLICT" } });
  });
});

describe("GET /v1/users", () => {
  test("pages through users, newest first", async () => {
    for (const name of ["a", "b", "c"]) await createUser({ name, email: `${name}@example.com` });
    type Body = { items: { name: string }[]; nextCursor: string | null };

    const first = (await (await app.request("/v1/users?limit=2")).json()) as Body;
    expect(first.items.map((user) => user.name)).toEqual(["c", "b"]);

    const second = (await (
      await app.request(`/v1/users?limit=2&cursor=${first.nextCursor}`)
    ).json()) as Body;
    expect(second.items.map((user) => user.name)).toEqual(["a"]);
    expect(second.nextCursor).toBeNull();
  });
});

test("unknown users and routes return the shared error body", async () => {
  for (const path of [`/v1/users/${Bun.randomUUIDv7()}`, "/nope"]) {
    const response = await app.request(path);
    expect(response.status).toBe(404);
    expect(await response.json()).toMatchObject({
      error: { code: "NOT_FOUND", requestId: response.headers.get("X-Request-Id") },
    });
  }
});
