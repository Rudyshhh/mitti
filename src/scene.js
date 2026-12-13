// The stepwell. Physics space is z-up; everything here hangs under a group turned so that z is up on screen.
import * as T from 'three'; import { W, stepZ } from './well.js'; import { surface, brass, ajrakh } from './stone.js';
const rnd = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
const D = W.depth, XB = W.xb, HW = W.width / 2;
export function makeWell({ shadows = 2048 } = {}) {
  const scene = new T.Scene(), P = new T.Group(); P.rotation.x = -Math.PI / 2; scene.add(P);
  scene.fog = new T.Fog(0xe8cfa6, 13, 60);
  { const sky = new T.Mesh(new T.SphereGeometry(90, 32, 20), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, vertexShader: 'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 v;void main(){float h=normalize(v).y;vec3 a=vec3(.98,.80,.55),b=vec3(.66,.76,.80),c=vec3(.25,.46,.66);vec3 k=mix(a,b,smoothstep(-.02,.22,h));k=mix(k,c,smoothstep(.18,.8,h));float s=max(0.,dot(normalize(v),normalize(vec3(-7.,9.,6.5))));k+=vec3(1.,.75,.4)*(pow(s,18.)*.25+pow(s,600.)*3.);gl_FragColor=vec4(k,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })); scene.add(sky); }
  const stone = surface({ color: 0xcfa571, dark: 0x8d5f3a, bump: .55 }), pale = surface({ color: 0xd8b987, dark: 0x9c7849, bump: .45 }), deep = surface({ color: 0x5e3f27, dark: 0x2c1c12, bump: .4 });
  const mud = surface({ color: 0x5a4026, dark: 0x2c1d10, rough: .88, strata: 0, bump: 1.5, wet: 1, scale: 1.1, depthDark: 0 }), sand = surface({ color: 0xd9b27a, dark: 0xb48a54, strata: 0, depthDark: 0, bump: 1.6 });
  const lump = surface({ color: 0x4c3622, dark: 0x24170d, rough: .7, strata: 0, bump: 1.2, scale: 2.2, depthDark: 0 }); const r = rnd(5), M = new T.Matrix4(), Q = new T.Quaternion(), V = new T.Vector3(), S = new T.Vector3(), C = new T.Color();
  const bins = new Map();    // many small stones, drawn as a few instanced meshes
  const box = (x, y, z, sx, sy, sz, mat = stone, rz = 0, tint = .12) => { if (!bins.has(mat)) bins.set(mat, []); bins.get(mat).push([x, y, z, sx, sy, sz, rz, 1 - tint / 2 + r() * tint]); };
  // 1. the working stair: every tread is four or five worn stones with a moulded edge
  for (let i = 0; i < W.n - 1; i++) { const z = stepZ(i); let y = -HW; while (y < HW - .01) { let w = .28 + r() * .22; if (HW - y - w < .2) w = HW - y; box(i * W.run + W.run / 2 + .012, y + w / 2, z - .085, W.run + .02, w - .006, .17, stone, 0, .2); y += w; } box(i * W.run + .004, 0, z - .03, .018, W.width, .022, pale, 0, .05); }
  for (let y = -HW; y < HW; y += .425) for (let x = -W.top; x < 0; x += .52) box(x + .26, y + .2125, -.05, .51, .418, .1, pale, 0, .16);
  // parapets beside the stair, stepping down with it
  for (const s of [-1, 1]) { for (let i = -7; i < W.n; i += 2) { const z = i < 0 ? 0 : stepZ(Math.min(W.n - 1, i)), x = i * W.run + W.run; box(x, s * (HW + .11), z - .28, W.run * 2 + .004, .22, 1.0, stone, 0, .12); box(x, s * (HW + .11), z + .24, W.run * 2 + .02, .27, .05, pale, 0, .08); } }
  // 2. terraces with the zigzag stairs, on three sides
  const LV = 4, LH = D / LV, NS = 7, sh = LH / NS, SW = .2, HALF = NS * SW + .16, dep = .46;
  const face = (ox, oy, dx, dy, nx, ny, len, z0, m0 = stone) => {   // a riser of one terrace: starts at (ox,oy), runs along d, faces n
    const rz = Math.atan2(dy, dx), at = (a, n, z, sa, sn, sz, m, tt) => box(ox + dx * a + nx * n, oy + dy * a + ny * n, z, sa, sn, sz, m, rz, tt);
    at(len / 2, -.15, z0 + LH / 2, len, .3, LH, m0, .03); at(len / 2, .01, z0 + LH - .05, len, .1, .07, pale, .03);
    const unit = HALF * 2 + .12, k = Math.max(1, Math.floor(len / unit)), pad = (len - k * unit) / 2;
    for (let u = 0; u < k; u++) { const c = pad + (u + .5) * unit; for (const s of [-1, 1]) for (let i = 0; i < NS; i++) { const a = c + s * (.16 + (NS - 1 - i + .5) * SW), h = (i + 1) * sh; at(a, dep / 2, z0 + h / 2, SW - .004, dep, h, stone, .16); at(a, dep + .004, z0 + h - .014, SW, .014, .024, pale, .04); }
      at(c, dep / 2, z0 + LH / 2, .32, dep, LH, stone, .06);
      at(c, dep + .006, z0 + LH * .40, .17, .02, LH * .56, deep, 0); at(c, dep + .012, z0 + LH * .70, .23, .03, .03, pale, 0); } };
  const back = XB / LV, side = 1.0, fl = 2.5, farX = XB + 5.2;
  for (let l = 0; l < LV; l++) { const z0 = -D + l * LH, x0 = XB - l * back - .3, yo = fl + l * side;
    for (const s of [-1, 1]) {
      const a = HW + .22, len = yo - a; if (len > .6) face(x0, s > 0 ? a : -yo, 0, 1, 1, 0, len, z0);              // beside the stair, facing the mud
      face(x0, s * yo, 1, 0, 0, -s, farX - x0, z0);                                                             // long sides
      box((x0 - .32 - 4.3) / 2, s * (a - .05 + (yo + side + .9 - a) / 2), z0 + LH / 2 - .06, x0 - .32 + 4.3, yo + side + .9 - a, LH, stone, 0, .02);   // the earth behind
      box((farX + 4 + x0) / 2, s * (yo + .32 + 1.2), z0 + LH / 2 - .06, farX + 4 - x0, 2.4, LH, stone, 0, .02);
      box(x0 + (farX - x0) / 2, s * (yo + side / 2 + .1), z0 + LH - .05, farX - x0, side + .2, .1, pale, 0, .03);
      box(x0 - back / 2 + .1, s * (a + (yo + side - a) / 2), z0 + LH - .05, back + .3, yo + side - a + .1, .1, pale, 0, .03); } }
  // 3. far side: the pavilion, two storeys, sinking in mud
  const col = (x, y, z0, h, w = .2) => { box(x, y, z0 + .06, w * 1.5, w * 1.5, .12, pale); box(x, y, z0 + h * .5, w, w, h - .2, stone, 0, .08); for (const t of [.2, .5, .72]) box(x, y, z0 + h * t, w * 1.16, w * 1.16, .045, pale, 0, .05); box(x, y, z0 + h - .14, w * 1.5, w * 1.5, .07, pale); box(x, y, z0 + h - .07, w * 2.0, w * 1.5, .07, stone); };
  const ph = 1.62, px = farX + .2; for (let f = 0; f < 3; f++) { const z0 = -D - .75 + f * ph, yw = 3.0 + f * .8, n = 4 + f;
    for (let i = 0; i <= n; i++) { const y = -yw + i * yw * 2 / n; col(px, y, z0, ph - .16); col(px + 1.5, y, z0, ph - .16, .18); if (i < n) { const c = y + yw / n, q = yw / n; for (let k = -5; k <= 5; k++) { const a = k / 5, zz = z0 + ph - .20 - .26 * Math.abs(a) ** 2.2; box(px, c + a * (q - .14), zz, .14, q * .2, .09, pale, 0, .05); } } }
    box(px + .75, 0, z0 + ph - .08, 2.0, yw * 2 + .7, .16, stone, 0, .03); box(px - .28, 0, z0 + ph - .02, .12, yw * 2 + .8, .07, pale, 0, .03); for (let y = -yw - .2; y < yw + .2; y += .17) box(px - .27, y, z0 + ph - .10, .09, .07, .09, pale, 0, .1);
    box(px + 2.6, 0, z0 + ph / 2, .3, yw * 2 + 3, ph, deep, 0, .02); }
  box(px + 1.6, 0, .55, 4.6, 9.2, .18, pale, 0, .02); for (let y = -4.4; y <= 4.4; y += .3) box(px - .6, y, .72, .09, .17, .22, pale, 0, .1);
  // rim of the well and the ground
  for (const s of [-1, 1]) box(-3.9, s * (HW + .2 + 3.6), -.16, 7.6, 7.2, .2, sand, 0, 0); box(-4.4, 0, -.14, 5.6, 2.8, .2, sand, 0, 0);   // no gaps in the ground behind the stair
  const top = fl + LV * side; for (const s of [-1, 1]) { box(farX / 2 - 1.5, s * (top + .1), .13, farX + 5, .24, .3, pale, 0, .03); for (let x = -3.6; x < farX + .4; x += .42) box(x, s * (top + .1), .36, .17, .2, .2, stone, 0, .12); }
  for (const [mat, l] of bins) { const im = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), mat, l.length); l.forEach(([x, y, z, sx, sy, sz, rz, t], i) => { Q.setFromAxisAngle(V.set(0, 0, 1), rz); M.compose(new T.Vector3(x, y, z), Q, S.set(sx, sy, sz)); im.setMatrixAt(i, M); im.setColorAt(i, C.setRGB(t, t * .99, t * .97)); }); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; P.add(im); }
  const plane = (w, h, sx, sy, fn, mat) => { const g = new T.PlaneGeometry(w, h, sx, sy), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, fn(p.getX(i), p.getY(i))); g.computeVertexNormals(); const m = new T.Mesh(g, mat); m.receiveShadow = true; return m; };
  for (const [x, y, w, h] of [[-19.6, 0, 31, 80], [10, 30 + top + .2, 60, 60], [10, -30 - top - .2, 60, 60], [px + 34, 0, 60, 80]]) { const g = plane(w, h, 60, 60, (a, b) => .03 * Math.sin(a * 1.3 + b) + .04 * Math.sin(b * .9 - a * .4) - .035, sand); g.position.set(x, y, -.01); P.add(g); }
  // 4. the mud: floor, banks, the cut face, and puddles
  const nz = (x, y) => Math.sin(x * 3.1 + y * 1.7) * Math.cos(y * 2.7 - x * 1.1) * .5 + Math.sin(x * 7.3 - y * 5.1) * .25;
  const bx0 = XB - .02, bx1 = farX + 4; const md = plane(bx1 - bx0, (fl + 1) * 2, 260, 190, (a, b) => { const x = a + (bx0 + bx1) / 2, y = b, lane = Math.abs(y) < HW + .05, e = .012 * nz(x * 1.6, y * 1.6);
    if (lane && x < W.pile + .30) { const cut = Math.abs(y) > .155 && x > W.pile - .28 ? .145 + .02 * nz(x * 5, y * 5) : -.006 + Math.max(-.012, e * .4); return cut; }
    const far = W.pile + .30; const t = Math.min(1, Math.max(0, (x - far) / .05)); return lane ? t * .4 + e * 2 : .06 + .34 * Math.min(1, Math.max(0, (x - XB - .9) / 1.8)) + e * 2.6; }, mud); md.position.set((bx0 + bx1) / 2, 0, -D); md.castShadow = true; P.add(md);
  // half-buried steps showing through the mud
  for (let i = 0; i < 5; i++) { const b = new T.Mesh(new T.BoxGeometry(.3, 1.5 + (i % 2) * .5, .2), stone); b.position.set(W.pile + .9 + i * .34, (i % 2 ? .5 : -.4), -D + .37 - i * .012); b.castShadow = b.receiveShadow = true; b.rotation.z = .03 * (i - 2); P.add(b); }
  // 5. up in the light: a tree, pots, cloth, and rows of seedlings in the good black soil
  const leaf = []; const tree = (x, y, h, seed) => { const q = rnd(seed), bark = surface({ color: 0x6b5138, dark: 0x3a2a1c, strata: .3, depthDark: 0 }); const br = (a, dir, len, rad, lv) => { const e = a.clone().addScaledVector(dir, len), g = new T.CylinderGeometry(rad * .66, rad, len, 8), m = new T.Mesh(g, bark); m.position.copy(a).addScaledVector(dir, len / 2); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir); m.castShadow = true; P.add(m);
      if (lv <= 0) { for (let i = 0; i < 150; i++) { const u = q() * 6.283, v = Math.acos(2 * q() - 1), R_ = .95 * Math.cbrt(q()); leaf.push([e.x + R_ * Math.sin(v) * Math.cos(u), e.y + R_ * Math.sin(v) * Math.sin(u), e.z + R_ * .62 * Math.cos(v), q(), q()]); }; return; } const k = lv > 2 ? 4 : 3; for (let i = 0; i < k; i++) { const d = dir.clone().add(new T.Vector3((q() - .5) * 1.5, (q() - .5) * 1.5, .15 + q() * .35)).normalize(); br(e, d, len * (.62 + q() * .2), rad * .62, lv - 1); } };
    br(new T.Vector3(x, y, -.1), new T.Vector3(.08, -.05, 1).normalize(), h, .24, 3); };
  tree(-5.6, 3.4, 1.7, 21); tree(farX - 1, -8.9, 1.9, 77); tree(1.5, 9.6, 1.7, 41);
  { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, 0, 0, .06, .11, 0, 0, .26, 0, -.06, .11, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals(); const im = new T.InstancedMesh(g, new T.MeshStandardMaterial({ color: 0xffffff, side: T.DoubleSide, roughness: .7 }), leaf.length), E = new T.Euler(); leaf.forEach(([x, y, z, a, b], i) => { Q.setFromEuler(E.set(a * 6, b * 6, a * 9)); M.compose(new T.Vector3(x, y, z), Q, S.setScalar(.8 + b * .7)); im.setMatrixAt(i, M); im.setColorAt(i, C.setHSL(.24 + a * .05, .46, .22 + b * .16)); }); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; P.add(im); }
  const lathe = (pts, mat, x, y, z = 0, s = 1) => { const m = new T.Mesh(new T.LatheGeometry(pts.map(([a, b]) => new T.Vector2(a, b)), 36), mat); m.rotation.x = Math.PI / 2; m.position.set(x, y, z); m.scale.setScalar(s); m.castShadow = m.receiveShadow = true; P.add(m); return m; };
  const pot = [[0, 0], [.07, .005], [.125, .05], [.15, .11], [.13, .17], [.07, .205], [.055, .225], [.075, .25], [.085, .255], [.06, .24]], clay = surface({ color: 0xb8623a, dark: 0x7d3a20, strata: .2, depthDark: 0 });
  lathe(pot, brass(), -.75, HW + .52); lathe(pot, brass({ color: 0xb87333 }), -.75, HW + .52, .235, .72); lathe(pot, clay, -1.2, HW + .6, 0, 1.1); lathe(pot, clay, -.6, -HW - .6, 0, 1.2); lathe(pot, clay, -1.05, -HW - .7, 0, .8);
  const flags = new T.InstancedMesh(new T.PlaneGeometry(.40, .50, 5, 5), new T.MeshStandardMaterial({ map: ajrakh(2), side: T.DoubleSide, roughness: .95 }), 22); for (let i = 0; i < 22; i++) { const t = (i + .5) / 22, y = -top + t * top * 2; Q.setFromEuler(new T.Euler(Math.PI / 2, -Math.PI / 2 + (r() - .5) * .5, 0, 'XYZ')); M.compose(new T.Vector3(farX + .0, y, 2.46 - 6 * t * (1 - t) * .62), Q, S.setScalar(1)); flags.setMatrixAt(i, M); } flags.castShadow = true; P.add(flags); { const c = []; for (let i = 0; i <= 60; i++) { const t = i / 60; c.push(new T.Vector3(farX, -top + t * top * 2, 2.72 - 6 * t * (1 - t) * .62)); } P.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(c), 80, .008, 5), new T.MeshStandardMaterial({ color: 0x3a2a1c }))); for (const s of [-1, 1]) { const m = new T.Mesh(new T.CylinderGeometry(.04, .06, 2.9, 10), new T.MeshStandardMaterial({ color: 0x5a4128, roughness: .9 })); m.rotation.x = Math.PI / 2; m.position.set(farX, s * top, 1.4); m.castShadow = true; P.add(m); } }
  // the garden: beds of black soil; seedlings appear as the loads come up
  const beds = [], seed = new T.Group(); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const b = new T.Mesh(new T.BoxGeometry(.52, .9, .12), mud); b.position.set(-1.75 - i * .62, s * (HW + 1.35), .02); b.receiveShadow = true; P.add(b); beds.push(b); }
  const lf = new T.SphereGeometry(1, 8, 6).scale(.028, .012, .05), gm = new T.MeshStandardMaterial({ color: 0x5f8f3a, roughness: .6 }), plants = []; for (const b of beds) for (let j = 0; j < 8; j++) { const g = new T.Group(); for (let k = 0; k < 5; k++) { const m = new T.Mesh(lf, gm), a = k * 2.4; m.position.set(Math.cos(a) * .025, Math.sin(a) * .025, .03 + k * .022); m.rotation.set(Math.sin(a) * .9, Math.cos(a) * .9, 0); m.castShadow = true; g.add(m); } g.position.set(b.position.x - .13 + (j % 2) * .26, b.position.y - .33 + Math.floor(j / 2) * .22, .08); g.scale.setScalar(.001); P.add(g); plants.push(g); }
  // 6. light
  const sun = new T.DirectionalLight(0xffd09a, 3.7); sun.position.set(-9, 13, 8); sun.target.position.set(5, -2, 0); sun.castShadow = true; sun.shadow.mapSize.set(shadows, shadows); Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 40 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .02; scene.add(sun, sun.target);
  scene.add(new T.HemisphereLight(0xa9c8e6, 0x7a4a26, .72)); const fill = new T.DirectionalLight(0x8fb4dc, .42); fill.position.set(8, 6, -8); scene.add(fill);
  // dust in the sun
  const dn = 420, dp = new Float32Array(dn * 3); for (let i = 0; i < dn; i++) { dp[3 * i] = -3 + r() * 15; dp[3 * i + 1] = (r() - .5) * 6; dp[3 * i + 2] = -D + r() * (D + 1.6); } const dg = new T.BufferGeometry(); dg.setAttribute('position', new T.BufferAttribute(dp, 3));
  const dc = document.createElement('canvas'); dc.width = dc.height = 32; { const g = dc.getContext('2d'), k = g.createRadialGradient(16, 16, 0, 16, 16, 16); k.addColorStop(0, 'rgba(255,255,255,1)'); k.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = k; g.fillRect(0, 0, 32, 32); }
  const dust = new T.Points(dg, new T.PointsMaterial({ size: .022, map: new T.CanvasTexture(dc), color: 0xffe9c0, transparent: true, opacity: .5, depthWrite: false })); P.add(dust);
  const clodG = new T.SphereGeometry(1, 20, 14); { const p = clodG.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + .10 * Math.sin(x * 4.1 + 1) * Math.cos(y * 3.7) + .07 * Math.sin(z * 7 + x * 5); p.setXYZ(i, x * k, y * k, z * k); } clodG.computeVertexNormals(); }
  const clods = new T.InstancedMesh(clodG, lump, W.clods); clods.castShadow = clods.receiveShadow = true; clods.frustumCulled = false; P.add(clods);
  return { scene, P, sun, clods, plants, dust, mud, stone, count: [...bins.values()].reduce((a, l) => a + l.length, 0),
    grow(k) { plants.forEach((g, i) => { const a = Math.min(1, Math.max(0, k - i)); g.scale.setScalar(Math.max(.001, a * (1.3 + .5 * Math.sin(i * 7.1)))); }); },
    air(t) { const p = dg.attributes.position; for (let i = 0; i < dn; i++) { p.array[3 * i + 2] += .0009 * Math.sin(i + t * .3) + .0004; p.array[3 * i] += .0007 * Math.cos(i * 2.1 + t * .2); if (p.array[3 * i + 2] > 1.6) p.array[3 * i + 2] = -D; } p.needsUpdate = true; } };
}
