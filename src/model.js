// MITTI: the robot and the steps it lives on, as one MuJoCo model.
// The same file is used by the trainer (Node) and by the web page, so a brain
// that can climb here can climb there.

export const R = {           // the robot, in metres and kilograms
  body: [0.29, 0.115, 0.035], mass: 2.6, battery: 2.8,
  hipX: [0.24, 0, -0.24], hipY: [0.150, 0.178, 0.150],
  legR: 0.1, legW: 0.014, legMass: 0.14, legSegs: 6,
  torque: 11, kp: 34, kv: 1.1,
};
export const LEGS = ['LF', 'LM', 'LB', 'RF', 'RM', 'RB'];
export const TRIPOD = [0, 1, 0, 1, 0, 1];

function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const f = v => (+v).toFixed(4);

// A C-shaped leg: a half circle of bamboo strip, held at its top end.
export function legArc(n = R.legSegs) {
  const p = [];
  for (let i = 0; i <= n; i++) { const a = Math.PI * i / n; p.push([-R.legR * Math.sin(a), -R.legR + R.legR * Math.cos(a)]); }
  return p;                  // [x, z] from the hip, bulging backwards
}

export function robotXML({ x = 0, y = 0, z = 0.24, yaw = 0, pitch = 0, load = 0, tail = true } = {}) {
  const cy = Math.cos(yaw / 2), sy = Math.sin(yaw / 2), cp = Math.cos(pitch / 2), sp = Math.sin(pitch / 2);
  const q = [cy * cp, -sy * sp, cy * sp, sy * cp].map(f).join(' ');
  const arc = legArc();
  let legs = '';
  LEGS.forEach((n, i) => {
    const s = i < 3 ? 1 : -1, k = i % 3;
    let g = '';
    for (let j = 0; j < arc.length - 1; j++)
      g += `<geom class="leg" fromto="${f(arc[j][0])} 0 ${f(arc[j][1])} ${f(arc[j + 1][0])} 0 ${f(arc[j + 1][1])}"/>`;
    legs += `<body name="leg${n}" pos="${f(R.hipX[k])} ${f(s * R.hipY[k])} 0"><joint name="j${n}" class="hip"/>${g}</body>`;
  });
  // the scoop: an arm that swings from the ground in front to above the back, and a wrist that keeps it level
  const scoop = `<body name="arm" pos="0.03 0 0.07"><joint name="jArm" axis="0 1 0" damping="1.2" armature="0.02"/>
   <geom class="rod" fromto="0 0.113 0 0.33 0.113 0"/><geom class="rod" fromto="0 -0.113 0 0.33 -0.113 0"/>
   <body name="pan" pos="0.33 0 0"><joint name="jPan" axis="0 1 0" damping="0.35" armature="0.006"/>
    <geom class="pan" type="box" pos="0.055 0 -0.062" size="0.085 0.12 0.004" mass="${f(0.07 + load)}"/>
    <geom class="pan" type="box" pos="-0.034 0 -0.012" size="0.004 0.12 0.054"/>
    <geom class="pan" type="box" pos="0.04 0.12 -0.014" size="0.074 0.004 0.052"/>
    <geom class="pan" type="box" pos="0.04 -0.12 -0.014" size="0.074 0.004 0.052"/>
   </body></body>`;
  return `<body name="robot" pos="${f(x)} ${f(y)} ${f(z)}" quat="${q}"><freejoint name="root"/>
   <geom name="shell" type="box" size="${R.body.join(' ')}" mass="${R.mass}" friction="0.35 0.01 0.001"/>
   <geom name="battery" type="box" pos="0.07 0 -0.03" size="0.11 0.07 0.022" mass="${R.battery}" contype="0" conaffinity="0"/>
   <body name="tail" pos="-0.28 0 0"><joint name="jTail" axis="0 1 0" stiffness="9" damping="0.5" springref="-0.12" range="-0.9 0.7" limited="true" armature="0.004"/>
    <geom name="tail" type="capsule" fromto="0 0 0 -0.34 0 -0.03" size="0.012" mass="${tail ? 0.12 : 0.004}" contype="${tail ? 2 : 0}" conaffinity="${tail ? 1 : 0}" friction="0.25 0.01 0.0005"/></body>
   ${legs}${scoop}</body>`;
}

