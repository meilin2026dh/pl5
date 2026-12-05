// INTERNAL/AI_AUTHORED. Scalar short-circuit calls on the frozen 68-member set.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {isCenteredHexagon035} from './centered_hexagon_035.mjs';
import {auditOrder} from './triple_order_v4024.mjs';

export function tailSum(n) {
  const sum = (Math.floor(n / 10) % 10) + (n % 10);
  return sum >= 4 && sum <= 14;
}

export function adjacentGap(n) {
  let previous = n % 10;
  for (let pair = 0; pair < 4; pair++) {
    n = Math.floor(n / 10);
    const next = n % 10;
    if (Math.abs(next - previous) > 6) return false;
    previous = next;
  }
  return true;
}

const predicates = {hexagon: isCenteredHexagon035, tailSum, adjacentGap};
const orders = [
  ['hexagon', 'tailSum', 'adjacentGap'], ['hexagon', 'adjacentGap', 'tailSum'],
  ['tailSum', 'hexagon', 'adjacentGap'], ['tailSum', 'adjacentGap', 'hexagon'],
  ['adjacentGap', 'hexagon', 'tailSum'], ['adjacentGap', 'tailSum', 'hexagon'],
];

export function auditCenteredHexagonOrder(references, hexagonMask, combination) {
  const domain = 100_000;
  const [minimum] = combination.minima;
  assert.equal(combination.minima.length, 1);
  assert.equal(minimum.K, 68);
  assert.deepEqual(minimum.references, ['legacy:legacy.tail_sum', 'nine.step_ge7']);
  const masks = {hexagon: hexagonMask, tailSum: references.find(r => r.id === minimum.references[0]).mask,
                 adjacentGap: references.find(r => r.id === minimum.references[1]).mask};
  for (const [id, test] of Object.entries(predicates)) {
    const mask = masks[id];
    assert.equal(mask.length * 8, domain);
    for (let n = 0; n < domain; n++)
      assert.equal(Number(test(n)), (mask[n >> 3] >> (n & 7)) & 1);
  }
  const expected = Buffer.from(hexagonMask.map((v, b) => v & masks.tailSum[b] & masks.adjacentGap[b]));
  const rows = orders.map(order => {
    const stages = order.map(rule => ({rule, entered: 0, passed: 0}));
    const members = Buffer.alloc(expected.length);
    for (let n = 0; n < domain; n++) {
      for (const stage of stages) {
        stage.entered++;
        if (!predicates[stage.rule](n)) break;
        stage.passed++;
        if (stage === stages[2]) members[n >> 3] |= 1 << (n & 7);
      }
    }
    assert.deepEqual(members, expected);
    const maskSha256 = createHash('sha256').update(members).digest('hex');
    assert.equal(maskSha256, minimum.maskSha256);
    assert.equal(stages[2].passed, minimum.K);
    assert.deepEqual(stages.map(s => s.entered), [domain, stages[0].passed, stages[1].passed]);
    const calls = stages.reduce((sum, s) => sum + s.entered, 0);
    const hexagonCalls = stages.find(s => s.rule === 'hexagon').entered;
    return {stages, calls, hexagonCalls, digitRuleCalls: calls - hexagonCalls, maskSha256};
  });
  assert.deepEqual(rows.map(row => row.calls), [100311, 100289, 180128, 230010, 163054, 212958]);

  // Cross-check the existing mask-based order formula against direct predicate calls.
  const rules = Object.entries(masks).map(([id, mask]) => ({id, mask, discovery: id === 'hexagon'}));
  const {scenarios} = auditOrder(rules, domain);
  const work = (row, hexagonCost, digitCost) => row.hexagonCalls * hexagonCost + row.digitRuleCalls * digitCost;
  for (const {referenceCost, discoveryCost, groups} of scenarios) {
    const costs = rows.map(row => work(row, discoveryCost, referenceCost));
    assert.equal(costs[0], groups[1].inputWork);
    assert.equal(Math.min(...costs), groups[1].optimalWork);
  }

  // For unit-cost digit rules the six weighted costs are lines in the hexagon price.
  // Endpoint comparisons certify each intervening interval by linearity.
  function winningOrders(numerator, denominator) {
    const costs = rows.map(row => work(row, numerator, denominator));
    const low = Math.min(...costs);
    return orders.filter((order, i) => costs[i] === low);
  }
  const breakpoints = [
    {numerator: 99817, denominator: 37052, tiedOrders: [orders[1], orders[4]]},
    {numerator: 31421, denominator: 6469, tiedOrders: [orders[4], orders[5]]},
  ];
  for (const point of breakpoints)
    assert.deepEqual(winningOrders(point.numerator, point.denominator), point.tiedOrders);
  const unitCostWinner = winningOrders(1, 1);
  assert.deepEqual(unitCostWinner, [orders[1]]);
  assert.deepEqual(winningOrders(0, 1), [orders[1]]);
  const minSlope = Math.min(...rows.map(row => row.hexagonCalls));
  assert.equal(rows[5].hexagonCalls, minSlope);
  assert.deepEqual(winningOrders(5, 1), [orders[5]]);
  return {classification: 'INTERNAL/AI_AUTHORED', experiment: 'V410_035_minimum_execution_order',
          domain, K: minimum.K, rows, unitCostWinner: unitCostWinner[0], breakpoints};
}
