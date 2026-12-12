import { afterAll, expect, test } from "bun:test";

import { loadEnv } from "../../src/config/env";
import { createDatabase } from "../../src/db";
import {
  createUsersRepository,
  type UsersRepository,
} from "../../src/modules/users/users.repository";

const database = createDatabase(loadEnv().DATABASE_URL);
afterAll(() => database.close());

class Rollback extends Error {}

/** Runs against the real database, then rolls back so the tests leave nothing behind. */
async function withRepository(run: (repository: UsersRepository) => Promise<void>) {
  await database.db
    .transaction(async (tx) => {
      await run(createUsersRepository(tx));
      throw new Rollback();
    })
    .catch((error: unknown) => {
      if (!(error instanceof Rollback)) throw error;
    });
}

const uniqueEmail = () => `${Bun.randomUUIDv7()}@example.com`;

test("creates and reads back a user", () =>
  withRepository(async (repository) => {
    const email = uniqueEmail();
    const created = await repository.create({ name: "Ada", email });

    expect(created).toMatchObject({ name: "Ada", email });
    expect(created?.createdAt).toBeInstanceOf(Date);
    expect(await repository.findById(created!.id)).toEqual(created);
  }));

test("returns undefined when the email is taken", () =>
  withRepository(async (repository) => {
    const email = uniqueEmail();
    await repository.create({ name: "Ada", email });

    expect(await repository.create({ name: "Other", email })).toBeUndefined();
  }));

test("pages newest first from a cursor", () =>
  withRepository(async (repository) => {
    const older = await repository.create({ name: "Older", email: uniqueEmail() });
    const newer = await repository.create({ name: "Newer", email: uniqueEmail() });

    expect((await repository.findMany({ limit: 2 })).map((user) => user.id)).toEqual([
      newer!.id,
      older!.id,
    ]);
    const [next] = await repository.findMany({ cursor: newer!.id, limit: 1 });
    expect(next?.id).toBe(older!.id);
  }));
