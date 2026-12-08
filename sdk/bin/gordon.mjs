#!/usr/bin/env node

import { spawn, spawnSync } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  rmSync
} from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const command = process.argv[2];
const projectDir = process.cwd();
const packageDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const entry = ["server.ts", "server.js"].find((file) =>
  existsSync(path.join(projectDir, file))
);

function fail(message) {
  console.error(`gordon: ${message}`);
  process.exitCode = 1;
}

function runDev() {
  if (!entry) {
    fail("expected server.ts or server.js in the current directory.");
    return;
  }

  const child = spawn("tsx", ["watch", entry], {
    cwd: projectDir,
    stdio: "inherit",
    shell: process.platform === "win32"
  });
  child.on("error", (error) => fail(error.message));
  child.on("exit", (code) => {
    process.exitCode = code ?? 1;
  });
}

function findGun() {
  if (process.env.GUN_BIN) {
    return {
      command: process.env.GUN_BIN,
      args: [],
      cwd: projectDir,
      shell: process.platform === "win32" && !path.isAbsolute(process.env.GUN_BIN)
    };
  }

  const bundledSource = path.join(packageDir, "go");
  const bundledBinary = path.join(
    bundledSource,
    process.platform === "win32" ? "gun.exe" : "gun"
  );
  if (existsSync(bundledBinary)) {
    return {
      command: bundledBinary,
      args: [],
      cwd: projectDir,
      shell: false
    };
  }
  if (existsSync(path.join(bundledSource, "go.mod"))) {
    return {
      command: "go",
      args: ["run", "."],
      cwd: bundledSource,
      shell: false
    };
  }

  return undefined;
}

function runBuild() {
  if (!entry) {
    fail("expected server.ts or server.js in the current directory.");
    return;
  }

  const outputDir = path.join(projectDir, "dist");
  const outputName =
    process.platform === "win32" ? "gordon-server.exe" : "gordon-server";
  const outputPath = path.join(outputDir, outputName);
  let inputPath = path.join(projectDir, entry);
  let temporaryEntry;

  mkdirSync(outputDir, { recursive: true });
  rmSync(outputPath, { force: true });

  if (entry.endsWith(".js")) {
    temporaryEntry = path.join(projectDir, `gordon-entry-${process.pid}.ts`);
    copyFileSync(inputPath, temporaryEntry);
    inputPath = temporaryEntry;
  }

  const gun = findGun();
  if (!gun) {
    if (temporaryEntry) {
      rmSync(temporaryEntry, { force: true });
    }
    fail("bundled Gun engine is missing from this SDK package.");
    return;
  }

  const result = spawnSync(
    gun.command,
    [...gun.args, "build", inputPath, "-o", outputPath],
    {
      cwd: gun.cwd,
      stdio: "inherit",
      shell: gun.shell
    }
  );

  if (temporaryEntry) {
    rmSync(temporaryEntry, { force: true });
  }

  if (result.error) {
    fail(`could not run bundled Gun; Go 1.26 or newer is required: ${result.error.message}`);
    return;
  }
  if (result.status !== 0) {
    process.exitCode = result.status ?? 1;
    return;
  }

  console.log(`Built ${path.relative(projectDir, outputPath)}`);
}

function runStart() {
  const outputName =
    process.platform === "win32" ? "gordon-server.exe" : "gordon-server";
  const outputPath = path.join(projectDir, "dist", outputName);
  if (!existsSync(outputPath)) {
    fail("native executable not found; run `gordon build` first.");
    return;
  }

  const child = spawn(outputPath, process.argv.slice(3), {
    cwd: projectDir,
    stdio: "inherit"
  });
  child.on("error", (error) => fail(error.message));
  child.on("exit", (code) => {
    process.exitCode = code ?? 1;
  });
}

switch (command) {
  case "dev":
    runDev();
    break;
  case "build":
    runBuild();
    break;
  case "start":
    runStart();
    break;
  default:
    console.log("Usage: gordon <dev|build|start>");
}
