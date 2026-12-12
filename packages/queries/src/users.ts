import { unwrap, type ApiClient } from "@repo/api-client";
import type { CreateUserInput } from "@repo/contracts";
import {
  infiniteQueryOptions,
  queryOptions,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { useApiClient } from "./api-client-context";

/** Usable outside React too, e.g. to prefetch in a route loader. */
export const userQueries = {
  all: () => ["users"] as const,
  list: (client: ApiClient) =>
    infiniteQueryOptions({
      queryKey: [...userQueries.all(), "list"],
      queryFn: ({ pageParam, signal }) =>
        unwrap(
          client.v1.users.$get(
            { query: pageParam ? { cursor: pageParam } : {} },
            { init: { signal } },
          ),
        ),
      initialPageParam: null as string | null,
      getNextPageParam: (lastPage) => lastPage.nextCursor,
    }),
  detail: (client: ApiClient, id: string) =>
    queryOptions({
      queryKey: [...userQueries.all(), "detail", id],
      queryFn: ({ signal }) =>
        unwrap(client.v1.users[":id"].$get({ param: { id } }, { init: { signal } })),
    }),
};

export function useUsers() {
  return useInfiniteQuery(userQueries.list(useApiClient()));
}

export function useUser(id: string) {
  return useQuery(userQueries.detail(useApiClient(), id));
}

export function useCreateUser() {
  const client = useApiClient();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateUserInput) => unwrap(client.v1.users.$post({ json: input })),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: userQueries.all() }),
  });
}
