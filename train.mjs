// Evolution (CMA-ES) on the CPU: node train.mjs up 70 3
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import fs from 'node:fs'; import os from 'node:os';
import { NG, decode, encode, WALK } from './src/brain.js'; import { scene, trial, wellTrial } from './src/trial.js';
const mul = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
if (!isMainThread) {
  const mj = await (await import('@mujoco/mujoco')).default();
  parentPort.on('message', ({ i, x, kind, seeds, hard, real }) => {
    const r = seeds.map(s => kind.startsWith('well') ? wellTrial(mj, x, mul(s), kind === 'wellup') : trial(mj, x, scene(kind, mul(s), hard), 22, real));
    const a = k => r.reduce((t, o) => t + +o[k], 0) / r.length, w = r.map(o => o.score).sort((a, b) => a - b);
    parentPort.postMessage({ i, f: .8 * a('score') + .2 * (w[0] + w[1] + w[2]) / 3, done: a('done'), kept: a('kept'), best: a('best'), t: a('t'), flip: a('flipped') });
  });
  parentPort.postMessage('ready');
} else {
  const kind = process.argv[2] || 'up', G = +process.argv[3] || 70, W = +process.argv[4] || 3, seed = +process.argv[5] || 5, from = process.argv[6];
  os.setPriority(0, os.constants.priority.PRIORITY_BELOW_NORMAL);
  const ws = []; for (let i = 0; i < W; i++) { const w = new Worker(new URL(import.meta.url)); await new Promise(r => w.once('message', r)); ws.push(w); }
  let hard = kind === 'flat' || process.argv[6] ? 1 : .15; const evalAll = (xs, seeds, real) => new Promise(res => { const out = []; let n = 0, d = 0; const go = w => { if (n < xs.length) w.postMessage({ i: n, x: xs[n++], kind, seeds, hard, real }); };
    ws.forEach(w => { w.removeAllListeners('message'); w.on('message', m => { out[m.i] = m; if (++d === xs.length) res(out); else go(w); }); go(w); }); });
  const R = mul(seed), gauss = () => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * Math.PI * R());
  const real = process.argv[7] === 'real', n = NG, lam = 22, mu = 11; let m = from ? (b => b.concat(new Array(NG - b.length).fill(0)))(JSON.parse(fs.readFileSync(from)).best) : encode(WALK), sig = from ? .3 : .6;
  const wt = Array.from({ length: mu }, (_, i) => Math.log(mu + .5) - Math.log(i + 1)), ws_ = wt.reduce((a, b) => a + b); wt.forEach((_, i) => wt[i] /= ws_);
  const me = 1 / wt.reduce((a, b) => a + b * b, 0), cc = (4 + me / n) / (n + 4 + 2 * me / n), cs = (me + 2) / (n + me + 5), c1 = 2 / ((n + 1.3) ** 2 + me), cm = Math.min(1 - c1, 2 * (me - 2 + 1 / me) / ((n + 2) ** 2 + me)), ds = 1 + 2 * Math.max(0, Math.sqrt((me - 1) / (n + 1)) - 1) + cs, chi = Math.sqrt(n) * (1 - 1 / (4 * n) + 1 / (21 * n * n));
  let C = m.map((_, i) => m.map((_, j) => +(i === j))), pc = m.map(() => 0), ps = m.map(() => 0);
  const chol = A => { const L = A.map(r => r.map(() => 0)); for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) { let s = A[i][j]; for (let k = 0; k < j; k++) s -= L[i][k] * L[j][k]; L[i][j] = i === j ? Math.sqrt(Math.max(s, 1e-10)) : s / L[j][j]; } return L; };
  const hist = []; const save = b => fs.writeFileSync(`brains/${kind}${from ? '2' : ''}.json`, JSON.stringify({ kind, genes: n, best: b, hist }));
  fs.mkdirSync('brains', { recursive: true }); const t0 = Date.now(); let star = { f: -9 };
  for (let g = 0; g <= G; g++) {
    const L = chol(C), seeds = Array.from({ length: kind.startsWith('well') ? 12 : real ? 8 : 10 }, (_, i) => 1000 * g + i * 37 + seed), zs = [], xs = [];
    for (let k = 0; k < lam; k++) { const z = m.map(gauss), y = L.map((r, i) => r.reduce((a, v, j) => a + v * z[j], 0)); zs.push(z); xs.push(m.map((v, i) => v + sig * y[i])); }
    const r = await evalAll([...xs, m], seeds, real), mean = r.pop(), ord = r.map((_, i) => i).sort((a, b) => r[b].f - r[a].f), old = m;
    hist.push({ g, hard: +hard.toFixed(2), x: old.map(v => +v.toFixed(4)), f: +mean.f.toFixed(3), done: +mean.done.toFixed(2), best: +mean.best.toFixed(2) });
    m = m.map((_, i) => wt.reduce((a, w, k) => a + w * xs[ord[k]][i], 0));
    const zm = m.map((_, i) => wt.reduce((a, w, k) => a + w * zs[ord[k]][i], 0)), dy = m.map((v, i) => (v - old[i]) / sig);
    ps = ps.map((v, i) => (1 - cs) * v + Math.sqrt(cs * (2 - cs) * me) * zm[i]); const nps = Math.hypot(...ps);
    const hs = nps / Math.sqrt(1 - (1 - cs) ** (2 * (g + 1))) < (1.4 + 2 / (n + 1)) * chi ? 1 : 0;
    pc = pc.map((v, i) => (1 - cc) * v + hs * Math.sqrt(cc * (2 - cc) * me) * dy[i]);
    C = C.map((row, i) => row.map((v, j) => (1 - c1 - cm) * v + c1 * pc[i] * pc[j] + cm * wt.reduce((a, w, k) => a + w * ((xs[ord[k]][i] - old[i]) / sig) * ((xs[ord[k]][j] - old[j]) / sig), 0)));
    sig = Math.max(.18, Math.min(1.2, sig * Math.exp(cs / ds * (nps / chi - 1))));
    if (mean.done >= .7) hard = Math.min(1, hard + .06);
    if (g % 2 === 0 || g === G) { console.log(`${kind} gen ${g} hard ${hard.toFixed(2)} mean f ${mean.f.toFixed(2)} done ${mean.done.toFixed(2)} kept ${mean.kept.toFixed(2)} t ${mean.t.toFixed(1)} flip ${mean.flip.toFixed(2)} | top ${r[ord[0]].f.toFixed(2)} sig ${sig.toFixed(2)} ${((Date.now() - t0) / 1000).toFixed(0)}s`); save(m); }
  }
  hard = 1; const [v] = await evalAll([m], Array.from({ length: 60 }, (_, i) => 9e6 + i)); console.log(kind, 'on 60 new staircases', JSON.stringify(v), JSON.stringify(decode(m))); if (kind.startsWith('well')) process.exit(0); const [v2] = await evalAll([m], Array.from({ length: 30 }, (_, i) => 8e6 + i), true); console.log('with real mud', JSON.stringify(v2)); save(m); ws.forEach(w => w.terminate()); process.exit(0);
}
