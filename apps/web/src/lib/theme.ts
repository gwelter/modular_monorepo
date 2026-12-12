import { createThemeStore } from "@repo/state";

export const useThemeStore = createThemeStore(localStorage);

/** Keeps the `dark` class on <html> in sync with the preference and the OS setting. */
export function initTheme(): void {
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  const apply = () => {
    const { preference } = useThemeStore.getState();
    const isDark = preference === "dark" || (preference === "system" && systemDark.matches);
    document.documentElement.classList.toggle("dark", isDark);
  };

  apply();
  useThemeStore.subscribe(apply);
  systemDark.addEventListener("change", apply);
}
