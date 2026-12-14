#!/usr/bin/env tsx
/**
 * Snapshot the website shader catalog as data for the published core package.
 *
 * Usage:
 *   pnpm exec tsx tools/scripts/generate-shader-asset-catalog.ts
 *   pnpm exec tsx tools/scripts/generate-shader-asset-catalog.ts --check
 */

import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

import {
  HIDDEN_PARAMS,
  SHADER_CATALOG,
  getInitialParams,
  getVisibleParamKeys,
} from "../../components/shaders/shader-catalog";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const OUTPUT_PATH = path.join(ROOT, "packages/core/src/assets/shader-catalog.generated.ts");
const SOURCE_PATH = "components/shaders/shader-catalog.ts";
const PACKAGE_NAME = "@paper-design/shaders-react";

function findPackageMetadata(): { version: string; license: string } {
  const require = createRequire(import.meta.url);
  let directory = path.dirname(require.resolve(PACKAGE_NAME));

  while (true) {
    const metadataPath = path.join(directory, "package.json");
    try {
      const metadata = JSON.parse(readFileSync(metadataPath, "utf8")) as {
        name?: string;
        version?: string;
        license?: string;
      };
      if (metadata.name === PACKAGE_NAME && metadata.version && metadata.license) {
        return { version: metadata.version, license: metadata.license };
      }
    } catch {
      // Keep walking toward the package root.
    }

    const parent = path.dirname(directory);
    if (parent === directory) throw new Error(`Could not locate ${PACKAGE_NAME} package metadata`);
    directory = parent;
  }
}

function jsonValue(value: unknown, location: string): unknown {
  if (
    value === null ||
    typeof value === "string" ||
    typeof value === "boolean"
  ) {
    return value;
  }
  if (typeof value === "number") {
    if (!Number.isFinite(value)) throw new Error(`${location} contains a non-finite number`);
    return value;
  }
  if (Array.isArray(value)) {
    return value.map((item, index) => jsonValue(item, `${location}[${index}]`));
  }
  if (typeof value === "object") {
    const result: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) {
      result[key] = jsonValue(item, `${location}.${key}`);
    }
    return result;
  }
  throw new Error(`${location} contains a non-JSON value (${typeof value})`);
}

interface ShaderCatalogSnapshot {
  schemaVersion: 1;
  provenance: {
    source: string;
    dependency: string;
    dependencyVersion: string;
    license: string;
  };
  hiddenParams: string[];
  entries: Record<string, unknown>[];
}

function readComponentExportNames(): Map<string, string> {
  const source = readFileSync(path.join(ROOT, SOURCE_PATH), "utf8");
  const catalogStart = source.indexOf("export const SHADER_CATALOG");
  const catalogEnd = source.indexOf("\n];", catalogStart);
  if (catalogStart < 0 || catalogEnd < 0) throw new Error("Could not locate SHADER_CATALOG source block");
  const catalogSource = source.slice(catalogStart, catalogEnd);
  const names = new Map<string, string>();
  const entryPattern = /\{\s*id:\s*"([^"]+)"([\s\S]*?)\n  \},/g;
  for (const match of catalogSource.matchAll(entryPattern)) {
    const componentMatch = match[2].match(/\bComponent:\s*([A-Za-z_$][\w$]*)\s+as\s+unknown\s+as\s+AnyShaderComponent/);
    if (!componentMatch) throw new Error(`Could not find component export binding for shader ${match[1]}`);
    names.set(match[1], componentMatch[1]);
  }
  if (names.size !== SHADER_CATALOG.length) {
    throw new Error("Could not map every shader catalog entry to its stable component export binding");
  }
  return names;
}

function buildSnapshot(): ShaderCatalogSnapshot {
  const componentNames = new Set<string>();
  const exportNames = readComponentExportNames();
  const entries = SHADER_CATALOG.map((entry) => {
    const componentExportName = exportNames.get(entry.id);
    if (!componentExportName || !/^[A-Z][A-Za-z0-9]*$/.test(componentExportName)) {
      throw new Error(`Shader ${entry.id} has an unstable component export name: ${componentExportName}`);
    }
    if (componentNames.has(componentExportName)) {
      throw new Error(`Duplicate shader component export name: ${componentExportName}`);
    }
    componentNames.add(componentExportName);

    const projected: Record<string, unknown> = {
      id: entry.id,
      nameEn: entry.nameEn,
      nameZh: entry.nameZh,
      descEn: entry.descEn,
      descZh: entry.descZh,
      category: entry.category,
      componentExportName,
      presets: entry.presets.map((preset, index) => ({
        name: preset.name,
        params: jsonValue(preset.params, `${entry.id}.presets[${index}].params`),
      })),
      defaultParams: jsonValue(getInitialParams(entry), `${entry.id}.defaultParams`),
      visibleParamKeys: getVisibleParamKeys(entry),
    };

    if (entry.hiddenParams) projected.hiddenParams = [...entry.hiddenParams];
    if (entry.enums) projected.enums = jsonValue(entry.enums, `${entry.id}.enums`);
    if (entry.defaultImage) projected.defaultImage = entry.defaultImage;
    return projected;
  });

  const packageMetadata = findPackageMetadata();
  if (packageMetadata.license !== "Apache-2.0") {
    throw new Error(`Expected ${PACKAGE_NAME} to use Apache-2.0, found ${packageMetadata.license}`);
  }

  return {
    schemaVersion: 1,
    provenance: {
      source: SOURCE_PATH,
      dependency: PACKAGE_NAME,
      dependencyVersion: packageMetadata.version,
      license: packageMetadata.license,
    },
    hiddenParams: [...HIDDEN_PARAMS],
    entries,
  };
}

function render(snapshot: ShaderCatalogSnapshot): string {
  const serialized = JSON.stringify(snapshot, null, 2);
  if (serialized === undefined) throw new Error("Could not serialize shader catalog snapshot");
  return [
    "/**",
    " * Generated by tools/scripts/generate-shader-asset-catalog.ts. Do not edit by hand.",
    " * Shader catalog data is derived from @paper-design/shaders-react under Apache-2.0.",
    " */",
    `export const SHADER_ASSET_CATALOG = ${serialized} as const;`,
    "",
  ].join("\n");
}

const checkOnly = process.argv.slice(2).includes("--check");
if (process.argv.slice(2).some((argument) => argument !== "--check") || process.argv.slice(2).filter((argument) => argument === "--check").length > 1) {
  throw new Error("Usage: pnpm exec tsx tools/scripts/generate-shader-asset-catalog.ts [--check]");
}

const expected = render(buildSnapshot());
if (checkOnly) {
  let actual: string;
  try {
    actual = readFileSync(OUTPUT_PATH, "utf8");
  } catch {
    console.error(`Generated shader asset catalog is missing: ${path.relative(ROOT, OUTPUT_PATH)}`);
    process.exitCode = 1;
  }
  if (actual! !== expected) {
    console.error("Generated shader asset catalog is stale. Run the generator without --check.");
    process.exitCode = 1;
  } else {
    console.log("Shader asset catalog is up to date.");
  }
} else {
  writeFileSync(OUTPUT_PATH, expected, "utf8");
  console.log(`Wrote ${path.relative(ROOT, OUTPUT_PATH)}`);
}
