/** Food groups in display order (kept free of astro:content so tests can import it). */
export const FOOD_GROUPS = [
  { key: 'fruits', label: 'Fruits' },
  { key: 'vegetables', label: 'Vegetables' },
  { key: 'grains', label: 'Grains' },
  { key: 'legumes', label: 'Beans, lentils and soy' },
  { key: 'nuts', label: 'Nuts, seeds and nut butters' },
  { key: 'meat', label: 'Meat and poultry' },
  { key: 'fish', label: 'Fish' },
  { key: 'eggs-dairy', label: 'Eggs and dairy' },
];
export const FOODS_SOURCE = {
  title: 'USDA FoodData Central, SR Legacy',
  url: 'https://fdc.nal.usda.gov/',
  release: 'April 2018 (final release)',
};

/**
 * Page title for a food (v2.64.2, from the 12/6 Search Console read: food pages rank near page one for
 * "banana nutrition facts", "apple calories", "salmon calories" but the old title, "Bananas — Foods —
 * Library — The Stat Method", contained none of those words). Leads with what people type; no brand,
 * because the longest name must stay within the audit's 65-character limit (Google shows the site name
 * separately).
 */
export const titleCase = s => s.replace(/\b([a-z])/g, c => c.toUpperCase());
export function foodPageTitle(d, slug) {
  const name = titleCase(d.searchName ?? d.name);
  // v2.84.0: "Sweet potato" printed in lower case; every word is now capitalised. Where Search Console
  // showed people searching "calories in <food>" more than "<food> nutrition facts", calories lead.
  return CALORIES_FIRST.has(slug)
    ? `${name} Calories & Nutrition Facts: Protein, Carbs, Fat`
    : `${name} Nutrition Facts: Calories, Protein, Carbs, Fat`;
}

/** Foods whose main search in the 12/16 export was "calories in …" (sweet potato: 132 impressions). */
export const CALORIES_FIRST = new Set(['sweet-potatoes']);

/**
 * Meta description with the answer in it (v2.84.0): the numbers for the first form's USDA serving, so
 * the search result itself says how many calories and grams of protein are in one, and why to click
 * (the other forms and the amount calculator). Falls back to the lead line when it would not fit.
 */
const r1 = x => (Math.round(x * 10) / 10).toLocaleString('en-US');
export function foodMetaDescription(d, fallback, max = 160) {
  const v = d.forms[0];
  const g = v.serving ? v.serving.g : 100;
  const k = g / 100;
  const label = v.serving?.label;
  const amount = !label ? '100 g' : label.includes('(') ? `${label}, ${g} g` : `${label} (${g} g)`;
  let form = v.name.split(',')[0].trim();
  form = /^Atlantic\b/.test(form) ? form : form.toLowerCase();
  if ((form.match(/\(/g) || []).length !== (form.match(/\)/g) || []).length) form = form.replace(/\s*\(.*$/, '');
  const nums = `${Math.round(v.per100.kcal * k)} calories, ${r1(v.per100.protein * k)} g protein, ${r1(v.per100.carbs * k)} g carbs, ${r1(v.per100.fat * k)} g fat`;
  const more = d.forms.length > 1 ? ' Other forms and any amount in the calculator. USDA data.' : ' Any amount in the calculator. USDA data.';
  const head = d.name.toLowerCase().includes(form.toLowerCase()) ? `${d.name}, ${amount}` : `${d.name}, ${form}, ${amount}`;
  const options = [
    `${head}: ${nums}.${more}`,
    `${head}: ${nums}. More forms in the calculator.`,
    `${d.name}, ${amount}: ${nums}.${more}`,
    `${head}: ${nums}. USDA data.`,
    `${d.name}, ${amount}: ${nums}.`,
  ];
  return options.find(o => o.length <= max) ?? fallback;
}

