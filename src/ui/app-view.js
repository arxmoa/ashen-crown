import { CLASSES } from '../data/classes.js';
import { getRewardCardPool } from '../data/cards.js';
import { getRelic, getRandomRelics } from '../data/relics.js';
import { ACTS, ENDINGS } from '../data/events.js';
import { pickEnemyForNode } from '../data/enemies.js';
import { createRng } from '../core/rng.js';
import {
  createNewRun,
  addCardToDeck,
  upgradeCardInDeck,
  removeCardFromDeck,
  addRelic,
  applyAlignment
} from '../core/run-state.js';
import { generateActMap } from '../core/map-gen.js';
import { pickEventForNode, resolveEventChoice, resolveEnding } from '../core/narrative.js';
import {
  initBattle,
  toggleLockDie,
  executeFateGambit,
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

export function mountApp(root) {
  const ui = {
    screen: 'title', // title | map | battle | reward | event | shrine | camp | ending | defeated
    selectedClassId: 'vanguard',
    seedInput: `CROWN-${Math.floor(1000 + Math.random() * 9000)}`,
    run: null,
    rng: null,
    battle: null,
    rewardCards: [],
    currentEvent: null,
    eventResult: null,
    shrineMessage: '',
    showChronicleDrawer: false
  };

  function syncRng() {
    if (ui.run && !ui.rng) {
      ui.rng = createRng(`${ui.run.seed}-f${ui.run.floor}-a${ui.run.act}`);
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
          <span class="hud-pill">${actMeta.name.split(' ')[0]} · ${r.floor + 1}층</span>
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
          <button class="btn btn-sm" data-action="toggle-chronicle">📜 연대기 (${r.chronicleLog.length})</button>
          <button class="btn btn-sm" data-action="toggle-mute">${soundEngine.muted ? '🔇' : '🔊'}</button>
          <button class="btn btn-sm" data-action="quit-to-title">타이틀</button>
        </div>
      </header>
      ${
        ui.showChronicleDrawer
          ? `<section class="chronicle-panel">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong>📜 여정 연대기 기록 (Seed: ${r.seed})</strong>
                <button class="btn btn-sm" data-action="toggle-chronicle">닫기</button>
              </div>
              <div class="relic-strip">
                ${r.relics
                  .map((rid) => {
                    const rel = getRelic(rid);
                    return rel ? `<span class="relic-badge" title="${rel.desc}">🏺 ${rel.name}</span>` : '';
                  })
                  .join('')}
              </div>
              <div class="combat-log">${r.chronicleLog
                .slice()
                .reverse()
                .map((line) => `<div>• ${line}</div>`)
                .join('')}</div>
            </section>`
          : ''
      }
    `;
  }

  function renderTitle() {
    const saved = loadRun();
    const codex = loadCodex();
    return `
      <section class="hero-panel">
        <div class="eyebrow">RIFT GAMBIT CHRONICLES · SEQUEL</div>
        <h1 class="hero-title">ASHEN CROWN : 잿빛 왕관</h1>
        <p class="hero-subtitle">
          대균열이 봉인된 지 천 년 후, 궤도 함선의 잔해 위에 세워진 다크 판타지 왕국 발렌티아.<br/>
          <strong>운명의 룬 주사위 확률 조작</strong>, <strong>3축 성약(질서·혼돈·심연) 분기 스토리</strong>, 그리고 <strong>덱빌딩 전술</strong>로 왕관의 진실을 마주하십시오.
        </p>

        <div class="class-grid">
          ${CLASSES.map(
            (cls) => `
            <article class="class-card ${ui.selectedClassId === cls.id ? 'selected' : ''}" data-action="select-class" data-class-id="${cls.id}">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong>${cls.name}</strong>
                <span class="hud-pill hp">❤️ ${cls.maxHp}</span>
              </div>
              <div style="font-size:0.82rem;color:var(--accent-gold);">${cls.title}</div>
              <p style="font-size:0.83rem;color:var(--text-secondary);">${cls.lore}</p>
              <div style="font-size:0.78rem;color:var(--accent-arcane);">✨ ${cls.passiveName}: ${cls.passiveDesc}</div>
              <div style="font-size:0.74rem;color:var(--text-muted);">${cls.legacy}</div>
            </article>
          `
          ).join('')}
        </div>

        <div class="seed-row">
          <input class="seed-input" id="seed-field" value="${ui.seedInput}" placeholder="연대기 시드 (예: CROWN-2026)" />
          <button class="btn btn-primary" data-action="start-new-run">⚔️ 새 연대기 출정</button>
          ${
            saved
              ? `<button class="btn btn-gambit" data-action="continue-run">▶️ 저장된 여정 이어하기 (${saved.act}막 ${saved.floor + 1}층)</button>`
              : ''
          }
        </div>

        <div style="margin-top:16px;font-size:0.8rem;color:var(--text-muted);">
          해금된 엔딩 도감: ${codex.endings.length} / ${Object.keys(ENDINGS).length}종 · 완주 횟수: ${codex.runsCompleted}회
        </div>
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

  function renderMap() {
    const r = ui.run;
    const actMeta = ACTS.find((a) => a.act === r.act) || ACTS[0];
    const availIds = getAvailableNodeIds(r);

    return `
      ${renderTopHud()}
      <section class="map-board">
        <div>
          <div class="eyebrow">${actMeta.name}</div>
          <p style="font-size:0.88rem;color:var(--text-secondary);">${actMeta.subtitle}</p>
        </div>

        <div class="relic-strip">
          ${r.relics
            .map((rid) => {
              const rel = getRelic(rid);
              return rel ? `<span class="relic-badge" title="${rel.desc}">🏺 ${rel.name} (${rel.desc})</span>` : '';
            })
            .join('')}
        </div>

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

    return `
      ${renderTopHud()}
      <section class="battle-arena">
        <div class="combatants-row">
          <div class="unit-card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong>🛡️ ${r.className} (턴 ${b.turns})</strong>
              <span class="hud-pill">⚡ AP ${b.player.ap}/${b.player.maxAp}</span>
            </div>
            <div class="hp-track"><div class="hp-fill player" style="width:${playerPct}%"></div></div>
            <div style="display:flex;gap:10px;font-size:0.84rem;">
              <span>❤️ ${r.hp}/${r.maxHp}</span>
              <span>🛡️ 방어도 ${b.player.block}</span>
              ${b.player.strength > 0 ? `<span>⚔️ 힘 +${b.player.strength}</span>` : ''}
            </div>
          </div>

          <div class="unit-card enemy">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong>👹 ${enemy.name}</strong>
              <span style="font-size:0.8rem;color:var(--text-muted);">보상 ${enemy.goldReward}G</span>
            </div>
            <div class="hp-track"><div class="hp-fill" style="width:${enemyPct}%"></div></div>
            <div style="display:flex;gap:10px;font-size:0.84rem;">
              <span>❤️ ${enemy.hp}/${enemy.maxHp}</span>
              ${enemy.block > 0 ? `<span>🛡️ 방어도 ${enemy.block}</span>` : ''}
              ${enemy.strength > 0 ? `<span>🔥 힘 +${enemy.strength}</span>` : ''}
              ${enemy.vulnerable > 0 ? `<span>💔 취약 ${enemy.vulnerable}턴</span>` : ''}
              ${enemy.poison > 0 ? `<span>🧪 중독 ${enemy.poison}</span>` : ''}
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
                    <div class="fate-die ${locked ? 'locked' : ''}" data-action="toggle-die" data-die-idx="${idx}">
                      <span class="die-val">${d.value}</span>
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
              ${r.gambitTokens <= 0 || b.player.gambitUsedThisTurn ? 'disabled' : ''}
            >
              🎲 운명 갬빗 (성공 ${Math.round(odds.gambitSuccessProb * 100)}% / 역풍 ${Math.round(odds.backlashProb * 100)}%)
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
                  class="tactical-card ${playable ? '' : 'unplayable'}"
                  ${playable ? `data-action="play-card" data-hand-idx="${idx}"` : ''}
                >
                  <div>
                    <div class="card-header">
                      <strong>${card.name}</strong>
                      <span class="card-cost">${card.cost}</span>
                    </div>
                    <div class="card-type">${card.type}</div>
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
              <article class="tactical-card" data-action="pick-reward-card" data-card-id="${card.id}">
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
          <button class="btn" data-action="skip-reward">건너뛰고 금화 +15G 획득</button>
        </div>
      </section>
    `;
  }

  function renderEvent() {
    const ev = ui.currentEvent;
    return `
      ${renderTopHud()}
      <section class="chronicle-panel">
        <div class="eyebrow">CHRONICLE ENCOUNTER</div>
        <h2 class="chronicle-title">📜 ${ev.title}</h2>
        <p class="chronicle-prose">${ev.prose}</p>

        ${
          !ui.eventResult
            ? `<div class="choice-list">
                ${ev.choices
                  .map((c, idx) => {
                    const disabled = c.requiresGold && ui.run.gold < c.requiresGold;
                    const covText = c.covenant
                      ? Object.entries(c.covenant)
                          .map(([k, v]) => `${k === 'order' ? '질서' : k === 'chaos' ? '혼돈' : '심연'} +${v}`)
                          .join(', ')
                      : '';
                    return `
                      <button class="choice-btn" ${disabled ? 'disabled' : `data-action="choose-event" data-choice-idx="${idx}"`}>
                        <strong>${c.label}</strong>
                        <span class="choice-meta">성약 변화: ${covText || '없음'}</span>
                      </button>
                    `;
                  })
                  .join('')}
              </div>`
            : `<div class="outcome-box">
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

  function renderShrine() {
    return `
      ${renderTopHud()}
      <section class="chronicle-panel">
        <div class="eyebrow">ALTAR OF PROBABILITY</div>
        <h2 class="chronicle-title">🎲 운명의 제단: 확률의 저울</h2>
        <p class="chronicle-prose">고대 룬 주사위가 허공에서 회전합니다. 금화를 바쳐 성물을 얻거나, 확률의 시험에 응하십시오.</p>
        ${ui.shrineMessage ? `<div class="outcome-box"><strong>${ui.shrineMessage}</strong></div>` : ''}
        <div class="choice-list">
          <button class="choice-btn" data-action="shrine-gamble" ${ui.shrineMessage ? 'disabled' : ''}>
            <strong>[확률 도박] 55% 확률로 희귀 유물 획득 / 45% 확률로 체력 10 피해 (혼돈 +2)</strong>
          </button>
          <button class="choice-btn" data-action="shrine-offer" ${ui.shrineMessage || ui.run.gold < 45 ? 'disabled' : ''}>
            <strong>[질서의 봉헌] 금화 45G를 바치고 갬빗 토큰 +2 & 질서 +2 획득</strong>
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
        <h2 class="chronicle-title">🏕️ 성채 야영지</h2>
        <p style="color:var(--text-secondary);">다음 전투를 대비해 상처를 치료하거나 카드를 단련하십시오.</p>
        ${ui.shrineMessage ? `<div class="outcome-box"><strong>${ui.shrineMessage}</strong></div>` : ''}
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-primary" data-action="camp-rest" ${ui.shrineMessage ? 'disabled' : ''}>
            🔥 휴식 (최대 체력의 30% 회복: +${Math.round(r.maxHp * 0.3)})
          </button>
        </div>
        <div>
          <strong style="font-size:0.88rem;color:var(--accent-gold);">단련 가능한 카드 선택 (1회 강화 +3 효율):</strong>
          <div class="hand-grid" style="margin-top:10px;">
            ${r.deck
              .filter((c) => !c.upgraded && c.type !== 'curse')
              .map(
                (c) => `
                <article class="tactical-card ${ui.shrineMessage ? 'unplayable' : ''}" ${ui.shrineMessage ? '' : `data-action="camp-upgrade" data-card-uid="${c.uid}"`}>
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
        <div class="eyebrow">CHRONICLE COMPLETED · SEED ${r.seed}</div>
        <h1 class="hero-title">${ending.title}</h1>
        <div style="color:var(--accent-gold);font-weight:700;">${ending.subtitle}</div>
        <p class="chronicle-prose">${ending.prose}</p>
        <div class="hud-group">
          <span class="cov-tag cov-order">최종 질서: ${r.covenant.order}</span>
          <span class="cov-tag cov-chaos">최종 혼돈: ${r.covenant.chaos}</span>
          <span class="cov-tag cov-abyss">최종 심연: ${r.covenant.abyss}</span>
          <span class="hud-pill">승리 전투: ${r.stats.battlesWon}회</span>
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
    const currentNode = r.map.flat().find((n) => n.id === r.currentNodeId);
    if (currentNode && currentNode.type === 'boss') {
      if (r.act < 3) {
        r.act += 1;
        r.floor = 0;
        r.currentNodeId = null;
        r.visitedNodeIds = [];
        r.map = generateActMap(ui.rng, r.act);
        r.hp = Math.min(r.maxHp, r.hp + 18);
        r.chronicleLog.push(`[${r.act}막 진입] 새로운 영역에 도달해 체력 18을 회복했습니다.`);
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

  function render() {
    syncRng();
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
    } else if (action === 'start-new-run') {
      soundEngine.playVictory();
      const seedEl = document.getElementById('seed-field');
      const seed = (seedEl && seedEl.value.trim()) || ui.seedInput;
      ui.rng = createRng(seed);
      ui.run = createNewRun(ui.selectedClassId, seed, ui.rng);
      saveRun(ui.run);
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
    } else if (action === 'toggle-chronicle') {
      soundEngine.playClick();
      ui.showChronicleDrawer = !ui.showChronicleDrawer;
      render();
    } else if (action === 'quit-to-title' || action === 'restart-fresh') {
      soundEngine.playClick();
      ui.screen = 'title';
      render();
    } else if (action === 'enter-node') {
      soundEngine.playClick();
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
      } else if (node.type === 'shrine') {
        ui.shrineMessage = '';
        ui.screen = 'shrine';
      } else if (node.type === 'camp') {
        ui.shrineMessage = '';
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
        else soundEngine.playGambitFail();
      }
      render();
    } else if (action === 'play-card') {
      const idx = Number(target.dataset.handIdx);
      const res = playCard(ui.rng, ui.battle, ui.run, idx);
      if (res.ok) {
        if (res.critTriggered) soundEngine.playCrit();
        else soundEngine.playCardPlay();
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
      ui.run.gold += 15;
      advanceAfterNode();
    } else if (action === 'choose-event') {
      soundEngine.playDiceRoll();
      const idx = Number(target.dataset.choiceIdx);
      ui.eventResult = resolveEventChoice(ui.rng, ui.run, ui.currentEvent, idx);
      render();
    } else if (action === 'shrine-gamble') {
      soundEngine.playDiceRoll();
      applyAlignment(ui.run, { chaos: 2 });
      if (ui.rng.chance(0.55)) {
        const picked = getRandomRelics(ui.rng, ui.run.relics, 1);
        if (picked.length > 0) {
          addRelic(ui.run, picked[0].id);
          ui.shrineMessage = `성공! 희귀 유물 [${picked[0].name}]을(를) 획득했습니다!`;
        } else {
          ui.run.gold += 60;
          ui.shrineMessage = '성공! 유물 대신 금화 60G를 획득했습니다!';
        }
        soundEngine.playGambitWin();
      } else {
        ui.run.hp = Math.max(1, ui.run.hp - 10);
        ui.shrineMessage = '역풍! 저울이 기울며 체력 10 피해를 입었습니다.';
        soundEngine.playGambitFail();
      }
      render();
    } else if (action === 'shrine-offer') {
      soundEngine.playGambitWin();
      ui.run.gold -= 45;
      ui.run.gambitTokens = Math.min(ui.run.maxGambitTokens, ui.run.gambitTokens + 2);
      applyAlignment(ui.run, { order: 2 });
      ui.shrineMessage = '봉헌 완료: 갬빗 토큰 +2 및 질서 성약 +2 획득!';
      render();
    } else if (action === 'camp-rest') {
      soundEngine.playVictory();
      const heal = Math.round(ui.run.maxHp * 0.3);
      ui.run.hp = Math.min(ui.run.maxHp, ui.run.hp + heal);
      ui.shrineMessage = `모닥불 곁에서 휴식하여 체력 ${heal}을 회복했습니다.`;
      render();
    } else if (action === 'camp-upgrade') {
      soundEngine.playCardPlay();
      if (upgradeCardInDeck(ui.run, target.dataset.cardUid)) {
        ui.shrineMessage = '선택한 카드를 성공적으로 단련했습니다!';
      }
      render();
    } else if (action === 'advance-after-node') {
      soundEngine.playClick();
      advanceAfterNode();
    }
  });

  render();
}
