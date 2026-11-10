// Draws the link-preview card (public/og.png, 1200x630) from the repeater snapshot: `npm run make-og`.
// Run it by hand and commit the PNG; it isn't part of the build because the text needs fonts the build
// image doesn't have. Redo it when the logo is chosen or the map changes a lot.
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';

// Same projection and outline as src/lib/map.ts.
const project = (lon, lat) => ({ x: (lon + 103) * 80, y: (37 - lat) * 97.6 });
const outline =
  'M0 0 L670.4 0 L670.4 48.8 L685.6 157.1 L681.6 327.9 L640 306.5 L592 302.6 L544 317.2 L512 307.4 L464 317.2 ' +
  'L432 297.7 L392 283 L352 278.2 L304 263.5 L272 253.8 L240 238.1 L240 48.8 L0 48.8 Z';

const { points } = JSON.parse(await readFile(new URL('../src/data/repeaters.json', import.meta.url), 'utf8'));
const dots = points
  .map(([lon, lat]) => project(lon, lat))
  .map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.6"/>`)
  .join('');

const display = "font-family=\"Archivo, 'Arial Black', 'Segoe UI', Arial, sans-serif\"";
const body = "font-family=\"'Public Sans', 'Segoe UI', Arial, sans-serif\"";
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#d9e8f8"/><stop offset="1" stop-color="#ffffff"/>
  </linearGradient></defs>
  <rect width="1200" height="630" fill="url(#sky)"/>
  <g transform="translate(96 96) scale(1.47)">
    <path d="${outline}" fill="#f4eee6" stroke="#c9b9a6" stroke-width="2" stroke-linejoin="round"/>
    <g fill="#a63d27" fill-opacity="0.9">${dots}</g>
  </g>
  <text x="96" y="286" ${display} font-weight="900" font-size="60" letter-spacing="-1.5" fill="#1a1d21">Oklahoma</text>
  <text x="96" y="350" ${display} font-weight="900" font-size="60" letter-spacing="-1.5" fill="#a63d27">Mesh</text>
  <text x="98" y="412" ${body} font-weight="600" font-size="25" fill="#3a4048">Text across Oklahoma.</text>
  <text x="98" y="446" ${body} font-weight="600" font-size="25" fill="#3a4048">No cell towers needed.</text>
  <text x="98" y="540" ${body} font-weight="700" font-size="24" fill="#1f5fa8">oklahomamesh.org</text>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(new URL('../public/og.png', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
console.log(`public/og.png written with ${points.length} repeaters`);
