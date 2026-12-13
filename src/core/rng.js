// Deterministic PRNG & Fate Dice probability engine

export function hashSeed(seedStr) {
  let h = 2166136261 >>> 0;
  const s = String(seedStr || 'ASHEN-CROWN');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function createRng(seedStr) {
  let state = hashSeed(seedStr) || 0x9e3779b9;
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    int(min, max) {
      return Math.floor(next() * (max - min + 1)) + min;
    },
    pick(arr) {
      return arr[Math.floor(next() * arr.length)];
    },
    shuffle(arr) {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    },
    chance(probability) {
      return next() < probability;
    }
  };
}

const RUNE_BY_FACE = [
  null,
  { rune: 'ABYSS', label: '심연' },
  { rune: 'MOON', label: '달' },
  { rune: 'SUN', label: '태양' },
  { rune: 'MOON', label: '달' },
  { rune: 'SUN', label: '태양' },
  { rune: 'ABYSS', label: '심연' }
];

export function rollSingleFateDie(rng) {
  const value = rng.int(1, 6);
  const meta = RUNE_BY_FACE[value];
  return { value, rune: meta.rune, label: meta.label };
}

export function rollFateDice(rng, lockedIndices = [], currentDice = []) {
  const nextDice = [];
  for (let i = 0; i < 3; i++) {
    if (lockedIndices.includes(i) && currentDice[i]) {
      nextDice.push({ ...currentDice[i] });
    } else {
      nextDice.push(rollSingleFateDie(rng));
    }
  }
  return nextDice;
}

export function calculateFateOdds(dice = [], gambitBoost = 0, relicCritBonus = 0) {
  const safeDice = dice.length === 3 ? dice : [
    { value: 3, rune: 'SUN', label: '태양' },
    { value: 3, rune: 'SUN', label: '태양' },
    { value: 3, rune: 'SUN', label: '태양' }
  ];
  const sum = safeDice.reduce((acc, d) => acc + d.value, 0);
  const runes = safeDice.map((d) => d.rune);
  const uniqueRunes = new Set(runes);

  let resonanceLabel = '단일 문양';
  let resonanceMultiplier = 1.0;
  if (uniqueRunes.size === 1) {
    resonanceLabel = `삼중 공명 (${safeDice[0].label})`;
    resonanceMultiplier = 1.85;
  } else if (uniqueRunes.size === 3) {
    resonanceLabel = '삼위일체 균형';
    resonanceMultiplier = 1.55;
  } else {
    resonanceLabel = '이중 공명';
    resonanceMultiplier = 1.25;
  }

  const rawCrit = Math.round((sum / 18) * 55 + gambitBoost + relicCritBonus);
  const critChance = Math.max(5, Math.min(95, rawCrit));

  // Gambit reroll success probability increases when current sum is low
  const gambitSuccessProb = Math.max(
    0.35,
    Math.min(0.85, Number((0.88 - sum * 0.028).toFixed(2)))
  );
  const backlashProb = Number((1 - gambitSuccessProb).toFixed(2));

  const expectedValueFactor = Number(
    (((critChance / 100) * 1.5 + (1 - critChance / 100) * 1.0) * resonanceMultiplier).toFixed(2)
  );

  return {
    sum,
    critChance,
    resonanceLabel,
    resonanceMultiplier,
    gambitSuccessProb,
    backlashProb,
    expectedValueFactor
  };
}
