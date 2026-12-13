// What MITTI does all day: down, scoop, round, up, tip, round, down.
import { W } from './well.js'; import { WALK } from './brain.js';
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const DIG = 0.64, CURL = 0.85;
export const TUNE = { period: 1.0, sweep: .9, cap: .6, curl: 1.05, arm: -1.1 };
export class Mission {
  constructor(sim, genes) { this.sim = sim; this.genes = genes; this.state = 'down'; this.t = 0; this.loads = 0; this.carried = 0; this.trip = 0; this.log = []; sim.arm = -1.2; sim.curl = 0; }
  to(s) { this.log.push([this.state, +this.t.toFixed(1)]); this.state = s; this.t = 0; }
  aboard() {                 // how many lumps are riding in the pan
    const q = this.sim.data.qpos, n = W.clods, b = q.length - 7 * n, s = this.sim.s; let c = 0;
    for (let i = 0; i < n; i++) { const dx = q[b + 7 * i] - s.x, dy = q[b + 7 * i + 1] - s.y; if (dx * dx + dy * dy < .36 && q[b + 7 * i + 2] > s.z + .05) c++; }
    return c;
  }
  slump() {                  // out of sight, the wet face gives way and a new heap slides down
    const d = this.sim.data, q = d.qpos, v = d.qvel, n = W.clods, b = q.length - 7 * n, vb = v.length - 6 * n, s = this.sim.s; let k = 0;
    const far = []; for (let i = 0; i < n; i++) { const x = q[b + 7 * i], near = Math.abs(x - s.x) < .7; if (!near) far.push([x > W.xb - .5 ? 0 : x > -.3 ? 1 : 2, i]); }
    far.sort((a, c) => a[0] - c[0]);
    for (const [, i] of far.slice(0, 22)) { const r = Math.sin(i * 91.7 + this.loads) * .5; q[b + 7 * i] = W.pile + .16 + r * .1; q[b + 7 * i + 1] = Math.sin(i * 37.1) * .08; q[b + 7 * i + 2] = -W.depth + .05 + .035 * (k / 3 | 0); for (let j = 0; j < 6; j++) v[vb + 6 * i + j] = 0; k++; }
  }
  tick(dt) {
    const S = this.sim, s = S.s, G = this.genes; this.t += dt; this.trip += dt; const t = this.t;
    let g = WALK, cmd = { go: 0, turn: 0 }, yaw = s.yaw;
    const ease = (a, b, r) => a + clamp(b - a, -r * dt, r * dt);
    const lane = base => base - Math.cos(base) * clamp(s.y * 1.1, -.5, .5);
    const spin = to => { const e = wrap(to - s.yaw); const full = this.state === 'turnUp', cap = full ? TUNE.cap : .9; if (full) { g = { ...WALK, period: TUNE.period, sweep: TUNE.sweep }; } cmd.turn = clamp(e * 1.6, -cap, cap); if (Math.abs(cmd.turn) < .3) cmd.turn = .3 * Math.sign(e || 1); return Math.abs(e); };
    if (this.state === 'down') {
      const on = s.x > -.45 && s.x < W.xb + .25; g = on ? G.down : WALK; yaw = lane(0); cmd.go = on ? 1 : .8;
      S.arm = ease(S.arm, s.x > W.xb + .3 ? DIG : G.down.carry, 1.6); S.curl = ease(S.curl, 0, 2);
      if (s.x > W.xb + .72) this.to('aim');
    } else if (this.state === 'aim') {
      S.arm = ease(S.arm, -.5, 1.6); if (spin(Math.atan2(-s.y, W.pile - .75 - s.x)) < .06 && t > .3 || t > 6) this.to('line');
    } else if (this.state === 'line') {   // walk onto the centre line, then square up
      yaw = Math.atan2(-s.y, Math.max(.12, W.pile - .75 - s.x)); cmd.go = .6; S.arm = ease(S.arm, -.5, 1.6); if (s.x > W.pile - .98 || t > 5) this.to('square');
    } else if (this.state === 'square') { if (spin(-clamp(s.y * 1.4, -.35, .35)) < .05 || t > 5) this.to('lower');
    } else if (this.state === 'lower') { S.arm = ease(S.arm, DIG, 1.2); S.curl = ease(S.curl, -.03, 1.5); if (t > 1.2) this.to('scoop'); }
    else if (this.state === 'scoop') { yaw = -clamp(s.y * 2.2, -.4, .4); cmd.go = .6; S.arm = DIG; if (t > 6.5 || s.x > W.pile - .19) this.to('lift'); }
    else if (this.state === 'lift') { S.curl = ease(S.curl, TUNE.curl, 1.6); cmd.go = t < .5 ? .25 : 0; if (t > .7) S.arm = ease(S.arm, G.up.carry, .9); if (t > 2.4) { this.carried = this.aboard(); this.slumped = false; this.to('turnUp'); } }
    else if (this.state === 'back') { yaw = s.yaw; cmd.go = -.6; if (s.x < W.xb + 1.15 || t > 5) this.to('turnUp'); }
    else if (this.state === 'turnUp') { S.curl = ease(S.curl, TUNE.curl, 1); S.arm = ease(S.arm, TUNE.arm, .8); if (spin(Math.PI) < .1 || t > 14) this.to('up'); }
    else if (this.state === 'up') {
      const on = s.x < W.xb + .75 && s.x > -.35; g = on ? G.up : WALK; yaw = lane(Math.PI); cmd.go = on ? 1 : .7;
      S.arm = ease(S.arm, G.up.carry, 1); S.curl = ease(S.curl, G.up.curl, 1);
      if (!this.slumped && s.x < W.xb - 2.5) { this.slump(); this.slumped = true; }
      if (s.x < W.dump + .55) this.to('tip');
    } else if (this.state === 'tip') { S.arm = ease(S.arm, .1, 1.2); if (t > .6) S.curl = ease(S.curl, -1.35, 2.6); if (t === dt) this.atTop = this.aboard(); if (t > 2.4) { const left = this.aboard(); this.loads += Math.max(0, this.atTop - left); this.to('turnDown'); this.lastTrip = this.trip; this.trip = 0; } }
    else if (this.state === 'turnDown') { S.arm = ease(S.arm, -1.2, 1.5); S.curl = ease(S.curl, 0, 2); if (spin(0) < .1 || t > 14) this.to('down'); }
    S.step(g, cmd, yaw); return S.s;
  }
}
