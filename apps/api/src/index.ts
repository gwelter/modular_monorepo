import { createApp } from "./app";
import { loadEnv } from "./config/env";
import { createDatabase } from "./db";
import { createLogger } from "./lib/logger";
import { createUsersRepository } from "./modules/users/users.repository";
import { createUsersService } from "./modules/users/users.service";

const env = loadEnv();
const logger = createLogger(env.LOG_LEVEL);
const database = createDatabase(env.DATABASE_URL);

const app = createApp({
  logger,
  corsOrigins: env.CORS_ORIGINS,
  pingDatabase: database.ping,
  usersService: createUsersService(createUsersRepository(database.db)),
});

const server = Bun.serve({ port: env.PORT, fetch: app.fetch });
logger.info({ port: server.port }, "api listening");

async function shutdown(signal: string) {
  logger.info({ signal }, "shutting down");
  await server.stop();
  await database.close();
  process.exit(0);
}

process.once("SIGTERM", shutdown);
process.once("SIGINT", shutdown);
