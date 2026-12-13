// Bespoke 2D Anime Bishoujo SVG Character Portraits, Expressions & Scene Art

const CHARACTER_DESIGNS = {
  seraphina: {
    hairMain: '#e8edf7',
    hairShade: '#b8c4dc',
    hairStyle: 'long-straight',
    eyeColor: '#f59e0b',
    eyeHighlight: '#fef08a',
    outfitMain: '#f8fafc',
    outfitTrim: '#d4a853',
    ribbonColor: '#e11d48',
    headgear: 'tiara'
  },
  lilithbelle: {
    hairMain: '#c084fc',
    hairShade: '#7e22ce',
    hairStyle: 'twintails',
    eyeColor: '#38bdf8',
    eyeHighlight: '#e0f2fe',
    outfitMain: '#2e1065',
    outfitTrim: '#f4d483',
    ribbonColor: '#f472b6',
    headgear: 'witch-hat'
  },
  ayame: {
    hairMain: '#27273a',
    hairShade: '#141422',
    hairStyle: 'ponytail',
    eyeColor: '#f43f5e',
    eyeHighlight: '#fecdd3',
    outfitMain: '#1f1b2e',
    outfitTrim: '#fb7185',
    ribbonColor: '#e11d48',
    headgear: 'hairpin'
  },
  claire: {
    hairMain: '#fde68a',
    hairShade: '#d97706',
    hairStyle: 'bob',
    eyeColor: '#a855f7',
    eyeHighlight: '#f3e8ff',
    outfitMain: '#1e1b2e',
    outfitTrim: '#f8fafc',
    ribbonColor: '#c084fc',
    headgear: 'veil'
  },
  noctis: {
    hairMain: '#f3e8ff',
    hairShade: '#cbd5e1',
    hairStyle: 'medium-wave',
    eyeColor: '#fbbf24',
    eyeHighlight: '#fef9c3',
    outfitMain: '#1e293b',
    outfitTrim: '#38bdf8',
    ribbonColor: '#f59e0b',
    headgear: 'fox-ears'
  },
  isolde: {
    hairMain: '#fda4af',
    hairShade: '#be123c',
    hairStyle: 'long-curl',
    eyeColor: '#10b981',
    eyeHighlight: '#d1fae5',
    outfitMain: '#4c0519',
    outfitTrim: '#f4d483',
    ribbonColor: '#fb7185',
    headgear: 'crown'
  },
  beatrice: {
    hairMain: '#fdba74',
    hairShade: '#ea580c',
    hairStyle: 'ponytail',
    eyeColor: '#38bdf8',
    eyeHighlight: '#bae6fd',
    outfitMain: '#334155',
    outfitTrim: '#f4d483',
    ribbonColor: '#fb923c',
    headgear: 'hairpin'
  },
  rosalin: {
    hairMain: '#9f1239',
    hairShade: '#4c0519',
    hairStyle: 'bob',
    eyeColor: '#fbbf24',
    eyeHighlight: '#fef08a',
    outfitMain: '#1e1b2e',
    outfitTrim: '#fb7185',
    ribbonColor: '#e11d48',
    headgear: 'veil'
  },
  astrid: {
    hairMain: '#ef4444',
    hairShade: '#991b1b',
    hairStyle: 'long-straight',
    eyeColor: '#f59e0b',
    eyeHighlight: '#fef08a',
    outfitMain: '#450a0a',
    outfitTrim: '#f4d483',
    ribbonColor: '#f97316',
    headgear: 'crown'
  },
  selene: {
    hairMain: '#bae6fd',
    hairShade: '#0284c7',
    hairStyle: 'long-straight',
    eyeColor: '#e2e8f0',
    eyeHighlight: '#ffffff',
    outfitMain: '#0f172a',
    outfitTrim: '#38bdf8',
    ribbonColor: '#7dd3fc',
    headgear: 'tiara'
  },
  camilla: {
    hairMain: '#ddd6fe',
    hairShade: '#8b5cf6',
    hairStyle: 'long-curl',
    eyeColor: '#c084fc',
    eyeHighlight: '#f3e8ff',
    outfitMain: '#2e1065',
    outfitTrim: '#f8fafc',
    ribbonColor: '#a855f7',
    headgear: 'veil'
  },
  aurelia: {
    hairMain: '#fef08a',
    hairShade: '#ca8a04',
    hairStyle: 'long-curl',
    eyeColor: '#f43f5e',
    eyeHighlight: '#ffe4e6',
    outfitMain: '#fffbeb',
    outfitTrim: '#d4a853',
    ribbonColor: '#e11d48',
    headgear: 'crown'
  },
  velvet: {
    hairMain: '#e879f9',
    hairShade: '#86198f',
    hairStyle: 'twintails',
    eyeColor: '#a855f7',
    eyeHighlight: '#fae8ff',
    outfitMain: '#1e1035',
    outfitTrim: '#e879f9',
    ribbonColor: '#c084fc',
    headgear: 'fox-ears'
  },
  elysia: {
    hairMain: '#f5d0fe',
    hairShade: '#a21caf',
    hairStyle: 'long-curl',
    eyeColor: '#fbbf24',
    eyeHighlight: '#ffffff',
    outfitMain: '#181028',
    outfitTrim: '#f4d483',
    ribbonColor: '#f472b6',
    headgear: 'crown'
  }
};

