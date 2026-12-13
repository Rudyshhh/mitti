// One trial: put the robot in front of a random staircase and see how far it gets.
import { modelXML, stairsXML, clodsXML } from './model.js';
import { Sim } from './sim.js'; import { decode, WALK } from './brain.js'; import { wellXML, W } from './well.js';
export function scene(kind, r, hard = 1) {       // r: () => 0..1
  const w = { n: kind === 'flat' ? 1 : 14, rise: (0.10 + r() * 0.07) * (0.3 + 0.7 * hard), run: 0.26 + r() * 0.1, rough: r() * 0.02 * hard, seed: 1 + Math.floor(r() * 1e6), width: 1.7, top: 2.4, bottom: 3 };
  const jit = () => (r() - 0.5) * 2, deep = w.n * w.rise, xb = (w.n - 1) * w.run;
  const rob = kind === 'up' ? { x: xb + 1.0, y: jit() * .2, z: .23 - deep, yaw: Math.PI + jit() * .2 }
    : kind === 'down' ? { x: -1.0, y: jit() * .2, z: .23, yaw: jit() * .2 } : { x: -2, y: 0, z: .23, yaw: jit() * .3 };
  const sc = { kind, w, rob, mu: 0.6 + r() * 0.45, load: kind === 'up' ? r() < .8 : r() < .3 };
  if (kind === 'flat') Object.assign(w, { n: 1, rise: 0.001, rough: 0, top: 2.6, bottom: 9 });
  return sc;
}
export function build(mj, sc, carry, real = false, curl = 0) {
  let clods = ''; const rob = { ...sc.rob, load: sc.load && !real ? .75 : 0 };
  if (sc.load && real) {               // a panful of mud, already aboard
    const c = Math.cos(sc.rob.yaw), s = Math.sin(sc.rob.yaw), a = carry, lx = .03 + .33 * Math.cos(a) + .01, lz = .07 - .33 * Math.sin(a) + .03;
    clods = clodsXML(8, sc.rob.x + c * lx, sc.rob.y + s * lx, sc.rob.z + lz, sc.w.seed, .045);
  }
  const sim = new Sim(mj, modelXML({ world: stairsXML(sc.w), robot: rob, clods, mu: sc.mu }));
  sim.arm = carry; sim.curl = curl; sim.data.qpos[sim.qArm] = carry; sim.data.qpos[sim.qPan] = -carry - curl; mj.mj_forward(sim.model, sim.data); return sim;
}
export function trial(mj, genes, sc, T = 16, real = false) {
  const g = decode(genes), sim = build(mj, sc, g.carry, real, sc.kind === 'up' ? g.curl : 0), dt = .016, N = Math.round(T / dt), up = sc.kind === 'up', dir = up ? -1 : 1;
  const x0 = sc.rob.x, goal = up ? -.8 : sc.kind === 'down' ? (sc.w.n - 1) * sc.w.run + .9 : 5, D = Math.abs(goal - x0);
  let best = 0, wob = 0, k = 0, flipped = false, done = false, s, lastP = 0, side = 0;
  for (; k < N; k++) {
    s = sim.step(g, { go: k > 25 ? 1 : 0, turn: 0 }, up ? Math.PI : 0);
    const p = Math.min(1, dir * (s.x - x0) / D); if (p > best) best = p;
    wob += Math.abs(s.pitch - lastP) + Math.abs(s.roll) * dt; lastP = s.pitch; side += Math.abs(s.y - sc.rob.y) * dt;
    if (s.up < 0.15) { flipped = true; break; } if (p >= 1) { done = true; break; }
  }
  let kept = 1;
  if (sc.load && real) { kept = 0; const q = sim.data.qpos, n = 8, base = q.length - 7 * n; for (let i = 0; i < n; i++) if (Math.hypot(q[base + 7 * i] - s.x, q[base + 7 * i + 1] - s.y) < .6 && q[base + 7 * i + 2] > s.z + .05) kept += 1 / n; }
  const t = k * dt, score = best + (done ? .3 * (1 - t / T) : 0) + (sc.load && real ? .8 * kept * best : 0) - (flipped ? .6 : 0) - .012 * wob - .02 * side - .00012 * sim.energy;
  sim.free(); return { score, best, done, flipped, kept, t };
}

// The same test, but in the real well, with shoves along the way.
export function wellTrial(mj, genes, r, up) {
  const g = decode(genes), yaw = (up ? Math.PI : 0) + (r() - .5) * .4, y = (r() - .5) * .6, x0 = up ? W.xb + 1.0 : -.9, mu = .62 + r() * .4;
  const sim = new Sim(mj, modelXML({ world: wellXML(), robot: { x: x0, y, z: up ? .23 - W.depth : .23, yaw, load: up ? r() * 1.4 : 0 }, mu })), goal = up ? -.9 : W.xb + .75, D = Math.abs(goal - x0), dir = up ? -1 : 1, base = up ? Math.PI : 0;
  sim.arm = g.carry; sim.curl = up ? g.curl : 0; const d = sim.data; d.qpos[sim.qArm] = g.carry; d.qpos[sim.qPan] = -g.carry - sim.curl; mj.mj_forward(sim.model, d);
  let best = 0, jolt = 0, k = 0, fell = false, done = false, vz = 0, vp = 0; const shove = [200 + r() * 250, 550 + r() * 300, 900 + r() * 300].map(Math.floor);
  for (; k < 2300; k++) { const s = sim.s, on = up ? s.x < W.xb + .75 && s.x > -.35 : s.x > -.45 && s.x < W.xb + .25;
    sim.step(on ? g : WALK, { go: k > 20 ? (on ? 1 : .7) : 0, turn: 0 }, base - Math.cos(base) * Math.max(-.5, Math.min(.5, s.y * 1.1))); const v = d.qvel; jolt += Math.abs(v[2] - vz) + .25 * Math.abs(v[4] - vp); vz = v[2]; vp = v[4];
    if (shove.includes(k)) { v[1] += (r() - .5) * 1.1; v[2] += r() * .25; v[4] += (r() - .5) * .8; }
    const p = dir * (s.x - x0) / D; if (p > best) best = Math.min(1, p); if (s.up < .15) { fell = true; break; } if (p >= 1) { done = true; break; } }
  const t = k * .016; sim.free(); return { score: best + (done ? .25 * (1 - t / 37) + .35 - .35 * Math.min(1, jolt / k * 3.2) : 0) - (fell ? .7 : 0), best, done, flipped: fell, kept: 1 - jolt / k, t };
}
