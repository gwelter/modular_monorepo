import AsyncStorage from "@react-native-async-storage/async-storage";
import { createThemeStore } from "@repo/state";
import { colorScheme } from "nativewind";

export const useThemeStore = createThemeStore(AsyncStorage);

/** Forwards the stored preference to NativeWind, now and whenever it changes. */
export function initTheme(): void {
  useThemeStore.subscribe(({ preference }) => colorScheme.set(preference));
}
