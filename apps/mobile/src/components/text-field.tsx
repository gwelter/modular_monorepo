import { colors } from "@repo/design-tokens";
import { useColorScheme } from "nativewind";
import { Text, TextInput, View, type TextInputProps } from "react-native";

interface TextFieldProps extends TextInputProps {
  label: string;
  error?: string;
}

export function TextField({ label, error, ...inputProps }: TextFieldProps) {
  const { colorScheme = "light" } = useColorScheme();

  return (
    <View className="gap-2">
      <Text className="text-sm font-medium text-foreground">{label}</Text>
      <TextInput
        accessibilityLabel={label}
        accessibilityHint={error}
        placeholderTextColor={colors[colorScheme]["muted-foreground"]}
        className={`rounded-lg border px-3 py-3 text-foreground ${error ? "border-destructive" : "border-input"}`}
        {...inputProps}
      />
      {error && <Text className="text-sm text-destructive">{error}</Text>}
    </View>
  );
}
