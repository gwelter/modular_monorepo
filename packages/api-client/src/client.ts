import type { AppType } from "@repo/api/app-type";
import { hc } from "hono/client";

export interface ApiClientOptions {
  baseUrl: string;
  /** Called before every request. Return null when signed out. */
  getAccessToken?: () => Promise<string | null>;
}

export function createApiClient({ baseUrl, getAccessToken }: ApiClientOptions) {
  return hc<AppType>(baseUrl, {
    headers: async (): Promise<Record<string, string>> => {
      const token = await getAccessToken?.();
      return token ? { Authorization: `Bearer ${token}` } : {};
    },
  });
}

export type ApiClient = ReturnType<typeof createApiClient>;
