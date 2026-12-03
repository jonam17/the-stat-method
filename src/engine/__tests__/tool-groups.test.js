/**
 * TOOL_GROUPS orders the tools hub and the footer's Tools column (site audit 2026-12). A tool whose
 * category is missing from it would vanish from both, so every live tool's category must be listed.
 */
import { describe, it, expect } from 'vitest';
import { TOOLS, TOOL_GROUPS } from '../../data/tools.js';

describe('TOOL_GROUPS', () => {
  it('lists every live tool category exactly once', () => {
    const used = new Set(TOOLS.filter(t => t.live).map(t => t.category));
    for (const c of used) expect(TOOL_GROUPS, c).toContain(c);
    expect(new Set(TOOL_GROUPS).size).toBe(TOOL_GROUPS.length);
  });
});
