import { create } from "zustand";
import { createJSONStorage, persist, type StateStorage } from "zustand/middleware";

export type ThemePreference = "system" | "light" | "dark";

interface ThemeState {
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => void;
}

/** Each platform injects its own storage: localStorage on web, AsyncStorage on mobile. */
export function createThemeStore(storage: StateStorage) {
  return create<ThemeState>()(
    persist(
      (set) => ({
        preference: "system",
        setPreference: (preference) => set({ preference }),
      }),
      { name: "theme", storage: createJSONStorage(() => storage) },
    ),
  );
}