export function renderBishoujoSvg(charId = 'seraphina', expression = 'neutral') {
  const c = CHARACTER_DESIGNS[charId] || CHARACTER_DESIGNS.seraphina;
  const uid = `${charId}_${expression}_${Math.floor(Math.random() * 10000)}`;

  // Back hair layer
  let backHair = '';
  if (c.hairStyle === 'twintails') {
    backHair = `
      <path d="M36 42 Q14 66 20 112 Q32 104 38 74 Z" fill="${c.hairShade}" />
      <path d="M84 42 Q106 66 100 112 Q88 104 82 74 Z" fill="${c.hairShade}" />
      <circle cx="34" cy="40" r="5" fill="${c.ribbonColor}" />
      <circle cx="86" cy="40" r="5" fill="${c.ribbonColor}" />
    `;
  } else if (c.hairStyle === 'ponytail') {
    backHair = `
      <path d="M76 28 Q106 42 98 98 Q84 82 78 52 Z" fill="${c.hairShade}" />
      <path d="M72 26 L84 22 L80 34 Z" fill="${c.ribbonColor}" />
    `;
  } else if (c.hairStyle === 'long-curl') {
    backHair = `
      <path d="M32 38 C20 65 24 98 30 118 H90 C96 98 100 65 88 38 Z" fill="${c.hairShade}" />
    `;
  } else if (c.hairStyle === 'bob') {
    backHair = `
      <path d="M33 38 C26 58 28 78 38 86 H82 C92 78 94 58 87 38 Z" fill="${c.hairShade}" />
    `;
  } else {
    backHair = `
      <path d="M33 36 L26 118 H94 L87 36 Z" fill="${c.hairShade}" />
    `;
  }

  // Headgear layer
  let headgearSvg = '';
  if (c.headgear === 'witch-hat') {
    headgearSvg = `
      <ellipse cx="60" cy="27" rx="44" ry="8" fill="#1e1035" stroke="${c.outfitTrim}" stroke-width="1.5" />
      <path d="M36 27 L58 2 L82 27 Z" fill="#2e1065" stroke="${c.outfitTrim}" stroke-width="1.5" />
      <path d="M46 21 H74" stroke="${c.ribbonColor}" stroke-width="3" />
    `;
  } else if (c.headgear === 'tiara' || c.headgear === 'crown') {
    headgearSvg = `
      <path d="M40 24 L47 12 L54 20 L60 9 L66 20 L73 12 L80 24 Z" fill="${c.outfitTrim}" stroke="#fffbeb" stroke-width="1" />
      <circle cx="60" cy="18" r="2.2" fill="${c.ribbonColor}" />
    `;
  } else if (c.headgear === 'veil') {
    headgearSvg = `
      <path d="M32 32 Q60 12 88 32 L96 86 Q60 76 24 86 Z" fill="rgba(255,255,255,0.12)" stroke="${c.outfitTrim}" stroke-width="1.2" />
    `;
  } else if (c.headgear === 'fox-ears') {
    headgearSvg = `
      <polygon points="34,30 28,8 48,22" fill="${c.hairMain}" stroke="${c.hairShade}" stroke-width="1.5" />
      <polygon points="36,27 32,13 45,22" fill="#fbcfe8" />
      <polygon points="86,30 92,8 72,22" fill="${c.hairMain}" stroke="${c.hairShade}" stroke-width="1.5" />
      <polygon points="84,27 88,13 75,22" fill="#fbcfe8" />
    `;
  } else {
    headgearSvg = `
      <path d="M74 26 L84 22 L81 31 Z" fill="${c.ribbonColor}" />
      <circle cx="79" cy="26" r="2.5" fill="${c.outfitTrim}" />
    `;
  }

  // Facial expressions
  const isBlush = expression === 'blush' || expression === 'smile';
  const isFierce = expression === 'fierce' || expression === 'awakened';
  const browLeft = isFierce ? 'M43 44 L53 47' : expression === 'blush' ? 'M43 46 Q48 43 53 46' : 'M43 45 Q48 43 53 45';
  const browRight = isFierce ? 'M77 44 L67 47' : expression === 'blush' ? 'M67 46 Q72 43 77 46' : 'M67 45 Q72 43 77 45';
  const mouthSvg =
    expression === 'smile' || expression === 'blush'
      ? '<path d="M55 69 Q60 74 65 69" stroke="#e11d48" stroke-width="1.8" fill="rgba(251,113,133,0.35)" stroke-linecap="round" />'
      : isFierce
      ? '<path d="M56 70 Q60 67 64 70" stroke="#be123c" stroke-width="1.8" fill="none" stroke-linecap="round" />'
      : '<path d="M57 70 Q60 71.5 63 70" stroke="#be123c" stroke-width="1.6" fill="none" stroke-linecap="round" />';

  const rightEyeColor = charId === 'elysia' ? '#a855f7' : c.eyeColor;

  return `
    <svg viewBox="0 0 120 132" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="skin_${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fff1eb" />
          <stop offset="100%" stop-color="#fbd5c8" />
        </linearGradient>
        <linearGradient id="outfit_${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c.outfitMain}" />
          <stop offset="100%" stop-color="#0f0d18" />
        </linearGradient>
      </defs>

      ${backHair}

      <!-- Neck & Bust Outfit -->
      <rect x="53" y="75" width="14" height="16" rx="5" fill="url(#skin_${uid})" />
      <path d="M24 132 C26 102 40 90 60 90 C80 90 94 102 96 132 Z" fill="url(#outfit_${uid})" stroke="${c.outfitTrim}" stroke-width="1.8" />
      <path d="M46 91 L60 112 L74 91" fill="#fff5f7" opacity="0.9" />
      <!-- Ornate Ribbon / Brooch -->
      <path d="M50 96 L60 102 L70 96 L67 107 L60 103 L53 107 Z" fill="${c.ribbonColor}" />
      <circle cx="60" cy="101" r="3.2" fill="${c.outfitTrim}" />

      <!-- Anime Face Contour -->
      <path d="M38 44 C38 28 82 28 82 44 C82 64 71 78 60 79 C49 78 38 64 38 44 Z" fill="url(#skin_${uid})" />

      <!-- Cheek Blush -->
      ${
        isBlush
          ? `<ellipse cx="45" cy="61" rx="5.5" ry="2.6" fill="#fb7185" opacity="0.48" />
             <ellipse cx="75" cy="61" rx="5.5" ry="2.6" fill="#fb7185" opacity="0.48" />`
          : `<ellipse cx="45" cy="61" rx="4.5" ry="2" fill="#fda4af" opacity="0.25" />
             <ellipse cx="75" cy="61" rx="4.5" ry="2" fill="#fda4af" opacity="0.25" />`
      }

      <!-- Eyebrows -->
      <path d="${browLeft}" stroke="${c.hairShade}" stroke-width="1.6" stroke-linecap="round" />
      <path d="${browRight}" stroke="${c.hairShade}" stroke-width="1.6" stroke-linecap="round" />

      <!-- Left Anime Eye -->
      <ellipse cx="48" cy="54" rx="5.6" ry="6.4" fill="#ffffff" />
      <ellipse cx="48.4" cy="54.6" rx="4.3" ry="5.2" fill="${c.eyeColor}" />
      <circle cx="48.4" cy="55" r="2.2" fill="#181226" />
      <circle cx="46.6" cy="52.4" r="1.7" fill="${c.eyeHighlight}" />
      <path d="M42 50 Q48 46.5 54 50.5" stroke="#1e1630" stroke-width="2.2" stroke-linecap="round" />

      <!-- Right Anime Eye -->
      <ellipse cx="72" cy="54" rx="5.6" ry="6.4" fill="#ffffff" />
      <ellipse cx="71.6" cy="54.6" rx="4.3" ry="5.2" fill="${rightEyeColor}" />
      <circle cx="71.6" cy="55" r="2.2" fill="#181226" />
      <circle cx="69.8" cy="52.4" r="1.7" fill="${c.eyeHighlight}" />
      <path d="M66 50.5 Q72 46.5 78 50" stroke="#1e1630" stroke-width="2.2" stroke-linecap="round" />

      <!-- Delicate Nose & Mouth -->
      <circle cx="60" cy="62" r="0.9" fill="#d99b8c" />
      ${mouthSvg}

      <!-- Front Bangs & Side Locks -->
      <path d="M35 48 C34 24 86 24 85 48 C81 36 74 33 69 44 C66 34 62 32 60 45 C57 32 53 34 50 44 C45 33 39 36 35 48 Z" fill="${c.hairMain}" />
      <path d="M36 42 Q33 64 41 78 Q42 60 41 46 Z" fill="${c.hairMain}" />
      <path d="M84 42 Q87 64 79 78 Q78 60 79 46 Z" fill="${c.hairMain}" />

      ${headgearSvg}
    </svg>
  `;
}

