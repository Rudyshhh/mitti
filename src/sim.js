import { Brain } from './brain.js';
import { LEGS } from './model.js';
export class Sim {
  constructor(mj, xml) {
    this.mj = mj; this.model = mj.MjModel.from_xml_string(xml); this.data = new mj.MjData(this.model);
    const m = this.model, id = (t, n) => mj.mj_name2id(m, t.value ?? t, n);
    this.qLeg = LEGS.map(n => m.jnt_qposadr[id(mj.mjtObj.mjOBJ_JOINT, 'j' + n)]);
    this.qArm = m.jnt_qposadr[id(mj.mjtObj.mjOBJ_JOINT, 'jArm')]; this.qPan = m.jnt_qposadr[id(mj.mjtObj.mjOBJ_JOINT, 'jPan')];
    this.qTail = m.jnt_qposadr[id(mj.mjtObj.mjOBJ_JOINT, 'jTail')]; this.brain = new Brain(); this.arm = -2.2; this.pan = 0; this.curl = 0; this.energy = 0; this.s = { q: new Float64Array(6) };
    this.data.qpos[this.qArm] = this.arm;
    mj.mj_forward(m, this.data); this.sense(0); this.brain.reset(this.s.q);
  }
  sense(yawGoal) {
    const q = this.data.qpos, w = q[3], x = q[4], y = q[5], z = q[6], s = this.s;
    s.x = q[0]; s.y = q[1]; s.z = q[2];
    s.up = 1 - 2 * (x * x + y * y);
    s.pitch = Math.asin(Math.max(-1, Math.min(1, 2 * (w * y - z * x))));   // nose down is positive
    s.roll = Math.atan2(2 * (w * x + y * z), s.up);
    s.yaw = Math.atan2(2 * (w * z + x * y), 1 - 2 * (y * y + z * z));
    let e = yawGoal - s.yaw; e = Math.atan2(Math.sin(e), Math.cos(e)); s.yawErr = e;
    for (let i = 0; i < 6; i++) s.q[i] = q[this.qLeg[i]];
    return s;
  }
  step(genes, cmd, yawGoal = 0, sub = 4) {
    const d = this.data, m = this.model, dt = m.opt.timestep * sub, s = this.sense(yawGoal);
    const a = this.brain.tick(dt, s, genes, cmd), c = d.ctrl;
    for (let i = 0; i < 6; i++) c[i] = a[i];
    c[6] = this.arm; c[7] = this.stiff ? -this.arm : this.pan - this.curl - d.qpos[this.qArm] - s.pitch;      // the wrist keeps the pan level
    for (let k = 0; k < sub; k++) this.mj.mj_step(m, d);
    const v = d.qvel, f = d.actuator_force; let p = 0;
    for (let i = 0; i < 6; i++) p += Math.abs(f[i] * v[6 + i]); this.energy += p * dt;
    return s;
  }
  free() { this.data.delete(); this.model.delete(); }
}
