import { apiErrorSchema, type ApiErrorBody } from "@repo/contracts";
import type { ClientResponse } from "hono/client";

export class ApiError extends Error {
  override readonly name = "ApiError";
  readonly status: number;
  readonly code: string;
  readonly requestId: string | undefined;
  readonly issues: NonNullable<ApiErrorBody["error"]["issues"]>;

  constructor(status: number, error: ApiErrorBody["error"]) {
    super(error.message);
    this.status = status;
    this.code = error.code;
    this.requestId = error.requestId;
    this.issues = error.issues ?? [];
  }
}

/** Resolves to the typed JSON body, or throws ApiError when the response is not 2xx. */
export async function unwrap<T>(request: Promise<ClientResponse<T>>): Promise<T> {
  const response = await request;
  if (response.ok) return (await response.json()) as T;

  // Proxies and load balancers answer with HTML, so the body may not be ours.
  const body = apiErrorSchema.safeParse(await response.json().catch(() => null));
  throw new ApiError(
    response.status,
    body.data?.error ?? {
      code: "UNKNOWN",
      message: `Request failed with status ${response.status}`,
    },
  );
}
