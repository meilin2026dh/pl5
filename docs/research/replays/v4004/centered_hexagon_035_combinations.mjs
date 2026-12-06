import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';

// Exhaust the fixed arity only: 035 AND one unordered pair of old positive masks.
// The caller has checked that 035 splits exactly one two-member signature class.
export function auditCenteredHexagonCombinations(references, target, screen, witness) {
  assert.equal(references.length, 95);
  assert.equal(target.length, 12500);
  assert.equal(screen.expanded.splitAtoms, 1);
  assert.equal(screen.expanded.minErrors, 1);
  assert.equal(screen.singleReferenceBoundary.cellSize, 2);
  assert.equal(screen.singleReferenceBoundary.minKept, 106);
  assert.equal(screen.earlyReject, 'zero_conditional_difference');
  const {included, excluded} = witness;
  const bit = (mask, n) => (mask[n >> 3] >> (n & 7)) & 1;
  assert.equal(bit(target, included), 1);
  assert.equal(bit(target, excluded), 0);

  const population = new Uint8Array(256);
  for (let i = 1; i < population.length; i++) population[i] = population[i >> 1] + (i & 1);
  const retainedBytes = [];
  for (let b = 0; b < target.length; b++) if (target[b]) retainedBytes.push(b);
  const covered = references.map(({mask}) => {
    assert.equal(mask.length, target.length);
    assert.equal(bit(mask, included), bit(mask, excluded));
    return bit(mask, included) === 1;
  });
  const targetPairs = references.map(({mask}) =>
    retainedBytes.reduce((n, b) => n + population[target[b] & mask[b]], 0));

  const cap = screen.singleReferenceBoundary.gateCap;
  let pairs = 0, empty = 0, capped = 0, cappedAllStrict = 0, retainsDistinction = 0;
  let minPreserving = Infinity, cappedPreserving = 0;
  const qualifying = [], exactSets = new Set(), bySize = {};
  for (let i = 0; i < references.length; i++) {
    const left = references[i];
    for (let j = i + 1; j < references.length; j++) {
      const right = references[j];
      pairs++;
      // Both old masks are constant on every old signature class. The sole
      // minority error survives precisely when both retain its class.
      const splits = covered[i] && covered[j];
      const bytes = Buffer.alloc(retainedBytes.length);
      let K = 0;
      for (let k = 0; k < retainedBytes.length; k++) {
        const b = retainedBytes[k];
        bytes[k] = target[b] & left.mask[b] & right.mask[b];
        K += population[bytes[k]];
      }
      if (splits) {
        retainsDistinction++;
        minPreserving = Math.min(minPreserving, K);
        if (K <= cap) cappedPreserving++;
      }
      if (K === 0) empty++;
      if (K < 1 || K > cap) continue;
      capped++;
      let without035 = 0;
      for (let b = 0; b < target.length; b++) without035 += population[left.mask[b] & right.mask[b]];
      const margins = {remove035: without035 - K, removeLeft: targetPairs[j] - K,
                       removeRight: targetPairs[i] - K};
      const minMargin = Math.min(...Object.values(margins));
      assert.ok(minMargin >= 0);
      if (minMargin === 0) continue;
      cappedAllStrict++;
      if (!splits) continue;
      // The fixed list of potentially nonzero bytes gives an injective key
      // on subsets of 035. Compare exact bytes, independently of the digest.
      exactSets.add(bytes.toString('hex'));
      bySize[K] = (bySize[K] ?? 0) + 1;
      const full = Buffer.alloc(target.length);
      for (let k = 0; k < retainedBytes.length; k++) full[retainedBytes[k]] = bytes[k];
      const maskSha256 = createHash('sha256').update(full).digest('hex');
      qualifying.push({references: [left.id, right.id], K, margins, maskSha256});
    }
  }

  assert.deepEqual([pairs, empty, retainsDistinction, capped, cappedAllStrict, qualifying.length,
                    exactSets.size], [4465, 1007, 1653, 1706, 1157, 69, 68]);
  const minK = Math.min(...qualifying.map(row => row.K));
  assert.equal(minPreserving, minK);
  assert.equal(cappedPreserving, qualifying.length);
  assert.equal(bySize[100], 2);
  const minima = qualifying.filter(row => row.K === minK);
  assert.deepEqual(minima, [{
    references: ['legacy:legacy.tail_sum', 'nine.step_ge7'], K: 68,
    margins: {remove035: 49942, removeLeft: 38, removeRight: 60},
    maskSha256: '678466874ab86fa2e0d4aeabff6deda84fe1f3b70b690b8cc25b28eb0a492870',
  }]);
  return {classification: 'INTERNAL/AI_AUTHORED', experiment: 'V410_035_two_reference_intersections',
          cap, pairs, empty, retainsDistinction, minPreserving, cappedPreserving, capped, cappedAllStrict,
          qualifyingPairs: qualifying.length, distinctQualifyingSets: exactSets.size,
          minK, minima, bySize, qualifying};
}
