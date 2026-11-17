// Refreshes the repeater and room server positions drawn on the homepage map.
//
//   npm run update-map                 Once, into src/data/repeaters.json (the snapshot built into the site).
//   In the pod (companion container):  REFRESH_HOURS=12 OUT_FILE=/data/repeaters.json, looping forever;
//                                      nginx serves the file at /data/repeaters.json and the map redraws from it.
//
// Privacy: only repeaters and room servers (fixed infrastructure that already advertises its position over
// the air), never companions, and positions rounded to 0.01° (about 1 km). The full node list never leaves
// this script.
import { rename, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const base = process.env.CORESCOPE_URL ?? 'https://corescope.oklahomamesh.org';
const outFile = process.env.OUT_FILE ?? fileURLToPath(new URL('../src/data/repeaters.json', import.meta.url));
const refreshHours = Number(process.env.REFRESH_HOURS ?? 0);
const bounds = { west: -103.05, east: -94.4, south: 33.6, north: 37.05 }; // Oklahoma, plus a little margin

async function refresh() {
  const res = await fetch(`${base}/api/nodes?limit=5000`, {
    headers: { accept: 'application/json' },
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) throw new Error(`CoreScope answered ${res.status}`);
  const { nodes } = await res.json();

  const round = (n) => Math.round(n * 100) / 100;
  const positions = (role) => {
    const seen = new Set();
    const list = [];
    for (const node of nodes) {
      if (node.role !== role) continue;
      const { lat, lon } = node;
      if (typeof lat !== 'number' || typeof lon !== 'number' || (lat === 0 && lon === 0)) continue;
      if (lon < bounds.west || lon > bounds.east || lat < bounds.south || lat > bounds.north) continue;
      const point = [round(lon), round(lat)];
      const key = point.join(',');
      if (seen.has(key)) continue;
      seen.add(key);
      list.push(point);
    }
    return list.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  };
  // `points` are the repeaters (the name predates room servers, and a page from an older build still reads it).
  const points = positions('repeater');
  const rooms = positions('room');

  // Write then rename, so nginx never serves a half-written file.
  // No source URL in the output: in the cluster it's an internal address, and this file is public.
  const out = { updated: new Date().toISOString().slice(0, 10), points, rooms };
  await writeFile(`${outFile}.tmp`, JSON.stringify(out, null, 2) + '\n');
  await rename(`${outFile}.tmp`, outFile);
  console.log(`${new Date().toISOString()} ${points.length} repeater and ${rooms.length} room server positions written to ${outFile} (from ${nodes.length} nodes)`);
}

if (refreshHours > 0) {
  // Companion-container mode: refresh now, then every REFRESH_HOURS. Never exit on a failed refresh:
  // the previous file (or the snapshot built into the page) keeps being served.
  for (;;) {
    try {
      await refresh();
    } catch (err) {
      console.error(`${new Date().toISOString()} refresh failed: ${err.message}`);
    }
    await new Promise((resolve) => setTimeout(resolve, refreshHours * 3_600_000));
  }
} else {
  await refresh();
}
