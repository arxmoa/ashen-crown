// Elegant 2D Bishoujo Visual Novel Character Portraits (Graceful Hair, Eyes, Costumes & Expressions)

const BISHUOJO_CAST = {
  seraphina: {
    hairMain: '#f1f5f9',
    hairShade: '#94a3b8',
    hairHighlight: '#ffffff',
    hairStyle: 'hime-long',
    eyeMain: '#f59e0b',
    eyeDeep: '#b45309',
    blush: '#fb7185',
    outfitMain: '#f8fafc',
    outfitSub: '#1e293b',
    trim: '#eab308',
    accessory: 'tiara'
  },
  lilithbelle: {
    hairMain: '#c084fc',
    hairShade: '#6b21a8',
    hairHighlight: '#f3e8ff',
    hairStyle: 'twin-drills',
    eyeMain: '#38bdf8',
    eyeDeep: '#0369a1',
    blush: '#f472b6',
    outfitMain: '#3b0764',
    outfitSub: '#1e1b4b',
    trim: '#facc15',
    accessory: 'witch-hat'
  },
  ayame: {
    hairMain: '#272438',
    hairShade: '#110f1c',
    hairHighlight: '#64748b',
    hairStyle: 'high-ponytail',
    eyeMain: '#f43f5e',
    eyeDeep: '#9f1239',
    blush: '#fb7185',
    outfitMain: '#1e182b',
    outfitSub: '#4c0519',
    trim: '#fb7185',
    accessory: 'camellia-pin'
  },
  claire: {
    hairMain: '#fde68a',
    hairShade: '#d97706',
    hairHighlight: '#fffbeb',
    hairStyle: 'soft-bob',
    eyeMain: '#a855f7',
    eyeDeep: '#581c87',
    blush: '#f472b6',
    outfitMain: '#1f1a2e',
    outfitSub: '#f8fafc',
    trim: '#e9d5ff',
    accessory: 'nun-veil'
  },
  noctis: {
    hairMain: '#f5d0fe',
    hairShade: '#a21caf',
    hairHighlight: '#fdf4ff',
    hairStyle: 'side-braid',
    eyeMain: '#fbbf24',
    eyeDeep: '#b45309',
    blush: '#fb7185',
    outfitMain: '#4a1d6b',
    outfitSub: '#1e1b2e',
    trim: '#fde047',
    accessory: 'fox-ears'
  },
  isolde: {
    hairMain: '#fda4af',
    hairShade: '#be123c',
    hairHighlight: '#ffe4e6',
    hairStyle: 'princess-curls',
    eyeMain: '#e11d48',
    eyeDeep: '#881337',
    blush: '#fb7185',
    outfitMain: '#500724',
    outfitSub: '#1c1917',
    trim: '#facc15',
    accessory: 'royal-crown'
  },
  beatrice: {
    hairMain: '#fed7aa',
    hairShade: '#ea580c',
    hairHighlight: '#fff7ed',
    hairStyle: 'high-ponytail',
    eyeMain: '#0ea5e9',
    eyeDeep: '#0369a1',
    blush: '#fb7185',
    outfitMain: '#334155',
    outfitSub: '#0f172a',
    trim: '#facc15',
    accessory: 'camellia-pin'
  },
  rosalin: {
    hairMain: '#fda4af',
    hairShade: '#9f1239',
    hairHighlight: '#ffe4e6',
    hairStyle: 'hime-long',
    eyeMain: '#e11d48',
    eyeDeep: '#881337',
    blush: '#f43f5e',
    outfitMain: '#2b1024',
    outfitSub: '#881337',
    trim: '#f472b6',
    accessory: 'nun-veil'
  },
  astrid: {
    hairMain: '#fca5a5',
    hairShade: '#b91c1c',
    hairHighlight: '#fef2f2',
    hairStyle: 'high-ponytail',
    eyeMain: '#f97316',
    eyeDeep: '#9a3412',
    blush: '#fb7185',
    outfitMain: '#450a0a',
    outfitSub: '#18181b',
    trim: '#facc15',
    accessory: 'royal-crown'
  },
  selene: {
    hairMain: '#bae6fd',
    hairShade: '#0369a1',
    hairHighlight: '#f0f9ff',
    hairStyle: 'hime-long',
    eyeMain: '#38bdf8',
    eyeDeep: '#1e3a8a',
    blush: '#f472b6',
    outfitMain: '#172554',
    outfitSub: '#0f172a',
    trim: '#bae6fd',
    accessory: 'tiara'
  },
  camilla: {
    hairMain: '#ddd6fe',
    hairShade: '#6d28d9',
    hairHighlight: '#f5f3ff',
    hairStyle: 'princess-curls',
    eyeMain: '#8b5cf6',
    eyeDeep: '#4c1d95',
    blush: '#f472b6',
    outfitMain: '#2e1065',
    outfitSub: '#1e1b4b',
    trim: '#e9d5ff',
    accessory: 'nun-veil'
  },
  aurelia: {
    hairMain: '#fef08a',
    hairShade: '#b45309',
    hairHighlight: '#fffff0',
    hairStyle: 'princess-curls',
    eyeMain: '#d97706',
    eyeDeep: '#78350f',
    blush: '#fb7185',
    outfitMain: '#3b2414',
    outfitSub: '#1c1917',
    trim: '#facc15',
    accessory: 'royal-crown'
  },
  velvet: {
    hairMain: '#f0abfc',
    hairShade: '#86198f',
    hairHighlight: '#fdf4ff',
    hairStyle: 'twin-drills',
    eyeMain: '#c026d3',
    eyeDeep: '#701a75',
    blush: '#f472b6',
    outfitMain: '#2e1042',
    outfitSub: '#13071e',
    trim: '#facc15',
    accessory: 'fox-ears'
  },
  elysia: {
    hairMain: '#fae8ff',
    hairShade: '#a21caf',
    hairHighlight: '#ffffff',
    hairStyle: 'princess-curls',
    eyeMain: '#ec4899',
    eyeDeep: '#831843',
    blush: '#fb7185',
    outfitMain: '#26123d',
    outfitSub: '#11081c',
    trim: '#fde047',
    accessory: 'royal-crown'
  }
};

