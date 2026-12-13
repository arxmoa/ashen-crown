// Procedural 6-floor branching DAG map generator with shops & route scouting

const NODE_META = {
  battle: { icon: '⚔️', label: '전초전' },
  elite: { icon: '💀', label: '정예 수호자' },
  event: { icon: '📜', label: '연대기 사건' },
  shrine: { icon: '🎲', label: '운명의 제단' },
  shop: { icon: '⚖️', label: '방랑 암시장' },
  camp: { icon: '🏕️', label: '성채 야영지' },
  boss: { icon: '👑', label: '막의 군주' }
};

export function generateActMap(rng, act) {
  const floors = [];
  const totalFloors = 6; // 0..4 normal branches, 5 boss

  for (let f = 0; f < totalFloors; f++) {
    if (f === totalFloors - 1) {
      floors.push([
        {
          id: `a${act}-f${f}-n0`,
          act,
          floor: f,
          index: 0,
          type: 'boss',
          icon: NODE_META.boss.icon,
          label: NODE_META.boss.label,
          nextIds: []
        }
      ]);
      continue;
    }

    const width = f === 0 ? 2 : rng.int(2, 3);
    const row = [];
    for (let i = 0; i < width; i++) {
      let type = 'battle';
      if (f === 0) {
        type = 'battle';
      } else if (f === 4) {
        type = i % 2 === 0 ? 'camp' : 'shop';
      } else {
        const roll = rng.next();
        if (roll < 0.3) type = 'battle';
        else if (roll < 0.54) type = 'event';
        else if (roll < 0.7) type = 'shrine';
        else if (roll < 0.84) type = 'shop';
        else if (roll < 0.94 && f >= 2) type = 'elite';
        else type = 'camp';
      }
      row.push({
        id: `a${act}-f${f}-n${i}`,
        act,
        floor: f,
        index: i,
        type,
        icon: NODE_META[type].icon,
        label: NODE_META[type].label,
        nextIds: []
      });
    }
    floors.push(row);
  }

  for (let f = 0; f < totalFloors - 1; f++) {
    const curr = floors[f];
    const next = floors[f + 1];
    curr.forEach((node, idx) => {
      const primary = Math.min(next.length - 1, Math.floor((idx / curr.length) * next.length));
      node.nextIds.push(next[primary].id);
      if (next.length > 1 && rng.chance(0.58)) {
        const alt = (primary + 1) % next.length;
        if (!node.nextIds.includes(next[alt].id)) {
          node.nextIds.push(next[alt].id);
        }
      }
    });

    next.forEach((target, tIdx) => {
      const hasParent = curr.some((p) => p.nextIds.includes(target.id));
      if (!hasParent) {
        const parentIdx = Math.min(curr.length - 1, tIdx);
        curr[parentIdx].nextIds.push(target.id);
      }
    });
  }

  return floors;
}

export function rerollUpcomingNodes(rng, run) {
  const nextFloorIdx = run.currentNodeId ? run.floor + 1 : 0;
  if (nextFloorIdx >= 5 || !run.map[nextFloorIdx]) return false;
  const mutableTypes = ['battle', 'event', 'shrine', 'shop', 'elite', 'camp'];
  run.map[nextFloorIdx].forEach((node) => {
    if (node.type === 'boss') return;
    const candidates = mutableTypes.filter((t) => t !== node.type);
    const chosen = rng.pick(candidates);
    node.type = chosen;
    node.icon = NODE_META[chosen].icon;
    node.label = NODE_META[chosen].label;
  });
  return true;
}
