#!/usr/bin/env node

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectName = process.argv[2];
if (!projectName || !/^[a-z0-9][a-z0-9._-]*$/.test(projectName)) {
  console.error("Usage: npx create-gordon-app <lowercase-app-name>");
  process.exit(1);
}

const destination = path.resolve(process.cwd(), projectName);
if (existsSync(destination) && readdirSync(destination).length > 0) {
  console.error(`create-gordon-app: ${destination} is not empty.`);
  process.exit(1);
}

const template = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "templates",
  "starter"
);
mkdirSync(destination, { recursive: true });
cpSync(template, destination, { recursive: true });

const packagePath = path.join(destination, "package.json");
const packageJson = JSON.parse(readFileSync(packagePath, "utf8"));
packageJson.name = projectName;
writeFileSync(packagePath, `${JSON.stringify(packageJson, null, 2)}\n`);

console.log(`Created ${projectName}. Next:`);
console.log(`  cd ${projectName}`);
console.log("  npm install");
console.log("  npm run dev");
