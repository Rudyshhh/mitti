// MITTI's body, hung on the physics: every part reads its place from MuJoCo.
import * as T from 'three'; import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'; import { R, LEGS } from './model.js'; import { shellMaps, shellGeo, brass, bambooMap, ajrakh, surface } from './stone.js';
const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
export function makeRobot() {
  const B = {}, Br = brass(), Dk = new T.MeshStandardMaterial({ color: 0x1d1712, roughness: .6, metalness: .3 }), Iron = new T.MeshStandardMaterial({ color: 0x6e6f6e, roughness: .46, metalness: .85 });
  const bt = bambooMap(), Bam = new T.MeshStandardMaterial({ map: bt, roughness: .5 }), Rub = new T.MeshStandardMaterial({ color: 0x2a2420, roughness: .95 });
  const cloth = new T.MeshStandardMaterial({ map: ajrakh(3), roughness: .95 });
  // trunk
  const r = B.robot = new T.Group(), shell = mesh(shellGeo(), new T.MeshPhysicalMaterial({ ...shellMaps(), bumpScale: 3.2, roughness: 1, metalness: 1, clearcoat: .55, clearcoatRoughness: .28 }), 0, 0, .012); shell.name = 'shell'; r.add(shell);
  // the carved shell was made in Meshy (meshy/fit.py turns and fits it); the code-drawn one above stays on until it has loaded, and if it cannot load
  B.ready = typeof location !== 'undefined' && new URLSearchParams(location.search).get('shell') === 'code' ? Promise.resolve() : new GLTFLoader().loadAsync('data/shell.glb').then(g => { const m = g.scene.getObjectByProperty('isMesh', true); const { map, normalMap, metalnessMap, roughnessMap } = m.material; for (const t of [map, normalMap, metalnessMap]) t.anisotropy = 8; shell.geometry = m.geometry; shell.material = new T.MeshPhysicalMaterial({ map, normalMap, metalnessMap, roughnessMap, color: 0xffe0aa, metalness: 1, roughness: 1, normalScale: new T.Vector2(1.25, 1.25), clearcoat: .5, clearcoatRoughness: .3 }); }).catch(() => {});
  const rim = []; for (let i = 0; i <= 90; i++) { const a = i / 90 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), q = 1 / Math.pow(Math.abs(c) ** 2.5 + Math.abs(s) ** 2.5, 1 / 2.5); rim.push(new T.Vector3(c * q * .342, s * q * .174, .01)); }
  const curve = new T.CatmullRomCurve3(rim.slice(0, -1), true); r.add(mesh(new T.TubeGeometry(curve, 140, .0085, 8, true), Br));
  const rv = new T.InstancedMesh(new T.SphereGeometry(.0046, 8, 6), Br, 44); const M = new T.Matrix4(); for (let i = 0; i < 44; i++) { const p = curve.getPointAt(i / 44); M.setPosition(p.x * 1.02, p.y * 1.03, p.z + .001); rv.setMatrixAt(i, M); } r.add(rv);
  r.add(mesh(new T.BoxGeometry(.52, .2, .045), Dk, 0, 0, -.018)); r.add(mesh(new T.BoxGeometry(.24, .15, .03), Br, .07, 0, -.045));
  R.hipX.forEach((x, k) => [-1, 1].forEach(s => { const c = mesh(new T.CylinderGeometry(.033, .036, .05, 24), Br, x, s * (R.hipY[k] - .036), 0); r.add(c); const d = mesh(new T.CylinderGeometry(.014, .014, .02, 12), Dk, x, s * (R.hipY[k] - .006), 0); r.add(d); }));
  // face: two glass eyes and a little oil lamp between them
  const face = B.face = new T.Group(); face.position.set(.325, 0, .03); r.add(face); B.eyes = [];
  for (const s of [-1, 1]) { const e = new T.Group(); e.position.set(.018, s * .052, .03); const ring = mesh(new T.TorusGeometry(.022, .006, 10, 28), Br); ring.rotation.y = Math.PI / 2; e.add(ring);
    const gl = mesh(new T.SphereGeometry(.021, 24, 16), new T.MeshPhysicalMaterial({ color: 0x0a1420, roughness: .05, clearcoat: 1 })); e.add(gl); const pu = mesh(new T.SphereGeometry(.0075, 12, 8), new T.MeshBasicMaterial({ color: 0xffd98a }), .0165, 0, .003); e.add(pu); face.add(e); B.eyes.push(e); }
  face.add(mesh(new T.CylinderGeometry(.012, .02, .016, 18).rotateX(Math.PI / 2), Br, .02, 0, -.006)); const fl = B.flame = mesh(new T.SphereGeometry(.0085, 10, 8).scale(1, 1, 1.7), new T.MeshBasicMaterial({ color: 0xffc25e }), .02, 0, .014); fl.castShadow = false; face.add(fl);
  const lamp = B.lamp = new T.PointLight(0xffa64d, .55, 2.6, 1.8); lamp.position.set(.07, 0, .05); face.add(lamp);
  // legs: bamboo strips bent into a C, two layers, with a rubber sole
  LEGS.forEach((n, i) => { const g = B['leg' + n] = new T.Group(), pts = []; for (let j = 0; j <= 26; j++) { const a = Math.PI * j / 26; pts.push([-R.legR * Math.sin(a), -R.legR + R.legR * Math.cos(a), a]); }
    const strip = (off, th, w, mat, j0, j1) => { const p = [], uv = [], ix = []; for (let j = j0; j <= j1; j++) { const a = Math.PI * j / 26, nx = -Math.sin(a), nz = Math.cos(a), q = R.legR; for (const [d, y] of [[off, -w], [off, w], [off + th, w], [off + th, -w]]) { p.push(nx * (q + d), y, -q + nz * (q + d)); uv.push(j / 26, y > 0 ? .85 : .15); } }
      for (let j = 0; j < j1 - j0; j++) for (let k = 0; k < 4; k++) { const a = j * 4 + k, b = j * 4 + (k + 1) % 4; ix.push(a, a + 4, b, b, a + 4, b + 4); } const e = (j1 - j0) * 4; ix.push(0, 1, 2, 0, 2, 3, e, e + 2, e + 1, e, e + 3, e + 2);
      const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(p, 3)); G.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); G.setIndex(ix); const N = G.toNonIndexed(); N.computeVertexNormals(); return mesh(N, mat); };
    g.add(strip(-.011, .009, .015, Bam, 0, 26)); g.add(strip(-.002, .009, .013, Bam, 0, 26)); g.add(strip(.007, .006, .015, Rub, 7, 26));
    for (const j of [4, 12, 20]) { const a = Math.PI * j / 26, w = mesh(new T.BoxGeometry(.024, .034, .012), cloth, -R.legR * Math.sin(a), 0, -R.legR + R.legR * Math.cos(a)); w.rotation.y = -(Math.PI / 2 - a) ; g.add(w); }
    const hub = mesh(new T.CylinderGeometry(.019, .019, .034, 20), Br); g.add(hub); });
  // tail: a cane with a tassel and a small bell
  const t = B.tail = new T.Group(); const tl = mesh(new T.CylinderGeometry(.008, .011, .34, 12), Bam, -.17, 0, -.015); tl.rotation.z = Math.PI / 2; tl.rotation.y = -.088; t.add(tl); t.add(mesh(new T.SphereGeometry(.0135, 14, 10), Br, -.335, 0, -.03));
  // arm and pan
  const a = B.arm = new T.Group(); for (const s of [-1, 1]) { const c = mesh(new T.CylinderGeometry(.0075, .0075, .33, 12), Bam, .165, s * .113, 0); c.rotation.z = Math.PI / 2; a.add(c); for (const x of [.06, .13, .2]) { const w = mesh(new T.CylinderGeometry(.0105, .0105, .034, 12), cloth, x, s * .113, 0); w.rotation.z = Math.PI / 2; a.add(w); } } { const c = mesh(new T.CylinderGeometry(.011, .011, .25, 14), Br); a.add(c); }
  for (const s of [-1, 1]) r.add(mesh(new T.BoxGeometry(.03, .014, .085), Br, .03, s * .128, .035));
  const p = B.pan = new T.Group(), pb = (x, y, z, sx, sy, sz, m = Iron) => p.add(mesh(new T.BoxGeometry(sx, sy, sz), m, x, y, z));
  pb(.055, 0, -.062, .17, .24, .006); pb(-.034, 0, -.012, .006, .246, .108); for (const s of [-1, 1]) { const sh = new T.Shape([[-.036, -.065], [.115, -.065], [.135, -.05], [.06, .04], [-.036, .042]].map(v => new T.Vector2(...v))); const w = mesh(new T.ExtrudeGeometry(sh, { depth: .006, bevelEnabled: false }).rotateX(Math.PI / 2), Iron, 0, s * .12 + .003, 0); p.add(w); }
  pb(.137, 0, -.0635, .016, .24, .004, Br); { const c = mesh(new T.CylinderGeometry(.006, .006, .25, 10), Br, -.034, 0, .043); p.add(c); }
  return B;
}
