// INTERNAL/AI_AUTHORED. Five decimal positions, interpreted as one integer.
// Classical centered hexagonal counts, OEIS A003215: https://oeis.org/A003215.
const domainSize = 100_000;
const firstRadiusBeyondDomain = 183;

export function isCenteredHexagon035(n) {
  if (!Number.isInteger(n) || n < 0 || n >= domainSize) {
    throw new RangeError('expected an integer from 0 through 99999');
  }
  if (n === 0) return false;
  // 12*(1+3*k*(k+1))-3 = (6*k+3)^2. The square check is exact in this domain.
  const discriminant = 12 * n - 3;
  const root = Math.floor(Math.sqrt(discriminant));
  return root * root === discriminant && root % 6 === 3;
}

export function compileCenteredHexagon035() {
  const mask = new Uint8Array(domainSize / 8);
  for (let n = 0; n < domainSize; n++) {
    if (isCenteredHexagon035(n)) mask[n >> 3] |= 1 << (n & 7);
  }
  return mask;
}

export function verifyCenteredHexagon035() {
  // Count axial lattice points once. Each point enters precisely when the
  // radius reaches its hexagonal distance from the center.
  const limit = firstRadiusBeyondDomain;
  const rings = new Uint32Array(limit + 1);
  for (let x = -limit; x <= limit; x++) {
    for (let y = -limit; y <= limit; y++) {
      const radius = Math.max(Math.abs(x), Math.abs(y), Math.abs(x + y));
      if (radius <= limit) rings[radius]++;
    }
  }

  let area = 0;
  const geometricMembers = new Set();
  for (let k = 0; k <= limit; k++) {
    area += rings[k];
    if (area !== 1 + 3 * k * (k + 1)) throw Error('035 axial lattice count at radius ' + k);
    if (area < domainSize) geometricMembers.add(area);
  }
  if (geometricMembers.size !== 183 || area !== 101017) throw Error('035 radius boundary');

  const mask = compileCenteredHexagon035();
  let K = 0;
  for (let n = 0; n < domainSize; n++) {
    const included = (mask[n >> 3] >> (n & 7)) & 1;
    if (Boolean(included) !== geometricMembers.has(n)) throw Error('035 membership mismatch at ' + n);
    K += included;
  }
  const controls = [
    [0, false], [1, true], [6, false], [7, true], [18, false], [19, true],
    [99918, false], [99919, true], [99920, false], [99999, false],
  ];
  for (const [n, expected] of controls) {
    if (isCenteredHexagon035(n) !== expected) throw Error('035 fixed boundary control ' + n);
  }
  return {mask, K, memberChecks: domainSize, radiusChecks: rings.length, controls: controls.length};
}
