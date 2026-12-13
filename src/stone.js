// Materials. All made by formula: sandstone, wet mud, bamboo, brass, rosewood with brass inlay.
import * as T from 'three';
const NOISE = `
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return .5*n3(p)+.25*n3(p*2.03+7.)+.125*n3(p*4.1+3.)+.0625*n3(p*8.3+1.);}`;
export function surface({ color = 0xc9a06a, dark = 0x8a6238, rough = .92, metal = 0, scale = 1, strata = 1, bump = 1, wet = 0, depthDark = 1 } = {}) {
  const m = new T.MeshStandardMaterial({ color: 0xffffff, roughness: rough, metalness: metal });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uA: { value: new T.Color(color) }, uB: { value: new T.Color(dark) }, uS: { value: scale }, uSt: { value: strata }, uBp: { value: bump }, uW: { value: wet }, uD: { value: depthDark } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <project_vertex>', `#include <project_vertex>
      vec4 wp_=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      wp_=instanceMatrix*wp_;
      #endif
      vWp=(modelMatrix*wp_).xyz;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;uniform vec3 uA,uB;uniform float uS,uSt,uBp,uW,uD;' + NOISE)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 q=vWp*uS; float n=fbm(q*2.2), fine=n3(q*34.), st=n3(vec3(q.x*.5,q.y*7.+n*1.6,q.z*.5));
        float k=clamp(n*1.15+st*.32*uSt-.28,0.,1.);
        vec3 c=mix(uB,uA,k); c*=.88+.2*fine; 
        float stain=smoothstep(.52,.78,fbm(vec3(q.x*1.7,q.y*.35,q.z*1.7)+11.)); c*=1.-.34*stain*uSt;
        diffuseColor.rgb*=c*mix(1.,mix(.50,1.,smoothstep(-4.2,-.2,vWp.y)),uD);`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor=roughness; float pud=uW*smoothstep(.50,.60,fbm(vWp*uS*1.3+5.)); roughnessFactor=mix(roughnessFactor,.24,pud);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        {float far_=1./(1.+length(vViewPosition)*.35); float hh=(fbm(vWp*uS*7.)+.3*n3(vWp*uS*46.)*far_)*.011*uBp*(1.-.8*uW*smoothstep(.48,.58,fbm(vWp*uS*1.3+5.))); vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
         vec3 r1=cross(dy,normal),r2=cross(normal,dx); float dt=dot(dx,r1); vec3 g=sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2);
         normal=normalize(abs(dt)*normal-g);}`);
  };
  return m;
}
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const rnd = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };

