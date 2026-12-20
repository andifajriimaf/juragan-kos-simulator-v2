import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyRatingDelta, ECONOMY_CONFIG } from '../src/data/economyConfig.ts';

const rp = ECONOMY_CONFIG.ratingPacing;

test('rating gain scales: routine smallest, upgrade medium, story largest', () => {
  const base = 3.0;
  const rawGain = 0.2;
  const routine = applyRatingDelta(base, rawGain, 'routine');
  const upgrade = applyRatingDelta(base, rawGain, 'upgrade');
  const story = applyRatingDelta(base, rawGain, 'story');

  assert.ok(routine < upgrade, 'routine gain should be smallest');
  assert.ok(upgrade < story, 'story gain should be largest');
  assert.ok(routine - base < rawGain * rp.routineGainScale + 0.001);
});

test('rating loss applies lossScale at normal rating', () => {
  const start = 4.0;
  const rawLoss = -0.3;
  const result = applyRatingDelta(start, rawLoss);
  const expectedDrop = rawLoss * rp.lossScale;
  assert.ok(Math.abs((result - start) - expectedDrop) < 0.01, `expected ~${expectedDrop}, got ${result - start}`);
});

test('soft floor reduces loss below lowRatingSoftFloor', () => {
  const low = 2.3; // Below 2.5 soft floor
  const rawLoss = -0.4;
  const result = applyRatingDelta(low, rawLoss);
  const normalLoss = rawLoss * rp.lossScale;
  const softLoss = rawLoss * rp.lossScale * rp.lowRatingLossScale;
  const actualDrop = result - low;

  assert.ok(actualDrop > normalLoss, 'soft floor should reduce drop magnitude');
  assert.ok(Math.abs(actualDrop - softLoss) < 0.01, `expected soft floor loss ~${softLoss}, got ${actualDrop}`);
});

test('rating clamped to minRating even with huge loss', () => {
  const start = 1.2;
  const hugeLoss = -5.0;
  const result = applyRatingDelta(start, hugeLoss);
  assert.equal(result, rp.minRating, 'should clamp to minRating 1.0');
});

test('rating clamped to maxRating even with huge gain', () => {
  const start = 4.8;
  const hugeGain = 3.0;
  const result = applyRatingDelta(start, hugeGain, 'story');
  assert.equal(result, rp.maxRating, 'should clamp to maxRating 5.0');
});

test('zero delta returns unchanged rating', () => {
  const start = 3.5;
  const result = applyRatingDelta(start, 0);
  assert.equal(result, start);
});
