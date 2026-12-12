import type { CreateUserInput, Page, PaginationQuery, User } from "@repo/contracts";

import type { UserRow } from "../../db/schema";
import { conflict, notFound } from "../../lib/errors";
import type { UsersRepository } from "./users.repository";

export interface UsersService {
  list(query: PaginationQuery): Promise<Page<User>>;
  get(id: string): Promise<User>;
  create(input: CreateUserInput): Promise<User>;
}

const toUser = (row: UserRow): User => ({
  id: row.id,
  name: row.name,
  email: row.email,
  createdAt: row.createdAt.toISOString(),
});

export function createUsersService(repository: UsersRepository): UsersService {
  return {
    list: async ({ cursor, limit }) => {
      // One extra row tells us whether there is a next page.
      const rows = await repository.findMany({ cursor, limit: limit + 1 });
      const items = rows.slice(0, limit).map(toUser);
      const hasMore = rows.length > limit;

      return { items, nextCursor: hasMore ? (items.at(-1)?.id ?? null) : null };
    },

    get: async (id) => {
      const row = await repository.findById(id);
      if (!row) throw notFound("User not found");
      return toUser(row);
    },

    create: async (input) => {
      const row = await repository.create(input);
      if (!row) throw conflict("Email is already in use");
      return toUser(row);
    },
  };
}
