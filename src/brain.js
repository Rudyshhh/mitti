// The brain. Six legs turn like clocks: slow while they carry weight, fast while they come round again.
// What evolves is the numbers: how fast, how far, when, and how much to listen to the body's tilt.
import { TRIPOD } from './model.js';

export const GENES = [       // name, low, high
  ['period', 0.5, 2.2], ['duty', 0.35, 0.8], ['sweep', 0.5, 2.6], ['centre', -0.9, 0.9],
  ['mid', -0.6, 0.6], ['rear', -0.6, 0.6], ['split', -0.1, 1.1], ['rearCentre', -0.8, 0.8], ['midCentre', -0.8, 0.8],
  ['tilt', -2, 2], ['wait', 0, 3], ['steer', 0, 2.5], ['level', -1, 1], ['carry', -2.75, -0.35], ['curl', 0.4, 1.3],
];
export const NG = GENES.length;
export const decode = v => { const o = {}; GENES.forEach(([n, a, b], i) => { o[n] = a + (b - a) / (1 + Math.exp(-v[i])); }); return o; };
export const encode = o => GENES.map(([n, a, b]) => { const u = Math.min(.98, Math.max(.02, (o[n] - a) / (b - a))); return Math.log(u / (1 - u)); });
// a plain walk, good on flat ground and nowhere else: where evolution starts
export const WALK = { period: .7, duty: .55, sweep: 1.1, centre: 0, mid: 0, rear: 0, split: .5, rearCentre: 0, midCentre: 0, tilt: 0, wait: .5, steer: .8, level: 0, carry: -1.5, curl: 0.85 };
const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v;

export class Brain {
  constructor() { this.t = 0; this.out = new Float64Array(6); this.q0 = null; }
  reset(q) { this.t = 0; this.base = Array.from(q, a => Math.round(a / TAU) * TAU); this.out.set(q); }
  // one tick. s: {pitch, roll, yawErr, q[6]}, g: genes, cmd: {go, turn} in -1..1
  tick(dt, s, g, cmd) {
    const lag = Math.max(...this.out.map((o, i) => Math.abs(o - s.q[i])));
    const speed = 1 / (1 + g.wait * Math.max(0, lag - 0.25));
    this.t += dt / g.period * speed;
    const steer = clamp(g.steer * s.yawErr, -0.8, 0.8);
    for (let i = 0; i < 6; i++) {
      const left = i < 3, k = i % 3;
      let drive = cmd.go + (left ? -1 : 1) * (cmd.turn + (cmd.go ? steer * Math.sign(cmd.go) : 0));
      drive = clamp(drive, -1, 1);
      const off = (TRIPOD[i] ? g.split : 0) + (k === 1 ? g.mid : k === 2 ? g.rear : 0);
      let u = this.t + off; const turnNo = Math.floor(u); u -= turnNo;
      const c = g.centre + (k === 1 ? g.midCentre : k === 2 ? g.rearCentre : 0) + g.tilt * s.pitch + (left ? 1 : -1) * g.level * s.roll;
      const sw = g.sweep * Math.max(0.15, Math.abs(drive));
      let a = u < g.duty ? c - sw / 2 + sw * (u / g.duty) : c + sw / 2 + (TAU - sw) * ((u - g.duty) / (1 - g.duty));
      if (drive < 0) a = 2 * c - a;
      // keep to the nearest whole turn of the leg
      a += Math.round((s.q[i] + clamp(this.out[i] - s.q[i], -3, 3) - a) / TAU) * TAU;
      const step = clamp(a - this.out[i], -22 * dt, 22 * dt);
      this.out[i] += step;
    }
    return this.out;
  }
}
