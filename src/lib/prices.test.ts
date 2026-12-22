// Run: npx tsx --test src/lib/prices.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { PRODUCTS, rupiah } from "@/app/pesan/order";
import { translations } from "./i18n";

test("home page from-prices match the /pesan prices", () => {
  const from = {
    plaquePrice: PRODUCTS.plakat.price.S,
    terrainPrice: PRODUCTS.terrain.price.S,
    puzzlePrice: PRODUCTS.puzzle.price.S,
    keychainPrice: PRODUCTS.ganci.price,
  };
  for (const [key, amount] of Object.entries(from) as [keyof typeof from, number][]) {
    assert.equal(translations.id[key], rupiah(amount));
    assert.equal(translations.en[key], rupiah(amount).replaceAll(".", ","));
  }
});
