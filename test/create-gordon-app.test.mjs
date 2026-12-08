import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync
} from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const generator = path.join(
  repoRoot,
  "create-gordon-app",
  "bin",
  "create-gordon-app.mjs"
);

function makeTempDir() {
  return mkdtempSync(path.join(os.tmpdir(), "create-gordon-app-test-"));
}

test("generator creates a runnable app manifest and server template", (t) => {
  const cwd = makeTempDir();
  t.after(() => rmSync(cwd, { recursive: true, force: true }));

  const result = spawnSync(process.execPath, [generator, "test-api"], {
    cwd,
    encoding: "utf8"
  });

  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Created test-api/);
  const appDir = path.join(cwd, "test-api");
  const packageJson = JSON.parse(
    readFileSync(path.join(appDir, "package.json"), "utf8")
  );

  assert.equal(packageJson.name, "test-api");
  assert.equal(packageJson.scripts.dev, "gordon dev");
  assert.equal(packageJson.scripts.build, "gordon build");
  assert.equal(packageJson.scripts.start, "gordon start");
  assert.ok(packageJson.dependencies["@manojgowdain/gordonjs"]);
  assert.ok(existsSync(path.join(appDir, "server.ts")));
});

test("generator rejects invalid names and non-empty destinations", (t) => {
  const cwd = makeTempDir();
  t.after(() => rmSync(cwd, { recursive: true, force: true }));

  const invalidName = spawnSync(process.execPath, [generator, "Test API"], {
    cwd,
    encoding: "utf8"
  });
  assert.equal(invalidName.status, 1);
  assert.match(invalidName.stderr, /Usage: npx create-gordon-app/);

  const existingDir = path.join(cwd, "occupied");
  mkdirSync(existingDir);
  writeFileSync(path.join(existingDir, "keep.txt"), "preserve");
  const occupiedName = spawnSync(process.execPath, [generator, "occupied"], {
    cwd,
    encoding: "utf8"
  });
  assert.equal(occupiedName.status, 1);
  assert.match(occupiedName.stderr, /is not empty/);
  assert.equal(readFileSync(path.join(existingDir, "keep.txt"), "utf8"), "preserve");
});
