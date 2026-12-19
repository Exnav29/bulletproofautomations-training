import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("..", import.meta.url));
const route = "seminars/get-paid-for-automation-live-2027/index.html";
const href = "/seminars/get-paid-for-automation-live-2027/";
const branch = "draft/get-paid-for-automation-live-2027";

function build(branchName) {
  // Local fixture values only: no network or production credentials are used.
  const env = {
    ...process.env,
    CF_PAGES: "1",
    CF_PAGES_BRANCH: branchName,
    SUPABASE_URL: "https://example.invalid",
    SUPABASE_ANON_KEY: "local-test-value",
    TURNSTILE_SITE_KEY: "local-test-value"
  };
  const result = spawnSync(process.execPath, ["scripts/build.js"], { cwd: root, env, encoding: "utf8" });
  assert.equal(result.status, 0, result.stdout + result.stderr);
}
function dist(file) { return path.join(root, "dist", file); }

test("unlaunched seminar is excluded from production and unrelated previews; designated branch is review-only", () => {
  for (const branchName of ["main", "unrelated-preview"]) {
    build(branchName);
    assert.ok(!existsSync(dist(route)));
    assert.ok(!readFileSync(dist("index.html"), "utf8").includes(href));
  }
  build(branch);
  assert.ok(existsSync(dist(route)));
  const home = readFileSync(dist("index.html"), "utf8");
  assert.ok(home.includes(href));
  const page = readFileSync(dist(route), "utf8");
  assert.match(page, /name="robots" content="noindex, nofollow"/);
  assert.match(page, /Registration is not open/);
  assert.match(page, /50 participants/);
  for (const price of ["GHS 850", "GHS 1,100", "GHS 1,600"]) assert.ok(page.includes(price));
  assert.equal((page.match(/class="seminar__day"/g) || []).length, 2);
  assert.equal((page.match(/class="seminar__ticket"/g) || []).length, 3);
  assert.doesNotMatch(page, /<(form|input)\b|checkout\.paystack\.com|data-ws-form/i);
  assert.doesNotMatch(page, /<!--\s*include:|\{\{\w+\}\}/);
  for (const id of [...page.matchAll(/href="#([^"]+)"/g)].map((match) => match[1])) {
    assert.ok(page.includes('id="' + id + '"'), "missing anchor #" + id);
  }
  assert.ok(!readFileSync(dist("sitemap.xml"), "utf8").includes(href));
});
