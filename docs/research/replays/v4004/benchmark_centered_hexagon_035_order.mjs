// Optional direct-predicate benchmark, INTERNAL/AI_AUTHORED.
// Run with node benchmark_centered_hexagon_035_order.mjs. No timing-based tests.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {cpus, release} from 'node:os';
import {performance} from 'node:perf_hooks';
import {isCenteredHexagon035} from './centered_hexagon_035.mjs';
import {tailSum, adjacentGap} from './centered_hexagon_035_order.mjs';

const domain = 100_000;
const expectedK = 68;
const expectedHash = '678466874ab86fa2e0d4aeabff6deda84fe1f3b70b690b8cc25b28eb0a492870';
const replaysPerSample = 24;
const warmupsPerOrder = 12;

const predicates = {H: isCenteredHexagon035, T: tailSum, S: adjacentGap};
const orders = ['HTS', 'HST', 'THS', 'TSH', 'SHT', 'STH'];
const plans = orders.map(order => {
  const [first, second, third] = [...order].map(symbol => predicates[symbol]);
  return {order, accepts: n => first(n) && second(n) && third(n), samples: []};
});

function scan(accepts) {
  let count = 0;
  for (let n = 0; n < domain; n++) if (accepts(n)) count++;
  return count;
}

for (const {accepts} of plans) {
  const bitmap = Buffer.alloc(domain / 8);
  for (let n = 0; n < domain; n++) if (accepts(n)) bitmap[n >> 3] |= 1 << (n & 7);
  assert.equal(createHash('sha256').update(bitmap).digest('hex'), expectedHash);
}
for (let repeat = 0; repeat < warmupsPerOrder; repeat++) {
  for (const {accepts} of plans) assert.equal(scan(accepts), expectedK);
}

// Forward and reversed rotations place each plan twice in every position.
// Each observation is the mean milliseconds per full scan in one timed batch.
for (let offset = 0; offset < plans.length; offset++) {
  const rotated = plans.slice(offset).concat(plans.slice(0, offset));
  for (const sequence of [rotated, [...rotated].reverse()]) {
    for (const {accepts, samples} of sequence) {
      const start = performance.now();
      for (let i = 0; i < replaysPerSample; i++) {
        if (scan(accepts) !== expectedK) throw Error('benchmark replay count mismatch');
      }
      samples.push((performance.now() - start) / replaysPerSample);
    }
  }
}

function quantile(sorted, q) {
  const rank = (sorted.length - 1) * q;
  const lower = Math.floor(rank);
  return sorted[lower] + (rank - lower) * (sorted[Math.ceil(rank)] - sorted[lower]);
}

const summaries = plans.map(({order, samples}) => {
  const sorted = [...samples].sort((a, b) => a - b);
  const q1Ms = quantile(sorted, 0.25), q3Ms = quantile(sorted, 0.75);
  return {order, medianMs: quantile(sorted, 0.5), q1Ms, q3Ms, iqrMs: q3Ms - q1Ms, samples};
});
console.log(JSON.stringify({
  classification: 'INTERNAL/AI_AUTHORED', benchmark: 'V410_035_direct_order_timing',
  node: process.version, platform: process.platform, osRelease: release(), arch: process.arch,
  cpu: cpus()[0]?.model, symbols: {H: 'centered hexagon', T: 'tail sum', S: 'adjacent step'},
  domain, expectedK, maskSha256: expectedHash, warmupsPerOrder,
  blocks: 2 * plans.length, replaysPerSample, unit: 'milliseconds per full scan', summaries,
}));
