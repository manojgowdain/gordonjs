import assert from "node:assert/strict";
import { once } from "node:events";
import { spawn, spawnSync } from "node:child_process";
import { createServer } from "node:net";
import {
  mkdtempSync,
  mkdirSync,
  rmSync,
  writeFileSync
} from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const gordonCli = path.join(repoRoot, "sdk", "bin", "gordon.mjs");

function makeTempDir() {
  return mkdtempSync(path.join(os.tmpdir(), "gordon-cli-test-"));
}

async function getFreePort() {
  const server = createServer();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const { port } = server.address();
  await new Promise((resolve, reject) =>
    server.close((error) => (error ? reject(error) : resolve()))
  );
  return port;
}

async function waitForHealth(port, child, output) {
  const deadline = Date.now() + 15000;

  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(`Built server exited early.\n${output()}`);
    }

    try {
      const response = await fetch(`http://127.0.0.1:${port}/health`);
      if (response.ok) {
        return response;
      }
    } catch {
      // The server may not have bound its port yet.
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }

  throw new Error(`Built server did not become ready.\n${output()}`);
}

test("gordon reports missing app entry points", (t) => {
  const cwd = makeTempDir();
  t.after(() => rmSync(cwd, { recursive: true, force: true }));

  const result = spawnSync(process.execPath, [gordonCli, "build"], {
    cwd,
    encoding: "utf8"
  });

  assert.equal(result.status, 1);
  assert.match(result.stderr, /expected server\.ts or server\.js/);
});

test(
  "gordon builds and runs a native server using the SDK API",
  { timeout: 300000 },
  async (t) => {
    const cwd = makeTempDir();
    t.after(() => rmSync(cwd, { recursive: true, force: true }));
    const port = await getFreePort();

    writeFileSync(
      path.join(cwd, "server.js"),
      `import { createApp, sendJson } from "@manojgowdain/gordonjs";

const app = createApp();
app.get("/health", (_request, response) => {
  sendJson(response, 200, { status: "ok" });
});
app.listen(${port});
`
    );

    const build = spawnSync(process.execPath, [gordonCli, "build"], {
      cwd,
      encoding: "utf8",
      timeout: 240000
    });
    assert.equal(build.status, 0, `${build.stdout}\n${build.stderr}`);
    assert.match(build.stdout, /Built dist[\\/]gordon-server/);

    const executable = path.join(
      cwd,
      "dist",
      process.platform === "win32" ? "gordon-server.exe" : "gordon-server"
    );
    const child = spawn(executable, [], { cwd, stdio: "ignore" });
    let childOutput = "";
    child.stdout?.on("data", (chunk) => {
      childOutput += chunk;
    });
    child.stderr?.on("data", (chunk) => {
      childOutput += chunk;
    });

    try {
      const response = await waitForHealth(port, child, () => childOutput);
      assert.equal(response.status, 200);
      assert.deepEqual(await response.json(), { status: "ok" });
    } finally {
      if (child.exitCode === null) {
        child.kill();
        await Promise.race([
          once(child, "exit"),
          new Promise((resolve) => setTimeout(resolve, 5000))
        ]);
      }
    }
  }
);

test("gordon start reports when no native executable exists", (t) => {
  const cwd = makeTempDir();
  mkdirSync(path.join(cwd, "dist"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));

  const result = spawnSync(process.execPath, [gordonCli, "start"], {
    cwd,
    encoding: "utf8"
  });

  assert.equal(result.status, 1);
  assert.match(result.stderr, /native executable not found/);
});
