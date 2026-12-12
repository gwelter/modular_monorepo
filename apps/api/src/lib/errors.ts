import type { ErrorCode } from "@repo/contracts";
import type { ContentfulStatusCode } from "hono/utils/http-status";

/** Expected failures. Services throw these; the error handler turns them into responses. */
export class AppError extends Error {
  override readonly name = "AppError";
  readonly status: ContentfulStatusCode;
  readonly code: ErrorCode;

  constructor(status: ContentfulStatusCode, code: ErrorCode, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export const notFound = (message: string) => new AppError(404, "NOT_FOUND", message);
export const conflict = (message: string) => new AppError(409, "CONFLICT", message);

export class ValidationError extends AppError {
  readonly issues: { path: string; message: string }[];

  constructor(issues: readonly { path: PropertyKey[]; message: string }[]) {
    super(422, "VALIDATION_ERROR", "Request validation failed");
    this.issues = issues.map(({ path, message }) => ({
      path: path.map(String).join("."),
      message,
    }));
  }
}
