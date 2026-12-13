import { CLASSES } from '../data/classes.js';
import { ORIGINS } from '../data/origins.js';
import { getAllHeroines, getHeroine, getHeroineAffectionReaction } from '../data/heroines.js';
import { getRewardCardPool } from '../data/cards.js';
import { getRelic, getRandomRelics } from '../data/relics.js';
import { ACTS, ENDINGS } from '../data/events.js';
import { pickEnemyForNode } from '../data/enemies.js';
import { createRng } from '../core/rng.js';
import {
  createNewRun,
  RUN_MODIFIERS,
  addCardToDeck,
  upgradeCardInDeck,
  removeCardFromDeck,
  addRelic,
  applyAlignment
} from '../core/run-state.js';
import {
  pickEventForChapter,
  isChoiceAvailable,
  resolveEventChoice,
  getNextBondScene,
  resolveBondChoice,
  resolveEnding
} from '../core/narrative.js';
import {
  initBattle,
  toggleLockDie,
  executeFateGambit,
  invokeHeroineAssist,
  playCard,
  endPlayerTurn,
  getBattleOdds,
  previewCardEffect
} from '../battle/engine.js';
import {
  saveRun,
  loadRun,
  clearRun,
  loadCodex,
  recordEndingUnlock,
  loadGallery,
  recordHeroineGalleryUnlock,
  recordGalleryEnding
} from '../platform/storage.js';
import { soundEngine } from '../platform/audio.js';
import {
  renderBishoujoSvg,
  renderClassPortraitSvg,
  renderEnemySvg,
  renderDieRuneSvg,
  renderEventSceneSvg
} from './artwork.js';

const EXPRESSIONS = ['neutral', 'smile', 'blush', 'fierce', 'awakened'];
const EXPRESSION_LABELS = {
  neutral: '차분한 기본',
  smile: '미소',
  blush: '수줍은 홍조',
  fierce: '결의·도도',
  awakened: '각성·진심'
};

