import { Pressable, Text } from "react-native";

interface ButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}

export function Button({ label, onPress, disabled = false }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      className="items-center rounded-lg bg-primary px-4 py-3 active:opacity-80 disabled:opacity-50"
    >
      <Text className="text-base font-medium text-primary-foreground">{label}</Text>
    </Pressable>
  );
}
