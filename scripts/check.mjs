// Content and diagram checks: `npm run check`.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { projects, experience, skills } from '../src/data/content.js';
import { route, stack, litEdges, STACK_W } from '../src/lib/schematic.js';

// routing: side-by-side nodes join facing edges, stacked nodes join top/bottom
assert.equal(route({ x: 0, y: 0, w: 100 }, { x: 200, y: 0, w: 100 }), 'M100 20H150V20H200');
assert.equal(route({ x: 200, y: 0, w: 100 }, { x: 0, y: 100, w: 100 }), 'M200 20H150V120H100');
assert.equal(route({ x: 0, y: 0, w: 100 }, { x: 0, y: 100, w: 100 }), 'M50 40V70H50V100');
assert.equal(route({ x: 0, y: 100, w: 100 }, { x: 0, y: 0, w: 100 }), 'M50 100V70H50V40');

// selected work: exactly the three CV projects, wired diagrams that fit the canvas
assert.deepEqual(projects.map((p) => p.name), ['Veyra Recover', 'Dopa Cafe', 'CaffAIne']);
for (const p of projects) {
  assert.equal(p.role, 'Full-Stack Engineer', `${p.id}: role`);
  if (p.liveUrl) assert.match(p.liveUrl, /^https:\/\//, `${p.id}: liveUrl`);
  const ids = new Set(p.system.nodes.map((n) => n.id));
  assert.equal(ids.size, p.system.nodes.length, `${p.id}: duplicate node id`);
  for (const n of p.system.nodes) assert.ok(n.x >= 0 && n.x + n.w <= 640 && n.y >= 0 && n.y + 40 <= 340, `${p.id}/${n.id}: off canvas`);
  for (const [a, b] of p.system.edges) assert.ok(ids.has(a) && ids.has(b), `${p.id}: edge ${a}->${b}`);
  assert.ok(p.summary && p.summary.length <= 140, `${p.id}: summary`);
  // lab flow: every step after the first is reached by an edge from the step before
  p.system.flow.forEach((step, i) => {
    for (const n of step.nodes) assert.ok(ids.has(n), `${p.id}: flow node ${n}`);
    if (i) assert.ok(litEdges(p.system, i).length, `${p.id}: flow step ${i} unreachable`);
  });

  // mobile layout: inside the narrow canvas, and every edge drops exactly one row (no line crosses a box)
  const tall = stack(p.system);
  const at = Object.fromEntries(tall.nodes.map((n) => [n.id, n]));
  for (const n of tall.nodes) assert.ok(n.x >= 0 && n.x + n.w <= STACK_W + 0.01 && n.w >= 150, `${p.id}/${n.id}: stack width`);
  for (const [a, b] of p.system.edges) assert.equal(at[b].y - at[a].y, 70, `${p.id}: stacked edge ${a}->${b} skips a row`);
}
// a skipped row is detected: c sits two rows below a
assert.notEqual(
  ((s) => s.nodes.find((n) => n.id === 'c').y - s.nodes.find((n) => n.id === 'a').y)(
    stack({ nodes: ['a', 'b', 'c'].map((id) => ({ id, w: 1 })), edges: [['a', 'b'], ['b', 'c'], ['a', 'c']] }),
  ),
  70,
);
assert.equal(experience.length, 2);
assert.equal(skills.length, 5);

// content integrity across everything that ships
const files = ['index.html', ...fs.readdirSync('src', { recursive: true }).map((f) => path.join('src', f))].filter((f) =>
  /\.(jsx?|css|html)$/.test(f),
);
const banned = [/founder/i, /certif/i, /oracle/i, /udemy/i, /\b\d+\+\s*(web|sites|websites|apps|clients)/i, /previews?\//];
for (const f of files) {
  const text = fs.readFileSync(f, 'utf8');
  for (const re of banned) assert.ok(!re.test(text), `${f}: matches banned ${re}`);
}

console.log(`ok: ${projects.length} projects, ${files.length} files scanned`);
