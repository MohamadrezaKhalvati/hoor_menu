import assert from "node:assert/strict";
import { test } from "node:test";
import { categories, filterMenu, formatPrice, priceFor } from "./menu.ts";

test("the full menu has 34 unique products and six without prices", () => {
  const drinks = categories.flatMap((category) => category.items);
  assert.equal(drinks.length, 34);
  assert.equal(new Set(drinks.map((drink) => drink.id)).size, drinks.length);
  assert.equal(drinks.filter((drink) => drink.price === null).length, 6);
});

test("blend prices convert to Rial and fixed prices remain unchanged", () => {
  const espresso = categories[0].items[0];
  const hotChocolate = categories[1].items[0];
  assert.equal(priceFor(espresso, "30/70"), 1_200_000);
  assert.equal(priceFor(espresso, "50/50"), 1_300_000);
  assert.equal(priceFor(hotChocolate, "30/70"), 1_900_000);
  assert.equal(priceFor(hotChocolate, "50/50"), 1_900_000);
  assert.equal(priceFor(categories[3].items[0], "50/50"), null);
});

test("category selection and cross-category multilingual search", () => {
  assert.deepEqual(filterMenu("cold", "").map((category) => category.id), ["cold"]);
  assert.deepEqual(filterMenu("cold", "ESPRESSO").flatMap((category) => category.items.map((item) => item.id)), ["espresso"]);
  assert.deepEqual(filterMenu("all", "چای ساده").flatMap((category) => category.items.map((item) => item.id)), ["black-tea"]);
  assert.equal(filterMenu("all", "nonexistent").length, 0);
});

test("diacritics, Arabic letter variants and whitespace are normalized", () => {
  assert.equal(filterMenu("all", "نسكافه").length, 1);
  assert.equal(filterMenu("all", "Nescafe").length, 1);
  assert.equal(formatPrice(1_200_000, "en"), "1,200,000");
  assert.equal(formatPrice(1_200_000, "fa"), "۱٬۲۰۰٬۰۰۰");
});
