import { useUsers } from "@repo/queries";
import { formatDate } from "@repo/utils";

import { Button } from "@/components/ui/button";

export function UserList() {
  const { data, error, isPending, refetch, hasNextPage, fetchNextPage, isFetchingNextPage } =
    useUsers();

  if (isPending) return <p className="text-muted-foreground">Loading users…</p>;

  if (!data) {
    return (
      <div role="alert" className="flex flex-col items-start gap-3">
        <p className="text-destructive">Could not load users: {error.message}</p>
        <Button variant="outline" onClick={() => refetch()}>
          Try again
        </Button>
      </div>
    );
  }

  const users = data.pages.flatMap((page) => page.items);
  if (users.length === 0) {
    return <p className="text-muted-foreground">No users yet. Add the first one above.</p>;
  }

  return (
    <div className="flex flex-col items-start gap-4">
      <ul className="w-full divide-y rounded-lg border">
        {users.map((user) => (
          <li key={user.id} className="flex items-center justify-between gap-4 px-4 py-3">
            <div className="min-w-0">
              <p className="truncate font-medium">{user.name}</p>
              <p className="truncate text-sm text-muted-foreground">{user.email}</p>
            </div>
            <time dateTime={user.createdAt} className="shrink-0 text-sm text-muted-foreground">
              {formatDate(user.createdAt)}
            </time>
          </li>
        ))}
      </ul>
      {hasNextPage && (
        <Button variant="outline" onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
          {isFetchingNextPage ? "Loading…" : "Load more"}
        </Button>
      )}
    </div>
  );
}
