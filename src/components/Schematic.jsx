import { useEffect, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { NODE_H, STACK_W, route, stack, litEdges } from '../lib/schematic';

const STEP_MS = 720;

/**
 * System diagram drawn from data, in two layouts: left-to-right on wide
 * screens, top-to-bottom under 768px (CSS shows one). It doubles as a small
 * lab: "Run flow" (or a node) walks `system.flow` one step at a time, lighting
 * nodes and the edges into them while the readout logs each stage.
 */
export default function Schematic({ system, name }) {
  const tall = stack(system);
  const { flow } = system;
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (step >= flow.length - 1) return setRunning(false);
    const id = setTimeout(() => setStep((s) => s + 1), STEP_MS);
    return () => clearTimeout(id);
  }, [running, step, flow.length]);

  const run = (from = 0) => {
    setStep(from);
    setRunning(true);
  };
  const runFrom = (id) => run(Math.max(0, flow.findIndex((s) => s.nodes.includes(id))));

  const on = new Set(flow.slice(0, step + 1).flatMap((s) => s.nodes));
  const lit = new Set(flow.slice(1, step + 1).flatMap((_, i) => litEdges(system, i + 1).map(([a, b]) => `${a}-${b}`)));
  const done = step === flow.length - 1 && !running;
  const shared = { edges: system.edges, name, on, lit, onNode: runFrom };

  return (
    <figure className={running ? 'schematic is-running' : 'schematic'}>
      <Diagram className="schematic__svg--wide" viewBox="-2 -2 644 344" nodes={system.nodes} {...shared} />
      <Diagram className="schematic__svg--tall" viewBox={`-2 -2 ${STACK_W + 4} ${tall.height + 4}`} nodes={tall.nodes} vertical {...shared} />

      <div className="lab">
        <button type="button" className="lab__run" onClick={() => run()} disabled={running} data-cursor="Simulate">
          {done ? <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" /> : <Play size={14} strokeWidth={1.75} aria-hidden="true" />}
          {running ? 'Running' : done ? 'Run again' : 'Run flow'}
        </button>
        <output className="lab__log mono" aria-live="polite">
          {step < 0 ? (
            <span className="lab__idle">Idle. Run the flow or pick a node.</span>
          ) : (
            flow.slice(0, step + 1).map((s, i) => (
              <span key={s.log} className={i === step && running ? 'is-live' : undefined}>
                {s.log}
              </span>
            ))
          )}
        </output>
      </div>
      <figcaption>{system.caption}</figcaption>
    </figure>
  );
}

function Diagram({ className, viewBox, nodes, edges, name, vertical, on, lit, onNode }) {
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const paths = edges.map(([a, b]) => ({ key: `${a}-${b}`, d: route(byId[a], byId[b], vertical) }));
  const key = (id) => (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    onNode(id);
  };

  return (
    <svg className={className} viewBox={viewBox} role="group" aria-label={`${name} system diagram`}>
      <g className="schematic__edges">
        {paths.map((p) => (
          <path key={p.key} d={p.d} pathLength="1000" className={lit.has(p.key) ? 'is-lit' : undefined} data-edge />
        ))}
      </g>
      <g className="schematic__pulses" aria-hidden="true">
        {paths.map((p) => (
          <path key={p.key} d={p.d} pathLength="1000" data-pulse />
        ))}
      </g>
      <g className="schematic__packets" aria-hidden="true">
        {paths.map((p) => lit.has(p.key) && <path key={p.key} d={p.d} pathLength="1000" />)}
      </g>
      {nodes.map((n) => (
        <g
          key={n.id}
          className={`node${n.primary ? ' node--primary' : ''}${on.has(n.id) ? ' is-on' : ''}`}
          data-node
          data-cursor="Simulate"
          role="button"
          tabIndex={0}
          aria-label={`${n.label}: run flow from here`}
          onClick={() => onNode(n.id)}
          onKeyDown={key(n.id)}
        >
          <rect x={n.x} y={n.y} width={n.w} height={NODE_H} rx="3" />
          <text x={n.x + n.w / 2} y={n.y + NODE_H / 2}>
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