export function renderClassPortraitSvg(classId) {
  const map = {
    vanguard: 'seraphina',
    arcanist: 'lilithbelle',
    shadowblade: 'ayame'
  };
  return renderBishoujoSvg(map[classId] || 'seraphina', 'smile');
}

export function renderEnemySvg(enemyId, tier = 'normal') {
  const map = {
    ash_hound: 'beatrice',
    rift_cultist: 'rosalin',
    iron_inquisitor: 'rosalin',
    warden_of_cinders: 'astrid',
    silent_archon: 'selene',
    hollow_knight: 'camilla',
    oracle_of_mirrors: 'selene',
    archbishop_velen: 'aurelia',
    rift_chimera: 'velvet',
    abyss_herald: 'velvet',
    ashen_monarch: 'elysia'
  };
  const expr = tier === 'boss' ? 'awakened' : 'fierce';
  return renderBishoujoSvg(map[enemyId] || 'astrid', expr);
}

export function renderDieRuneSvg(rune) {
  if (rune === 'SUN') {
    return `
      <svg class="die-svg-icon" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="5" fill="#fbbf24"/>
        <path d="M12 2V5M12 19V22M2 12H5M19 12H22M4.9 4.9L7.1 7.1M16.9 16.9L19.1 19.1M19.1 4.9L16.9 7.1M7.1 16.9L4.9 19.1" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
    `;
  }
  if (rune === 'MOON') {
    return `
      <svg class="die-svg-icon" viewBox="0 0 24 24" fill="none">
        <path d="M16.5 15.5A6.5 6.5 0 0 1 8.5 7.5A6.5 6.5 0 1 0 16.5 15.5Z" fill="#38bdf8" stroke="#bae6fd" stroke-width="1.4"/>
      </svg>
    `;
  }
  return `
    <svg class="die-svg-icon" viewBox="0 0 24 24" fill="none">
      <path d="M3 12C6 7 18 7 21 12C18 17 6 17 3 12Z" stroke="#c084fc" stroke-width="1.8"/>
      <circle cx="12" cy="12" r="3" fill="#c084fc"/>
    </svg>
  `;
}