export function mountApp(root, ambientTheme = { setTheme() {} }) {
  const ui = {
    screen: 'title', // title | adventure | bond | battle | reward | shop | camp | gallery | ending | defeated
    selectedClassId: 'vanguard',
    selectedOriginId: 'fallen_bastard',
    selectedAscension: 0,
    selectedModifier: 'standard',
    seedInput: `CROWN-${Math.floor(1000 + Math.random() * 9000)}`,
    run: null,
    rng: null,
    battle: null,
    isBossFight: false,
    rewardCards: [],
    shopInventory: { cards: [], relics: [], purgeUsed: false },
    currentEvent: null,
    eventResult: null,
    activeBondHeroineId: null,
    bondResult: null,
    galleryHeroineId: 'seraphina',
    galleryExpression: 'smile',
    danceFeverActive: false,
    hubMessage: '',
    drawerMode: null, // null | 'chronicle' | 'deck' | 'codex'
    shakeTarget: null
  };

  function triggerDanceBoost(durationMs = 4200) {
    ui.danceFeverActive = true;
    soundEngine.setDanceBoost(true);
    if (typeof window !== 'undefined') {
      window.clearTimeout(triggerDanceBoost._timer);
      triggerDanceBoost._timer = window.setTimeout(() => {
        ui.danceFeverActive = false;
        soundEngine.setDanceBoost(false);
        render();
      }, durationMs);
    }
  }

  function syncEnvironment() {
    if (ui.run) {
      if (!ui.rng) {
        ui.rng = createRng(`${ui.run.seed}-t${ui.run.chapterTurn}-a${ui.run.act}`);
      }
      const { order, chaos, abyss } = ui.run.covenant;
      let dominant = 'order';
      if (abyss > order && abyss >= chaos) dominant = 'abyss';
      else if (chaos > order && chaos > abyss) dominant = 'chaos';
      ambientTheme.setTheme(ui.run.act, dominant);
    } else {
      ambientTheme.setTheme(1, 'order');
    }

    const shouldBoost = ui.danceFeverActive || ui.screen === 'gallery';
    if (typeof document !== 'undefined' && document.body) {
      document.body.classList.toggle('dance-boost-active', shouldBoost);
    }
  }

  function renderDanceBoostBadge() {
    const isFever = ui.danceFeverActive || ui.screen === 'gallery';
    if (!isFever) return '';
    return `
      <div class="dance-fever-banner">
        ✨ 비주얼 노벨 리듬 모드 (템포 UP · 모발·그루브 연출)
      </div>
    `;
  }

  function renderTopHud() {
    if (!ui.run) return '';
    const r = ui.run;
    const actMeta = ACTS.find((a) => a.act === r.act) || ACTS[0];
    return `
      <header class="top-hud">
        <div class="hud-group">
          <strong>👑 ASHEN CROWN</strong>
          <span class="hud-pill">${actMeta.name.split(' ')[0]} · ${r.chapterTurn}/${r.maxTurnsPerAct}장</span>
          <span class="hud-pill hp">❤️ ${r.hp}/${r.maxHp}</span>
          <span class="hud-pill gold">🪙 ${r.gold}G</span>
          <span class="hud-pill gambit">🎲 갬빗 ${r.gambitTokens}/${r.maxGambitTokens}</span>
        </div>
        <div class="hud-group">
          <div class="covenant-bar">
            <span class="cov-tag cov-order">질서 ${r.covenant.order}</span>
            <span class="cov-tag cov-chaos">혼돈 ${r.covenant.chaos}</span>
            <span class="cov-tag cov-abyss">심연 ${r.covenant.abyss}</span>
          </div>
          <button class="btn btn-sm" data-action="toggle-drawer" data-drawer="deck">🃏 덱 (${r.deck.length})</button>
          <button class="btn btn-sm" data-action="toggle-drawer" data-drawer="chronicle">📜 연대기 (${r.chronicleLog.length})</button>
          <button class="btn btn-sm" data-action="toggle-bgm">${soundEngine.bgmActive ? '🎵 BGM ON' : '🎵 BGM'}</button>
          <button class="btn btn-sm" data-action="toggle-mute">${soundEngine.muted ? '🔇' : '🔊'}</button>
          <button class="btn btn-sm" data-action="quit-to-title">타이틀</button>
        </div>
      </header>
      ${renderDrawer()}
    `;
  }

  function renderDrawer() {
    if (!ui.drawerMode) return '';
    if (ui.drawerMode === 'codex') {
      const codex = loadCodex();
      const allEndings = [
        ...Object.values(ENDINGS),
        ...getAllHeroines().map((h) => ({
          id: `heroine_${h.id}`,
          title: h.endingTitle,
          subtitle: h.endingSubtitle
        }))
      ];
      return `
        <section class="drawer-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong>📖 왕관과 소녀들의 엔딩 도감 (완주 ${codex.runsCompleted}회 · 해금 ${codex.endings.length}/${allEndings.length})</strong>
            <button class="btn btn-sm" data-action="close-drawer">닫기</button>
          </div>
          <div class="class-grid">
            ${allEndings
              .map((end) => {
                const unlocked = codex.endings.includes(end.id);
                return `
                  <div class="origin-card ${unlocked ? 'selected' : ''}">
                    <strong>${unlocked ? `💖 ${end.title}` : '🔒 미해금 엔딩'}</strong>
                    <div style="font-size:0.8rem;color:var(--text-secondary);">${unlocked ? end.subtitle : '특정 히로인 호감도 Lv.5 또는 성약 결말 달성 시 해금됩니다.'}</div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </section>
      `;
    }

    if (!ui.run) return '';
    const r = ui.run;

    if (ui.drawerMode === 'deck') {
      return `
        <section class="drawer-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong>🃏 현재 보유 덱 (${r.deck.length}장) · 출신: ${r.originName}</strong>
            <button class="btn btn-sm" data-action="close-drawer">닫기</button>
          </div>
          <div class="hand-grid">
            ${r.deck
              .map(
                (c) => `
              <div class="tactical-card rarity-${c.rarity} type-${c.type}" style="cursor:default;">
                <div class="card-header">
                  <strong>${c.name}</strong>
                  <span class="card-cost">${c.cost}</span>
                </div>
                <div class="card-type">${c.rarity} · ${c.type}</div>
                <p style="font-size:0.78rem;color:var(--text-secondary);">${c.desc}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
      `;
    }

    return `
      <section class="drawer-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong>📜 여정 연대기 & 성물 보관함 (Seed: ${r.seed})</strong>
          <button class="btn btn-sm" data-action="close-drawer">닫기</button>
        </div>
        <div class="relic-strip">
          ${r.relics
            .map((rid) => {
              const rel = getRelic(rid);
              return rel ? `<span class="relic-badge" title="${rel.lore}">🏺 ${rel.name}: ${rel.desc}</span>` : '';
            })
            .join('')}
        </div>
        <div class="combat-log">${r.chronicleLog
          .slice()
          .reverse()
          .map((line) => `<div>• ${line}</div>`)
          .join('')}</div>
      </section>
    `;
  }

  function renderTitle() {
    const saved = loadRun();
    const codex = loadCodex();
    const gallery = loadGallery();
    const unlockedHeroineCount = Object.values(gallery.heroines || {}).filter((h) => h.met).length;

    return `
      <section class="hero-panel">
        <div class="hero-header">
          <div class="eyebrow">RIFT GAMBIT CHRONICLES · VISUAL NOVEL EDITION v5.1</div>
          <h1 class="hero-title">ASHEN CROWN : 잿빛 왕관과 별빛의 소녀들</h1>
          <p class="hero-subtitle">
            정교한 2D 미소녀 비주얼 노벨 서사와 다중 선택지, 호감도 반응형 대화로 엮어가는 다크 판타지 연대기.<br/>
            파트너 히로인을 선택하고, 소녀들과의 대화와 자유로운 선택으로 각자의 트루 엔딩에 도달하십시오.
          </p>
        </div>

        <div class="section-label">I. 메인 파트너 히로인 선택 (Heroine & Deck Archetype)</div>
        <div class="class-grid">
          ${CLASSES.map(
            (cls) => `
            <article class="class-card ${ui.selectedClassId === cls.id ? 'selected' : ''}" data-action="select-class" data-class-id="${cls.id}">
              <div style="display:flex;gap:12px;align-items:center;">
                <div class="portrait-frame">${renderClassPortraitSvg(cls.id)}</div>
                <div>
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                    <strong>${cls.name}</strong>
                    <span class="hud-pill hp">❤️ ${cls.maxHp}</span>
                  </div>
                  <div style="font-size:0.8rem;color:var(--accent-rose);margin-top:2px;">${cls.title}</div>
                </div>
              </div>
              <div style="font-size:0.8rem;color:#fce7f3;font-style:italic;">${cls.quote}</div>
              <p style="font-size:0.82rem;color:var(--text-secondary);">${cls.lore}</p>
              <div style="font-size:0.78rem;color:var(--accent-arcane);">✨ ${cls.passiveName}: ${cls.passiveDesc}</div>
            </article>
          `
          ).join('')}
        </div>

        <div class="section-label">II. 지휘관 출신 배경 선택 (Origin — 고유 서사 플래그 및 히로인 대화 해금)</div>
        <div class="origin-grid">
          ${ORIGINS.map(
            (orig) => `
            <article class="origin-card ${ui.selectedOriginId === orig.id ? 'selected' : ''}" data-action="select-origin" data-origin-id="${orig.id}">
              <strong>${orig.name}</strong>
              <div style="font-size:0.76rem;color:var(--accent-gold-bright);">${orig.bonusSummary}</div>
              <p style="font-size:0.78rem;color:var(--text-secondary);">${orig.lore}</p>
            </article>
          `
          ).join('')}
        </div>

        <div class="freedom-controls">
          <label style="font-size:0.82rem;color:var(--text-secondary);">
            승천 난이도:
            <select class="select-control" id="ascension-select">
              ${[0, 1, 2, 3, 4, 5]
                .map(
                  (lvl) =>
                    `<option value="${lvl}" ${ui.selectedAscension === lvl ? 'selected' : ''}>승천 ${lvl}단계${lvl === 0 ? ' (기본)' : ''}</option>`
                )
                .join('')}
            </select>
          </label>

          <label style="font-size:0.82rem;color:var(--text-secondary);">
            자유 규칙:
            <select class="select-control" id="modifier-select">
              ${Object.values(RUN_MODIFIERS)
                .map(
                  (m) =>
                    `<option value="${m.id}" ${ui.selectedModifier === m.id ? 'selected' : ''}>${m.name}</option>`
                )
                .join('')}
            </select>
          </label>

          <input class="seed-input" id="seed-field" value="${ui.seedInput}" placeholder="연대기 시드" />
          <button class="btn btn-primary" data-action="start-new-run">💖 소녀들과 출정하기</button>
          ${
            saved
              ? `<button class="btn btn-rose" data-action="continue-run">▶️ 이어하기 (${saved.act}막 ${saved.chapterTurn}장)</button>`
              : ''
          }
          <button class="btn btn-gambit" data-action="open-gallery">🖼️ 히로인 & 엔딩 갤러리 (${unlockedHeroineCount}/${getAllHeroines().length} · 엔딩 ${gallery.unlockedEndings.length})</button>
          <button class="btn" data-action="toggle-drawer" data-drawer="codex">📖 엔딩 도감 (${codex.endings.length})</button>
          <button class="btn" data-action="toggle-bgm">${soundEngine.bgmActive ? '🎵 BGM 끄기' : '🎵 BGM 켜기'}</button>
        </div>
        ${renderDrawer()}
      </section>
    `;
  }

  function renderGallery() {
    const gallery = loadGallery();
    const heroines = getAllHeroines();
    const selectedHeroine = getHeroine(ui.galleryHeroineId || heroines[0].id);
    const hGallery = gallery.heroines[selectedHeroine.id] || { met: false, expressions: [] };
    const activeExpr = EXPRESSIONS.includes(ui.galleryExpression) ? ui.galleryExpression : 'smile';

    const allEndings = [
      ...Object.values(ENDINGS),
      ...heroines.map((h) => ({
        id: `heroine_${h.id}`,
        portraitId: h.id,
        title: h.endingTitle,
        subtitle: h.endingSubtitle,
        prose: h.endingProse
      }))
    ];

    return `
      <section class="chronicle-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <div class="eyebrow">MAIDEN & ENDING ARCHIVE GALLERY</div>
            <h1 class="hero-title" style="font-size:1.75rem;text-align:left;margin-bottom:2px;">🖼️ 히로인 갤러리 & 엔딩 아카이브</h1>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            ${renderDanceBoostBadge()}
            <button class="btn btn-rose btn-sm" data-action="trigger-dance-encore">💃 댄스 앙코르!</button>
            <button class="btn btn-primary" data-action="quit-to-title">⬅️ 타이틀로 돌아가기</button>
          </div>
        </div>

        <div class="section-label">I. 히로인 2D 일러스트 & 표정 컬렉션</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          ${heroines
            .map((h) => {
              const met = Boolean(gallery.heroines[h.id]?.met);
              const isSelected = h.id === selectedHeroine.id;
              return `
                <button class="btn ${isSelected ? 'btn-rose' : ''}" data-action="select-gallery-heroine" data-heroine-id="${h.id}">
                  ${met ? '💖' : '🔒'} ${h.name}
                </button>
              `;
            })
            .join('')}
        </div>

        <div class="vn-dialogue-stage">
          <div class="vn-stage-portrait mood-${activeExpr}">${renderBishoujoSvg(selectedHeroine.id, activeExpr)}</div>
          <div class="vn-text-column">
            <div class="speaker-badge">💖 ${selectedHeroine.name} · ${selectedHeroine.title} <span class="vn-emotion-tag">[${EXPRESSION_LABELS[activeExpr]}]</span></div>
            <p class="chronicle-prose">
              ${
                hGallery.met
                  ? `${selectedHeroine.endingSubtitle}\n지원기: ${selectedHeroine.assistName} (${selectedHeroine.assistDesc})`
                  : '아직 이 히로인과의 인연 또는 여정 기록이 해금되지 않았습니다. 출정하여 인연을 맺어보세요!'
              }
            </p>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${EXPRESSIONS.map((expr) => {
                const unlockedExpr = hGallery.expressions?.includes(expr);
                return `
                  <button
                    class="btn btn-sm ${activeExpr === expr ? 'btn-primary' : ''}"
                    data-action="select-gallery-expression"
                    data-expression="${expr}"
                    ${unlockedExpr ? '' : 'disabled'}
                  >
                    ${unlockedExpr ? '✨' : '🔒'} ${EXPRESSION_LABELS[expr]}
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        </div>

        <div class="section-label">II. 해금된 엔딩 기록 (${gallery.unlockedEndings.length} / ${allEndings.length})</div>
        <div class="class-grid">
          ${allEndings
            .map((end) => {
              const unlocked = gallery.unlockedEndings.includes(end.id);
              return `
                <article class="origin-card ${unlocked ? 'selected' : ''}">
                  <div style="display:flex;gap:10px;align-items:center;">
                    <div class="portrait-frame sm">${renderBishoujoSvg(end.portraitId || 'elysia', unlocked ? 'blush' : 'neutral')}</div>
                    <div>
                      <strong>${unlocked ? `🏆 ${end.title}` : '🔒 미해금 엔딩'}</strong>
                      <div style="font-size:0.78rem;color:var(--accent-rose);">${unlocked ? end.subtitle : '엔딩 도달 시 갤러리에 기록됩니다.'}</div>
                    </div>
                  </div>
                  ${
                    unlocked
                      ? `<p style="font-size:0.8rem;color:var(--text-secondary);margin-top:6px;">${end.prose}</p>`
                      : ''
                  }
                </article>
              `;
            })
            .join('')}
        </div>
      </section>
    `;
  }

  function advanceChapterTurn() {
    const r = ui.run;
    ui.hubMessage = '';
    ui.eventResult = null;
    ui.bondResult = null;

    if (ui.isBossFight) {
      ui.isBossFight = false;
      if (r.act < 3) {
        r.act += 1;
        r.chapterTurn = 1;
        r.hp = Math.min(r.maxHp, r.hp + 20);
        r.chronicleLog.push(`[${r.act}막 진입] 새로운 무대에 도착해 체력 20을 회복했습니다.`);
        ui.currentEvent = pickEventForChapter(ui.rng, r);
        saveRun(r);
        ui.screen = 'adventure';
      } else {
        const ending = resolveEnding(r);
        recordEndingUnlock(ending.id);
        recordGalleryEnding(ending.id);
        clearRun();
        ui.screen = 'ending';
      }
      render();
      return;
    }

    r.chapterTurn = Math.min(r.maxTurnsPerAct, r.chapterTurn + 1);
    ui.currentEvent = pickEventForChapter(ui.rng, r);
    saveRun(r);
    ui.screen = 'adventure';
    render();
  }

  function renderAdventureHub() {
    const r = ui.run;
    const actMeta = ACTS.find((a) => a.act === r.act) || ACTS[0];
    if (!ui.currentEvent) {
      ui.currentEvent = pickEventForChapter(ui.rng, r);
    }
    const ev = ui.currentEvent;
    const speakerId = ev.speakerId || r.heroineId;
    const speaker = getHeroine(speakerId);
    const affectionLv = (r.affection && r.affection[speakerId]) || 1;
    const affectionReaction = getHeroineAffectionReaction(speakerId, affectionLv);
    const expr = affectionLv >= 2 ? affectionReaction.expression : ev.expression || affectionReaction.expression || 'smile';
    recordHeroineGalleryUnlock(speakerId, expr);

    const isBossReady = r.chapterTurn >= r.maxTurnsPerAct;
    const canEarlyBoss = r.chapterTurn >= 4;

    return `
      ${renderTopHud()}
      ${renderDanceBoostBadge()}
      ${ui.hubMessage ? `<div class="fx-banner">${ui.hubMessage}</div>` : ''}

      <div class="hub-grid">
        <section class="chronicle-panel">
          <div class="scene-banner">${renderEventSceneSvg(ev.scene)}</div>
          <div class="vn-chapter-strip">
            <span class="vn-chapter-kicker">${actMeta.name} · 제 ${r.chapterTurn}장</span>
            ${
              isBossReady
                ? `<span class="hud-pill affection">👑 막의 군주 결전 개방!</span>`
                : `<span style="font-size:0.78rem;color:var(--text-muted);">결전까지 ${r.maxTurnsPerAct - r.chapterTurn}장 남음</span>`
            }
          </div>

          <h2 class="chronicle-title">${ev.title}</h2>

          <div class="vn-dialogue-stage">
            <div class="vn-stage-portrait mood-${expr}">${renderBishoujoSvg(speaker.id, expr)}</div>
            <div class="vn-text-column">
              <div class="speaker-badge">💖 ${speaker.name} · ${speaker.title} <span class="vn-emotion-tag">[호감 Lv.${affectionLv} · ${EXPRESSION_LABELS[expr]}]</span></div>
              <p class="chronicle-prose">${ev.prose}</p>
              <div class="quote-callout">${affectionReaction.greeting}</div>
              ${ev.quote ? `<div class="quote-callout">${ev.quote}</div>` : ''}
              <div class="vn-inner-monologue">
                지휘관 독백: 「${affectionReaction.monologue}」
              </div>
            </div>
          </div>

          ${
            !ui.eventResult
              ? `<div class="choice-list">
                  ${ev.choices
                    .map((c, idx) => {
                      const available = isChoiceAvailable(r, c);
                      const covText = c.covenant
                        ? Object.entries(c.covenant)
                            .map(([k, v]) => `${k === 'order' ? '질서' : k === 'chaos' ? '혼돈' : '심연'} +${v}`)
                            .join(', ')
                        : '';
                      return `
                        <button class="choice-btn" ${available ? `data-action="choose-event" data-choice-idx="${idx}"` : 'disabled'}>
                          <strong>${c.label}</strong>
                          <span class="choice-meta">${covText ? `성약: ${covText}` : '자유 선택지'}${!available ? ' · [조건 미충족]' : ''}</span>
                        </button>
                      `;
                    })
                    .join('')}
                </div>`
              : `<div class="outcome-box">
                  ${
                    ui.eventResult.rolledDice
                      ? `<div class="dice-tray" style="margin-bottom:10px;">
                          ${ui.eventResult.rolledDice
                            .map(
                              (d) => `<div class="fate-die rune-${d.rune}" style="width:52px;height:52px;cursor:default;">
                                  ${renderDieRuneSvg(d.rune)}
                                  <span class="die-val" style="font-size:0.95rem;">${d.value}</span>
                                </div>`
                            )
                            .join('')}
                        </div>`
                      : ''
                  }
                  <p style="margin-bottom:6px;">${ui.eventResult.narrative}</p>
                  <strong>결과: ${ui.eventResult.summary}</strong>
                </div>
                <div>
                  <button class="btn btn-primary" data-action="next-chapter-turn">다음 장으로 진행 ➡️</button>
                </div>`
          }

          <div class="free-actions-bar">
            <button class="btn btn-primary" data-action="start-duel" data-tier="normal">
              ⚔️ 라이벌 결투 출격 (전술 보상)
            </button>
            <button class="btn btn-abyss" data-action="start-duel" data-tier="elite">
              💀 정예 미소녀 결투 (고급 성물)
            </button>
            <button class="btn btn-gambit" data-action="open-shop">
              ⚖️ 녹티스의 암시장 (상시 이용)
            </button>
            <button class="btn" data-action="open-camp">
              🏕️ 야영 및 카드 단련
            </button>
            ${
              canEarlyBoss
                ? `<button class="btn btn-rose" data-action="start-duel" data-tier="boss">
                    👑 ${r.act}막 군주 결전 돌입!
                  </button>`
                : ''
            }
          </div>
        </section>

        <aside class="chronicle-panel">
          <div>
            <div class="eyebrow">HEROINE BONDS & 3-STAGE ROMANCE</div>
            <h3 style="font-family:var(--font-serif);color:var(--accent-gold-bright);font-size:1.15rem;">
              💖 동행 히로인 인연 (3단계 연애 대화 · Lv.5 개별 엔딩)
            </h3>
            <p style="font-size:0.8rem;color:var(--text-secondary);margin-top:4px;">
              호감도 <strong>Lv.2 이상</strong> 달성 시 전투 중 <strong>합동 지원기</strong>가 해금됩니다.
            </p>
          </div>

          <div class="companion-list">
            ${getAllHeroines()
              .map((h) => {
                const lv = r.affection[h.id] || 1;
                const reaction = getHeroineAffectionReaction(h.id, lv);
                const nextScene = getNextBondScene(r, h.id);
                const completedCount = h.bondScenes.length - (nextScene ? h.bondScenes.findIndex((s) => s.stage === nextScene.stage) : 0);
                const hearts = '♥'.repeat(lv) + '♡'.repeat(Math.max(0, 5 - lv));
                return `
                  <div class="companion-card">
                    <div style="display:flex;align-items:center;gap:10px;">
                      <div class="portrait-frame sm">${renderBishoujoSvg(h.id, reaction.expression)}</div>
                      <div>
                        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                          <strong>${h.name}</strong>
                          <span style="color:var(--accent-rose);font-size:0.82rem;letter-spacing:1px;">${hearts}</span>
                          <span style="font-size:0.7rem;color:var(--text-muted);">대화 ${completedCount}/${h.bondScenes.length}단계</span>
                        </div>
                        <div style="font-size:0.74rem;color:var(--text-secondary);">${reaction.greeting}</div>
                        <div style="font-size:0.72rem;color:var(--accent-arcane);">${lv >= 2 ? `✨ ${h.assistName} 해금됨` : '🔒 호감 Lv.2에 지원기 해금'}</div>
                      </div>
                    </div>
                    <button
                      class="btn btn-rose btn-sm"
                      data-action="open-bond"
                      data-heroine-id="${h.id}"
                      ${nextScene ? '' : 'disabled'}
                    >
                      ${nextScene ? `💬 ${nextScene.stage}단계 대화` : '✨ 전 단계 완료'}
                    </button>
                  </div>
                `;
              })
              .join('')}
          </div>

          <div class="relic-strip">
            ${r.relics
              .map((rid) => {
                const rel = getRelic(rid);
                return rel ? `<span class="relic-badge" title="${rel.lore}">🏺 ${rel.name}</span>` : '';
              })
              .join('')}
          </div>
        </aside>
      </div>
    `;
  }

  function renderBondScene() {
    const r = ui.run;
    const h = getHeroine(ui.activeBondHeroineId);
    const affectionLv = (r.affection && r.affection[h.id]) || 1;
    const reaction = getHeroineAffectionReaction(h.id, affectionLv);
    const scene = getNextBondScene(r, h.id) || h.bondScenes[h.bondScenes.length - 1];
    const expr = scene.expression || reaction.expression || 'blush';
    recordHeroineGalleryUnlock(h.id, expr);

    return `
      ${renderTopHud()}
      <section class="chronicle-panel">
        <div class="vn-chapter-strip">
          <span class="vn-chapter-kicker">HEROINE BOND EVENT · ${h.name} · ${scene.stage}/${h.bondScenes.length}단계</span>
          <span style="font-size:0.78rem;color:var(--accent-rose);">현재 호감도 Lv.${affectionLv}/5</span>
        </div>
        <h2 class="chronicle-title">💖 ${scene.title}</h2>

        <div class="vn-dialogue-stage">
          <div class="vn-stage-portrait mood-${expr}">${renderBishoujoSvg(h.id, expr)}</div>
          <div class="vn-text-column">
            <div class="speaker-badge">💖 ${h.name} <span class="vn-emotion-tag">[호감 Lv.${affectionLv} · ${EXPRESSION_LABELS[expr]}]</span></div>
            <p class="chronicle-prose">${scene.prose}</p>
            <div class="quote-callout">${scene.quote}</div>
            <div class="vn-inner-monologue">
              지휘관 독백: 「${reaction.monologue}」
            </div>
          </div>
        </div>

        ${
          !ui.bondResult
            ? `<div class="choice-list">
                ${scene.choices
                  .map(
                    (c, idx) => `
                  <button class="choice-btn" data-action="choose-bond" data-stage="${scene.stage}" data-choice-idx="${idx}">
                    <strong>${c.label}</strong>
                  </button>
                `
                  )
                  .join('')}
              </div>`
            : `<div class="outcome-box">
                <p style="margin-bottom:6px;font-style:italic;color:#fce7f3;">${ui.bondResult.reply}</p>
                <strong>${ui.bondResult.summary}</strong>
              </div>`
        }

        <div>
          <button class="btn btn-primary" data-action="return-adventure">거점으로 돌아가기 ➡️</button>
        </div>
      </section>
    `;
  }

  function renderBattle() {
    const r = ui.run;
    const b = ui.battle;
    const odds = getBattleOdds(b, r);
    const enemy = b.enemy;
    const intent = enemy.intents[enemy.intentIndex % enemy.intents.length];
    const enemyPct = Math.max(0, Math.round((enemy.hp / enemy.maxHp) * 100));
    const playerPct = Math.max(0, Math.round((r.hp / r.maxHp) * 100));
    const isOverload = r.modifier === 'fate_overload';

    const readyHeroines = getAllHeroines().filter((h) => (r.affection[h.id] || 0) >= 2);

    return `
      ${renderTopHud()}
      <section class="battle-arena">
        ${b.lastFx ? `<div class="fx-banner">${b.lastFx}</div>` : ''}

        <div class="combatants-row">
          <div class="unit-card ${ui.shakeTarget === 'player' ? 'shake-hit' : ''}">
            <div style="display:flex;gap:12px;align-items:center;">
              <div class="portrait-frame">${renderClassPortraitSvg(r.classId)}</div>
              <div style="flex:1;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong>💖 ${r.className} (턴 ${b.turns})</strong>
                  <span class="hud-pill">⚡ AP ${b.player.ap}/${b.player.maxAp}</span>
                </div>
                <div class="hp-track" style="margin:7px 0;"><div class="hp-fill player" style="width:${playerPct}%"></div></div>
                <div style="display:flex;flex-wrap:wrap;gap:8px;font-size:0.82rem;">
                  <span>❤️ ${r.hp}/${r.maxHp}</span>
                  <span>🛡️ 방어도 ${b.player.block}</span>
                  ${b.player.strength > 0 ? `<span>⚔️ 힘 +${b.player.strength}</span>` : ''}
                </div>
              </div>
            </div>

            ${
              readyHeroines.length > 0
                ? `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px;">
                    ${readyHeroines
                      .map(
                        (h) => `<button class="btn btn-rose btn-sm" data-action="invoke-assist" data-heroine-id="${h.id}" ${b.player.assistUsed ? 'disabled' : ''} title="${h.assistDesc}">💖 ${h.name} 지원 (${h.assistName})</button>`
                      )
                      .join('')}
                  </div>`
                : ''
            }
          </div>

          <div class="unit-card enemy ${ui.shakeTarget === 'enemy' ? 'shake-hit' : ''}">
            <div class="enemy-stage">
              <div class="enemy-art-box">${renderEnemySvg(enemy.id, enemy.tier)}</div>
              <div style="flex:1;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong>⚔️ ${enemy.name}</strong>
                  <span style="font-size:0.78rem;color:var(--text-muted);">보상 ${enemy.goldReward}G</span>
                </div>
                <div class="hp-track" style="margin:7px 0;"><div class="hp-fill" style="width:${enemyPct}%"></div></div>
                <div style="display:flex;flex-wrap:wrap;gap:8px;font-size:0.82rem;">
                  <span>❤️ ${enemy.hp}/${enemy.maxHp}</span>
                  ${enemy.block > 0 ? `<span>🛡️ 방어도 ${enemy.block}</span>` : ''}
                  ${enemy.strength > 0 ? `<span>🔥 힘 +${enemy.strength}</span>` : ''}
                  ${enemy.vulnerable > 0 ? `<span>💔 취약 ${enemy.vulnerable}턴</span>` : ''}
                  ${enemy.poison > 0 ? `<span>🧪 중독 ${enemy.poison}</span>` : ''}
                </div>
              </div>
            </div>
            <div class="intent-box">다음 상대 행동: <strong>${intent.label}</strong></div>
          </div>
        </div>

        <div class="fate-panel">
          <div>
            <div style="font-size:0.78rem;color:var(--accent-arcane);margin-bottom:6px;">
              운명의 룬 주사위 (클릭하여 최대 2개 잠금 후 갬빗 재굴림 가능)
            </div>
            <div class="dice-tray">
              ${b.player.fateDice
                .map((d, idx) => {
                  const locked = b.player.lockedIndices.includes(idx);
                  return `
                    <div class="fate-die rune-${d.rune} ${locked ? 'locked' : ''}" data-action="toggle-die" data-die-idx="${idx}">
                      ${renderDieRuneSvg(d.rune)}
                      <span class="die-val" style="font-size:1.05rem;">${d.value}</span>
                      <span class="die-rune">${locked ? '🔒' : ''}${d.label}</span>
                    </div>
                  `;
                })
                .join('')}
            </div>
          </div>

          <div class="odds-readout">
            <span class="odds-chip">공명: <strong>${odds.resonanceLabel} (×${odds.resonanceMultiplier})</strong></span>
            <span class="odds-chip">치명타율: <strong>${odds.critChance}%</strong></span>
            <span class="odds-chip">기댓값 배수: <strong>×${odds.expectedValueFactor}</strong></span>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button
              class="btn btn-gambit"
              data-action="fate-gambit"
              ${(!isOverload && r.gambitTokens <= 0) || b.player.gambitUsedThisTurn ? 'disabled' : ''}
            >
              🎲 운명 갬빗${isOverload ? ' [무료]' : ''} (성공 ${Math.round(odds.gambitSuccessProb * 100)}%)
            </button>
            <button class="btn btn-primary" data-action="end-turn">턴 종료 ⏭️</button>
          </div>
        </div>

        <div class="hand-grid">
          ${b.hand
            .map((card, idx) => {
              const playable = !card.unplayable && b.player.ap >= card.cost;
              const prev = previewCardEffect(b, r, card);
              return `
                <article
                  class="tactical-card rarity-${card.rarity} type-${card.type} ${playable ? '' : 'unplayable'}"
                  ${playable ? `data-action="play-card" data-hand-idx="${idx}"` : ''}
                >
                  <div>
                    <div class="card-header">
                      <strong>${card.name}</strong>
                      <span class="card-cost">${card.cost}</span>
                    </div>
                    <div class="card-type">${card.rarity} · ${card.type}</div>
                  </div>
                  <p style="font-size:0.8rem;color:var(--text-secondary);">${card.desc}</p>
                  ${
                    prev.estDamage > 0 || prev.estBlock > 0
                      ? `<div class="card-ev">예상: ${prev.estDamage > 0 ? `⚔️${prev.estDamage} EV` : ''} ${prev.estBlock > 0 ? `🛡️+${prev.estBlock}` : ''}</div>`
                      : ''
                  }
                </article>
              `;
            })
            .join('')}
        </div>

        <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:var(--text-muted);">
          <span>뽑을 덱: ${b.drawPile.length}장 · 버린 덱: ${b.discardPile.length}장</span>
          <span>총 덱 매수: ${r.deck.length}장</span>
        </div>

        <div class="combat-log">
          ${b.logs.map((l) => `<div>${l}</div>`).join('')}
        </div>
      </section>
    `;
  }

  function renderReward() {
    const r = ui.run;
    const partnerHeroine = getHeroine(r.heroineId);
    const lv = (r.affection && r.affection[partnerHeroine.id]) || 1;
    const reaction = getHeroineAffectionReaction(partnerHeroine.id, lv);
    return `
      ${renderTopHud()}
      <section class="chronicle-panel">
        <div class="vn-chapter-strip">
          <h2 class="chronicle-title">🏆 결투 승리! 전리품 전술 카드 선택</h2>
          ${renderDanceBoostBadge()}
        </div>
        <div class="vn-dialogue-stage">
          <div class="vn-stage-portrait mood-smile">${renderBishoujoSvg(partnerHeroine.id, 'smile')}</div>
          <div class="vn-text-column">
            <div class="speaker-badge">💖 ${partnerHeroine.name} <span class="vn-emotion-tag">[호감 Lv.${lv} · 미소]</span></div>
            <p class="chronicle-prose">결투가 끝나고 긴장이 풀리자 ${partnerHeroine.name}이(가) 안도의 미소를 지으며 다가옵니다. 덱에 편입할 전술 카드 1장을 선택하십시오.</p>
            <div class="vn-inner-monologue">지휘관 독백: 「${reaction.monologue}」</div>
          </div>
        </div>
        <div class="hand-grid">
          ${ui.rewardCards
            .map(
              (card) => `
              <article class="tactical-card rarity-${card.rarity}" data-action="pick-reward-card" data-card-id="${card.id}">
                <div>
                  <div class="card-header">
                    <strong>${card.name}</strong>
                    <span class="card-cost">${card.cost}</span>
                  </div>
                  <div class="card-type">${card.rarity} · ${card.type}</div>
                </div>
                <p style="font-size:0.82rem;color:var(--text-secondary);">${card.desc}</p>
              </article>
            `
            )
            .join('')}
        </div>
        <div>
          <button class="btn" data-action="skip-reward">건너뛰고 금화 +20G 획득</button>
        </div>
      </section>
    `;
  }

  function renderShop() {
    const r = ui.run;
    const discount = r.modifier === 'golden_age' ? 0.75 : 1.0;
    const purgeCost = Math.round(40 * discount);
    const noctisLv = (r.affection && r.affection.noctis) || 1;
    const noctisReaction = getHeroineAffectionReaction('noctis', noctisLv);

    return `
      ${renderTopHud()}
      <section class="chronicle-panel">
        <div class="vn-dialogue-stage">
          <div class="vn-stage-portrait mood-${noctisReaction.expression}">${renderBishoujoSvg('noctis', noctisReaction.expression)}</div>
          <div class="vn-text-column">
            <div class="speaker-badge">💖 녹티스 · 방랑 암시장의 연우귀 상인 <span class="vn-emotion-tag">[호감 Lv.${noctisLv}]</span></div>
            <h2 class="chronicle-title">⚖️ 녹티스의 비밀 상점 & 기억 소각로</h2>
            <p class="quote-callout">${noctisReaction.greeting}</p>
            <div class="vn-inner-monologue">지휘관 독백: 「${noctisReaction.monologue}」</div>
          </div>
        </div>
        ${ui.hubMessage ? `<div class="outcome-box"><strong>${ui.hubMessage}</strong></div>` : ''}

        <div class="section-label">판매 중인 전술 카드</div>
        <div class="hand-grid">
          ${ui.shopInventory.cards
            .map((item, idx) => {
              const price = Math.round(item.basePrice * discount);
              const disabled = item.sold || r.gold < price;
              return `
                <article class="tactical-card rarity-${item.card.rarity} ${disabled ? 'unplayable' : ''}" ${disabled ? '' : `data-action="buy-shop-card" data-shop-idx="${idx}"`}>
                  <div>
                    <div class="card-header">
                      <strong>${item.card.name}</strong>
                      <span class="card-cost">${item.card.cost}</span>
                    </div>
                    <div class="card-type">${item.sold ? '판매 완료' : `가격: ${price}G`}</div>
                  </div>
                  <p style="font-size:0.8rem;color:var(--text-secondary);">${item.card.desc}</p>
                </article>
              `;
            })
            .join('')}
        </div>

        <div class="section-label">고대 성물 & 덱 정화 서비스</div>
        <div class="choice-list">
          ${ui.shopInventory.relics
            .map((item, idx) => {
              const price = Math.round(item.basePrice * discount);
              const disabled = item.sold || r.gold < price;
              return `
                <button class="choice-btn" ${disabled ? 'disabled' : `data-action="buy-shop-relic" data-shop-idx="${idx}"`}>
                  <strong>🏺 ${item.relic.name} — ${item.sold ? '구매 완료' : `${price}G`}</strong>
                  <span class="choice-meta">${item.relic.desc}</span>
                </button>
              `;
            })
            .join('')}

          <button class="choice-btn" ${ui.shopInventory.purgeUsed || r.gold < purgeCost || r.deck.length <= 5 ? 'disabled' : 'data-action="shop-purge-weakest"'}>
            <strong>🔥 기억 소각 (저주 또는 약한 카드 1장 영구 제거) — ${ui.shopInventory.purgeUsed ? '이용 완료' : `${purgeCost}G`}</strong>
            <span class="choice-meta">덱을 압축해 핵심 콤보 카드의 드로우 확률을 높입니다.</span>
          </button>
        </div>

        <div>
          <button class="btn btn-primary" data-action="return-adventure">거점으로 돌아가기 ➡️</button>
        </div>
      </section>
    `;
  }

  function renderCamp() {
    const r = ui.run;
    const partnerHeroine = getHeroine(r.heroineId);
    const lv = (r.affection && r.affection[partnerHeroine.id]) || 1;
    const reaction = getHeroineAffectionReaction(partnerHeroine.id, lv);
    return `
      ${renderTopHud()}
      <section class="chronicle-panel">
        <div class="vn-chapter-strip">
          <span class="vn-chapter-kicker">STARLIGHT BIVOUAC · 야영과 단련</span>
        </div>
        <h2 class="chronicle-title">🏕️ 별빛 야영지</h2>
        <div class="vn-dialogue-stage">
          <div class="vn-stage-portrait mood-${reaction.expression}">${renderBishoujoSvg(partnerHeroine.id, reaction.expression)}</div>
          <div class="vn-text-column">
            <div class="speaker-badge">💖 ${partnerHeroine.name} <span class="vn-emotion-tag">[호감 Lv.${lv}]</span></div>
            <p class="chronicle-prose">모닥불이 타오르는 밤, ${partnerHeroine.name}이(가) 나란히 앉아 휴식과 단련의 시간을 권합니다.</p>
            <div class="quote-callout">${reaction.greeting}</div>
            <div class="vn-inner-monologue">지휘관 독백: 「${reaction.monologue}」</div>
          </div>
        </div>
        ${ui.hubMessage ? `<div class="outcome-box"><strong>${ui.hubMessage}</strong></div>` : ''}
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-primary" data-action="camp-rest" ${ui.hubMessage ? 'disabled' : ''}>
            🔥 휴식 (최대 체력의 35% 회복: +${Math.round(r.maxHp * 0.35)})
          </button>
          <button class="btn btn-gambit" data-action="camp-meditate" ${ui.hubMessage ? 'disabled' : ''}>
            🧘 성약 명상 (갬빗 토큰 +1 & 가장 낮은 성약 축 +2)
          </button>
        </div>
        <div>
          <strong style="font-size:0.88rem;color:var(--accent-gold);">또는 단련할 카드 선택 (1회 강화 +3 효율):</strong>
          <div class="hand-grid" style="margin-top:10px;">
            ${r.deck
              .filter((c) => !c.upgraded && c.type !== 'curse')
              .map(
                (c) => `
                <article class="tactical-card ${ui.hubMessage ? 'unplayable' : ''}" ${ui.hubMessage ? '' : `data-action="camp-upgrade" data-card-uid="${c.uid}"`}>
                  <div class="card-header">
                    <strong>${c.name}</strong>
                    <span class="card-cost">${c.cost}</span>
                  </div>
                  <p style="font-size:0.8rem;color:var(--text-secondary);">${c.desc}</p>
                </article>
              `
              )
              .join('')}
          </div>
        </div>
        <div>
          <button class="btn btn-primary" data-action="next-chapter-turn">다음 장으로 진행 ➡️</button>
        </div>
      </section>
    `;
  }

  function renderEnding() {
    const r = ui.run;
    const ending = resolveEnding(r);
    recordGalleryEnding(ending.id);
    return `
      <section class="chronicle-panel">
        <div class="scene-banner">${renderEventSceneSvg('throne')}</div>
        <div class="vn-chapter-strip">
          <span class="vn-chapter-kicker">CHRONICLE EPILOGUE · SEED ${r.seed}</span>
          ${renderDanceBoostBadge()}
        </div>
        <div class="vn-dialogue-stage">
          <div class="vn-stage-portrait mood-blush">${renderBishoujoSvg(ending.portraitId || 'elysia', 'blush')}</div>
          <div class="vn-text-column">
            <h1 class="hero-title" style="font-size:1.85rem;text-align:left;">${ending.title}</h1>
            <div style="color:var(--accent-rose);font-weight:700;">${ending.subtitle}</div>
            <p class="chronicle-prose">${ending.prose}</p>
          </div>
        </div>
        <div class="hud-group">
          <span class="cov-tag cov-order">최종 질서: ${r.covenant.order}</span>
          <span class="cov-tag cov-chaos">최종 혼돈: ${r.covenant.chaos}</span>
          <span class="cov-tag cov-abyss">최종 심연: ${r.covenant.abyss}</span>
          <span class="hud-pill">결투 승리: ${r.stats.battlesWon}회</span>
          <span class="hud-pill">치명타: ${r.stats.critsLanded}회</span>
        </div>
        <div>
          <button class="btn btn-primary" data-action="restart-fresh">👑 새로운 연대기 시작</button>
        </div>
      </section>
    `;
  }

  function renderDefeated() {
    const r = ui.run;
    return `
      <section class="chronicle-panel">
        <div class="eyebrow">FALLEN IN THE ASHES</div>
        <h1 class="hero-title" style="color:var(--accent-crimson);">잿빛 침묵 속에 쓰러지다</h1>
        <p class="chronicle-prose">
          ${r.act}막 ${r.chapterTurn}장에서 여정이 중단되었습니다. 소녀들은 당신의 재기를 기다리고 있습니다.
        </p>
        <div>
          <button class="btn btn-primary" data-action="restart-fresh">🔄 다시 도전하기</button>
        </div>
      </section>
    `;
  }

  function triggerShake(target) {
    ui.shakeTarget = target;
    window.setTimeout(() => {
      ui.shakeTarget = null;
    }, 380);
  }

  function render() {
    syncEnvironment();
    let html = '';
    switch (ui.screen) {
      case 'adventure':
        html = renderAdventureHub();
        break;
      case 'bond':
        html = renderBondScene();
        break;
      case 'battle':
        html = renderBattle();
        break;
      case 'reward':
        html = renderReward();
        break;
      case 'shop':
        html = renderShop();
        break;
      case 'camp':
        html = renderCamp();
        break;
      case 'gallery':
        html = renderGallery();
        break;
      case 'ending':
        html = renderEnding();
        break;
      case 'defeated':
        html = renderDefeated();
        break;
      default:
        html = renderTitle();
    }
    root.innerHTML = html;
  }

  root.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;

    if (action === 'select-class') {
      soundEngine.playClick();
      ui.selectedClassId = target.dataset.classId;
      recordHeroineGalleryUnlock(getHeroine(ui.selectedClassId).id, 'smile');
      const seedEl = document.getElementById('seed-field');
      if (seedEl) ui.seedInput = seedEl.value;
      render();
    } else if (action === 'select-origin') {
      soundEngine.playClick();
      ui.selectedOriginId = target.dataset.originId;
      const seedEl = document.getElementById('seed-field');
      if (seedEl) ui.seedInput = seedEl.value;
      render();
    } else if (action === 'open-gallery') {
      soundEngine.playClick();
      triggerDanceBoost(5000);
      const gallery = loadGallery();
      const metIds = Object.keys(gallery.heroines || {}).filter((k) => gallery.heroines[k]?.met);
      ui.galleryHeroineId = metIds[0] || 'seraphina';
      ui.galleryExpression = gallery.heroines[ui.galleryHeroineId]?.expressions?.[0] || 'smile';
      ui.screen = 'gallery';
      render();
    } else if (action === 'trigger-dance-encore') {
      soundEngine.playVictory();
      triggerDanceBoost(5000);
      render();
    } else if (action === 'select-gallery-heroine') {
      soundEngine.playClick();
      triggerDanceBoost(3500);
      const hId = target.dataset.heroineId;
      const gallery = loadGallery();
      ui.galleryHeroineId = hId;
      const exprs = gallery.heroines[hId]?.expressions || ['smile'];
      ui.galleryExpression = exprs[exprs.length - 1] || 'smile';
      render();
    } else if (action === 'select-gallery-expression') {
      soundEngine.playClick();
      ui.galleryExpression = target.dataset.expression;
      render();
    } else if (action === 'start-new-run') {
      soundEngine.playVictory();
      const seedEl = document.getElementById('seed-field');
      const ascEl = document.getElementById('ascension-select');
      const modEl = document.getElementById('modifier-select');
      const seed = (seedEl && seedEl.value.trim()) || ui.seedInput;
      ui.selectedAscension = ascEl ? Number(ascEl.value) : 0;
      ui.selectedModifier = modEl ? modEl.value : 'standard';

      ui.rng = createRng(seed);
      ui.run = createNewRun(ui.selectedClassId, seed, ui.rng, {
        originId: ui.selectedOriginId,
        ascension: ui.selectedAscension,
        modifier: ui.selectedModifier
      });
      recordHeroineGalleryUnlock(ui.run.heroineId, 'smile');
      ui.currentEvent = pickEventForChapter(ui.rng, ui.run);
      ui.eventResult = null;
      ui.hubMessage = '';
      saveRun(ui.run);
      ui.screen = 'adventure';
      render();
    } else if (action === 'continue-run') {
      soundEngine.playClick();
      const saved = loadRun();
      if (saved) {
        ui.run = saved;
        ui.rng = createRng(`${saved.seed}-resume-${saved.chapterTurn}`);
        ui.currentEvent = pickEventForChapter(ui.rng, ui.run);
        ui.eventResult = null;
        ui.screen = 'adventure';
        render();
      }
    } else if (action === 'toggle-mute') {
      soundEngine.toggleMute();
      render();
    } else if (action === 'toggle-bgm') {
      soundEngine.toggleBgm();
      render();
    } else if (action === 'toggle-drawer') {
      soundEngine.playClick();
      const mode = target.dataset.drawer;
      ui.drawerMode = ui.drawerMode === mode ? null : mode;
      render();
    } else if (action === 'close-drawer') {
      soundEngine.playClick();
      ui.drawerMode = null;
      render();
    } else if (action === 'quit-to-title' || action === 'restart-fresh') {
      soundEngine.playClick();
      ui.drawerMode = null;
      ui.screen = 'title';
      render();
    } else if (action === 'choose-event') {
      soundEngine.playDiceRoll();
      const idx = Number(target.dataset.choiceIdx);
      ui.eventResult = resolveEventChoice(ui.rng, ui.run, ui.currentEvent, idx);
      saveRun(ui.run);
      render();
    } else if (action === 'open-bond') {
      soundEngine.playClick();
      ui.activeBondHeroineId = target.dataset.heroineId;
      recordHeroineGalleryUnlock(ui.activeBondHeroineId, 'blush');
      ui.bondResult = null;
      ui.screen = 'bond';
      render();
    } else if (action === 'choose-bond') {
      soundEngine.playGambitWin();
      const stage = Number(target.dataset.stage);
      const idx = Number(target.dataset.choiceIdx);
      const h = getHeroine(ui.activeBondHeroineId);
      const scene = h.bondScenes.find((s) => s.stage === stage);
      if (scene) {
        recordHeroineGalleryUnlock(ui.activeBondHeroineId, scene.expression || 'blush');
      }
      ui.bondResult = resolveBondChoice(ui.run, ui.activeBondHeroineId, stage, idx);
      saveRun(ui.run);
      render();
    } else if (action === 'return-adventure') {
      soundEngine.playClick();
      ui.hubMessage = '';
      ui.screen = 'adventure';
      render();
    } else if (action === 'next-chapter-turn') {
      soundEngine.playClick();
      advanceChapterTurn();
    } else if (action === 'start-duel') {
      soundEngine.playClick();
      const tier = target.dataset.tier || 'normal';
      ui.isBossFight = tier === 'boss';
      const enemy = pickEnemyForNode(ui.rng, ui.run.act, tier);
      ui.battle = initBattle(ui.rng, ui.run, enemy);
      ui.screen = 'battle';
      render();
    } else if (action === 'open-shop') {
      soundEngine.playClick();
      recordHeroineGalleryUnlock('noctis', 'smile');
      const cards = ui.rng.shuffle(getRewardCardPool()).slice(0, 3).map((card) => ({
        card,
        basePrice: card.rarity === 'rare' ? 75 : 48,
        sold: false
      }));
      const relics = getRandomRelics(ui.rng, ui.run.relics, 2).map((relic) => ({
        relic,
        basePrice: relic.rarity === 'rare' ? 115 : 85,
        sold: false
      }));
      ui.shopInventory = { cards, relics, purgeUsed: false };
      ui.hubMessage = '';
      ui.screen = 'shop';
      render();
    } else if (action === 'open-camp') {
      soundEngine.playClick();
      ui.hubMessage = '';
      ui.screen = 'camp';
      render();
    } else if (action === 'toggle-die') {
      soundEngine.playClick();
      toggleLockDie(ui.battle, Number(target.dataset.dieIdx));
      render();
    } else if (action === 'fate-gambit') {
      soundEngine.playDiceRoll();
      const res = executeFateGambit(ui.rng, ui.battle, ui.run);
      if (res.ok) {
        if (res.won) soundEngine.playGambitWin();
        else {
          soundEngine.playGambitFail();
          triggerShake('player');
        }
      }
      render();
    } else if (action === 'invoke-assist') {
      soundEngine.playGambitWin();
      const res = invokeHeroineAssist(ui.rng, ui.battle, ui.run, target.dataset.heroineId);
      if (res.ok && ui.battle.status === 'victory') {
        soundEngine.playVictory();
        ui.rewardCards = ui.rng.shuffle(getRewardCardPool()).slice(0, 3);
        ui.screen = 'reward';
      }
      render();
    } else if (action === 'play-card') {
      const idx = Number(target.dataset.handIdx);
      const res = playCard(ui.rng, ui.battle, ui.run, idx);
      if (res.ok) {
        if (res.critTriggered) {
          soundEngine.playCrit();
          triggerShake('enemy');
        } else {
          soundEngine.playCardPlay();
        }
      }
      if (ui.battle.status === 'victory') {
        soundEngine.playVictory();
        ui.rewardCards = ui.rng.shuffle(getRewardCardPool()).slice(0, 3);
        ui.screen = 'reward';
      }
      render();
    } else if (action === 'end-turn') {
      soundEngine.playDiceRoll();
      endPlayerTurn(ui.rng, ui.battle, ui.run);
      triggerShake('player');
      if (ui.battle.status === 'defeat') {
        clearRun();
        ui.screen = 'defeated';
      } else if (ui.battle.status === 'victory') {
        soundEngine.playVictory();
        ui.rewardCards = ui.rng.shuffle(getRewardCardPool()).slice(0, 3);
        ui.screen = 'reward';
      }
      render();
    } else if (action === 'pick-reward-card') {
      soundEngine.playCardPlay();
      addCardToDeck(ui.run, target.dataset.cardId);
      advanceChapterTurn();
    } else if (action === 'skip-reward') {
      soundEngine.playClick();
      ui.run.gold += 20;
      advanceChapterTurn();
    } else if (action === 'buy-shop-card') {
      const idx = Number(target.dataset.shopIdx);
      const item = ui.shopInventory.cards[idx];
      const discount = ui.run.modifier === 'golden_age' ? 0.75 : 1.0;
      const price = Math.round(item.basePrice * discount);
      if (item && !item.sold && ui.run.gold >= price) {
        soundEngine.playCardPlay();
        ui.run.gold -= price;
        item.sold = true;
        addCardToDeck(ui.run, item.card.id);
        ui.hubMessage = `전술 카드 [${item.card.name}]을(를) 덱에 추가했습니다.`;
        render();
      }
    } else if (action === 'buy-shop-relic') {
      const idx = Number(target.dataset.shopIdx);
      const item = ui.shopInventory.relics[idx];
      const discount = ui.run.modifier === 'golden_age' ? 0.75 : 1.0;
      const price = Math.round(item.basePrice * discount);
      if (item && !item.sold && ui.run.gold >= price) {
        soundEngine.playGambitWin();
        ui.run.gold -= price;
        item.sold = true;
        addRelic(ui.run, item.relic.id);
        ui.hubMessage = `고대 성물 [${item.relic.name}]을(를) 획득했습니다!`;
        render();
      }
    } else if (action === 'shop-purge-weakest') {
      const discount = ui.run.modifier === 'golden_age' ? 0.75 : 1.0;
      const price = Math.round(40 * discount);
      if (!ui.shopInventory.purgeUsed && ui.run.gold >= price && ui.run.deck.length > 5) {
        const targetCard = ui.run.deck.find((c) => c.type === 'curse') || ui.run.deck[0];
        if (targetCard && removeCardFromDeck(ui.run, targetCard.uid)) {
          soundEngine.playVictory();
          ui.run.gold -= price;
          ui.shopInventory.purgeUsed = true;
          ui.hubMessage = `기억 소각 완료: [${targetCard.name}] 카드가 덱에서 영구 제거되었습니다.`;
          render();
        }
      }
    } else if (action === 'camp-rest') {
      soundEngine.playVictory();
      const heal = Math.round(ui.run.maxHp * 0.35);
      ui.run.hp = Math.min(ui.run.maxHp, ui.run.hp + heal);
      ui.hubMessage = `별빛 아래에서 휴식하여 체력 ${heal}을 회복했습니다.`;
      render();
    } else if (action === 'camp-meditate') {
      soundEngine.playGambitWin();
      ui.run.gambitTokens = Math.min(ui.run.maxGambitTokens, ui.run.gambitTokens + 1);
      const { order, chaos, abyss } = ui.run.covenant;
      if (order <= chaos && order <= abyss) applyAlignment(ui.run, { order: 2 });
      else if (chaos <= order && chaos <= abyss) applyAlignment(ui.run, { chaos: 2 });
      else applyAlignment(ui.run, { abyss: 2 });
      ui.hubMessage = '성약 명상 완료: 갬빗 토큰 +1 및 가장 낮은 성약 축 +2!';
      render();
    } else if (action === 'camp-upgrade') {
      soundEngine.playCardPlay();
      if (upgradeCardInDeck(ui.run, target.dataset.cardUid)) {
        ui.hubMessage = '선택한 카드를 성공적으로 단련했습니다!';
      }
      render();
    }
  });

  render();
}
