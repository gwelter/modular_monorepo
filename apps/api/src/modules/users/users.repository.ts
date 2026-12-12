import type { PaginationQuery } from "@repo/contracts";
import { desc, eq, lt } from "drizzle-orm";

import { users, type NewUserRow, type UserRow } from "../../db/schema";
import type { Database } from "../../db/types";

export interface UsersRepository {
  /** Newest first. */
  findMany(query: PaginationQuery): Promise<UserRow[]>;
  findById(id: string): Promise<UserRow | undefined>;
  /** Resolves to undefined when the email is already taken. */
  create(data: Pick<NewUserRow, "name" | "email">): Promise<UserRow | undefined>;
}

export function createUsersRepository(db: Database): UsersRepository {
  return {
    findMany: ({ cursor, limit }) =>
      db
        .select()
        .from(users)
        .where(cursor ? lt(users.id, cursor) : undefined)
        .orderBy(desc(users.id))
        .limit(limit),

    findById: async (id) => {
      const [user] = await db.select().from(users).where(eq(users.id, id)).limit(1);
      return user;
    },

    create: async (data) => {
      const [user] = await db
        .insert(users)
        .values(data)
        .onConflictDoNothing({ target: users.email })
        .returning();
      return user;
    },
  };
}
