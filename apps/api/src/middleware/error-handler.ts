import type { ApiErrorBody, ErrorCode } from "@repo/contracts";
import type { Context, ErrorHandler, NotFoundHandler } from "hono";
import { HTTPException } from "hono/http-exception";
import type { ContentfulStatusCode } from "hono/utils/http-status";

import type { AppEnv } from "../lib/app-env";
import { AppError, ValidationError } from "../lib/errors";

function respond(
  c: Context<AppEnv>,
  status: ContentfulStatusCode,
  error: { code: ErrorCode; message: string; issues?: ApiErrorBody["error"]["issues"] },
) {
  const body: ApiErrorBody = { error: { ...error, requestId: c.get("requestId") } };
  return c.json(body, status);
}

export const errorHandler: ErrorHandler<AppEnv> = (error, c) => {
  if (error instanceof ValidationError) {
    const { status, code, message, issues } = error;
    return respond(c, status, { code, message, issues });
  }
  if (error instanceof AppError) {
    return respond(c, error.status, { code: error.code, message: error.message });
  }
  // Thrown by Hono itself, e.g. for a malformed JSON body.
  if (error instanceof HTTPException && error.status < 500) {
    return respond(c, error.status, { code: "BAD_REQUEST", message: error.message });
  }

  c.get("logger").error({ err: error }, "unhandled error");
  return respond(c, 500, { code: "INTERNAL_ERROR", message: "Something went wrong" });
};

export const notFoundHandler: NotFoundHandler<AppEnv> = (c) =>
  respond(c, 404, { code: "NOT_FOUND", message: `No route for ${c.req.method} ${c.req.path}` });
