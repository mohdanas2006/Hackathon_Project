import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import { parseChallengeDay } from '../src/utils/dayNumber.js';

describe('parseChallengeDay', () => {
  it('accepts a valid day inside the challenge range', () => {
    assert.equal(parseChallengeDay('12', 60), 12);
    assert.equal(parseChallengeDay(1, 60), 1);
    assert.equal(parseChallengeDay('60', 60), 60);
  });

  it('uses the fallback for invalid and out-of-range values', () => {
    assert.equal(parseChallengeDay('abc', 60), 12);
    assert.equal(parseChallengeDay('0', 60), 12);
    assert.equal(parseChallengeDay('61', 60), 12);
    assert.equal(parseChallengeDay('', 60), 12);
  });

  it('uses day one if the fallback itself is invalid', () => {
    assert.equal(parseChallengeDay('abc', 60, 99), 1);
    assert.equal(parseChallengeDay('abc', 0, 12), 1);
  });
});

describe('parseChallengeDay whitespace and numeric values', () => {
  it('trims whitespace around valid day strings', () => {
    assert.equal(parseChallengeDay('  8  ', 60), 8);
  });

  it('rejects fractional day values', () => {
    assert.equal(parseChallengeDay('8.5', 60), 12);
  });
});

describe('parseChallengeDay fallback boundaries', () => {
  it('accepts the final valid fallback day', () => {
    assert.equal(parseChallengeDay('bad', 60, 60), 60);
  });

  it('rejects a zero fallback and uses day one', () => {
    assert.equal(parseChallengeDay('bad', 60, 0), 1);
  });
});
