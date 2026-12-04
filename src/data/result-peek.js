// Phone result bar on tool pages (v2.62.0).
/** Headline value for the phone result bar: "16.4" + "% ± 3.5" → "16.4%"; "2,970" + "kcal/day" → "2,970 kcal/day". */
export function peekValue(num, unit = '') {
  if (!num) return '';
  const u = unit.trim().split(/\s*±/)[0].trim();
  if (!u) return num;
  return /^[a-z]/i.test(u) ? `${num} ${u}` : `${num}${u}`;
}
