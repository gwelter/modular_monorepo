import * as SecureStore from "expo-secure-store";

const KEY = "access-token";

/** Sent as a bearer token by the API client. Nothing sets it until authentication is added. */
export const getAccessToken = (): Promise<string | null> => SecureStore.getItemAsync(KEY);

export const setAccessToken = (token: string | null): Promise<void> =>
  token === null ? SecureStore.deleteItemAsync(KEY) : SecureStore.setItemAsync(KEY, token);
