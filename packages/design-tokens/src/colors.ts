/**
 * Names follow the shadcn/ui convention, so generated web components pick them up as is.
 * Use hex only: React Native does not understand oklch().
 */
const light = {
  background: "#ffffff",
  foreground: "#0a0a0a",
  card: "#ffffff",
  "card-foreground": "#0a0a0a",
  popover: "#ffffff",
  "popover-foreground": "#0a0a0a",
  primary: "#171717",
  "primary-foreground": "#fafafa",
  secondary: "#f5f5f5",
  "secondary-foreground": "#171717",
  muted: "#f5f5f5",
  "muted-foreground": "#6b6b6b",
  accent: "#f5f5f5",
  "accent-foreground": "#171717",
  destructive: "#c81e1e",
  "destructive-foreground": "#ffffff",
  border: "#e5e5e5",
  input: "#d4d4d4",
  ring: "#a1a1a1",
};

export type ColorName = keyof typeof light;

const dark: Record<ColorName, string> = {
  background: "#0a0a0a",
  foreground: "#fafafa",
  card: "#171717",
  "card-foreground": "#fafafa",
  popover: "#171717",
  "popover-foreground": "#fafafa",
  primary: "#e5e5e5",
  "primary-foreground": "#171717",
  secondary: "#262626",
  "secondary-foreground": "#fafafa",
  muted: "#262626",
  "muted-foreground": "#a1a1a1",
  accent: "#262626",
  "accent-foreground": "#fafafa",
  destructive: "#f87171",
  "destructive-foreground": "#0a0a0a",
  border: "#2e2e2e",
  input: "#404040",
  ring: "#737373",
};

export const colors: Record<"light" | "dark", Record<ColorName, string>> = { light, dark };
