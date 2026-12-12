#!/usr/bin/env node
// Verify the distributable packages in a project with no workspace links.
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { runPnpm } from "../lib/package-artifact.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const temporary = mkdtempSync(join(tmpdir(), "stylekit-consumer-"));
const keep = process.argv.includes("--keep");

try {
  const tarballs = [];
  for (const name of ["core", "cli", "mcp"]) {
    const directory = join(root, "packages", name);
    if (!existsSync(join(directory, "dist", "index.js"))) {
      throw new Error(`Build packages first: pnpm run test:developer-packages (${name} dist is missing)`);
    }
    const tarball = join(temporary, `${name}.tgz`);
    runPnpm(["pack", "--out", tarball], directory);
    tarballs.push(tarball);
  }
  writeFileSync(join(temporary, "package.json"), JSON.stringify({ name: "stylekit-consumer-check", private: true, type: "module" }));
  const mcp = JSON.parse(readFileSync(join(root, "packages", "mcp", "package.json"), "utf8"));
  runPnpm(["add", "--ignore-scripts", ...tarballs, `@modelcontextprotocol/sdk@${mcp.dependencies["@modelcontextprotocol/sdk"]}`], temporary);
  copyFileSync(join(root, "tools", "lib", "developer-consumer-probe.mjs"), join(temporary, "probe.mjs"));
  process.stdout.write(execFileSync(process.execPath, ["probe.mjs"], { cwd: temporary, timeout: 180_000 }));
} catch (error) {
  console.error(`[consumer-check] FAIL: ${error.message}`);
  if (error.stdout) process.stderr.write(error.stdout);
  if (error.stderr) process.stderr.write(error.stderr);
  process.exitCode = 1;
} finally {
  if (keep) console.log(`[consumer-check] Artifacts: ${temporary}`);
  else rmSync(temporary, { recursive: true, force: true });
}