// --- the shell: tortoise scutes in rosewood, brass wire between them, a lotus on each
export function shellMaps(size = 2048) {
  const W = size, H = size / 2, [c, g] = cv(W, H), [cb, b] = cv(W, H), [cm, m] = cv(W, H), r = rnd(9);
  g.fillStyle = '#4a1f17'; g.fillRect(0, 0, W, H); b.fillStyle = '#808080'; b.fillRect(0, 0, W, H); m.fillStyle = 'rgb(0,120,0)'; m.fillRect(0, 0, W, H);
  g.globalAlpha = .16; for (let i = 0; i < 900; i++) { const y = r() * H, a = r() * 9; g.strokeStyle = r() < .5 ? '#2a0d0a' : '#7d3a26'; g.lineWidth = 1 + r() * 2.5; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(W * .3, y + a * 3, W * .6, y - a * 3, W, y + a); g.stroke(); } g.globalAlpha = 1;
  const X = u => W / 2 + u * W / 2, Y = v => H / 2 - v * H / 2, polys = [];
  // centres of scutes (u along the body, v across); cells are cut by nearest centre
  const C = []; for (let i = 0; i < 5; i++) C.push([-.72 + i * .36, 0, .9]); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) C.push([-.54 + i * .36, s * .47, 1]);
  const N = 22; for (let i = 0; i < N; i++) { const a = (i + .5) / N * Math.PI * 2; C.push([Math.cos(a) * 1.0, Math.sin(a) * 1.02, 0]); }
  const cell = k => { let p = [[-1.3, -1.3], [1.3, -1.3], [1.3, 1.3], [-1.3, 1.3]]; const [ax, ay] = C[k], q = 2;
    C.forEach(([bx, by], j) => { if (j === k) return; const nx = (bx - ax) * q * q, ny = (by - ay), d = nx * (ax + bx) / 2 + ny * (ay + by) / 2, o = [];
      for (let i = 0; i < p.length; i++) { const a = p[i], e = p[(i + 1) % p.length], da = nx * a[0] + ny * a[1] - d, de = nx * e[0] + ny * e[1] - d; if (da <= 0) o.push(a); if (da * de < 0) { const t = da / (da - de); o.push([a[0] + (e[0] - a[0]) * t, a[1] + (e[1] - a[1]) * t]); } } p = o; }); return p; };
  const path = (G, p, f, cx, cy) => { G.beginPath(); p.forEach(([x, y], i) => { const a = X(cx + (x - cx) * f), e = Y(cy + (y - cy) * f); i ? G.lineTo(a, e) : G.moveTo(a, e); }); G.closePath(); };
  C.forEach(([cx, cy, big], k) => { const p = cell(k); polys.push(p); const sh = 8 + r() * 26; path(g, p, 1, cx, cy); g.fillStyle = `rgba(${92 + sh},${38 + sh * .5},${26 + sh * .3},.45)`; g.fill();
    for (let j = 0; j < 7; j++) { const f = .93 - j * .075; path(b, p, f, cx, cy); b.strokeStyle = j % 2 ? '#8e8e8e' : '#5c5c5c'; b.lineWidth = W / 420; b.stroke(); path(g, p, f, cx, cy); g.strokeStyle = 'rgba(24,6,4,.5)'; g.lineWidth = W / 700; g.stroke(); }
    path(b, p, .42, cx, cy); b.fillStyle = '#a8a8a8'; b.fill();
  });
  const wire = (fn, w) => { for (const [G, st] of [[g, '#d9ab55'], [b, '#e6e6e6'], [m, 'rgb(0,62,255)']]) { G.strokeStyle = st; G.lineWidth = w; G.lineJoin = 'round'; fn(G); } };
  polys.forEach((p, k) => { const [cx, cy] = C[k]; wire(G => { path(G, p, 1, cx, cy); G.stroke(); }, W / 260); });
  C.forEach(([cx, cy, big]) => { if (!big) return; const R = H * .085, x = X(cx), y = Y(cy);
    wire(G => { for (let i = -3; i <= 3; i++) { G.save(); G.translate(x, y); G.rotate(Math.PI / 2 + i * .42); const L = R * (1.15 - Math.abs(i) * .1); G.beginPath(); G.moveTo(0, R * .35); G.bezierCurveTo(R * .34, 0, R * .26, -L * .6, 0, -L); G.bezierCurveTo(-R * .26, -L * .6, -R * .34, 0, 0, R * .35); G.stroke(); G.restore(); } }, W / 900); });
  const tex = (k, srgb) => { const t = new T.CanvasTexture(k); t.anisotropy = 8; if (srgb) t.colorSpace = T.SRGBColorSpace; return t; };
  return { map: tex(c, true), bumpMap: tex(cb), metalnessMap: tex(cm), roughnessMap: tex(cm) };
}
export function shellGeo(L = .34, Wd = .172, Hh = .115) {
  const nu = 96, nv = 40, p = [], uv = [], ix = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const a = i / nu * Math.PI * 2, t = j / nv, rr = Math.sin(t * Math.PI / 2), z = Math.pow(1 - Math.pow(rr, 2.5), .62);
    const ca = Math.cos(a), sa = Math.sin(a), sq = 1 / Math.pow(Math.pow(Math.abs(ca), 2.5) + Math.pow(Math.abs(sa), 2.5), 1 / 2.5), x = ca * sq * rr, y = sa * sq * rr;
    p.push(x * L, y * Wd, z * Hh); uv.push(.5 + x * .5, .5 + y * .5); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; ix.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
export const brass = (o = {}) => new T.MeshStandardMaterial({ color: 0xc9953f, metalness: .95, roughness: .32, ...o });
export function bambooMap() {
  const [c, g] = cv(1024, 64), r = rnd(4); const k = g.createLinearGradient(0, 0, 0, 64); k.addColorStop(0, '#8f6a2c'); k.addColorStop(.45, '#dcb866'); k.addColorStop(1, '#7c5a24'); g.fillStyle = k; g.fillRect(0, 0, 1024, 64);
  for (let i = 0; i < 260; i++) { g.strokeStyle = `rgba(${r() < .5 ? '80,50,16' : '250,220,140'},${r() * .22})`; const y = r() * 64; g.beginPath(); g.moveTo(r() * 1024, y); g.lineTo(r() * 1024, y); g.stroke(); }
  for (const x of [150, 470, 800]) { g.fillStyle = 'rgba(60,36,10,.65)'; g.fillRect(x, 0, 9, 64); g.fillStyle = 'rgba(255,235,170,.5)'; g.fillRect(x + 9, 0, 5, 64); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
}
// Ajrakh: indigo and madder block print, for the flags and the wrapped handles
export function ajrakh(n = 4) {
  const S = 512, [c, g] = cv(S, S), q = S / n; g.fillStyle = '#16284f'; g.fillRect(0, 0, S, S);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = (i + .5) * q, y = (j + .5) * q; g.save(); g.translate(x, y);
    g.fillStyle = (i + j) % 2 ? '#8c231c' : '#16284f'; g.beginPath(); g.arc(0, 0, q * .44, 0, 7); g.fill(); g.strokeStyle = '#eadfc4'; g.lineWidth = q * .035; g.stroke();
    for (let k = 0; k < 8; k++) { g.rotate(Math.PI / 4); g.beginPath(); g.ellipse(0, -q * .22, q * .07, q * .15, 0, 0, 7); g.fillStyle = k % 2 ? '#eadfc4' : '#c9472f'; g.fill(); } g.fillStyle = '#eadfc4'; g.beginPath(); g.arc(0, 0, q * .07, 0, 7); g.fill(); g.restore();
    g.fillStyle = '#eadfc4'; for (const [a, b] of [[-.5, -.5], [.5, .5]]) { g.beginPath(); g.arc(x + a * q, y + b * q, q * .06, 0, 7); g.fill(); } }
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; return t;
}
