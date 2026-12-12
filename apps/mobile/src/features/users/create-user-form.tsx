import { zodResolver } from "@hookform/resolvers/zod";
import { createUserSchema } from "@repo/contracts";
import { useCreateUser } from "@repo/queries";
import { Controller, useForm } from "react-hook-form";
import { ScrollView, Text } from "react-native";

import { Button } from "@/components/button";
import { TextField } from "@/components/text-field";

export function CreateUserForm({ onCreated }: { onCreated: () => void }) {
  const createUser = useCreateUser();
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(createUserSchema),
    defaultValues: { name: "", email: "" },
  });

  const onSubmit = handleSubmit((input) => createUser.mutate(input, { onSuccess: onCreated }));

  return (
    <ScrollView
      automaticallyAdjustKeyboardInsets
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      contentContainerClassName="gap-4 p-4"
    >
      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, ...field }, fieldState }) => (
          <TextField
            label="Name"
            autoComplete="name"
            onChangeText={onChange}
            error={fieldState.error?.message}
            {...field}
          />
        )}
      />
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, ...field }, fieldState }) => (
          <TextField
            label="Email"
            autoComplete="email"
            autoCapitalize="none"
            keyboardType="email-address"
            onChangeText={onChange}
            error={fieldState.error?.message}
            {...field}
          />
        )}
      />
      {createUser.error && (
        <Text accessibilityRole="alert" className="text-sm text-destructive">
          {createUser.error.message}
        </Text>
      )}
      <Button
        label={createUser.isPending ? "Adding…" : "Add user"}
        disabled={createUser.isPending}
        onPress={onSubmit}
      />
    </ScrollView>
  );
}
