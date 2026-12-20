const test = require("node:test");
const assert = require("node:assert/strict");
const { filesWord, countPatch, parsePatch, mergeFiles } = require("../gui/logic");

const PATCH = [
  "diff --git a/main.py b/main.py",
  "index b80e322..eab6914 100644",
  "--- a/main.py",
  "+++ b/main.py",
  "@@ -1,2 +1,3 @@",
  " print(1)",
  "-print(2)",
  "+print(2)",
  "+print(3)",
  "",
].join("\n");

test("countPatch ignores file headers", () => {
  assert.deepEqual(countPatch(PATCH), { additions: 2, deletions: 1 });
});

test("parsePatch tracks old/new line numbers and skips headers", () => {
  const { lines, truncated } = parsePatch(PATCH, 400);
  assert.equal(truncated, false);
  assert.deepEqual(
    lines.map((l) => [l.kind, l.oldNo, l.newNo, l.text]),
    [
      ["hunk", null, null, "@@ -1,2 +1,3 @@"],
      ["ctx", 1, 1, " print(1)"],
      ["del", 2, null, "-print(2)"],
      ["add", null, 2, "+print(2)"],
      ["add", null, 3, "+print(3)"],
    ],
  );
  assert.equal(
    lines.some((l) => l.text.startsWith("diff --git") || l.text.startsWith("+++")),
    false,
  );
});

test("parsePatch truncates after maxLines", () => {
  const { lines, truncated } = parsePatch(PATCH, 2);
  assert.equal(truncated, true);
  assert.equal(lines.length, 2);
});

test("parsePatch counts lines when maxLines is invalid", () => {
  const { lines, truncated } = parsePatch(PATCH, -5);
  assert.equal(truncated, false);
  assert.equal(lines.length, 5);
});

test("mergeFiles merges repeated edits of the same file", () => {
  const merged = mergeFiles([
    { file: "x.js", patch: "a", additions: 1, deletions: 0 },
    { file: "y.md", patch: "b", additions: 2, deletions: 1 },
    { file: "x.js", patch: "c", additions: 2, deletions: 1 },
    { file: "bad", patch: "   " },
  ]);
  assert.equal(merged.length, 2);
  assert.equal(merged[0].file, "x.js");
  assert.equal(merged[0].patch, "a\nc");
  assert.equal(merged[0].additions, 3);
  assert.equal(merged[0].deletions, 1);
  assert.equal(merged[1].file, "y.md");
});

test("filesWord handles Russian plural forms", () => {
  assert.equal(filesWord(1), "файл");
  assert.equal(filesWord(2), "файла");
  assert.equal(filesWord(5), "файлов");
  assert.equal(filesWord(11), "файлов");
  assert.equal(filesWord(21), "файл");
});
