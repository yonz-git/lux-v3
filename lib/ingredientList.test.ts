import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { CATALOG, sizeInMl } from "@/features/products/products";
import { hasReadableIngredients } from "@/lib/actives";
import { ingredientsOf, isFoodList, namesCosmetic, normalCase } from "@/lib/ingredientList";

const FOODS = {
  yogurt: "milk cream, cream, sugar, banana, bacteria",
  "chocolate bar": "Milk chocolate (sugar, cocoa butter, skim milk, chocolate, milkfat, lactose, soy lecithin, artificial flavor).",
  "chocolate buttons": "Unroasted Cacao**, Coconut Sugar **, Cocoa Butter*, Live Culture: Lactobacillus Acidophilus",
  cookies: "Brown rice flour, sugar, palm oil, maize flour, whole lemon 5.6%, potato starch, corn syrup, corn starch.",
  spread: "Ingrédients: sucre, huiles végétales (palme, colza), noisettes* 13 %, cacao maigre en poudre 9 %",
  "fortified cereal": "Corn, sugar, niacinamide, zinc oxide, vitamin A palmitate, magnesium stearate",
};

const COSMETICS = {
  bullets: "609905 19 - INGREDIENTS : AQUA / WATER • GLYCERIN • ALCOHOL DENAT. • PROPYLENE GLYCOL • PANTHENOL",
  semicolons: "Aqua (water) ; glycerin ; butyrospermum parkii (shea) butter ; stearyl alcohol",
  Portuguese: "ÁGUA, LAUROIL SARCOSINATO DE SÓDIO, COCOAMIDOPROPIL HIDROXISSULTAÍNA, GLICEROL, NICOTINAMIDA",
  percentages: "Octocrylene 8.0 % w/w, Butyl Methoxydibenzoylmethane 5.0 % w/w, Octyl Salicylate 5.0 % w/w",
  "banana shampoo": "AQUA/WATER, SODIUM LAURYL SULFATE, COCO-GLUCOSIDE, MUSA PARADISIACA FRUIT JUICE/ BANANA FRUIT JUICE",
  "sugar scrub": "Sucrose, Sugar, Cocos Nucifera Oil, Honey, Parfum",
};

describe("isFoodList", () => {
  for (const [name, list] of Object.entries(FOODS)) {
    it(`catches ${name}`, () => {
      assert.equal(isFoodList(list), true);
      assert.equal(namesCosmetic(list), false);
    });
  }
  for (const [name, list] of Object.entries(COSMETICS)) {
    it(`keeps a cosmetic list: ${name}`, () => {
      assert.equal(isFoodList(list), false);
      assert.equal(namesCosmetic(list), true);
    });
  }
});

describe("the catalogue", () => {
  it("carries a cosmetic list and a size on every product", () => {
    for (const p of CATALOG) {
      assert.ok(p.ingredients && namesCosmetic(p.ingredients) && !isFoodList(p.ingredients), p.id);
      assert.ok(sizeInMl(p.size), p.id);
    }
  });
});

describe("a food list saved with a product", () => {
  const saved = { id: "x", name: "Banana", brand: "B", size: "100 g", ingredients: FOODS.yogurt };
  it("is neither shown nor reasoned from", () => {
    assert.equal(ingredientsOf(saved), undefined);
    assert.equal(hasReadableIngredients(saved), false);
  });
});

describe("normalCase", () => {
  const cases: [string, string][] = [
    ["AQUA/WATER, GLYCERIN, PEG-100 STEARATE", "Aqua/Water, Glycerin, PEG-100 Stearate"],
    ["GLYCINE SOJA OIL/SOYBEAN OIL, PARFUM/FRAGRANCE (F.I.L. Z70044907/1).", "Glycine Soja Oil/Soybean Oil, Parfum/Fragrance (F.I.L. Z70044907/1)."],
    ["CERAMIDE NP, DISODIUM EDTA, C12-15 ALKYL BENZOATE, 1,2-HEXANEDIOL", "Ceramide NP, Disodium EDTA, C12-15 Alkyl Benzoate, 1,2-Hexanediol"],
    ["MELALEUCA (TEA TREE) OIL, TEA-LAURYL SULFATE, CI 77891", "Melaleuca (Tea Tree) Oil, TEA-Lauryl Sulfate, CI 77891"],
    ["aqua, glycerin, peg-40 stearate, c12-15 alkyl benzoate", "Aqua, Glycerin, PEG-40 Stearate, C12-15 Alkyl Benzoate"],
    ["Aqua, Glycerin, _PARFUM_, BHT", "Aqua, Glycerin, Parfum, BHT"],
    ["Aqua, Lanolin Alcohol (Eucerit®), Parfum", "Aqua, Lanolin Alcohol (Eucerit®), Parfum"],
  ];
  for (const [label, normal] of cases) it(label, () => assert.equal(normalCase(label), normal));
});

describe("sizeInMl", () => {
  it("spaces a weight and leaves it in grams", () => {
    assert.equal(sizeInMl("454g"), "454 g");
    assert.equal(sizeInMl("100 g"), "100 g");
    assert.equal(sizeInMl("250ml"), "250 ml");
  });
});
