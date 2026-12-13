// Puts one physics pose on screen. A pose is a flat list: robot(7) legs(6) tail arm pan, then 7 per lump of mud.
import * as T from 'three'; import { LEGS, R } from './model.js'; import { makeRobot } from './body.js'; import { W } from './well.js';
export const NJ = 16;
export class View {
  constructor(well) { this.well = well; const B = this.B = makeRobot(); const r = B.robot; well.P.add(r);
    LEGS.forEach((n, i) => { const g = B['leg' + n]; g.position.set(R.hipX[i % 3], (i < 3 ? 1 : -1) * R.hipY[i % 3], 0); r.add(g); });
    B.tail.position.set(-.28, 0, 0); r.add(B.tail); B.arm.position.set(.03, 0, .07); r.add(B.arm); B.pan.position.set(.33, 0, 0); B.arm.add(B.pan);
    this.M = new T.Matrix4(); this.q = new T.Quaternion(); this.p = new T.Vector3(); this.s = new T.Vector3(); this.size = null; }
  show(a, t = 0) { const B = this.B, r = B.robot; r.position.set(a[0], a[1], a[2]); r.quaternion.set(a[4], a[5], a[6], a[3]);
    LEGS.forEach((n, i) => { B['leg' + n].rotation.y = a[7 + i]; }); B.tail.rotation.y = a[13]; B.arm.rotation.y = a[14]; B.pan.rotation.y = a[15];
    const n = (a.length - NJ) / 7, c = this.well.clods; for (let i = 0; i < n; i++) { const o = NJ + 7 * i, k = .028 + .006 * Math.sin(i * 12.9); this.p.set(a[o], a[o + 1], a[o + 2]); this.q.set(a[o + 4], a[o + 5], a[o + 6], a[o + 3]); this.s.set(k * 1.18, k * 1.04, k * .92); c.setMatrixAt(i, this.M.compose(this.p, this.q, this.s)); } c.count = n; c.instanceMatrix.needsUpdate = true;
    B.flame.scale.set(1, 1, 1 + .18 * Math.sin(t * 17) * Math.sin(t * 7.3)); B.lamp.intensity = .5 + .08 * Math.sin(t * 13) * Math.sin(t * 5.1);
    B.eyes.forEach(e => { const b = (t % 4.3) < .13 ? .12 : 1; e.scale.z = b; }); }
}
export const poseOf = sim => { const q = sim.data.qpos, o = new Float64Array(NJ + q.length - 7 - 9); for (let i = 0; i < 7; i++) o[i] = q[i]; for (let i = 0; i < 6; i++) o[7 + i] = q[sim.qLeg[i]]; o[13] = q[sim.qTail]; o[14] = q[sim.qArm]; o[15] = q[sim.qPan]; for (let i = 16; i < q.length; i++) o[i] = q[i]; return o; };
