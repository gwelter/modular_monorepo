import { userQueries } from "@repo/queries";
import { createFileRoute } from "@tanstack/react-router";

import { CreateUserForm } from "@/features/users/create-user-form";
import { UserList } from "@/features/users/user-list";

export const Route = createFileRoute("/users")({
  // Starts the request on link hover. Not awaited: UserList renders the pending and error states.
  loader: ({ context }) => {
    void context.queryClient.prefetchInfiniteQuery(userQueries.list(context.apiClient));
  },
  component: UsersPage,
});

function UsersPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold">Users</h1>
      <CreateUserForm />
      <UserList />
    </div>
  );
}
