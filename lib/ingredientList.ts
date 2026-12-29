/**
 * What a crowdsourced ingredient list IS, read from its raw text: cosmetic or
 * food, and how its names are written. Raw text rather than split names,
 * because labels separate names with commas, bullets, semicolons or nothing.
 */

/**
 * Names only a cosmetic label prints. Anything a food can also carry is left
 * out, because it says nothing about which of the two a list is: water,
 * glycerin, citric acid, cocoa butter, menthol, plain oils, the vitamins
 * (niacinamide, retinyl palmitate), stearates, titanium dioxide.
 */
const COSMETIC_NAMES = new RegExp(
  [
    /* INCI's own words for water, scent, denatured alcohol, waxes, minerals */
    String.raw`\b(?:aqua|parfum|fragrance|alcohol denat|paraffinum|petrolatum|cera alba|cera microcristallina)\b`,
    /* families with a telling beginning or ending */
    String.raw`\b(?:PEG|PPG)-?\s?\d`,
    String.raw`\b\w*(?:eth-\d+|methicone|siloxane|silanol|paraben|glucoside|sarcosinate|taurate|isethionate|propyl betaine|sultaine|carbomer|acrylate|crosspolymer|quaternium|triazone|triazine|triazole|benzoylmethane)`,
    String.raw`\b\w*(?:laur|myrist|palmit|stear|cet|cetear|behen|ole|ricinole|capryl|coc)(?:yl|eth|amide|amido\w*)\b`,
    String.raw`\b(?:coc|laur)oyl\b`,
    String.raw`\bsodium (?:laur\w+|coco\w*|olivate|palmate|palm kernelate|tallowate|hyaluronate|hydroxide)`,
    String.raw`\bnaoh\b|\bsaponified\b`,
    /* solvents, preservatives, filters and actives */
    String.raw`\bcaprylic\/capric\b|\bzinc oxide \d+(?:\.\d+)?\s?%`,
    String.raw`\b(?:butylene|pentylene|hexylene|dipropylene|caprylyl) glycol\b`,
    String.raw`\b(?:propanediol|hexanediol|phenoxyethanol|ethylhexylglycerin|chlorphenesin|\w*isothiazolinone|disodium edta|tetrasodium edta)\b`,
    String.raw`\b(?:octocrylene|avobenzone|homosalate|octisalate|\w*salicylate|\w*methoxycinnamate)\b`,
    String.raw`\b(?:retinol|panthenol|allantoin|ceramide|salicylic acid|hyaluronic acid)\b`,
    String.raw`\b(?:linalool|geraniol|citronellol|hexyl cinnamal)\b`,
    /* Latin plant names as INCI prints them */
    String.raw`\b(?:butyrospermum|cocos nucifera|simmondsia|jojoba|prunus amygdalus|ricinus|olea europaea|argania|aloe barbadensis|persea gratissima|lavandula)\b`,
    /* the same families on Portuguese, Spanish and Nordic labels */
    "sarcosinato|taurato de|cetomacrogol|petrolato|cetoestear|cetylalkohol|makrogol|parabeno|parahydroksybenzoat",
  ].join("|"),
  "i",
);

/** Names only a food label prints, as whole words. */
const FOOD_NAMES = new RegExp(
  String.raw`(?<!\p{L})(?:` +
    [
      "sugar|sucre|zucker|az[uú]car|zucchero|a[cç][uú]car|(?:glucose|corn|fructose)[ -]syrup|sirop de glucose|dextrose|maltodextrin",
      "milk cream|skim(?:med)? milk|whole milk|milk powder|milk ?fat|milk solids|butterfat|lactose|whey|casein|lait entier|lait [ée]cr[ée]m[ée]|cr[èe]me de lait",
      "yogh?urt|(?:live|lactic|yogh?urt|bacterial) cultures?|lactobacillus \\p{L}+|streptococcus thermophilus|ferments (?:lactiques|du \\p{L}+)|rennet",
      "(?:wheat|rice|maize|corn|brown rice|oat) flour|farine de \\p{L}+|(?:potato|corn|maize) starch|raising agents?|baking powder|yeast extract",
      "cocoa mass|cocoa solids|cocoa powder|cacao maigre|p[âa]te de cacao|chocolate|unroasted cacao",
    ].join("|") +
    String.raw`)(?!\p{L})`,
  "iu",
);

