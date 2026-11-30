export const NODE_H = 40;
export const STACK_W = 340;

/**
 * Orthogonal route between two nodes. Side by side: leave the facing edge,
 * turn at the midpoint (H-V-H). Stacked, or `vertical` forced: leave
 * top/bottom (V-H-V).
 */
export function route(a, b, vertical = false) {
  const h = NODE_H;
  const ay = a.y + h / 2;
  const by = b.y + h / 2;
  if (!vertical && (a.x + a.w < b.x || b.x + b.w < a.x)) {
    const right = a.x < b.x;
    const sx = right ? a.x + a.w : a.x;
    const ex = right ? b.x : b.x + b.w;
    const mx = (sx + ex) / 2;
    return `M${sx} ${ay}H${mx}V${by}H${ex}`;
  }
  const down = a.y < b.y;
  const sx = a.x + a.w / 2;
  const ex = b.x + b.w / 2;
  const sy = down ? a.y + h : a.y;
  const ey = down ? b.y : b.y + h;
  const my = (sy + ey) / 2;
  return `M${sx} ${sy}V${my}H${ex}V${ey}`;
}

/**
 * Top-to-bottom layout of the same graph for narrow screens: each node goes
 * one row below its deepest input, sources sit directly above their first
 * consumer (so no edge skips a row), and each row splits the width evenly.
 */
export function stack(system, width = STACK_W, gap = 12, rowGap = 30) {
  const { nodes, edges } = system;
  const layer = Object.fromEntries(nodes.map((n) => [n.id, 0]));
  // ponytail: n relaxation passes of longest-path layering, fine for diagrams of ~10 nodes
  for (let i = 0; i < nodes.length; i++) for (const [a, b] of edges) layer[b] = Math.max(layer[b], layer[a] + 1);
  for (const n of nodes) {
    const outs = edges.filter(([a]) => a === n.id).map(([, b]) => layer[b]);
    if (outs.length && !edges.some(([, b]) => b === n.id)) layer[n.id] = Math.min(...outs) - 1;
  }

  const rows = [];
  for (const n of nodes) (rows[layer[n.id]] ??= []).push(n);
  const filled = rows.filter(Boolean);
  const placed = filled.flatMap((row, r) => {
    const w = (width - gap * (row.length - 1)) / row.length;
    return row.map((n, i) => ({ ...n, x: i * (w + gap), y: r * (NODE_H + rowGap), w }));
  });
  return { nodes: placed, height: filled.length * (NODE_H + rowGap) - rowGap };
}

/** Edges a lab run lights on step i: from any node of the previous step into this one. */
export function litEdges(system, i) {
  const prev = system.flow[i - 1]?.nodes ?? [];
  const cur = system.flow[i].nodes;
  return system.edges.filter(([a, b]) => prev.includes(a) && cur.includes(b));
}
