import assert from "node:assert/strict";
import test from "node:test";
import { getWelcomeMessage } from "./index.ts";

test("getWelcomeMessage returns the initialization message", () => {
  assert.equal(getWelcomeMessage(), "TypeScript project initialized");
});
