/**
 * `npm run citations -- mark <article> <n>`: set reference n's `verified` to true.
 *
 * The old version matched each reference's lines up to (but not including) a
 * `verified:` line, then asked whether the match contained `verified:` — it never
 * could, so marking a reference that was already checked added a second
 * `verified: true` and broke the frontmatter (found in the site audit, 2026-12-02).
 *
 * Now: find the reference's block of indented lines; if it has `verified: true`,
 * change nothing; if it has `verified: false` (or any other value), set it to true
 * in place; otherwise add the line at the end of the block.
 *
 * Returns { text, status } where status is 'added' | 'updated' | 'unchanged' |
 * 'not-found'. Pure: no file access, so it can be tested.
 */
export function markReference(src, n) {
  const lines = src.split('\n');
  // Frontmatter is the text between the first two `---` lines.
  if (lines[0] !== '---') return { text: src, status: 'not-found' };
  const end = lines.indexOf('---', 1);
  if (end < 0) return { text: src, status: 'not-found' };
  const start = lines.findIndex((l, i) => i > 0 && i < end && /^references:\s*$/.test(l));
  if (start < 0) return { text: src, status: 'not-found' };

  let seen = 0;
  for (let i = start + 1; i < end; i++) {
    const l = lines[i];
    if (/^\S/.test(l)) break;                       // next top-level key: references are over
    if (!/^  -\s*text:/.test(l)) continue;
    if (++seen !== n) continue;
    // Block of this reference: following lines indented by four spaces.
    let j = i + 1;
    while (j < end && /^    \S/.test(lines[j])) j++;
    const v = lines.slice(i + 1, j).findIndex(x => /^    verified:/.test(x));
    if (v >= 0) {
      const at = i + 1 + v;
      if (/^    verified:\s*true\s*$/.test(lines[at])) return { text: src, status: 'unchanged' };
      lines[at] = '    verified: true';
      return { text: lines.join('\n'), status: 'updated' };
    }
    lines.splice(j, 0, '    verified: true');
    return { text: lines.join('\n'), status: 'added' };
  }
  return { text: src, status: 'not-found' };
}
