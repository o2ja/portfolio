export const NODE_H = 40;

/**
 * Orthogonal route between two nodes. Side by side: leave the facing edge,
 * turn at the midpoint (H-V-H). Stacked: leave top/bottom (V-H-V).
 */
export function route(a, b, h = NODE_H) {
  const ay = a.y + h / 2;
  const by = b.y + h / 2;
  if (a.x + a.w < b.x || b.x + b.w < a.x) {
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
