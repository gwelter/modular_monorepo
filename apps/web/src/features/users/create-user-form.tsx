import { zodResolver } from "@hookform/resolvers/zod";
import { createUserSchema } from "@repo/contracts";
import { useCreateUser } from "@repo/queries";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
] as const;

export function CreateUserForm() {
  const createUser = useCreateUser();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(createUserSchema),
    defaultValues: { name: "", email: "" },
  });

  const onSubmit = handleSubmit((input) =>
    createUser.mutate(input, {
      onSuccess: () => reset(),
    }),
  );

  return (
    <Card>
      <CardContent>
        <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map(({ name, label, ...inputProps }) => {
              const error = errors[name]?.message;
              return (
                <div key={name} className="flex flex-col gap-2">
                  <Label htmlFor={name}>{label}</Label>
                  <Input
                    id={name}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${name}-error` : undefined}
                    {...inputProps}
                    {...register(name)}
                  />
                  {error && (
                    <p id={`${name}-error`} className="text-sm text-destructive">
                      {error}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
          {createUser.error && (
            <p role="alert" className="text-sm text-destructive">
              {createUser.error.message}
            </p>
          )}
          <Button type="submit" disabled={createUser.isPending} className="self-start">
            {createUser.isPending ? "Adding…" : "Add user"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
