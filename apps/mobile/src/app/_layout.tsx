import "../global.css";
import { colors } from "@repo/design-tokens";
import { ApiClientProvider, createQueryClient } from "@repo/queries";
import { QueryClientProvider } from "@tanstack/react-query";
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "nativewind";

import { ThemeButton } from "@/components/theme-button";
import { apiClient } from "@/lib/api";
import { refetchOnForeground } from "@/lib/refetch-on-foreground";
import { initTheme } from "@/lib/theme";

const queryClient = createQueryClient();
initTheme();
refetchOnForeground();

// Native headers are not styled by NativeWind, so they get the raw token values.
const navigationThemes = {
  light: toNavigationTheme(DefaultTheme, colors.light),
  dark: toNavigationTheme(DarkTheme, colors.dark),
};

function toNavigationTheme(base: typeof DefaultTheme, palette: typeof colors.light) {
  return {
    ...base,
    colors: {
      ...base.colors,
      primary: palette.primary,
      background: palette.background,
      card: palette.background,
      text: palette.foreground,
      border: palette.border,
    },
  };
}

export default function RootLayout() {
  const { colorScheme = "light" } = useColorScheme();

  return (
    <QueryClientProvider client={queryClient}>
      <ApiClientProvider value={apiClient}>
        <ThemeProvider value={navigationThemes[colorScheme]}>
          <Stack>
            <Stack.Screen
              name="index"
              options={{ title: "Users", headerRight: () => <ThemeButton /> }}
            />
            <Stack.Screen name="users/new" options={{ title: "New user", presentation: "modal" }} />
          </Stack>
          <StatusBar style="auto" />
        </ThemeProvider>
      </ApiClientProvider>
    </QueryClientProvider>
  );
}
