// The link-preview card (/og.png, 1200x630): the state map with the repeater snapshot, drawn at build time.
// Text is turned into outlines from the font files in node_modules, so it looks the same on any build
// machine, with or without fonts installed. The Dockerfile refreshes the snapshot before building.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { APIRoute } from "astro";
import opentype from "opentype.js";
import sharp from "sharp";
import repeaters from "../data/repeaters.json";
import { diamond, project, stateOutline, type RepeaterSnapshot } from "../lib/map";
import { site } from "../site.config";

async function font(pkg: string, file: string) {
  const data = await readFile(
    join(process.cwd(), "node_modules/@fontsource", pkg, "files", file),
  );
  return opentype.parse(
    data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength),
  );
}

export const GET: APIRoute = async () => {
  const [black, semibold, bold] = await Promise.all([
    font("archivo", "archivo-latin-900-normal.woff"),
    font("public-sans", "public-sans-latin-600-normal.woff"),
    font("public-sans", "public-sans-latin-700-normal.woff"),
  ]);
  // Laid out one glyph at a time (advance width plus kerning); opentype.js can't apply some of these
  // fonts' substitution tables, and plain Latin text doesn't need them.
  const text = (
    f: opentype.Font,
    value: string,
    x: number,
    y: number,
    size: number,
    fill: string,
  ) => {
    const scale = size / f.unitsPerEm;
    const glyphs = [...value].map((ch) => f.charToGlyph(ch));
    let d = "";
    glyphs.forEach((glyph, i) => {
      // Written out by hand: opentype.js's own rounding turns some coordinates into NaN.
      for (const c of glyph.getPath(x, y, size).commands) {
        const nums =
          c.type === "C"
            ? [c.x1, c.y1, c.x2, c.y2, c.x, c.y]
            : c.type === "Q"
              ? [c.x1, c.y1, c.x, c.y]
              : c.type === "Z"
                ? []
                : [c.x, c.y];
        d += c.type + nums.map((v) => v.toFixed(1)).join(" ");
      }
      const kern = glyphs[i + 1] ? f.getKerningValue(glyph, glyphs[i + 1]) : 0;
      x +=
        ((glyph.advanceWidth ?? 0) + (Number.isFinite(kern) ? kern : 0)) *
        scale;
    });
    return `<path d="${d}" fill="${fill}"/>`;
  };

  // "Oklahoma Mesh" goes on two lines in the gap under the panhandle; the last word takes the accent colour.
  const words = site.name.split(" ");
  const last = words.pop() ?? "";
  const snapshot = repeaters as RepeaterSnapshot;
  const rooms = (snapshot.rooms ?? [])
    .map(([lon, lat]) => project(lon, lat))
    .map((p) => `<path d="${diamond(p.x, p.y, 4.8)}"/>`)
    .join("");
  const dots = snapshot.points
    .map(([lon, lat]) => project(lon, lat))
    .map(
      (p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.6"/>`,
    )
    .join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#d9e8f8"/><stop offset="1" stop-color="#ffffff"/>
  </linearGradient></defs>
  <rect width="1200" height="630" fill="url(#sky)"/>
  <g transform="translate(96 96) scale(1.47)">
    <path d="${stateOutline}" fill="#f4eee6" stroke="#c9b9a6" stroke-width="2" stroke-linejoin="round"/>
    <g fill="#a63d27" fill-opacity="0.9">${dots}</g>
    <g fill="#1f5fa8" stroke="#f4eee6" stroke-width="1">${rooms}</g>
  </g>
  ${text(black, words.join(" "), 96, 286, 60, "#1a1d21")}
  ${text(black, last, 96, 350, 60, "#a63d27")}
  ${text(semibold, "Text across Oklahoma.", 98, 412, 25, "#3a4048")}
  ${text(semibold, "No cell towers needed.", 98, 446, 25, "#3a4048")}
  ${text(bold, "oklahomamesh.org", 98, 540, 24, "#1f5fa8")}
</svg>`;

  const png = await sharp(Buffer.from(svg))
    .png({ compressionLevel: 9 })
    .toBuffer();
  return new Response(new Uint8Array(png), {
    headers: { "content-type": "image/png" },
  });
};
