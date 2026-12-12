import { expect, test } from "bun:test";

import { renderTokensCss } from "../src/css";

test("tokens.css is in sync with the TypeScript tokens", async () => {
  const committed = await Bun.file(new URL("../tokens.css", import.meta.url)).text();

  expect(committed).toBe(renderTokensCss());
});
