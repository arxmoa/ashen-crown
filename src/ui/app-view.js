import { CLASSES } from '../data/classes.js';
import { ORIGINS } from '../data/origins.js';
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
  transmuteCardInDeck,
  addRelic,
  applyAlignment
} from '../core/run-state.js';
import { generateActMap, rerollUpcomingNodes } from '../core/map-gen.js';
import {
  pickEventForNode,
  isChoiceAvailable,
  resolveEventChoice,
  resolveEnding
} from '../core/narrative.js';
import {
  initBattle,
  toggleLockDie,
  executeFateGambit,
  invokeCovenantPower,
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
  recordEndingUnlock
} from '../platform/storage.js';
import { soundEngine } from '../platform/audio.js';
import {
  renderClassPortraitSvg,
  renderEnemySvg,
  renderDieRuneSvg,
  renderEventSceneSvg
} from './artwork.js';

export function mountApp(root, ambientTheme = { setTheme() {} }) {
  const ui = {
    screen: 'title', // title | map | battle | reward | event | shrine | shop | camp | ending | defeated
    selectedClassId: 'vanguard',
    selectedOriginId: 'fallen_bastard',
    selectedAscension: 0,
    selectedModifier: 'standard',
    seedInput: `CROWN-${Math.floor(1000 + Math.random() * 9000)}`,
    run: null,
    rng: null,
    battle: null,
    rewardCards: [],
    shopInventory: { cards: [], relics: [], purgeUsed: false },
    currentEvent: null,
    eventResult: null,
    nodeMessage: '',
    drawerMode: null, // null | 'chronicle' | 'deck' | 'codex'
    shakeTarget: null
  };

  function syncEnvironment() {
    if (ui.run) {
      if (!ui.rng) {
        ui.rng = createRng(`${ui.run.seed}-f${ui.run.floor}-a${ui.run.act}`);
      }
      const { order, chaos, abyss } = ui.run.covenant;
      let dominant = 'order';
      if (abyss > order && abyss >= chaos) dominant = 'abyss';
      else if (chaos > order && chaos > abyss) dominant = 'chaos';
      ambientTheme.setTheme(ui.run.act, dominant);
    } else {
      ambientTheme.setTheme(1, 'order');
    }
  }

  function renderTopHud() {
    if (!ui.run) return '';
    const r = ui.run;
    const actMeta = ACTS.find((a) => a.act === r.act) || ACTS[0];
    return `
      <header class="top-hud">
        <div class="hud-group">
          <strong>👑 ASHEN CROWN</strong>
          <span class="hud-pill">${actMeta.name.split(' ')[0]} · ${r.floor + 1}층 (승천 ${r.ascension})</span>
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
      return `
        <section class="drawer-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong>📖 왕관의 연대기 도감 (완주 ${codex.runsCompleted}회 · 해금 엔딩 ${codex.endings.length}/${Object.keys(ENDINGS).length})</strong>
            <button class="btn btn-sm" data-action="close-drawer">닫기</button>
          </div>
          <div class="class-grid">
            ${Object.values(ENDINGS)
              .map((end) => {
                const unlocked = codex.endings.includes(end.id);
                return `
                  <div class="origin-card ${unlocked ? 'selected' : ''}">
                    <strong>${unlocked ? `🏆 ${end.title}` : '🔒 미해금 엔딩'}</strong>
                    <div style="font-size:0.8rem;color:var(--text-secondary);">${unlocked ? end.subtitle : '특정 성약 균형으로 왕좌에 도달하면 해금됩니다.'}</div>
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
    return `
      <section class="hero-panel">
        <div class="hero-header">
          <div class="eyebrow">RIFT GAMBIT CHRONICLES · SEQUEL v2.0</div>
          <h1 class="hero-title">ASHEN CROWN : 잿빛 왕관</h1>
          <p class="hero-subtitle">
            대균열 봉인 천 년 후, 발렌티아 대륙의 왕좌를 둘러싼 다크 판타지 전략 로그라이트.<br/>
            계승 직업과 출신 배경을 조합하고, 운명의 룬 주사위와 3축 성약으로 당신만의 연대기를 완성하십시오.
          </p>
        </div>

        <div class="section-label">I. 계승 직업군 선택 (Class)</div>
        <div class="class-grid">
          ${CLASSES.map(
            (cls) => `
            <article class="class-card ${ui.selectedClassId === cls.id ? 'selected' : ''}" data-action="select-class" data-class-id="${cls.id}">
              <div style="display:flex;gap:12px;align-items:center;">
                <div class="portrait-frame">${renderClassPortraitSvg(cls.id)}</div>
                <div>
                  <div style="display:flex;align-items:center;gap:8px;">
                    <strong>${cls.name}</strong>
                    <span class="hud-pill hp">❤️ ${cls.maxHp}</span>
                  </div>
                  <div style="font-size:0.8rem;color:var(--accent-gold);margin-top:2px;">${cls.title}</div>
                </div>
              </div>
              <p style="font-size:0.82rem;color:var(--text-secondary);">${cls.lore}</p>
              <div style="font-size:0.78rem;color:var(--accent-arcane);">✨ ${cls.passiveName}: ${cls.passiveDesc}</div>
              <div style="font-size:0.73rem;color:var(--text-muted);">${cls.legacy}</div>
            </article>
          `
          ).join('')}
        </div>

        <div class="section-label">II. 출신 배경 선택 (Origin — 고유 서사 플래그 및 이벤트 해금)</div>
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
          <button class="btn btn-primary" data-action="start-new-run">⚔️ 새 연대기 출정</button>
          ${
            saved
              ? `<button class="btn btn-gambit" data-action="continue-run">▶️ 이어하기 (${saved.act}막 ${saved.floor + 1}층)</button>`
              : ''
          }
          <button class="btn" data-action="toggle-drawer" data-drawer="codex">📖 엔딩 도감 (${codex.endings.length}/${Object.keys(ENDINGS).length})</button>
          <button class="btn" data-action="toggle-bgm">${soundEngine.bgmActive ? '🎵 BGM 끄기' : '🎵 BGM 켜기'}</button>
        </div>
        ${renderDrawer()}
      </section>
    `;
  }

  function getAvailableNodeIds(run) {
    if (!run.currentNodeId) {
      return run.map[0].map((n) => n.id);
    }
    for (const row of run.map) {
      const found = row.find((n) => n.id === run.currentNodeId);
      if (found) return found.nextIds;
    }
    return [];
  }

  function renderMapSvgEdges(map, availableIds, visitedIds) {
    // Compute normalized coordinates (0..1000 width, 0..520 height) matching flex-direction: column-reverse
    const totalFloors = map.length;
    const width = 1000;
    const height = 520;
    const pos = {};

    map.forEach((row, fIdx) => {
      const y = height - 45 - (fIdx / (totalFloors - 1)) * (height - 90);
      row.forEach((node, idx) => {
        const x = ((idx + 0.5) / row.length) * width;
        pos[node.id] = { x, y };
      });
    });

    const lines = [];
    map.forEach((row) => {
      row.forEach((node) => {
        const from = pos[node.id];
        if (!from) return;
        node.nextIds.forEach((nextId) => {
          const to = pos[nextId];
          if (!to) return;
          const active = availableIds.includes(nextId) && (visitedIds.includes(node.id) || !ui.run.currentNodeId);
          const stroke = active ? '#f7dc94' : 'rgba(212, 168, 83, 0.22)';
          const dash = active ? '' : 'stroke-dasharray="5 5"';
          const midY = (from.y + to.y) / 2;
          lines.push(
            `<path d="M ${from.x} ${from.y} C ${from.x} ${midY}, ${to.x} ${midY}, ${to.x} ${to.y}" stroke="${stroke}" stroke-width="${active ? 2.6 : 1.5}" ${dash} fill="none" />`
          );
        });
      });
    });

    return `<svg class="map-svg-edges" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">${lines.join('')}</svg>`;
  }

  function renderMap() {
    const r = ui.run;
    const actMeta = ACTS.find((a) => a.act === r.act) || ACTS[0];
    const availIds = getAvailableNodeIds(r);
    const canScout = r.floor < 5 && (r.gambitTokens > 0 || r.gold >= 15);

    return `
      ${renderTopHud()}
      <section class="map-board">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
          <div>
            <div class="eyebrow">${actMeta.name}</div>
            <p style="font-size:0.86rem;color:var(--text-secondary);">${actMeta.subtitle}</p>
          </div>
          <button class="btn btn-gambit btn-sm" data-action="scout-map" ${canScout ? '' : 'disabled'}>
            🧭 경로 정찰 (다음 층 노드 재편성 · 갬빗 1 또는 15G)
          </button>
        </div>

        ${ui.nodeMessage ? `<div class="fx-banner">${ui.nodeMessage}</div>` : ''}

        <div class="relic-strip">
          ${r.relics
            .map((rid) => {
              const rel = getRelic(rid);
              return rel ? `<span class="relic-badge" title="${rel.lore}">🏺 ${rel.name} (${rel.desc})</span>` : '';
            })
            .join('')}
        </div>

        <div class="map-graph-wrap">
          ${renderMapSvgEdges(r.map, availIds, r.visitedNodeIds)}
          <div class="map-floors">
            ${r.map
              .map(
                (row, fIdx) => `
              <div class="map-floor-row">
                ${row
                  .map((node) => {
                    const isAvail = availIds.includes(node.id);
                    const isVisited = r.visitedNodeIds.includes(node.id);
                    return `
                      <button
                        class="map-node ${isAvail ? 'available' : ''} ${isVisited ? 'visited' : ''}"
                        ${isAvail ? `data-action="enter-node" data-node-id="${node.id}"` : 'disabled'}
                      >
                        <div style="font-size:1.15rem;">${node.icon}</div>
                        <strong>${fIdx + 1}층 · ${node.label}</strong>
                      </button>
                    `;
                  })
                  .join('')}
              </div>
            `
              )
              .join('')}
          </div>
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

    const invocableAxes = ['order', 'chaos', 'abyss'].filter((ax) => (r.covenant[ax] || 0) >= 3);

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
                  <strong>🛡️ ${r.className} (턴 ${b.turns})</strong>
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
              invocableAxes.length > 0
                ? `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px;">
                    ${invocableAxes
                      .map((ax) => {
                        const label =
                          ax === 'order'
                            ? '☀️ 질서 권능 (방어+16)'
                            : ax === 'chaos'
                            ? '🌀 혼돈 권능 (재굴림+2드로우)'
                            : '🌑 심연 권능 (18피해+7흡혈)';
                        return `<button class="btn btn-abyss btn-sm" data-action="invoke-covenant" data-axis="${ax}" ${b.player.invocationUsed ? 'disabled' : ''}>⚡ ${label}</button>`;
                      })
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
                  <strong>👹 ${enemy.name}</strong>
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
            <div class="intent-box">다음 적 의도: <strong>${intent.label}</strong></div>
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
    return `
      ${renderTopHud()}
      <section class="chronicle-panel">
        <h2 class="chronicle-title">🏆 전리품 전술 카드 선택</h2>
        <p style="color:var(--text-secondary);font-size:0.9rem;">전투에서 승리했습니다. 연대기 덱에 편입할 카드 1장을 선택하십시오.</p>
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
          <button class="btn" data-action="skip-reward">건너뛰고 금화 +18G 획득</button>
        </div>
      </section>
    `;
  }

  function renderEvent() {
    const ev = ui.currentEvent;
    return `
      ${renderTopHud()}
      <section class="chronicle-panel">
        <div class="scene-banner">${renderEventSceneSvg(ev.scene)}</div>
        <div class="eyebrow">CHRONICLE ENCOUNTER</div>
        <h2 class="chronicle-title">📜 ${ev.title}</h2>
        <p class="chronicle-prose">${ev.prose}</p>

        ${
          !ui.eventResult
            ? `<div class="choice-list">
                ${ev.choices
                  .map((c, idx) => {
                    const available = isChoiceAvailable(ui.run, c);
                    const covText = c.covenant
                      ? Object.entries(c.covenant)
                          .map(([k, v]) => `${k === 'order' ? '질서' : k === 'chaos' ? '혼돈' : '심연'} +${v}`)
                          .join(', ')
                      : '';
                    return `
                      <button class="choice-btn" ${available ? `data-action="choose-event" data-choice-idx="${idx}"` : 'disabled'}>
                        <strong>${c.label}</strong>
                        <span class="choice-meta">성약 변화: ${covText || '없음'}${!available ? ' · [조건 미충족]' : ''}</span>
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
                <button class="btn btn-primary" data-action="advance-after-node">여정 계속하기 ➡️</button>
              </div>`
        }
      </section>
    `;
  }

  function renderShop() {
    const r = ui.run;
    const discount = r.modifier === 'golden_age' ? 0.75 : 1.0;
    const purgeCost = Math.round(40 * discount);

    return `
      ${renderTopHud()}
      <section class="chronicle-panel">
        <div class="eyebrow">ROAMING BLACK MARKET</div>
        <h2 class="chronicle-title">⚖️ 방랑 암시장 & 룬 대장간</h2>
        <p style="color:var(--text-secondary);font-size:0.9rem;">금화를 사용해 원하는 카드나 성물을 구매하고, 불필요한 카드를 소각하거나 변이시킬 수 있습니다.</p>
        ${ui.nodeMessage ? `<div class="outcome-box"><strong>${ui.nodeMessage}</strong></div>` : ''}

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

        <div class="section-label">판매 중인 고대 성물 & 덱 정화 서비스</div>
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
            <strong>🔥 기억 소각 (덱에서 저주 또는 가장 약한 카드 1장 영구 제거) — ${ui.shopInventory.purgeUsed ? '이용 완료' : `${purgeCost}G`}</strong>
            <span class="choice-meta">덱 압축으로 핵심 콤보 카드의 드로우 확률을 높입니다.</span>
          </button>
        </div>

        <div>
          <button class="btn btn-primary" data-action="advance-after-node">암시장 떠나기 ➡️</button>
        </div>
      </section>
    `;
  }

  function renderShrine() {
    return `
      ${renderTopHud()}
      <section class="chronicle-panel">
        <div class="scene-banner">${renderEventSceneSvg('altar')}</div>
        <div class="eyebrow">ALTAR OF PROBABILITY</div>
        <h2 class="chronicle-title">🎲 운명의 제단: 확률의 저울</h2>
        <p class="chronicle-prose">고대 룬 주사위가 허공에서 회전합니다. 금화를 바쳐 성물을 얻거나, 확률의 시험에 응하십시오.</p>
        ${ui.nodeMessage ? `<div class="outcome-box"><strong>${ui.nodeMessage}</strong></div>` : ''}
        <div class="choice-list">
          <button class="choice-btn" data-action="shrine-gamble" ${ui.nodeMessage ? 'disabled' : ''}>
            <strong>[확률 도박] 55% 확률로 희귀 유물 획득 / 45% 확률로 체력 10 피해 (혼돈 +2)</strong>
          </button>
          <button class="choice-btn" data-action="shrine-offer" ${ui.nodeMessage || ui.run.gold < 40 ? 'disabled' : ''}>
            <strong>[질서의 봉헌] 금화 40G를 바치고 갬빗 토큰 +2 & 질서 +2 획득</strong>
          </button>
        </div>
        <div>
          <button class="btn btn-primary" data-action="advance-after-node">지도 복귀 ➡️</button>
        </div>
      </section>
    `;
  }

  function renderCamp() {
    const r = ui.run;
    return `
      ${renderTopHud()}
      <section class="chronicle-panel">
        <div class="eyebrow">CITADEL BIVOUAC</div>
        <h2 class="chronicle-title">🏕️ 성채 야영지 (자유 행동 1회)</h2>
        <p style="color:var(--text-secondary);">다음 전투를 대비해 휴식, 단련, 성약 명상, 또는 폐허 수색 중 원하는 행동을 선택하십시오.</p>
        ${ui.nodeMessage ? `<div class="outcome-box"><strong>${ui.nodeMessage}</strong></div>` : ''}
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-primary" data-action="camp-rest" ${ui.nodeMessage ? 'disabled' : ''}>
            🔥 휴식 (최대 체력의 35% 회복: +${Math.round(r.maxHp * 0.35)})
          </button>
          <button class="btn btn-gambit" data-action="camp-meditate" ${ui.nodeMessage ? 'disabled' : ''}>
            🧘 성약 명상 (갬빗 토큰 +1 & 가장 낮은 성약 축 +2)
          </button>
          <button class="btn" data-action="camp-scavenge" ${ui.nodeMessage ? 'disabled' : ''}>
            🔍 폐허 수색 (60% 확률로 금화 45G 획득)
          </button>
        </div>
        <div>
          <strong style="font-size:0.88rem;color:var(--accent-gold);">또는 단련할 카드 선택 (1회 강화 +3 효율):</strong>
          <div class="hand-grid" style="margin-top:10px;">
            ${r.deck
              .filter((c) => !c.upgraded && c.type !== 'curse')
              .map(
                (c) => `
                <article class="tactical-card ${ui.nodeMessage ? 'unplayable' : ''}" ${ui.nodeMessage ? '' : `data-action="camp-upgrade" data-card-uid="${c.uid}"`}>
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
          <button class="btn" data-action="advance-after-node">여정 계속하기 ➡️</button>
        </div>
      </section>
    `;
  }

  function renderEnding() {
    const r = ui.run;
    const ending = resolveEnding(r);
    return `
      <section class="chronicle-panel">
        <div class="scene-banner">${renderEventSceneSvg('throne')}</div>
        <div class="eyebrow">CHRONICLE COMPLETED · SEED ${r.seed}</div>
        <h1 class="hero-title">${ending.title}</h1>
        <div style="color:var(--accent-gold);font-weight:700;">${ending.subtitle}</div>
        <p class="chronicle-prose">${ending.prose}</p>
        <div class="hud-group">
          <span class="cov-tag cov-order">최종 질서: ${r.covenant.order}</span>
          <span class="cov-tag cov-chaos">최종 혼돈: ${r.covenant.chaos}</span>
          <span class="cov-tag cov-abyss">최종 심연: ${r.covenant.abyss}</span>
          <span class="hud-pill">승리 전투: ${r.stats.battlesWon}회</span>
          <span class="hud-pill">치명타: ${r.stats.critsLanded}회</span>
          <span class="hud-pill">갬빗 성공: ${r.stats.gambitsWon}/${r.stats.gambitsAttempted}</span>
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
          ${r.act}막 ${r.floor + 1}층에서 당신의 불꽃이 꺼졌습니다. 그러나 대균열의 기록은 사라지지 않고 다음 계승자를 기다립니다.
        </p>
        <div>
          <button class="btn btn-primary" data-action="restart-fresh">🔄 다시 도전하기</button>
        </div>
      </section>
    `;
  }

  function advanceAfterNode() {
    const r = ui.run;
    ui.nodeMessage = '';
    const currentNode = r.map.flat().find((n) => n.id === r.currentNodeId);
    if (currentNode && currentNode.type === 'boss') {
      if (r.act < 3) {
        r.act += 1;
        r.floor = 0;
        r.currentNodeId = null;
        r.visitedNodeIds = [];
        r.map = generateActMap(ui.rng, r.act);
        r.hp = Math.min(r.maxHp, r.hp + 20);
        r.chronicleLog.push(`[${r.act}막 진입] 새로운 영역에 도달해 체력 20을 회복했습니다.`);
        saveRun(r);
        ui.screen = 'map';
      } else {
        const ending = resolveEnding(r);
        recordEndingUnlock(ending.id);
        clearRun();
        ui.screen = 'ending';
      }
    } else {
      r.floor += 1;
      saveRun(r);
      ui.screen = 'map';
    }
    render();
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
      case 'map':
        html = renderMap();
        break;
      case 'battle':
        html = renderBattle();
        break;
      case 'reward':
        html = renderReward();
        break;
      case 'event':
        html = renderEvent();
        break;
      case 'shop':
        html = renderShop();
        break;
      case 'shrine':
        html = renderShrine();
        break;
      case 'camp':
        html = renderCamp();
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
      const seedEl = document.getElementById('seed-field');
      if (seedEl) ui.seedInput = seedEl.value;
      render();
    } else if (action === 'select-origin') {
      soundEngine.playClick();
      ui.selectedOriginId = target.dataset.originId;
      const seedEl = document.getElementById('seed-field');
      if (seedEl) ui.seedInput = seedEl.value;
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
      saveRun(ui.run);
      ui.nodeMessage = '';
      ui.screen = 'map';
      render();
    } else if (action === 'continue-run') {
      soundEngine.playClick();
      const saved = loadRun();
      if (saved) {
        ui.run = saved;
        ui.rng = createRng(`${saved.seed}-resume-${saved.floor}`);
        ui.screen = 'map';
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
    } else if (action === 'scout-map') {
      soundEngine.playDiceRoll();
      if (ui.run.gambitTokens > 0) {
        ui.run.gambitTokens -= 1;
      } else if (ui.run.gold >= 15) {
        ui.run.gold -= 15;
      } else {
        return;
      }
      rerollUpcomingNodes(ui.rng, ui.run);
      ui.nodeMessage = '🧭 정찰 완료: 다음 층의 경로 노드들이 새로운 운명으로 재편성되었습니다!';
      saveRun(ui.run);
      render();
    } else if (action === 'enter-node') {
      soundEngine.playClick();
      ui.nodeMessage = '';
      ui.drawerMode = null;
      const nodeId = target.dataset.nodeId;
      const node = ui.run.map.flat().find((n) => n.id === nodeId);
      if (!node) return;
      ui.run.currentNodeId = node.id;
      ui.run.visitedNodeIds.push(node.id);
      saveRun(ui.run);

      if (node.type === 'battle' || node.type === 'elite' || node.type === 'boss') {
        const enemy = pickEnemyForNode(ui.rng, ui.run.act, node.type);
        ui.battle = initBattle(ui.rng, ui.run, enemy);
        ui.screen = 'battle';
      } else if (node.type === 'event') {
        ui.currentEvent = pickEventForNode(ui.rng, ui.run);
        ui.eventResult = null;
        ui.screen = 'event';
      } else if (node.type === 'shop') {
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
        ui.screen = 'shop';
      } else if (node.type === 'shrine') {
        ui.screen = 'shrine';
      } else if (node.type === 'camp') {
        ui.screen = 'camp';
      }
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
    } else if (action === 'invoke-covenant') {
      soundEngine.playGambitWin();
      const res = invokeCovenantPower(ui.rng, ui.battle, ui.run, target.dataset.axis);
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
      advanceAfterNode();
    } else if (action === 'skip-reward') {
      soundEngine.playClick();
      ui.run.gold += 18;
      advanceAfterNode();
    } else if (action === 'choose-event') {
      soundEngine.playDiceRoll();
      const idx = Number(target.dataset.choiceIdx);
      ui.eventResult = resolveEventChoice(ui.rng, ui.run, ui.currentEvent, idx);
      render();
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
        ui.nodeMessage = `전술 카드 [${item.card.name}]을(를) 덱에 추가했습니다.`;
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
        ui.nodeMessage = `고대 성물 [${item.relic.name}]을(를) 획득했습니다!`;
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
          ui.nodeMessage = `기억 소각 완료: [${targetCard.name}] 카드가 덱에서 영구 제거되었습니다.`;
          render();
        }
      }
    } else if (action === 'shrine-gamble') {
      soundEngine.playDiceRoll();
      applyAlignment(ui.run, { chaos: 2 });
      if (ui.rng.chance(0.55)) {
        const picked = getRandomRelics(ui.rng, ui.run.relics, 1);
        if (picked.length > 0) {
          addRelic(ui.run, picked[0].id);
          ui.nodeMessage = `성공! 희귀 유물 [${picked[0].name}]을(를) 획득했습니다!`;
        } else {
          ui.run.gold += 60;
          ui.nodeMessage = '성공! 유물 대신 금화 60G를 획득했습니다!';
        }
        soundEngine.playGambitWin();
      } else {
        ui.run.hp = Math.max(1, ui.run.hp - 10);
        ui.nodeMessage = '역풍! 저울이 기울며 체력 10 피해를 입었습니다.';
        soundEngine.playGambitFail();
      }
      render();
    } else if (action === 'shrine-offer') {
      soundEngine.playGambitWin();
      ui.run.gold -= 40;
      ui.run.gambitTokens = Math.min(ui.run.maxGambitTokens, ui.run.gambitTokens + 2);
      applyAlignment(ui.run, { order: 2 });
      ui.nodeMessage = '봉헌 완료: 갬빗 토큰 +2 및 질서 성약 +2 획득!';
      render();
    } else if (action === 'camp-rest') {
      soundEngine.playVictory();
      const heal = Math.round(ui.run.maxHp * 0.35);
      ui.run.hp = Math.min(ui.run.maxHp, ui.run.hp + heal);
      ui.nodeMessage = `모닥불 곁에서 휴식하여 체력 ${heal}을 회복했습니다.`;
      render();
    } else if (action === 'camp-meditate') {
      soundEngine.playGambitWin();
      ui.run.gambitTokens = Math.min(ui.run.maxGambitTokens, ui.run.gambitTokens + 1);
      const { order, chaos, abyss } = ui.run.covenant;
      if (order <= chaos && order <= abyss) applyAlignment(ui.run, { order: 2 });
      else if (chaos <= order && chaos <= abyss) applyAlignment(ui.run, { chaos: 2 });
      else applyAlignment(ui.run, { abyss: 2 });
      ui.nodeMessage = '깊은 명상을 통해 갬빗 토큰 +1과 가장 낮은 성약 축 +2를 조율했습니다.';
      render();
    } else if (action === 'camp-scavenge') {
      soundEngine.playDiceRoll();
      if (ui.rng.chance(0.6)) {
        ui.run.gold += 45;
        ui.nodeMessage = '폐허의 비밀 상자에서 금화 45G를 발견했습니다!';
        soundEngine.playGambitWin();
      } else {
        ui.nodeMessage = '잿더미뿐이었지만 안전한 밤을 보냈습니다.';
      }
      render();
    } else if (action === 'camp-upgrade') {
      soundEngine.playCardPlay();
      if (upgradeCardInDeck(ui.run, target.dataset.cardUid)) {
        ui.nodeMessage = '선택한 카드를 성공적으로 단련했습니다!';
      }
      render();
    } else if (action === 'advance-after-node') {
      soundEngine.playClick();
      advanceAfterNode();
    }
  });

  render();
}
