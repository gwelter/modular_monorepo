import { useRouter } from "expo-router";

import { CreateUserForm } from "@/features/users/create-user-form";

export default function NewUserScreen() {
  const router = useRouter();

  return <CreateUserForm onCreated={() => router.back()} />;
}
