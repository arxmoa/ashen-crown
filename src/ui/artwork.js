// Bespoke inline SVG portraits, enemy silhouettes, rune dice & chronicle scene illustrations

export function renderClassPortraitSvg(classId) {
  if (classId === 'arcanist') {
    return `
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="40" cy="40" r="34" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.7"/>
        <polygon points="40,10 64,54 16,54" stroke="#f4d483" stroke-width="2" fill="rgba(56,189,248,0.12)"/>
        <circle cx="40" cy="39" r="10" fill="#38bdf8" opacity="0.85"/>
        <circle cx="40" cy="39" r="4" fill="#fff"/>
        <path d="M24 64 Q40 50 56 64" stroke="#f4d483" stroke-width="2.5" stroke-linecap="round"/>
      </svg>
    `;
  }
  if (classId === 'shadowblade') {
    return `
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 62 L58 14 L64 20 L26 66 Z" fill="rgba(192,132,252,0.28)" stroke="#c084fc" stroke-width="2"/>
        <path d="M62 62 L22 14 L16 20 L54 66 Z" fill="rgba(244,212,131,0.2)" stroke="#f4d483" stroke-width="1.8"/>
        <circle cx="40" cy="36" r="9" fill="#0d0f14" stroke="#c084fc" stroke-width="2"/>
        <path d="M35 35 L39 37 M45 35 L41 37" stroke="#ef4444" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `;
  }
  // Vanguard default
  return `
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 10 L64 22 V42 C64 56 52 66 40 71 C28 66 16 56 16 42 V22 Z" fill="rgba(212,168,83,0.18)" stroke="#f4d483" stroke-width="2.2"/>
      <path d="M40 18 V62 M24 36 H56" stroke="#f4d483" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="40" cy="36" r="6" fill="#fbbf24"/>
    </svg>
  `;
}

export function renderEnemySvg(enemyId, tier = 'normal') {
  const strokeColor = tier === 'boss' ? '#f4d483' : tier === 'elite' ? '#c084fc' : '#ef4444';
  if (tier === 'boss') {
    return `
      <svg viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="45" cy="45" r="38" stroke="${strokeColor}" stroke-width="1.5" stroke-dasharray="5 3" opacity="0.75"/>
        <path d="M20 56 L28 24 L40 40 L45 16 L50 40 L62 24 L70 56 Z" fill="rgba(239,68,68,0.25)" stroke="${strokeColor}" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="45" cy="54" r="14" fill="#14111d" stroke="#ef4444" stroke-width="2"/>
        <circle cx="40" cy="52" r="2.5" fill="#fbbf24"/>
        <circle cx="50" cy="52" r="2.5" fill="#fbbf24"/>
        <path d="M24 72 H66" stroke="${strokeColor}" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `;
  }
  if (tier === 'elite') {
    return `
      <svg viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="45,12 74,45 45,78 16,45" fill="rgba(192,132,252,0.18)" stroke="${strokeColor}" stroke-width="2.2"/>
        <circle cx="45" cy="45" r="14" fill="#120f1c" stroke="#f4d483" stroke-width="2"/>
        <ellipse cx="45" cy="45" rx="4" ry="9" fill="#c084fc"/>
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M26 64 C24 38 34 22 45 22 C56 22 66 38 64 64 Z" fill="rgba(239,68,68,0.2)" stroke="${strokeColor}" stroke-width="2.2"/>
      <circle cx="38" cy="42" r="3" fill="#fca5a5"/>
      <circle cx="52" cy="42" r="3" fill="#fca5a5"/>
      <path d="M34 54 L40 50 L45 55 L50 50 L56 54" stroke="#fca5a5" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `;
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
      <svg viewBox="0 0 600 140" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="cathBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#141b2d"/>
            <stop offset="100%" stop-color="#0b0d14"/>
          </linearGradient>
        </defs>
        <rect width="600" height="140" fill="url(#cathBg)"/>
        <path d="M120 140 V45 Q150 15 180 45 V140 M270 140 V30 Q300 5 330 30 V140 M420 140 V45 Q450 15 480 45 V140" stroke="rgba(244,212,131,0.32)" stroke-width="2" fill="none"/>
        <circle cx="300" cy="64" r="24" stroke="#38bdf8" stroke-width="2" fill="rgba(56,189,248,0.1)"/>
        <path d="M300 40 V88 M276 64 H324" stroke="#f4d483" stroke-width="1.5"/>
      </svg>
    `;
  }
  if (scene === 'mirror') {
    return `
      <svg viewBox="0 0 600 140" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <rect width="600" height="140" fill="#10121c"/>
        <ellipse cx="300" cy="70" rx="52" ry="60" fill="rgba(192,132,252,0.14)" stroke="#c084fc" stroke-width="2.5"/>
        <path d="M275 30 L315 80 L290 115" stroke="#e9d5ff" stroke-width="1.5" fill="none" opacity="0.7"/>
        <circle cx="180" cy="70" r="18" stroke="rgba(244,212,131,0.28)" fill="none"/>
        <circle cx="420" cy="70" r="18" stroke="rgba(244,212,131,0.28)" fill="none"/>
      </svg>
    `;
  }
  if (scene === 'throne') {
    return `
      <svg viewBox="0 0 600 140" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <rect width="600" height="140" fill="#160f1d"/>
        <polygon points="300,6 324,70 300,134 276,70" fill="rgba(192,132,252,0.3)" stroke="#f4d483" stroke-width="2"/>
        <path d="M210 120 L250 55 L280 90 L300 42 L320 90 L350 55 L390 120 Z" stroke="#f4d483" stroke-width="2.2" fill="rgba(239,68,68,0.18)"/>
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 600 140" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <rect width="600" height="140" fill="#121622"/>
      <polygon points="300,16 334,70 300,124 266,70" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2"/>
      <circle cx="300" cy="70" r="44" stroke="rgba(244,212,131,0.35)" stroke-dasharray="6 4" fill="none"/>
      <path d="M120 124 H480" stroke="rgba(212,168,83,0.3)" stroke-width="2"/>
    </svg>
  `;
}
