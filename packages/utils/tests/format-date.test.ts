import { expect, test } from "bun:test";

import { formatDate } from "../src";

test("formats an ISO timestamp in the given time zone", () => {
  expect(formatDate("2026-01-31T23:30:00.000Z", "en-US", "UTC")).toBe("Jan 31, 2026");
  expect(formatDate("2026-01-31T23:30:00.000Z", "en-US", "Asia/Tokyo")).toBe("Feb 1, 2026");
});
