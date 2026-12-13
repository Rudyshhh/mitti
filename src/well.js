// The working stair of the well, as the physics sees it. Units: metres. x runs down the stair, z is up.
import { clodsXML } from './model.js';
const f = v => (+v).toFixed(4);
export const W = { n: 26, rise: 0.14, run: 0.30, width: 1.7, top: 4.2, bottom: 3.4, seed: 11 };
W.depth = W.n * W.rise; W.xb = (W.n - 1) * W.run; W.pile = W.xb + 2.15; W.dump = -2.35; W.clods = 30;
const hash = i => { const s = Math.sin(i * 127.1 + W.seed * 311.7) * 43758.5453; return s - Math.floor(s); };
export const stepZ = i => i < 0 ? 0 : -(i + 1) * W.rise + (i < W.n - 1 ? (hash(i) - .5) * 0.014 : 0);   // worn, never quite level
export const groundZ = x => x < 0 ? 0 : stepZ(Math.min(W.n - 1, Math.floor(x / W.run)));
export function wellXML() {
  let g = `<geom class="stone" type="box" pos="${f(-W.top / 2)} 0 ${f(-W.depth / 2 - .3)}" size="${f(W.top / 2)} ${f(W.width / 2)} ${f(W.depth / 2 + .3)}"/>`;
  const floor = -W.depth - 0.6;
  for (let i = 0; i < W.n; i++) {
    const z = stepZ(i), len = i === W.n - 1 ? W.bottom : W.run, x = i * W.run + len / 2;
    g += `<geom class="stone" type="box" pos="${f(x)} 0 ${f((z + floor) / 2)}" size="${f(len / 2)} ${f(W.width / 2)} ${f((z - floor) / 2)}"/>`;
  }
  const L = W.top + W.xb + W.bottom, H = W.depth + 1.4;
  for (const s of [-1, 1]) g += `<geom class="stone" type="box" pos="${f(-W.top + L / 2)} ${f(s * (W.width / 2 + .1))} ${f(.8 - H / 2)}" size="${f(L / 2)} .1 ${f(H / 2)}"/>`;
  const zb = -W.depth;       // the bank of old mud behind the pile, and the kerb at the top
  g += `<geom class="stone" type="box" pos="${f(W.pile + .80)} 0 ${f(zb + .2)}" size=".5 ${f(W.width / 2)} .2"/>`;
  for (const s of [-1, 1]) g += `<geom class="stone" type="box" contype="0" conaffinity="8" pos="${f(W.pile + .02)} ${f(s * .50)} ${f(zb + .06)}" size=".30 .35 .09"/>`;   // banks either side of the cut
  g += `<geom class="stone" type="box" pos="${f(-W.top - .05)} 0 .2" size=".05 ${f(W.width / 2)} .25"/>`;
  return g;
}
export const wellClods = (n = W.clods) => clodsXML(n, W.pile + .05, 0, -W.depth + .05, 3, .10);
