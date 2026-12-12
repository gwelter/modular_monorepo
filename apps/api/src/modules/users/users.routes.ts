import { createUserSchema, idParamSchema, paginationQuerySchema } from "@repo/contracts";
import { Hono } from "hono";

import type { AppEnv } from "../../lib/app-env";
import { validate } from "../../middleware/validate";
import type { UsersService } from "./users.service";

// Keep the calls chained: Hono RPC infers the client types from the returned value.
export function createUsersRoutes(service: UsersService) {
  return new Hono<AppEnv>()
    .get("/", validate("query", paginationQuerySchema), async (c) =>
      c.json(await service.list(c.req.valid("query")), 200),
    )
    .get("/:id", validate("param", idParamSchema), async (c) =>
      c.json(await service.get(c.req.valid("param").id), 200),
    )
    .post("/", validate("json", createUserSchema), async (c) =>
      c.json(await service.create(c.req.valid("json")), 201),
    );
}
