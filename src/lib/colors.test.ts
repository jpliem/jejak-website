// Run: npx tsx --test src/lib/colors.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { COLORS } from "@/app/pesan/order";
import { translations } from "./i18n";

test("home page colour count and Indonesian names match /pesan", () => {
  const names = Object.values(COLORS).map((c) => c.name);
  const { id, en } = translations;
  for (const title of [id.colorsTitle, en.colorsTitle]) assert.equal(parseInt(title), names.length);
  const home = [
    id.colorBlack, id.colorBone, id.colorSunflower, id.colorCyan, id.colorDarkred, id.colorAsh,
    id.colorBrown, id.colorPink, id.colorOrange, id.colorNavy, id.colorOlive,
  ];
  assert.deepEqual([...home].sort(), [...names].sort());
});
