import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({ component: HomePage });

function HomePage() {
  return (
    <div className="flex flex-col items-start gap-4">
      <h1 className="text-3xl font-semibold">My App</h1>
      <p className="text-muted-foreground">
        The users page is a working example of one feature, from the database to the screen.
      </p>
      <Button asChild>
        <Link to="/users">Open users</Link>
      </Button>
    </div>
  );
}
