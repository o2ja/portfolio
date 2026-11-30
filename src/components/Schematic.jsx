import { NODE_H, STACK_W, route, stack } from '../lib/schematic';

/**
 * System diagram drawn from data, in two layouts: left-to-right on wide
 * screens, top-to-bottom under 768px (CSS shows one). Paths use pathLength=1000
 * so GSAP can draw and pulse them without measuring.
 */
export default function Schematic({ system, name }) {
  const tall = stack(system);
  return (
    <figure className="schematic">
      <Diagram className="schematic__svg--wide" viewBox="-2 -2 644 344" nodes={system.nodes} edges={system.edges} name={name} />
      <Diagram
        className="schematic__svg--tall"
        viewBox={`-2 -2 ${STACK_W + 4} ${tall.height + 4}`}
        nodes={tall.nodes}
        edges={system.edges}
        name={name}
        vertical
      />
      <figcaption>{system.caption}</figcaption>
    </figure>
  );
}

function Diagram({ className, viewBox, nodes, edges, name, vertical }) {
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const paths = edges.map(([a, b]) => ({ key: `${a}-${b}`, d: route(byId[a], byId[b], vertical) }));

  return (
    <svg className={className} viewBox={viewBox} role="img" aria-label={`${name} system diagram`}>
      <g className="schematic__edges">
        {paths.map((p) => (
          <path key={p.key} d={p.d} pathLength="1000" data-edge />
        ))}
      </g>
      <g className="schematic__pulses" aria-hidden="true">
        {paths.map((p) => (
          <path key={p.key} d={p.d} pathLength="1000" data-pulse />
        ))}
      </g>
      {nodes.map((n) => (
        <g key={n.id} className={n.primary ? 'node node--primary' : 'node'} data-node>
          <rect x={n.x} y={n.y} width={n.w} height={NODE_H} rx="3" />
          <text x={n.x + n.w / 2} y={n.y + NODE_H / 2}>
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
