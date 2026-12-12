import { Hono } from "hono";
import { cors } from "hono/cors";
import { requestId } from "hono/request-id";
import { secureHeaders } from "hono/secure-headers";

import type { AppEnv } from "./lib/app-env";
import type { Logger } from "./lib/logger";
import { errorHandler, notFoundHandler } from "./middleware/error-handler";
import { requestLogger } from "./middleware/request-logger";
import { createHealthRoutes } from "./modules/health/health.routes";
import { createUsersRoutes } from "./modules/users/users.routes";
import type { UsersService } from "./modules/users/users.service";

export interface AppDependencies {
  logger: Logger;
  corsOrigins: string[];
  pingDatabase: () => Promise<void>;
  usersService: UsersService;
}

export function createApp({ logger, corsOrigins, pingDatabase, usersService }: AppDependencies) {
  const app = new Hono<AppEnv>();

  app.use(requestId());
  app.use(requestLogger(logger));
  app.use(secureHeaders());
  app.use(cors({ origin: corsOrigins }));
  app.onError(errorHandler);
  app.notFound(notFoundHandler);

  // Feature routes are versioned: released mobile builds keep calling the version they shipped with.
  return app
    .route("/health", createHealthRoutes(pingDatabase))
    .route("/v1/users", createUsersRoutes(usersService));
}

export type AppType = ReturnType<typeof createApp>;
