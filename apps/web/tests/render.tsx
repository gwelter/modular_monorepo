import { createApiClient } from "@repo/api-client";
import { ApiClientProvider } from "@repo/queries";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render } from "@testing-library/react";
import type { ReactNode } from "react";

/** Renders with the app providers. Stub global fetch to control the API. */
export function renderWithProviders(ui: ReactNode) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

  return render(
    <QueryClientProvider client={queryClient}>
      <ApiClientProvider value={createApiClient({ baseUrl: "http://api.test" })}>
        {ui}
      </ApiClientProvider>
    </QueryClientProvider>,
  );
}