export function renderBishoujoSvg(charId = 'seraphina', expression = 'smile') {
  const c = BISHUOJO_CAST[charId] || BISHUOJO_CAST.seraphina;
  const ink = '#171226';
  const uid = `${charId}_${expression}_${Math.random().toString(36).slice(2, 7)}`;

  let backHairSvg = '';
  if (c.hairStyle === 'twin-drills') {
    backHairSvg = `
      <g class="vn-hair-sway">
        <path d="M36 42 C16 44 12 82 24 114 C32 108 38 78 40 54 Z" fill="${c.hairShade}" stroke="${ink}" stroke-width="2.2" />
        <path d="M84 42 C104 44 108 82 96 114 C88 108 82 78 80 54 Z" fill="${c.hairShade}" stroke="${ink}" stroke-width="2.2" />
        <circle cx="35" cy="40" r="5" fill="${c.trim}" stroke="${ink}" stroke-width="1.8" />
        <circle cx="85" cy="40" r="5" fill="${c.trim}" stroke="${ink}" stroke-width="1.8" />
      </g>
    `;
  } else if (c.hairStyle === 'high-ponytail') {
    backHairSvg = `
      <g class="vn-hair-sway">
        <path d="M74 30 C102 28 112 68 96 112 C86 92 80 62 72 42 Z" fill="${c.hairShade}" stroke="${ink}" stroke-width="2.2" />
        <path d="M34 44 C28 66 32 90 38 104" fill="none" stroke="${c.hairShade}" stroke-width="7" stroke-linecap="round" />
      </g>
    `;
  } else if (c.hairStyle === 'princess-curls') {
    backHairSvg = `
      <g class="vn-hair-sway">
        <path d="M34 38 C20 56 22 92 28 122 H92 C98 92 100 56 86 38 Z" fill="${c.hairShade}" stroke="${ink}" stroke-width="2.2" />
        <path d="M26 78 C18 86 24 98 32 96 M94 78 C102 86 96 98 88 96" stroke="${c.hairMain}" stroke-width="6" stroke-linecap="round" fill="none" />
      </g>
    `;
  } else if (c.hairStyle === 'soft-bob') {
    backHairSvg = `
      <g class="vn-hair-sway">
        <path d="M33 38 C24 56 26 82 38 92 H82 C94 82 96 56 87 38 Z" fill="${c.hairShade}" stroke="${ink}" stroke-width="2.2" />
      </g>
    `;
  } else if (c.hairStyle === 'side-braid') {
    backHairSvg = `
      <g class="vn-hair-sway">
        <path d="M35 38 C24 62 26 94 32 118 H88 C94 94 96 62 85 38 Z" fill="${c.hairShade}" stroke="${ink}" stroke-width="2.2" />
        <path d="M86 58 Q104 78 96 112" stroke="${c.hairMain}" stroke-width="8" stroke-linecap="round" fill="none" />
      </g>
    `;
  } else {
    // Graceful hime-long
    backHairSvg = `
      <g class="vn-hair-sway">
        <path d="M34 36 C22 58 24 94 28 122 H92 C96 94 98 58 86 36 Z" fill="${c.hairShade}" stroke="${ink}" stroke-width="2.2" />
      </g>
    `;
  }

  let crownOrHeadgear = '';
  if (c.accessory === 'witch-hat') {
    crownOrHeadgear = `
      <ellipse cx="60" cy="28" rx="44" ry="8.5" fill="${c.outfitSub}" stroke="${ink}" stroke-width="2.2" />
      <path d="M36 28 L57 3 L84 28 Z" fill="${c.outfitMain}" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round" />
      <path d="M45 22 H75" stroke="${c.trim}" stroke-width="3" />
    `;
  } else if (c.accessory === 'royal-crown' || c.accessory === 'tiara') {
    crownOrHeadgear = `
      <path d="M41 26 L47 13 L54 21 L60 10 L66 21 L73 13 L79 26 Z" fill="${c.trim}" stroke="${ink}" stroke-width="2" stroke-linejoin="round" />
      <circle cx="60" cy="20" r="2.3" fill="${c.blush}" />
    `;
  } else if (c.accessory === 'fox-ears') {
    crownOrHeadgear = `
      <polygon points="35,32 27,8 49,24" fill="${c.hairMain}" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round" />
      <polygon points="36,28 31,13 46,24" fill="${c.blush}" />
      <polygon points="85,32 93,8 71,24" fill="${c.hairMain}" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round" />
      <polygon points="84,28 89,13 74,24" fill="${c.blush}" />
    `;
  } else if (c.accessory === 'nun-veil') {
    crownOrHeadgear = `
      <path d="M32 34 Q60 14 88 34 L98 118 H22 Z" fill="rgba(255,255,255,0.12)" stroke="${c.trim}" stroke-width="1.8" />
    `;
  } else {
    crownOrHeadgear = `
      <circle cx="78" cy="28" r="5" fill="${c.blush}" stroke="${ink}" stroke-width="1.8" />
      <circle cx="78" cy="28" r="2" fill="${c.trim}" />
    `;
  }

  const isBlush = expression === 'blush' || expression === 'awakened';
  const isFierce = expression === 'fierce';
  const leftBrow = isFierce ? 'M43 47 L53 50' : expression === 'blush' ? 'M43 49 Q48 46 53 49' : 'M43 48 Q48 46 53 48';
  const rightBrow = isFierce ? 'M77 47 L67 50' : expression === 'blush' ? 'M67 49 Q72 46 77 49' : 'M67 48 Q72 46 77 48';

  const mouthPath =
    expression === 'smile' || expression === 'blush' || expression === 'awakened'
      ? `<path d="M55 71 Q60 76.5 65 71" fill="rgba(251,113,133,0.45)" stroke="#be123c" stroke-width="2" stroke-linecap="round" />`
      : isFierce
      ? `<path d="M56 72 Q60 69.5 64 72" fill="none" stroke="#9f1239" stroke-width="2" stroke-linecap="round" />`
      : `<path d="M56.5 72 Q60 73.5 63.5 72" fill="none" stroke="#9f1239" stroke-width="1.9" stroke-linecap="round" />`;

  return `
    <svg viewBox="0 0 120 138" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="skin_${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fff4ee" />
          <stop offset="100%" stop-color="#fad4c4" />
        </linearGradient>
        <linearGradient id="irisL_${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${c.eyeMain}" />
          <stop offset="100%" stop-color="${c.eyeDeep}" />
        </linearGradient>
      </defs>

      ${backHairSvg}

      <g class="vn-breath">
        <!-- Neck & Graceful Bishoujo Collar -->
        <rect x="54" y="76" width="12" height="16" rx="5" fill="url(#skin_${uid})" stroke="${ink}" stroke-width="1.8" />
        <path d="M24 138 C26 104 40 92 60 92 C80 92 94 104 96 138 Z" fill="${c.outfitMain}" stroke="${ink}" stroke-width="2.2" />
        <path d="M45 92 L60 116 L75 92" fill="${c.outfitSub}" stroke="${c.trim}" stroke-width="2" />
        <path d="M51 98 L60 104 L69 98 L66 109 L60 105 L54 109 Z" fill="${c.trim}" stroke="${ink}" stroke-width="1.5" />

        <!-- Slender Bishoujo Face -->
        <path d="M39 46 C39 28 81 28 81 46 C81 66 71 80 60 81 C49 80 39 66 39 46 Z" fill="url(#skin_${uid})" stroke="${ink}" stroke-width="2.2" />

        <!-- Cheek Blush -->
        <ellipse cx="45.5" cy="63" rx="5.5" ry="2.6" fill="${c.blush}" opacity="${isBlush ? '0.52' : '0.26'}" />
        <ellipse cx="74.5" cy="63" rx="5.5" ry="2.6" fill="${c.blush}" opacity="${isBlush ? '0.52' : '0.26'}" />

        <!-- Eyebrows -->
        <path d="${leftBrow}" stroke="${c.hairShade}" stroke-width="1.8" stroke-linecap="round" />
        <path d="${rightBrow}" stroke="${c.hairShade}" stroke-width="1.8" stroke-linecap="round" />

        <!-- Left Anime Eye with Sparkle -->
        <ellipse cx="48.5" cy="56" rx="5.6" ry="6.6" fill="#ffffff" stroke="${ink}" stroke-width="1.6" />
        <ellipse cx="48.8" cy="56.5" rx="4.2" ry="5.3" fill="url(#irisL_${uid})" />
        <circle cx="48.8" cy="57" r="2" fill="${ink}" />
        <circle cx="46.8" cy="54" r="1.8" fill="#ffffff" />
        <path d="M42.5 51.5 Q48.5 48 54.5 52" stroke="${ink}" stroke-width="2.4" stroke-linecap="round" />

        <!-- Right Anime Eye with Sparkle -->
        <ellipse cx="71.5" cy="56" rx="5.6" ry="6.6" fill="#ffffff" stroke="${ink}" stroke-width="1.6" />
        <ellipse cx="71.2" cy="56.5" rx="4.2" ry="5.3" fill="url(#irisL_${uid})" />
        <circle cx="71.2" cy="57" r="2" fill="${ink}" />
        <circle cx="69.2" cy="54" r="1.8" fill="#ffffff" />
        <path d="M65.5 52 Q71.5 48 77.5 51.5" stroke="${ink}" stroke-width="2.4" stroke-linecap="round" />

        <!-- Delicate Nose & Mouth -->
        <path d="M59.5 64 L60.3 66.5" stroke="#d49686" stroke-width="1.5" stroke-linecap="round" />
        ${mouthPath}

        <!-- Layered Front Bangs & Side Locks -->
        <path d="M36 50 C35 25 85 25 84 50 C80 37 73 34 68 46 C65 35 62 33 60 47 C57 33 54 35 51 46 C46 34 39 37 36 50 Z" fill="${c.hairMain}" stroke="${ink}" stroke-width="2" stroke-linejoin="round" />
        <path d="M37 44 Q34 68 42 84 Q43 64 42 48 Z" fill="${c.hairMain}" stroke="${ink}" stroke-width="1.8" />
        <path d="M83 44 Q86 68 78 84 Q77 64 78 48 Z" fill="${c.hairMain}" stroke="${ink}" stroke-width="1.8" />
        <path d="M45 36 Q60 31 75 36" stroke="${c.hairHighlight}" stroke-width="2" stroke-linecap="round" opacity="0.7" />

        ${crownOrHeadgear}
      </g>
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
        <circle cx="12" cy="12" r="5" fill="#fde047"/>
        <path d="M12 2V5M12 19V22M2 12H5M19 12H22M4.9 4.9L7.1 7.1M16.9 16.9L19.1 19.1M19.1 4.9L16.9 7.1M7.1 16.9L4.9 19.1" stroke="#fde047" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `;
  }
  if (rune === 'MOON') {
    return `
      <svg class="die-svg-icon" viewBox="0 0 24 24" fill="none">
        <path d="M16.5 15.5A6.5 6.5 0 0 1 8.5 7.5A6.5 6.5 0 1 0 16.5 15.5Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.6"/>
      </svg>
    `;
  }
  return `
    <svg class="die-svg-icon" viewBox="0 0 24 24" fill="none">
      <path d="M3 12C6 7 18 7 21 12C18 17 6 17 3 12Z" stroke="#d8b4fe" stroke-width="2"/>
      <circle cx="12" cy="12" r="3" fill="#d8b4fe"/>
    </svg>
  `;
}

