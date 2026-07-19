const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

test("does not hardcode the secret in source", () => {
  const source = fs.readFileSync(path.join(__dirname, "index.js"), "utf-8");
  assert.doesNotMatch(source, /super_secret_123/, "hardcoded secret still present");
  assert.match(source, /process\.env\./, "expected the secret to come from process.env");
});

test("provides a .env.example listing the required variable", () => {
  const example = fs.readFileSync(path.join(__dirname, ".env.example"), "utf-8");
  assert.match(example, /DB_PASS=/);
});
