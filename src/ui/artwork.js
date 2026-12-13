// Chubby Amiya Dance (당끼 댄스) inspired cute 2D Chibi SD SVG character generator
// Big round chubby cheeks, long expressive floppy ears, stubby dancing limbs & thick ink outlines

const CHIBI_CAST = {
  seraphina: {
    furMain: '#eef2ff',
    furShade: '#c7d2fe',
    earInner: '#fda4af',
    earStyle: 'long-floppy',
    eyeColor: '#f59e0b',
    cheekColor: '#fb7185',
    outfitMain: '#f8fafc',
    outfitAccent: '#f59e0b',
    propType: 'shield'
  },
  lilithbelle: {
    furMain: '#e9d5ff',
    furShade: '#c084fc',
    earInner: '#f472b6',
    earStyle: 'wide-lop',
    eyeColor: '#38bdf8',
    cheekColor: '#f472b6',
    outfitMain: '#3b0764',
    outfitAccent: '#fde047',
    propType: 'wand'
  },
  ayame: {
    furMain: '#312e47',
    furShade: '#1c192b',
    earInner: '#fb7185',
    earStyle: 'perky-point',
    eyeColor: '#fb7185',
    cheekColor: '#fb7185',
    outfitMain: '#1e1b2e',
    outfitAccent: '#f43f5e',
    propType: 'dagger'
  },
  claire: {
    furMain: '#fef3c7',
    furShade: '#fde68a',
    earInner: '#f9a8d4',
    earStyle: 'long-floppy',
    eyeColor: '#a855f7',
    cheekColor: '#f472b6',
    outfitMain: '#271c3a',
    outfitAccent: '#f472b6',
    propType: 'lantern'
  },
  noctis: {
    furMain: '#fae8ff',
    furShade: '#e879f9',
    earInner: '#f472b6',
    earStyle: 'perky-point',
    eyeColor: '#f59e0b',
    cheekColor: '#fb7185',
    outfitMain: '#4a1d6b',
    outfitAccent: '#fde047',
    propType: 'wand'
  },
  isolde: {
    furMain: '#ffe4e6',
    furShade: '#fda4af',
    earInner: '#fb7185',
    earStyle: 'long-floppy',
    eyeColor: '#e11d48',
    cheekColor: '#fb7185',
    outfitMain: '#500724',
    outfitAccent: '#fde047',
    propType: 'crown'
  },
  beatrice: {
    furMain: '#ffedd5',
    furShade: '#fdba74',
    earInner: '#fb7185',
    earStyle: 'wide-lop',
    eyeColor: '#0284c7',
    cheekColor: '#fb7185',
    outfitMain: '#334155',
    outfitAccent: '#fde047',
    propType: 'shield'
  },
  rosalin: {
    furMain: '#fecdd3',
    furShade: '#fb7185',
    earInner: '#ffe4e6',
    earStyle: 'long-floppy',
    eyeColor: '#be123c',
    cheekColor: '#f43f5e',
    outfitMain: '#291326',
    outfitAccent: '#f472b6',
    propType: 'lantern'
  },
  astrid: {
    furMain: '#fee2e2',
    furShade: '#f87171',
    earInner: '#fde047',
    earStyle: 'perky-point',
    eyeColor: '#ea580c',
    cheekColor: '#fb7185',
    outfitMain: '#450a0a',
    outfitAccent: '#fde047',
    propType: 'crown'
  },
  selene: {
    furMain: '#e0f2fe',
    furShade: '#7dd3fc',
    earInner: '#f472b6',
    earStyle: 'long-floppy',
    eyeColor: '#0369a1',
    cheekColor: '#f472b6',
    outfitMain: '#172554',
    outfitAccent: '#fde047',
    propType: 'wand'
  },
  camilla: {
    furMain: '#ede9fe',
    furShade: '#a78bfa',
    earInner: '#fbcfe8',
    earStyle: 'wide-lop',
    eyeColor: '#6d28d9',
    cheekColor: '#f472b6',
    outfitMain: '#2e1065',
    outfitAccent: '#e9d5ff',
    propType: 'lantern'
  },
  aurelia: {
    furMain: '#fef9c3',
    furShade: '#fde047',
    earInner: '#fb7185',
    earStyle: 'long-floppy',
    eyeColor: '#b45309',
    cheekColor: '#fb7185',
    outfitMain: '#3b2414',
    outfitAccent: '#fde047',
    propType: 'crown'
  },
  velvet: {
    furMain: '#f5d0fe',
    furShade: '#d946ef',
    earInner: '#fef08a',
    earStyle: 'perky-point',
    eyeColor: '#a21caf',
    cheekColor: '#f472b6',
    outfitMain: '#2b0d3d',
    outfitAccent: '#fde047',
    propType: 'dagger'
  },
  elysia: {
    furMain: '#fae8ff',
    furShade: '#f0abfc',
    earInner: '#fde047',
    earStyle: 'long-floppy',
    eyeColor: '#db2777',
    cheekColor: '#fb7185',
    outfitMain: '#26133d',
    outfitAccent: '#fde047',
    propType: 'crown'
  }
};

