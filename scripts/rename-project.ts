/**
 * Replaces the template's placeholder names. Run once, right after copying the template:
 *
 *   bun scripts/rename-project.ts acme-store com.acme.store
 */
import { Glob } from "bun";

const [name, bundleId] = process.argv.slice(2);

if (!name || !/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name)) {
  console.error("Usage: bun scripts/rename-project.ts <kebab-case-name> [bundle.id]");
  process.exit(1);
}
if (bundleId && !/^[a-z][a-z0-9]*(\.[a-z][a-z0-9]*)+$/.test(bundleId)) {
  console.error("The bundle id must look like com.company.app (lowercase letters and digits)");
  process.exit(1);
}

const words = name.split("-");
const compact = words.join("");

// The bundle id contains "myapp", so it has to be replaced first.
const replacements: [from: string, to: string][] = [
  ["com.example.myapp", bundleId ?? `com.example.${compact}`],
  ["my-app", name],
  ["my_app", words.join("_")],
  ["myapp", compact],
  ["My App", words.map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ")],
];

const files = [
  "package.json",
  "README.md",
  "docker-compose.yml",
  ".env",
  ".env.example",
  ".github/workflows/*.yml",
  "apps/mobile/app.json",
  "apps/web/index.html",
  "apps/web/src/routes/*.tsx",
];

for (const pattern of files) {
  for await (const path of new Glob(pattern).scan({ dot: true })) {
    const file = Bun.file(path);
    const before = await file.text();
    const after = replacements.reduce((text, [from, to]) => text.replaceAll(from, to), before);
    if (after === before) continue;
    await Bun.write(file, after);
    console.log(`updated ${path}`);
  }
}
