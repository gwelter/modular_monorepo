import pino, { type Logger } from "pino";

export type { Logger };

/** Always writes JSON to stdout. The dev script pipes it through pino-pretty. */
export function createLogger(level: string): Logger {
  return pino({ level, redact: ["*.password", "*.authorization", "*.cookie"] });
}
