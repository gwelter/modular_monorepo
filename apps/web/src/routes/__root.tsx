import type { ApiClient } from "@repo/api-client";
import type { QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, Link, Outlet } from "@tanstack/react-router";

import { ThemeSelect } from "@/components/theme-select";

interface RouterContext {
  apiClient: ApiClient;
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
  notFoundComponent: () => <p className="text-muted-foreground">Page not found.</p>,
});

const linkClassName =
  "text-sm text-muted-foreground hover:text-foreground data-[status=active]:text-foreground";

function RootLayout() {
  return (
    <div className="mx-auto flex min-h-svh max-w-3xl flex-col gap-8 px-4 py-6">
      <header className="flex items-center justify-between gap-4">
        <nav className="flex items-center gap-6">
          <Link to="/" className="font-semibold">
            My App
          </Link>
          <Link to="/users" className={linkClassName}>
            Users
          </Link>
        </nav>
        <ThemeSelect />
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
