// Map projection shared by the server-rendered map and the browser script that redraws it.
// Simple equirectangular projection, stretched vertically for Oklahoma's latitude (cos 35° ≈ 0.82).
export const project = (lon: number, lat: number) => ({ x: (lon + 103) * 80, y: (37 - lat) * 97.6 });

export const stateOutline =
  'M0 0 L670.4 0 L670.4 48.8 L685.6 157.1 L681.6 327.9 L640 306.5 L592 302.6 L544 317.2 L512 307.4 L464 317.2 ' +
  'L432 297.7 L392 283 L352 278.2 L304 263.5 L272 253.8 L240 238.1 L240 48.8 L0 48.8 Z';

export type RepeaterSnapshot = { updated: string; points: [number, number][] };
