import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

// Plain Node needs explicit ".ts" extensions, which tsc rejects without allowImportingTsExtensions.
// Dynamic imports with a computed URL keep both happy; types come from the extensionless type imports.
const { CATEGORIES } = (await import(
  new URL("../src/types/experience.ts", import.meta.url).href
)) as typeof import("../src/types/experience");
const { experiences: defaultExperiences } = (await import(
  new URL("../src/data/experiences.ts", import.meta.url).href
)) as typeof import("../src/data/experiences");

const publicDir = fileURLToPath(new URL("../public/", import.meta.url));
const REGEX_SPECIAL = /[.*+?^${}()|[\]\\]/;

export function validate(items: readonly Record<string, unknown>[]): string[] {
  const errors: string[] = [];
  const fail = (msg: string) => errors.push(msg);

  if (items.length !== 100) fail(`length is ${items.length}, expected 100`);

  const ids = new Set<string>();
  const titles = new Set<string>();
  items.forEach((item, i) => {
    const label = `item #${i + 1}`;
    for (const key of ["id", "title", "description", "category", "destination", "imageUrl"]) {
      const v = item[key];
      if (typeof v !== "string" || v.trim() === "") fail(`${label}: "${key}" must be a non-empty string`);
    }
    const id = String(item.id);
    if (!/^[1-9]\d*$/.test(id) || Number(id) < 1 || Number(id) > 100) fail(`${label}: id "${id}" is not a numeric string 1..100`);
    if (ids.has(id)) fail(`${label}: duplicate id "${id}"`);
    ids.add(id);
    if (Number(id) !== i + 1) fail(`${label}: id "${id}" does not match position ${i + 1}`);
    const title = String(item.title);
    if (titles.has(title)) fail(`${label}: duplicate title "${title}"`);
    titles.add(title);

    const category = String(item.category);
    if (!(CATEGORIES as readonly string[]).includes(category)) fail(`${label}: invalid category "${category}"`);
    if (String(item.destination).split(",").length !== 2 || !/^[^,]+, [^,]+$/.test(String(item.destination))) {
      fail(`${label}: destination "${item.destination}" must match "City, Country"`);
    }
    const { price, rating } = item;
    if (!Number.isInteger(price) || (price as number) < 15 || (price as number) > 600) fail(`${label}: price ${price} must be an integer 15..600`);
    if (typeof rating !== "number" || rating < 0 || rating > 5 || Math.abs(rating * 10 - Math.round(rating * 10)) > 1e-9) {
      fail(`${label}: rating ${rating} must be 0..5 with at most one decimal`);
    }
    const expectedImage = `/placeholders/${category.toLowerCase()}.svg`;
    if (item.imageUrl !== expectedImage) fail(`${label}: imageUrl "${item.imageUrl}" must be "${expectedImage}"`);
    else if (!existsSync(publicDir + expectedImage.slice(1))) fail(`${label}: file public${expectedImage} does not exist`);
  });

  const byCategory = new Map<string, number>(CATEGORIES.map((c) => [c, 0]));
  const byDestination = new Map<string, number>();
  for (const item of items) {
    byCategory.set(String(item.category), (byCategory.get(String(item.category)) ?? 0) + 1);
    byDestination.set(String(item.destination), (byDestination.get(String(item.destination)) ?? 0) + 1);
  }
  for (const [c, n] of byCategory) if (n < 15 || n > 25) fail(`category ${c} has ${n} items, expected 15..25`);
  if (byDestination.size < 20) fail(`only ${byDestination.size} distinct destinations, expected at least 20`);
  for (const [d, n] of byDestination) if (n < 2) fail(`destination "${d}" is used ${n} time(s), expected at least 2`);
  const special = items.filter((it) => REGEX_SPECIAL.test(String(it.title))).length;
  if (special < 3) fail(`only ${special} titles contain regex-special characters, expected at least 3`);
  const croatia = [...byDestination.keys()].filter((d) => d.endsWith(", Croatia")).length;
  if (croatia < 3) fail(`only ${croatia} destinations in Croatia, expected at least 3`);

  if (errors.length === 0) {
    console.log("OK: dataset is valid");
    console.log(`Items: ${items.length}`);
    console.log("Per category:");
    for (const [c, n] of byCategory) console.log(`  ${c}: ${n}`);
    console.log(`Distinct destinations: ${byDestination.size}`);
    for (const [d, n] of byDestination) console.log(`  ${d}: ${n}`);
    console.log(`Titles with regex-special characters: ${special}`);
    console.log(`Croatia destinations: ${croatia}`);
  }
  return errors;
}

const errors = validate(defaultExperiences as unknown as Record<string, unknown>[]);
if (errors.length > 0) {
  console.error(`FAILED: ${errors.length} problem(s)`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
