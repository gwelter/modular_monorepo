import { createApiClient } from "@repo/api-client";
import { ApiClientProvider, createQueryClient } from "@repo/queries";
import { QueryClientProvider } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";

import { routeTree } from "./routeTree.gen";

const apiClient = createApiClient({ baseUrl: import.meta.env.VITE_API_URL });
const queryClient = createQueryClient();

export const router = createRouter({
  routeTree,
  context: { apiClient, queryClient },
  defaultPreload: "intent",
  // TanStack Query owns caching, so always let loaders ask it.
  defaultPreloadStaleTime: 0,
  scrollRestoration: true,
  Wrap: ({ children }) => (
    <QueryClientProvider client={queryClient}>
      <ApiClientProvider value={apiClient}>{children}</ApiClientProvider>
    </QueryClientProvider>
  ),
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
