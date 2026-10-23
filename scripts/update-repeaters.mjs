// Refreshes src/data/repeaters.json, the repeater positions drawn on the homepage map.
//   npm run update-map            (uses the public CoreScope)
//   CORESCOPE_URL=... npm run update-map
//
// Privacy: only repeaters (fixed infrastructure that already advertises its position over the air),
// never companions or room servers, and positions rounded to 0.01° (about 1 km). The snapshot is
// committed, so the site builds without reaching CoreScope.
import { writeFile } from 'node:fs/promises';

const base = process.env.CORESCOPE_URL ?? 'https://corescope.tulsa-mesh.com';
const bounds = { west: -103.05, east: -94.4, south: 33.6, north: 37.05 }; // Oklahoma, plus a little margin

const res = await fetch(`${base}/api/nodes?limit=5000`, { headers: { accept: 'application/json' } });
if (!res.ok) throw new Error(`CoreScope answered ${res.status}`);
const { nodes } = await res.json();

const round = (n) => Math.round(n * 100) / 100;
const seen = new Set();
const points = [];
for (const node of nodes) {
  if (node.role !== 'repeater') continue;
  const { lat, lon } = node;
  if (typeof lat !== 'number' || typeof lon !== 'number' || (lat === 0 && lon === 0)) continue;
  if (lon < bounds.west || lon > bounds.east || lat < bounds.south || lat > bounds.north) continue;
  const point = [round(lon), round(lat)];
  const key = point.join(',');
  if (seen.has(key)) continue;
  seen.add(key);
  points.push(point);
}
points.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

const out = { updated: new Date().toISOString().slice(0, 10), source: base, points };
await writeFile(new URL('../src/data/repeaters.json', import.meta.url), JSON.stringify(out, null, 2) + '\n');
console.log(`${points.length} repeater positions written (from ${nodes.length} nodes)`);
