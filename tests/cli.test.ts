import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
const bin = new URL("../bin/ara712", import.meta.url).pathname;
const exemplo = new URL("../exemplo/commits.txt", import.meta.url).pathname;
test("--version", () => assert.match(execFileSync(bin, ["--version"], { encoding: "utf-8" }), /ara712 1\.0\.0/));
test("demo", () => assert.match(execFileSync(bin, ["demo"], { encoding: "utf-8" }), /próxima: 2\.0\.0/));
test("proxima-versao do exemplo", () => assert.equal(
  execFileSync(bin, ["proxima-versao", exemplo, "--atual", "1.4.2"], { encoding: "utf-8" }).trim(), "2.0.0"));
