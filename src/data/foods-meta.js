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
export function foodPageTitle(d) {
  return `${d.searchName ?? titleCase(d.name)} Nutrition Facts: Calories, Protein, Carbs, Fat`;
}