export function renderEventSceneSvg(scene = 'altar') {
  if (scene === 'cathedral') {
    return `
      <svg viewBox="0 0 600 120" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <rect width="600" height="120" fill="#1b1533"/>
        <path d="M120 120 V38 Q150 10 180 38 V120 M270 120 V24 Q300 4 330 24 V120 M420 120 V38 Q450 10 480 38 V120" stroke="rgba(253,224,71,0.36)" stroke-width="2.2" fill="none"/>
        <circle cx="300" cy="56" r="22" stroke="#f472b6" stroke-width="2.2" fill="rgba(244,114,182,0.16)"/>
      </svg>
    `;
  }
  if (scene === 'mirror') {
    return `
      <svg viewBox="0 0 600 120" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <rect width="600" height="120" fill="#17122b"/>
        <ellipse cx="300" cy="60" rx="50" ry="50" fill="rgba(244,114,182,0.18)" stroke="#fde047" stroke-width="2.5"/>
        <circle cx="190" cy="60" r="14" stroke="rgba(244,114,182,0.4)" fill="none"/>
        <circle cx="410" cy="60" r="14" stroke="rgba(244,114,182,0.4)" fill="none"/>
      </svg>
    `;
  }
  if (scene === 'throne') {
    return `
      <svg viewBox="0 0 600 120" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <rect width="600" height="120" fill="#211230"/>
        <polygon points="300,6 322,60 300,114 278,60" fill="rgba(244,114,182,0.3)" stroke="#fde047" stroke-width="2.2"/>
        <path d="M220 104 L255 46 L282 78 L300 34 L318 78 L345 46 L380 104 Z" stroke="#fde047" stroke-width="2.4" fill="rgba(244,114,182,0.2)"/>
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 600 120" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <rect width="600" height="120" fill="#18132c"/>
      <polygon points="300,12 330,60 300,108 270,60" fill="rgba(56,189,248,0.2)" stroke="#fde047" stroke-width="2.2"/>
      <circle cx="300" cy="60" r="38" stroke="rgba(244,114,182,0.42)" stroke-dasharray="6 4" fill="none"/>
    </svg>
  `;
}