export function renderEventSceneSvg(scene = 'altar') {
  if (scene === 'cathedral') {
    return `
      <svg viewBox="0 0 600 130" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <rect width="600" height="130" fill="#17132b"/>
        <path d="M120 130 V42 Q150 12 180 42 V130 M270 130 V26 Q300 4 330 26 V130 M420 130 V42 Q450 12 480 42 V130" stroke="rgba(244,114,182,0.35)" stroke-width="2" fill="none"/>
        <circle cx="300" cy="60" r="24" stroke="#f4d483" stroke-width="2" fill="rgba(244,114,182,0.12)"/>
      </svg>
    `;
  }
  if (scene === 'mirror') {
    return `
      <svg viewBox="0 0 600 130" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <rect width="600" height="130" fill="#131024"/>
        <ellipse cx="300" cy="65" rx="52" ry="56" fill="rgba(192,132,252,0.16)" stroke="#f472b6" stroke-width="2.5"/>
        <path d="M275 28 L315 76 L290 110" stroke="#fce7f3" stroke-width="1.5" fill="none" opacity="0.7"/>
      </svg>
    `;
  }
  if (scene === 'throne') {
    return `
      <svg viewBox="0 0 600 130" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <rect width="600" height="130" fill="#1b1026"/>
        <polygon points="300,6 324,65 300,124 276,65" fill="rgba(244,114,182,0.3)" stroke="#f4d483" stroke-width="2"/>
        <path d="M210 114 L250 50 L280 85 L300 38 L320 85 L350 50 L390 114 Z" stroke="#f4d483" stroke-width="2.2" fill="rgba(244,114,182,0.18)"/>
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 600 130" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <rect width="600" height="130" fill="#151226"/>
      <polygon points="300,14 334,65 300,116 266,65" fill="rgba(56,189,248,0.18)" stroke="#f472b6" stroke-width="2"/>
      <circle cx="300" cy="65" r="42" stroke="rgba(244,212,131,0.35)" stroke-dasharray="6 4" fill="none"/>
    </svg>
  `;
}