// steps: {n, rise, run, width, missing:[i], tilt} going DOWN along +x from a landing at z=0
export function stairsXML({ n = 12, rise = 0.14, run = 0.3, width = 1.6, rough = 0, seed = 1, top = 2.2, bottom = 3, walls = true } = {}) {
  const rnd = rng(seed); let g = '';
  const deep = n * rise + 0.6;
  g += `<geom class="stone" type="box" pos="${f(-top / 2)} 0 ${f(-deep / 2)}" size="${f(top / 2)} ${f(width / 2)} ${f(deep / 2)}"/>`;
  for (let i = 0; i < n; i++) {
    const z = -(i + 1) * rise + (rnd() - 0.5) * rough, h = deep + z;
    const last = i === n - 1, len = last ? bottom : run;
    const x0 = i * run;
    g += `<geom class="stone" type="box" pos="${f(x0 + len / 2)} 0 ${f(z - h / 2)}" size="${f(len / 2)} ${f(width / 2)} ${f(h / 2)}"/>`;
  }
  if (walls) {
    const L = top + (n - 1) * run + bottom, H = deep + 0.8;
    for (const s of [-1, 1]) g += `<geom class="stone" type="box" pos="${f(-top + L / 2)} ${f(s * (width / 2 + 0.1))} ${f(0.8 - H / 2)}" size="${f(L / 2)} 0.1 ${f(H / 2)}"/>`;
  }
  return g;
}

export function clodsXML(n, x, y, z, seed = 7, spread = 0.1) {
  const rnd = rng(seed); let g = '';
  for (let i = 0; i < n; i++) {
    const r = 0.023 + rnd() * 0.010;
    g += `<body name="clod${i}" pos="${f(x + (rnd() - .5) * 2 * spread)} ${f(y + (rnd() - .5) * 2 * spread)} ${f(z + i * 0.014)}"><freejoint/>
     <geom class="clod" type="ellipsoid" size="${f(r * 1.15)} ${f(r)} ${f(r * 0.85)}"/></body>`;
  }
  return g;
}

export function modelXML({ world, robot = {}, clods = '', mu = 0.9, dt = 0.004 }) {
  const act = LEGS.map(n => `<position name="a${n}" joint="j${n}" kp="${R.kp}" kv="${R.kv}" forcerange="-${R.torque} ${R.torque}"/>`).join('') +
    `<position name="aArm" joint="jArm" kp="42" kv="4" forcerange="-16 16"/><position name="aPan" joint="jPan" kp="12" kv="0.8" forcerange="-5 5"/>`;
  return `<mujoco model="mitti"><compiler angle="radian" autolimits="true"/>
  <option timestep="${dt}" integrator="implicitfast" cone="pyramidal" iterations="12" ls_iterations="8"/>
  <size memory="24M"/>
  <default>
    <geom friction="${mu} 0.01 0.0005" solref="0.012 1" condim="3"/>
    <default class="stone"><geom contype="1" conaffinity="6"/></default>
    <default class="hip"><joint axis="0 1 0" damping="0.12" armature="0.012"/></default>
    <default class="leg"><geom type="capsule" size="${R.legW}" mass="${R.legMass / R.legSegs}" contype="2" conaffinity="1" friction="${mu * 1.15} 0.01 0.0005"/></default>
    <default class="rod"><geom type="capsule" size="0.007" mass="0.06" contype="0" conaffinity="0"/></default>
    <default class="pan"><geom mass="0.07" contype="4" conaffinity="5" friction="0.5 0.01 0.0005"/></default>
    <default class="clod"><geom density="1100" contype="12" conaffinity="7" friction="0.9 0.02 0.004" solref="0.016 1"/></default>
  </default>
  <worldbody>${world}${robotXML(robot)}${clods}</worldbody>
  <actuator>${act}</actuator></mujoco>`;
}
