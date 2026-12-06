// INTERNAL/AI_AUTHORED. The digit at position i lands at (i + digit) mod 5.
// Five distinct landing positions are the classical siteswap condition.
// Chung and Graham, Primitive Juggling Sequences, section 1.
// https://mathweb.ucsd.edu/~ronspubs/08_03_primitive_juggling.pdf
const period = 5;
const domain = 100_000;
const placeValues = [10_000, 1_000, 100, 10, 1];

function distinctLandings(digits) {
  let occupied = 0;
  for (let position = 0; position < period; position++) {
    const landing = (position + digits[position]) % period;
    occupied |= 1 << landing;
  }
  return occupied === 0b11111;
}

function constructMembers() {
  const members = new Set();
  let permutationCount = 0;

  // Choose a landing permutation first, then construct its 32 decimal lifts.
  function generate(remainingLandings, residueWord) {
    const position = period - remainingLandings.length;
    if (position === period) {
      permutationCount++;
      for (let lift = 0; lift < 2 ** period; lift++) {
        let word = residueWord;
        for (let i = 0; i < period; i++) {
          if (lift & (1 << i)) word += 5 * placeValues[i];
        }
        members.add(word);
      }
      return;
    }
    for (const landing of remainingLandings) {
      const residue = (landing - position + period) % period;
      generate(
        remainingLandings.filter(other => other !== landing),
        residueWord + residue * placeValues[position],
      );
    }
  }

  generate([0, 1, 2, 3, 4], 0);
  if (permutationCount !== 120 || members.size !== permutationCount * 32) {
    throw Error('031 constructive permutation/lift count');
  }
  return { members, permutationCount };
}

export function verifyCyclicLanding031() {
  const { members, permutationCount } = constructMembers();
  const mask = new Uint8Array(domain / 8);
  const controls = [
    ['00000', true], ['99999', true], ['00001', false],
    ['01234', true], ['10234', false], // Same digit multiset and sum.
  ];
  for (const [word, expected] of controls) {
    if (distinctLandings(Array.from(word, Number)) !== expected) {
      throw Error('031 fixed control ' + word);
    }
  }

  let K = 0;
  let memberChecks = 0;
  let rotationChecks = 0;
  let liftChecks = 0;
  let translationChecks = 0;
  for (let n = 0; n < domain; n++) {
    const digits = Array.from(String(n).padStart(period, '0'), Number);
    const keep = distinctLandings(digits);
    if (keep !== members.has(n)) throw Error('031 constructive parity ' + n);
    memberChecks++;
    if (keep) {
      mask[n >> 3] |= 1 << (n & 7);
      K++;
    }

    const rotated = digits.slice(1).concat(digits[0]);
    if (distinctLandings(rotated) !== keep) throw Error('031 rotation ' + n);
    rotationChecks++;

    // Adding one to every digit, wrapping at ten, translates all landing slots.
    const translated = digits.map(digit => (digit + 1) % 10);
    if (distinctLandings(translated) !== keep) throw Error('031 translation ' + n);
    translationChecks++;
    for (let i = 0; i < period; i++) {
      const original = digits[i];
      digits[i] = (original + 5) % 10;
      if (distinctLandings(digits) !== keep) throw Error('031 digit lift ' + n);
      digits[i] = original;
      liftChecks++;
    }
  }
  if (K !== 3_840) throw Error('031 finite-domain count');
  return {
    mask, K, permutationCount, memberChecks, rotationChecks, liftChecks,
    translationChecks, controls: controls.length,
  };
}
