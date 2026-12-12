import { describe, expect, test } from "bun:test";

import { createUserSchema } from "../src";

describe("createUserSchema", () => {
  test("trims and lowercases the email", () => {
    expect(createUserSchema.parse({ name: " Ada ", email: " Ada@Example.com " })).toEqual({
      name: "Ada",
      email: "ada@example.com",
    });
  });

  test("rejects a blank name and an invalid email", () => {
    const result = createUserSchema.safeParse({ name: "  ", email: "nope" });

    expect(result.error?.issues.map((issue) => issue.path.join("."))).toEqual(["name", "email"]);
  });
});
