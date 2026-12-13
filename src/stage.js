import * as T from 'three'; import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'; import { makeWell } from './scene.js'; import { View } from './view.js';
export function makeStage(w, h, { shadows = 2048, keep = false, ratio = 1 } = {}) {
  const rd = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: keep, powerPreference: 'high-performance' }); rd.setPixelRatio(ratio); rd.setSize(w, h); rd.shadowMap.enabled = true; rd.shadowMap.type = T.PCFShadowMap; rd.toneMapping = T.ACESFilmicToneMapping; rd.toneMappingExposure = 1.0;
  const well = makeWell({ shadows }), view = new View(well), pm = new T.PMREMGenerator(rd); well.scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; well.scene.environmentIntensity = .32;
  const cam = new T.PerspectiveCamera(42, w / h, .03, 160);
  return { rd, well, view, cam, look(p, t) { cam.position.set(p[0], p[2], -p[1]); cam.lookAt(t[0], t[2], -t[1]); }, draw() { rd.render(well.scene, cam); } };
}
