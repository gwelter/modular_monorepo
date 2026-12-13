/**
 * Runs a command against the test database, so tests never touch development data:
 *
 *   bun --env-file=../../.env scripts/with-test-database.ts bun test tests/integration
 *
 * The test database sits next to the one in DATABASE_URL, with "_test" added to its name. It is
 * created if it does not exist.
 */
import { SQL } from "bun";

import { loadEnv } from "../src/config/env";

const command = process.argv.slice(2);
if (command.length === 0) throw new Error("Usage: with-test-database.ts <command> [...args]");

const { DATABASE_URL } = loadEnv();
const testUrl = new URL(DATABASE_URL);
testUrl.pathname += "_test";
const testDatabase = decodeURIComponent(testUrl.pathname.slice(1));

const sql = new SQL(DATABASE_URL, { max: 1 });
const [existing] = await sql`select 1 from pg_database where datname = ${testDatabase}`;
if (!existing) await sql.unsafe(`create database "${testDatabase.replaceAll('"', '""')}"`);
await sql.close();

const child = Bun.spawn(command, {
  env: { ...process.env, DATABASE_URL: testUrl.href },
  stdio: ["inherit", "inherit", "inherit"],
});
process.exit(await child.exited);
