import { focusManager } from "@tanstack/react-query";
import { AppState } from "react-native";

/** React Native has no window focus event, so tell TanStack Query when the app comes back. */
export function refetchOnForeground(): void {
  AppState.addEventListener("change", (status) => focusManager.setFocused(status === "active"));
}
