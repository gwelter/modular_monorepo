import type { ThemePreference } from "@repo/state";
import { Pressable, Text } from "react-native";

import { useThemeStore } from "@/lib/theme";

const next: Record<ThemePreference, ThemePreference> = {
  system: "light",
  light: "dark",
  dark: "system",
};

const labels: Record<ThemePreference, string> = {
  system: "System",
  light: "Light",
  dark: "Dark",
};

/** Cycles through the theme preferences. */
export function ThemeButton() {
  const { preference, setPreference } = useThemeStore();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Theme: ${labels[preference]}`}
      hitSlop={8}
      onPress={() => setPreference(next[preference])}
      className="px-2"
    >
      <Text className="text-sm text-foreground">{labels[preference]}</Text>
    </Pressable>
  );
}
