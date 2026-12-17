/**
 * v2.85.0: one BMR rule across every calculator. With body fat, Cunningham (the lean-mass equation with
 * a published validation: ten Haaf & Weijs 2014); without, Mifflin-St Jeor. TDEE, Macro, Baseline and the
 * Deficit Planner must all start from the same number for the same person.
 */
import { describe, it, expect } from 'vitest';
import { cunningham, katchMcArdle, mifflinStJeor, selectBmr, preferredBmr, preferredBmrKey, activityOf, LEAN_MASS_PREFERRED } from '../energy.js';
import { tdeeResult, macroResult } from '../results.js';
import { simulate } from '../planner.js';
import { computeBaseline } from '../baseline.js';

const person = { kg: 80, cm: 180, age: 30, sex: 'male', activity: 'sedentary' };
const lbm = 80 * 0.85;

describe('one BMR default everywhere', () => {
  it('the rule: Cunningham with lean mass, Mifflin without', () => {
    expect(LEAN_MASS_PREFERRED).toBe('cunningham');
    expect(preferredBmrKey(lbm)).toBe('cunningham');
    expect(preferredBmrKey(null)).toBe('mifflin');
    expect(preferredBmr({ ...person, lbm })).toBeCloseTo(cunningham({ lbm }), 6);
    expect(preferredBmr({ ...person, lbm: null })).toBeCloseTo(mifflinStJeor(person), 6);
  });
  it('worked example from the BMR article: 68 kg lean mass → Cunningham 1,996, Katch-McArdle 1,839', () => {
    expect(cunningham({ lbm })).toBeCloseTo(1996, 6);
    expect(katchMcArdle({ lbm })).toBeCloseTo(1838.8, 6);
  });
  it('TDEE calculator recommends Cunningham with body fat, Mifflin without', () => {
    expect(tdeeResult({ ...person, bf: 15 }).preferred.key).toBe('cunningham');
    expect(tdeeResult({ ...person, bf: 15 }).preferred.value).toBeCloseTo(cunningham({ lbm }), 6);
    expect(tdeeResult({ ...person, bf: null }).preferred.key).toBe('mifflin');
  });
  it('Katch-McArdle is still shown beside it', () => {
    expect(tdeeResult({ ...person, bf: 15 }).formulas.map(f => f.key)).toContain('katch');
  });
  it('Macro calculator on auto uses the same BMR', () => {
    const r = macroResult({ ...person, goal: 'maintain', bf: 15 });
    expect(r.bmr).toBeCloseTo(cunningham({ lbm }), 6);
    expect(selectBmr({ ...person, lbm }, 'auto')).toBeCloseTo(r.bmr, 6);
  });
  it('Deficit planner starts from the same TDEE', () => {
    const factor = activityOf('sedentary').factor;
    const sim = simulate({ ...person, bodyFatPct: 15, activityFactor: factor, intakeKcal: 2000, days: 7 });
    expect(sim.startTdee).toBeCloseTo(cunningham({ lbm }) * factor, 6);
    const simNoBf = simulate({ ...person, bodyFatPct: null, activityFactor: factor, intakeKcal: 2000, days: 7 });
    expect(simNoBf.startTdee).toBeCloseTo(mifflinStJeor(person) * factor, 6);
  });
  it('Baseline shows the same maintenance figure as the TDEE calculator', () => {
    const b = computeBaseline({ ...person, bf: 15, goal: 'maintain' });
    const t = tdeeResult({ ...person, bf: 15 });
    expect(b.energy.preferred.tdee).toBeCloseTo(t.preferred.tdee, 6);
    expect(b.energy.preferred.key).toBe('cunningham');
  });
});