/** The text without the underscores the database marks allergens with: `_PARFUM_`. */
function unmarked(list: string): string {
  return list.replace(/_/g, "");
}

/** Whether the text names at least one ingredient only a cosmetic has. */
export function namesCosmetic(list: string): boolean {
  return COSMETIC_NAMES.test(unmarked(list));
}

/** Whether the text is a FOOD label's list: food names and no cosmetic one. */
export function isFoodList(list: string): boolean {
  return FOOD_NAMES.test(unmarked(list)) && !namesCosmetic(list);
}

/**
 * A product's ingredient list, unless what is stored under it is a food's.
 * Every reader goes through here, so a wrong list saved in the browser is
 * neither shown nor reasoned from.
 */
export function ingredientsOf(product: { ingredients?: string }): string | undefined {
  const list = product.ingredients;
  return list && !isFoodList(list) ? list : undefined;
}

/** Short forms a label keeps in capitals, whatever case the rest is in. */
const ABBREVIATIONS = new Set(
  (
    "AHA AMP AP BHA BHT CI DEA DMDM DNA EDTA EOP EOS FIL HC HCL HEDTA IPBC MA MEA MIPA NP " +
    "PABA PCA PEG PHA PPG PVM PVP RNA SD SE SPF TIPA USP UV UVA UVB VA VP"
  ).split(" "),
);

/** Joining words a name keeps in lower case. */
const JOINERS = new Set(["and", "of", "de", "du", "des", "et", "la", "le", "with", "may", "contain", "contains"]);

/** Above this share of capital letters a list is one printed in capitals. */
const CAPITALS = 0.6;

/**
 * A list as a label normally writes it — `AQUA/WATER, PEG-100 STEARATE` and
 * `aqua/water, peg-100 stearate` both read `Aqua/Water, PEG-100 Stearate`.
 * A list already in mixed case is left as it is, except a long word shouted
 * inside it.
 */
export function normalCase(list: string): string {
  const text = unmarked(list);
  const letters = text.match(/\p{L}/gu) ?? [];
  const capitals = letters.filter((ch) => ch !== ch.toLowerCase()).length;
  const share = letters.length ? capitals / letters.length : 0;
  const shouted = share > CAPITALS;
  const flat = capitals === 0;

  return text.replace(/\p{L}[\p{L}\p{M}]*/gu, (word, at: number) => {
    const upper = word.toUpperCase();
    const before = text[at - 1] ?? "";
    const after = text[at + word.length] ?? "";

    if (!flat && word !== upper) return word;
    if (!flat && !shouted && word.length < 5) return word;

    if (ABBREVIATIONS.has(upper)) return upper;
    /* `TEA-Lauryl Sulfate` is an abbreviation, `Tea Tree` is a plant */
    if (upper === "TEA" && after === "-") return upper;
    /* `F.I.L.` and batch codes; `C12-15`, `L-Arginine` */
    if (/\d/.test(before) || /\d/.test(after)) return word.length <= 2 ? upper : capitalise(word);
    if (before === "." || (after === "." && word.length === 1)) return word;
    if (word.length === 1) return after === "-" ? upper : word;
    /* `d'amande`, `child's` */
    if (/['’]/.test(before)) return word.toLowerCase();
    if (at > 0 && JOINERS.has(word.toLowerCase())) return word.toLowerCase();
    return capitalise(word);
  });
}

function capitalise(word: string): string {
  return word[0].toUpperCase() + word.slice(1).toLowerCase();
}
