import assert from "node:assert/strict";
import test from "node:test";
import { merge } from "./index.ts";

test("merges ascending collection_1 and collection_3 with descending collection_2", () => {
  assert.deepEqual(
    merge([1, 3, 7], [9, 5, 2], [0, 4, 8]),
    [0, 1, 2, 3, 4, 5, 7, 8, 9],
  );
});

test("returns an empty array when all collections are empty", () => {
  assert.deepEqual(merge([], [], []), []);
});

test("handles a single non-empty collection", () => {
  assert.deepEqual(merge([1, 3], [], []), [1, 3]);
  assert.deepEqual(merge([], [4, 2, -1], []), [-1, 2, 4]);
  assert.deepEqual(merge([], [], [0, 5]), [0, 5]);
});

test("preserves duplicate values across collections", () => {
  assert.deepEqual(
    merge([1, 2, 2], [2, 2, 1], [1, 2, 3]),
    [1, 1, 1, 2, 2, 2, 2, 2, 3],
  );
});
