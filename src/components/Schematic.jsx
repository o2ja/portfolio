import { NODE_H, route } from '../lib/schematic';

/** System diagram drawn from data. Paths use pathLength=1 so GSAP can draw and pulse them without measuring. */
export default function Schematic({ system, name }) {
  const byId = Object.fromEntries(system.nodes.map((n) => [n.id, n]));
  const paths = system.edges.map(([a, b]) => ({ key: `${a}-${b}`, d: route(byId[a], byId[b]) }));

  return (
    <figure className="schematic">
      <div className="schematic__scroll">
        <svg viewBox="0 0 640 340" role="img" aria-label={`${name} system diagram`}>
          <g className="schematic__edges">
            {paths.map((p) => (
              <path key={p.key} d={p.d} pathLength="1" data-edge />
            ))}
          </g>
          <g className="schematic__pulses" aria-hidden="true">
            {paths.map((p) => (
              <path key={p.key} d={p.d} pathLength="1" data-pulse />
            ))}
          </g>
          {system.nodes.map((n) => (
            <g key={n.id} className={n.primary ? 'node node--primary' : 'node'} data-node>
              <rect x={n.x} y={n.y} width={n.w} height={NODE_H} rx="3" />
              <text x={n.x + n.w / 2} y={n.y + NODE_H / 2}>
                {n.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <figcaption>{system.caption}</figcaption>
    </figure>
  );
}
