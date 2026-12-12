import { createApiClient } from "@repo/api-client";
import Constants from "expo-constants";

import { getAccessToken } from "./access-token";

const DEV_API_PORT = 3000;

function resolveApiUrl(): string {
  if (process.env.EXPO_PUBLIC_API_URL) return process.env.EXPO_PUBLIC_API_URL;

  // "localhost" on a phone is the phone. The Expo dev server runs on the same machine as the API.
  const devHost = Constants.expoConfig?.hostUri?.split(":")[0];
  if (__DEV__ && devHost) return `http://${devHost}:${DEV_API_PORT}`;

  throw new Error("EXPO_PUBLIC_API_URL is not set");
}

export const apiClient = createApiClient({ baseUrl: resolveApiUrl(), getAccessToken });