export function renderBishoujoSvg(charId = 'seraphina', expression = 'smile') {
  const c = CHIBI_CAST[charId] || CHIBI_CAST.seraphina;
  const strokeInk = '#161124';

  // Signature Chubby Amiya Dance floppy/lop/perky ears with animated wiggle
  let leftEar = '';
  let rightEar = '';
  if (c.earStyle === 'perky-point') {
    leftEar = `
      <g class="sd-ear-left">
        <path d="M40 34 L22 6 L48 26 Z" fill="${c.furMain}" stroke="${strokeInk}" stroke-width="3" stroke-linejoin="round" />
        <path d="M39 30 L27 12 L44 26 Z" fill="${c.earInner}" />
      </g>
    `;
    rightEar = `
      <g class="sd-ear-right">
        <path d="M80 34 L98 6 L72 26 Z" fill="${c.furMain}" stroke="${strokeInk}" stroke-width="3" stroke-linejoin="round" />
        <path d="M81 30 L93 12 L76 26 Z" fill="${c.earInner}" />
      </g>
    `;
  } else if (c.earStyle === 'wide-lop') {
    leftEar = `
      <g class="sd-ear-left">
        <path d="M36 36 C12 28 8 56 26 62 C34 64 38 48 36 36 Z" fill="${c.furShade}" stroke="${strokeInk}" stroke-width="3" />
        <path d="M32 40 C18 36 16 52 27 56 Z" fill="${c.earInner}" />
      </g>
    `;
    rightEar = `
      <g class="sd-ear-right">
        <path d="M84 36 C108 28 112 56 94 62 C86 64 82 48 84 36 Z" fill="${c.furShade}" stroke="${strokeInk}" stroke-width="3" />
        <path d="M88 40 C102 36 104 52 93 56 Z" fill="${c.earInner}" />
      </g>
    `;
  } else {
    // Classic long chubby floppy ears like Chubby Amiya Dance!
    leftEar = `
      <g class="sd-ear-left">
        <path d="M38 35 C14 22 10 64 26 76 C35 82 40 56 38 35 Z" fill="${c.furShade}" stroke="${strokeInk}" stroke-width="3" />
        <path d="M33 40 C19 32 17 58 27 68 Z" fill="${c.earInner}" />
      </g>
    `;
    rightEar = `
      <g class="sd-ear-right">
        <path d="M82 35 C106 22 110 64 94 76 C85 82 80 56 82 35 Z" fill="${c.furShade}" stroke="${strokeInk}" stroke-width="3" />
        <path d="M87 40 C101 32 103 58 93 68 Z" fill="${c.earInner}" />
      </g>
    `;
  }

  let crownOrBow = '';
  if (c.propType === 'crown') {
    crownOrBow = `<path d="M47 23 L52 11 L60 18 L68 11 L73 23 Z" fill="${c.outfitAccent}" stroke="${strokeInk}" stroke-width="2.4" stroke-linejoin="round" />`;
  } else {
    crownOrBow = `
      <path d="M51 22 L60 27 L69 22 L66 32 L60 28 L54 32 Z" fill="${c.outfitAccent}" stroke="${strokeInk}" stroke-width="2.2" stroke-linejoin="round" />
    `;
  }

  // Cute chubby mouth & expressive eyes
  const isHappy = expression === 'smile' || expression === 'blush' || expression === 'awakened';
  const mouthSvg =
    expression === 'blush' || expression === 'awakened'
      ? `<path d="M54 66 Q57 71 60 66 Q63 71 66 66" stroke="${strokeInk}" stroke-width="2.4" fill="none" stroke-linecap="round" />`
      : isHappy
      ? `<path d="M55 66 Q60 72 65 66 Z" fill="#fb7185" stroke="${strokeInk}" stroke-width="2.2" stroke-linejoin="round" />`
      : `<path d="M56 67 Q60 69.5 64 67" stroke="${strokeInk}" stroke-width="2.4" fill="none" stroke-linecap="round" />`;

  return `
    <svg viewBox="0 0 120 128" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g class="sd-dance-bob">
        <!-- Swaying Chubby Tail -->
        <g class="sd-tail-sway">
          <path d="M82 94 C104 88 108 106 88 110 Z" fill="${c.furMain}" stroke="${strokeInk}" stroke-width="2.8" stroke-linejoin="round" />
        </g>

        <!-- Floppy / Perky Ears -->
        ${leftEar}
        ${rightEar}

        <!-- Chubby Stubby Dancing Legs -->
        <ellipse cx="47" cy="112" rx="10" ry="8" fill="${c.furMain}" stroke="${strokeInk}" stroke-width="2.8" />
        <ellipse cx="73" cy="112" rx="10" ry="8" fill="${c.furMain}" stroke="${strokeInk}" stroke-width="2.8" />

        <!-- Round Plump Chibi Torso / Dress -->
        <ellipse cx="60" cy="92" rx="25" ry="20" fill="${c.outfitMain}" stroke="${strokeInk}" stroke-width="3" />
        <path d="M44 82 L60 95 L76 82" stroke="${c.outfitAccent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />

        <!-- Stubby Dancing Arms -->
        <ellipse cx="32" cy="88" rx="9" ry="7" transform="rotate(-24 32 88)" fill="${c.furMain}" stroke="${strokeInk}" stroke-width="2.8" />
        <ellipse cx="88" cy="88" rx="9" ry="7" transform="rotate(24 88 88)" fill="${c.furMain}" stroke="${strokeInk}" stroke-width="2.8" />

        <!-- Extra-Plump Chubby SD Head -->
        <ellipse cx="60" cy="52" rx="31" ry="27" fill="${c.furMain}" stroke="${strokeInk}" stroke-width="3.2" />

        <!-- Soft Bangs -->
        <path d="M33 44 C38 28 82 28 87 44 C78 36 68 36 60 44 C52 36 42 36 33 44 Z" fill="${c.furShade}" stroke="${strokeInk}" stroke-width="2.4" stroke-linejoin="round" />
        ${crownOrBow}

        <!-- Big Sparkly Chibi Eyes -->
        <circle cx="47" cy="54" r="6.8" fill="${c.eyeColor}" stroke="${strokeInk}" stroke-width="2.4" />
        <circle cx="44.8" cy="51.6" r="2.6" fill="#ffffff" />
        <circle cx="49.2" cy="56.4" r="1.3" fill="#ffffff" />

        <circle cx="73" cy="54" r="6.8" fill="${c.eyeColor}" stroke="${strokeInk}" stroke-width="2.4" />
        <circle cx="70.8" cy="51.6" r="2.6" fill="#ffffff" />
        <circle cx="75.2" cy="56.4" r="1.3" fill="#ffffff" />

        <!-- Rosy Chubby Cheeks -->
        <ellipse cx="39" cy="62" rx="5.5" ry="3.2" fill="${c.cheekColor}" opacity="0.65" />
        <ellipse cx="81" cy="62" rx="5.5" ry="3.2" fill="${c.cheekColor}" opacity="0.65" />

        <!-- Cute Mouth -->
        ${mouthSvg}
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
