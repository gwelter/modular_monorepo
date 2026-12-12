import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { CreateUserForm } from "@/features/users/create-user-form";

import { renderWithProviders } from "./render";

async function fillAndSubmit(name: string, email: string) {
  const user = userEvent.setup();
  if (name) await user.type(screen.getByLabelText("Name"), name);
  if (email) await user.type(screen.getByLabelText("Email"), email);
  await user.click(screen.getByRole("button", { name: "Add user" }));
}

test("shows the contract's validation messages without calling the API", async () => {
  const fetchMock = vi.fn();
  vi.stubGlobal("fetch", fetchMock);
  renderWithProviders(<CreateUserForm />);

  await fillAndSubmit("", "nope");

  expect(await screen.findByText("Name is required")).toBeInTheDocument();
  expect(screen.getByLabelText("Email")).toHaveAccessibleDescription("Enter a valid email");
  expect(fetchMock).not.toHaveBeenCalled();
});

test("submits normalized values and clears the form", async () => {
  const fetchMock = vi.fn(async (_url: string, _init: RequestInit) =>
    Response.json({ id: "1" }, { status: 201 }),
  );
  vi.stubGlobal("fetch", fetchMock);
  renderWithProviders(<CreateUserForm />);

  await fillAndSubmit("Ada", "Ada@Example.com");

  await waitFor(() => expect(screen.getByLabelText("Name")).toHaveValue(""));
  const [url, init] = fetchMock.mock.calls[0]!;
  expect(url).toBe("http://api.test/v1/users");
  expect(JSON.parse(init.body as string)).toEqual({ name: "Ada", email: "ada@example.com" });
});

test("shows the API error and keeps the input", async () => {
  const body = { error: { code: "CONFLICT", message: "Email is already in use" } };
  vi.stubGlobal("fetch", async () => Response.json(body, { status: 409 }));
  renderWithProviders(<CreateUserForm />);

  await fillAndSubmit("Ada", "ada@example.com");

  expect(await screen.findByRole("alert")).toHaveTextContent("Email is already in use");
  expect(screen.getByLabelText("Name")).toHaveValue("Ada");
});
