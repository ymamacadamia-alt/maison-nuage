// The 3D house on the cloud. createHouse(el, {pick}) returns methods that app.js calls when a widget changes.
import * as THREE from 'three';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { makeFairy } from './fairy.js';
import { makeStyle } from './style.js';
import { objets } from './objets.js';
import { saison } from './saisons.js';
import { sichuan, brocart, tapisRond } from './sichuan.js';
import { makePig, envOf } from './pig.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const calme = matchMedia('(prefers-reduced-motion: reduce)');

export function createHouse(el, { pick, style, qui, soi }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  el.prepend(renderer.domElement);
  const S0 = makeStyle(style, envOf(renderer)), C = S0.c, ink = S0.ink, mat = S0.mat;
  const scene = new THREE.Scene();
  const cam = new THREE.OrthographicCamera(-9, 9, 9, -9, -60, 120);
  const root = new THREE.Group();
  scene.add(root);

  const hemi = new THREE.HemisphereLight('#fff6ec', '#f0b8a8', 2.1);
  const sun = new THREE.DirectionalLight('#fff3d6', 2);
  sun.position.set(9, 15, 7); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 5; sun.shadow.bias = -.0006; sun.shadow.normalBias = .04;
  Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: -10, far: 50 });
  scene.add(hemi, sun);
  const lampe = new THREE.PointLight('#ffcf74', 0, 19, 1.35); lampe.position.set(.8, 6.2, -.6); root.add(lampe);
  const veilleuse = new THREE.PointLight('#ffb79a', 0, 9, 1.5); veilleuse.position.set(-3.2, 2.6, 3.4); root.add(veilleuse);

  function mesh(geo, color, parent, pos = [0, 0, 0], trait = true) {
    const m = new THREE.Mesh(geo, typeof color === 'string' ? mat(color) : color);
    m.position.set(...pos); m.castShadow = m.receiveShadow = true;
    if (trait && S0.trait) { const o = new THREE.Mesh(geo, ink); o.raycast = () => {}; m.add(o); }
    parent.add(m); return m;
  }
  const box = (w, h, d, c, p, pos, r = .14) => mesh(new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), c, p, pos);
  const ball = (r, c, p, pos, trait) => mesh(new THREE.SphereGeometry(r, 28, 20), c, p, pos, trait);
  const cyl = (a, b, h, c, p, pos) => mesh(new THREE.CylinderGeometry(a, b, h, 28), c, p, pos);
  const loader = new THREE.TextureLoader();
  const tex = url => { const t = loader.load(url, draw); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const image = (t, w, h, p, pos, ry = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, alphaTest: .02 })); m.position.set(...pos); m.rotation.y = ry; p.add(m); return m; };
  const things = [], tmpC = new THREE.Color(); // clickable objects
  const thing = (name, pos, rot = 0) => { const g = new THREE.Group(); g.position.set(...pos); g.rotation.y = rot; g.userData = { name, y: pos[1], hop: 0 }; root.add(g); things.push(g); return g; };

  // ---- cloud under the house
  const nuage = thing('humeur', [0, -1.9, 0]); const EC = 1.42;
  const blobs = [[0, -.75, 0, 4.4], [4.2, -.1, 2.2, 2.7], [2.2, -.1, 4.2, 2.7], [4.6, .1, -2.6, 2.4], [-2.6, .1, 4.6, 2.4], [-4.4, 0, 1.6, 2.6], [1.6, 0, -4.4, 2.6], [-3.6, 0, -3.6, 2.6], [5.4, 0, .2, 2.1], [.2, 0, 5.4, 2.1], [3.8, -.5, 3.8, 2.6]];
  const matNuage = mat(C.nuage);
  for (const b of blobs) for (let i = 0; i < 4; i++) b[i] *= EC;
  if (S0.trait) for (const [x, y, z, r] of blobs) { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 36, 24), ink); o.position.set(x, y - .3, z); o.scale.y = .52; o.raycast = () => {}; nuage.add(o); }
  for (const [x, y, z, r] of blobs) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 36, 24), matNuage); m.position.set(x, y - .3, z); m.scale.y = .52; m.receiveShadow = true; nuage.add(m); }
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256;
  const visage = new THREE.CanvasTexture(cv); visage.colorSpace = THREE.SRGBColorSpace;
  const devant = blobs.at(-1), LF = 1.62, HF = 1.5; // the face is painted on the front puff, so it turns, floats and hops with the cloud
  const face = new THREE.Mesh(new THREE.SphereGeometry(devant[3] * 1.01, 40, 24, Math.PI * .75 - LF / 2, LF, 1.36 - HF / 2, HF), new THREE.MeshBasicMaterial({ map: visage, transparent: true, depthTest: false, depthWrite: false }));
  face.position.set(devant[0], devant[1] - .3, devant[2]); face.scale.y = .52; face.renderOrder = 5; nuage.add(face);
  let mine = '', sombre = false;
  function dessineVisage(m) {
    mine = m; const x = cv.getContext('2d'); x.clearRect(0, 0, 512, 256); x.strokeStyle = x.fillStyle = sombre ? C.lait : C.brun; x.lineWidth = 11; x.lineCap = x.lineJoin = 'round';
    const l = (...p) => { x.beginPath(); x.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 4) x.quadraticCurveTo(p[i], p[i + 1], p[i + 2], p[i + 3]); x.stroke(); };
    const rond = (a, b, r) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); };
    if (m === 'joie') { l(110, 110, 145, 60, 180, 110); l(332, 110, 367, 60, 402, 110); l(205, 140, 256, 215, 307, 140); }
    else if (m === 'triste') { rond(145, 105, 15); rond(367, 105, 15); l(215, 180, 256, 135, 297, 180); x.strokeStyle = '#2f8a5f'; l(145, 145, 138, 175, 145, 190); }
    else if (m === 'colere') { l(105, 65, 145, 80, 185, 95); l(407, 65, 367, 80, 327, 95); rond(150, 120, 14); rond(362, 120, 14); l(205, 175, 230, 150, 256, 172, 282, 194, 307, 170); }
    else if (m === 'calme') { rond(145, 110, 14); rond(367, 110, 14); l(215, 155, 256, 185, 297, 155); }
    else { for (const c of [145, 367]) { l(c - 44, 90, c, 145, c + 44, 90); l(c - 24, 118, c - 32, 132, c - 36, 142); l(c, 122, c, 136, c, 148); l(c + 24, 118, c + 32, 132, c + 36, 142); } }
    visage.needsUpdate = true;
  }

  // ---- a studio: 14 by 14, with a corner for each part of the day
  const R = 7;
  box(R * 2 + .4, .5, R * 2 + .4, C.bord, root, [0, 0, 0], .2); box(R * 2, .1, R * 2, C.sol, root, [0, .22, 0], .04); for (let i = 1; i < 14; i++) { const l = box(R * 2 - .1, .012, .022, C.lame, root, [0, .272, -R + i], .004); l.castShadow = false; for (const k of [0, 1]) box(.022, .012, 1, C.lame, root, [-R + 1.6 + ((i * 3.7 + k * 6.5) % 12), .272, -R + i - .5], .004).castShadow = false; }
  function mur(color, trou) { // wall with a wavy top edge, and an optional round window
    const s = new THREE.Shape(); s.moveTo(-R, 0); s.lineTo(R, 0); s.lineTo(R, 6.4); s.bezierCurveTo(R * .72, 7.7, R * .48, 7.3, R * .28, 6.7); s.bezierCurveTo(R * .04, 5.9, -R * .24, 6.1, -R * .44, 6.8); s.bezierCurveTo(-R * .64, 7.5, -R * .84, 7.4, -R, 6.7); s.lineTo(-R, 0);
    if (trou) { const h = new THREE.Path(); h.absarc(...trou, 0, Math.PI * 2); s.holes.push(h); }
    const g = new THREE.ExtrudeGeometry(s, { depth: .3, bevelEnabled: true, bevelSize: .07, bevelThickness: .07, bevelSegments: 3, curveSegments: 30 }), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * .12, uv.getY(i) * .12);
    const m = new THREE.Mesh(g, mat(color)); m.castShadow = m.receiveShadow = true;
    if (S0.trait) m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g, 50), new THREE.LineBasicMaterial({ color: C.brun }))); root.add(m); return m;
  }
  const murG = mur(C.mur1); murG.rotation.y = Math.PI / 2; murG.position.set(-R - .2, .2, 0);
  const murD = mur(C.mur2, [4.1, 4, 1.55]); murD.position.set(0, .2, -R - .2);
  const vitreN = tex('nuit.jpg'), mVitre = new THREE.MeshBasicMaterial({ color: C.ciel }), mEtoiles = new THREE.MeshBasicMaterial({ map: vitreN, transparent: true, opacity: 0 });
  for (const [m, z] of [[mVitre, -R - .14], [mEtoiles, -R - .12]]) { const v = new THREE.Mesh(new THREE.CircleGeometry(1.62, 40), m); v.position.set(4.1, 4.2, z); root.add(v); }
  // on the walls: this year's resolutions, and the quiz board
  const murs = {}; for (const [n, m, u, y, w, h, W, H] of [['resol', 'G', 4.15, 4.5, 4.1, 2.77, 1230, 830], ['quiz', 'D', -.62, 4.42, 2.15, 2.75, 688, 880]]) {
    const g = thing(n, m === 'D' ? [u, y, -R + .28] : [-R + .28, y, u], m === 'D' ? 0 : Math.PI / 2), c = document.createElement('canvas'); c.width = W; c.height = H; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; murs[n] = { x: c.getContext('2d'), t, W, H };
    box(w + .28, h + .28, .14, S0.poil('#7a523d', { roughness: .45, clearcoat: .5 }), g, [0, 0, 0], .04); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), S0.poil('#d8d8d8', { map: t, roughness: 1, clearcoat: 0, envMapIntensity: .1, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: .32 })); p.position.z = .078; p.receiveShadow = true; g.add(p);
  }
  const { chaise, table } = sichuan({ root, S0, C, R, box, ball, cyl, mesh, mat });
  const rond = (r, c, x, z, h = .05) => cyl(r, r, h, c, root, [x, .28 + h / 2, z]);

  // kitchen along the left wall
  { const k = new THREE.Group(); k.position.set(-6.15, .27, -1.5); root.add(k); box(1.5, 1.55, 3.3, C.lait, k, [0, .78, 0], .12); box(1.62, .14, 3.42, C.bois, k, [0, 1.6, 0], .06);
    for (const z of [-1.05, 0, 1.05]) { box(.06, 1.15, .94, C.clair, k, [.76, .78, z], .05); ball(.06, C.jaune, k, [.82, 1.1, z + .3]); }
    cyl(.42, .34, .1, C.clair, k, [0, 1.68, .95]); mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-.5, 1.66, .95], [-.5, 2.25, .95], [-.3, 2.42, .95], [-.12, 2.2, .95]].map(p => new THREE.Vector3(...p))), 20, .05, 8), C.jaune, k);
    box(.5, .1, 2.6, C.bois, k, [-.45, 3.2, 0], .04); for (const [z, c, h] of [[-1, C.jaune, .4], [-.62, C.corail, .3], [-.2, C.vert, .46], [.3, C.lait, .34], [.7, C.rose, .42]]) cyl(.15, .13, h, c, k, [-.42, 3.25 + h / 2, z]);
    const f = new THREE.Group(); f.position.set(-6.1, .27, -4.35); root.add(f); box(1.55, 3.5, 1.5, C.rose, f, [0, 1.8, 0], .32); box(.05, .08, 1.36, C.lait, f, [.78, 2.35, 0], .02); for (const [y, h] of [[2.85, .5], [1.6, .8]]) box(.1, h, .1, C.jaune, f, [.84, y, .48], .05); }

  // bookcase on the back wall: every spine is a book she has read and written about
  const biblio = thing('livres', [-.6, .27, -6.4]), rayons = new THREE.Group(); biblio.add(rayons);
  for (const x of [-1.42, 0, 1.42]) box(.09, 1.46, .82, C.bois, biblio, [x, .75, 0], .03); for (const y of [.06, .76, 1.47]) box(2.94, .09, .85, C.bois, biblio, [0, y, 0], .03); box(2.9, 1.46, .06, C.bois, biblio, [0, .75, -.38], .02);
  for (let i = 0; i < 3; i++) box(.85, .11, .55, [C.vert, C.jaune, C.rose][i], biblio, [-.7, 1.575 + i * .115, 0], .03).rotation.y = i * .16;
  // the telephone, for family
  const tel = thing('telephone', [-.42, 1.8, -6.32]), combine = new THREE.Group(); let sonnerie = 0;
  { const r = S0.poil('#c9533d', { roughness: .25, clearcoat: 1 }), c = S0.poil('#fbf5ea', { roughness: .4 }), b = new THREE.CylinderGeometry(.2, .36, .24, 4, 1); b.rotateY(Math.PI / 4); mesh(b, r, tel, [0, .13, 0]); box(.56, .05, .5, r, tel, [0, .03, 0], .02); const k = new THREE.Group(); k.position.set(0, .16, .2); k.rotation.x = -.95; tel.add(k); const q = cyl(.135, .135, .02, c, k, [0, 0, 0]); q.rotation.x = 0; for (let i = 0; i < 9; i++) { const a = i * .58 + .6; cyl(.021, .021, .012, C.brun, k, [Math.cos(a) * .096, .012, Math.sin(a) * .096]); } cyl(.05, .05, .02, r, k, [0, .012, 0]);
    combine.position.set(0, .3, -.02); tel.add(combine); mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-.27, 0, 0], [-.18, .07, 0], [0, .085, 0], [.18, .07, 0], [.27, 0, 0]].map(p => new THREE.Vector3(...p))), 20, .045, 10), r, combine); for (const x of [-.27, .27]) cyl(.085, .07, .08, r, combine, [x, -.03, 0]); tel.scale.setScalar(1.15); }
  const TONS = ['#c9533d', '#7f9f8b', '#e6be73', '#efc3b5', '#6f8794', '#fbf5ea', '#8b6148', '#c3d2c3', '#a8705a', '#4f6b5e']; let rang = '';
  function range(L) { const id = L.map(l => l.id + l.titre).join('|'); if (id === rang) return; const avantN = rang ? rang.split('|').length : -1; rang = id; for (const o of [...rayons.children]) { rayons.remove(o); o.geometry.dispose(); o.userData.t?.dispose(); }
    let x = 0, r = 0; const B = [[-1.36, .82], [.05, .82], [-1.36, .115], [.05, .115]]; L.forEach((l, i) => { let q = 7; for (const c of l.titre) q = (q * 31 + c.codePointAt(0)) % 9973; const w = .095 + q % 4 * .014, h = .43 + q % 5 * .028, k = TONS[q % 10]; if (x + w > 1.3) { x = 0; r++; } if (r > 3) return;
      const c = document.createElement('canvas'); c.width = 64; c.height = 288; const y = c.getContext('2d'), clair = ['#e6be73', '#efc3b5', '#fbf5ea', '#c3d2c3'].includes(k); y.fillStyle = k; y.fillRect(0, 0, 64, 288); y.fillStyle = clair ? '#8b6148' : '#f3dca4'; y.fillRect(0, 18, 64, 5); y.fillRect(0, 265, 64, 5); y.fillStyle = clair ? '#4a332b' : '#fbf5ea'; y.textAlign = 'center'; y.textBaseline = 'middle';
      if (/[\u3040-\u9fff]/.test(l.titre)) { const z = [...l.titre].slice(0, 7), e = Math.min(40, 220 / z.length); y.font = `600 ${e * .9}px sans-serif`; z.forEach((a, n) => y.fillText(a, 32, 144 + (n - (z.length - 1) / 2) * e)); } else { y.translate(32, 144); y.rotate(Math.PI / 2); y.font = '600 30px sans-serif'; y.fillText(l.titre, 0, 0, 226); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = S0.poil(k, { roughness: .75, clearcoat: .05 }), o = new THREE.Mesh(new THREE.BoxGeometry(w, h, .5), [m, m, m, m, S0.poil('#ffffff', { map: t, roughness: .75, clearcoat: .05 }), m]); o.castShadow = o.receiveShadow = true; const Y = B[r][1] + h / 2; o.position.set(B[r][0] + x + w / 2, Y, .1); o.userData = { t, Y, z: avantN >= 0 && i === L.length - 1 && L.length > avantN ? 1.1 : 0 }; rayons.add(o); x += w + .008; }); }

  // tea corner on a round rug
rond(2.35, C.tapis, -.9, 1.2); { const m = new THREE.Mesh(new THREE.CircleGeometry(2.33, 64), S0.poil('#ffffff', { map: tapisRond(), roughness: .95, clearcoat: 0 })); m.rotation.set(-Math.PI / 2, 0, Math.PI / 4); m.position.set(-.9, .336, 1.2); m.receiveShadow = true; root.add(m); }
  for (const [x, z, c] of [[-2.35, .4, C.corail], [-1.7, 2.6, C.jaune]]) { const c0 = ball(.55, c, root, [x, .5, z]); c0.scale.y = .42; }

  // ---- gym corner
  const sport = thing('corps', [4.35, .27, .55]);
  box(4.7, .09, 4.9, C.gym, sport, [0, .03, 0], .04);
  for (const x of [-1.17, 1.17]) box(.03, .02, 4.7, C.lait, sport, [x, .085, 0], .005); for (const z of [-1.63, 0, 1.63]) box(4.5, .02, .03, C.lait, sport, [0, .085, z], .005);
  const natte = box(1.6, .08, 3.7, C.rose, sport, [-.35, .13, .1], .035); natte.rotation.y = -Math.PI / 4;
  ball(.72, C.jaune, sport, [1.65, .78, -1.65]);
  { const r = new THREE.Group(); r.position.set(1.85, .08, .9); sport.add(r); box(.6, .1, 2, C.bois, r, [0, .62, 0], .04); box(.6, .1, 2, C.bois, r, [0, .2, 0], .04); for (const z of [-.9, .9]) box(.5, .75, .1, C.bois, r, [0, .4, z], .04);
    for (const [y, l, q] of [[.78, [-.6, 0, .6], .15], [.36, [-.5, .5], .19]]) for (const z of l) { const d = cyl(.045, .045, .56, C.lait, r, [0, y, z]); d.rotation.z = Math.PI / 2; for (const x of [-.24, .24]) { const p = cyl(q, q, .14, y > .5 ? C.rose : C.vert, r, [x, y, z]); p.rotation.z = Math.PI / 2; } } }

  // ---- canelé on the tea table
  const canele = thing('canele', [-.9, .32, 1.2]); cyl(.92, .92, .13, C.bois, canele, [0, .78, 0]); cyl(.1, .32, .72, C.bois, canele, [0, .37, 0]);
  { const socle = new THREE.Group(); socle.position.y = .82; socle.scale.setScalar(.5); canele.add(socle); canele.userData.socle = socle; }
  cyl(1.35, 1.15, .14, C.lait, canele.userData.socle, [0, .1, 0]);
  { const N = 144, H = 26, P = [], I = []; const prof = t => t < .86 ? 1 - .2 * t : (1 - .172) * Math.sqrt(Math.max(0, 1 - ((t - .86) / .16) ** 2 * .8));
    for (let j = 0; j <= H; j++) for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2, t = j / H, r = .98 * prof(t) * (1 + .085 * (Math.abs(Math.cos(a * 6)) - .5) * (t > .97 ? .3 : 1)); P.push(Math.cos(a) * r, t * 1.65, Math.sin(a) * r); }
    for (let j = 0; j < H; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + N + 1; I.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals();
    const k = canele.userData.socle; mesh(g, C.caramel, k, [0, .18, 0]); cyl(.52, .6, .1, C.brun, k, [0, 1.8, 0]); ball(.17, C.corail, k, [0, 1.95, 0]); }

  // ---- in Chinese the canelé turns into dumplings in a steamer
  const vapeur = new THREE.Group(); vapeur.position.y = .84; vapeur.visible = false; canele.add(vapeur);
  { const bb = S0.poil('#d2ac5c', { roughness: .5, clearcoat: .3 }), b2 = S0.poil('#b58b45', { roughness: .5, clearcoat: .3 }), v = mesh(new THREE.CylinderGeometry(.72, .7, .36, 48, 1, true), S0.poil('#d2ac5c', { roughness: .5, side: THREE.DoubleSide }), vapeur, [0, .19, 0]); void v; for (const y of [.03, .35]) mesh(new THREE.TorusGeometry(.72, .035, 8, 48), b2, vapeur, [0, y, 0]).rotation.x = Math.PI / 2; const f = cyl(.7, .7, .03, bb, vapeur, [0, .16, 0]); void f; for (let i = 0; i < 9; i++) box(1.3 * Math.sqrt(1 - ((i - 4) / 5.2) ** 2), .02, .03, b2, vapeur, [0, .18, (i - 4) * .14], .005);
    const g = new THREE.SphereGeometry(1, 40, 24), p = g.attributes.position; for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const h = Math.max(0, y); z *= 1 - .86 * h ** 1.3; y = y < 0 ? y * .5 : y * 1.05 + h * .14 * Math.cos(x * 24) * (h > .55 ? 1 : 0); z += h > .5 ? Math.cos(x * 24) * .09 * h : 0; z += x * x * .32; p.setXYZ(i, x * .3, y * .19, z * .17); } g.computeVertexNormals();
    const pate = S0.poil('#fdf3e0', { roughness: .35, clearcoat: .6 }); [[0, 0, .2], [.4, .1, 1.3], [-.4, -.08, 1.8], [.16, .4, .1], [-.24, .36, -.5], [.24, -.38, .5], [-.18, -.4, -.2]].forEach(([x, z, r]) => { const m = mesh(g, pate, vapeur, [x, .29, z]); m.rotation.y = r; }); }

  // ---- bed with sleeping pillow
  const lit = thing('sommeil', [-5.05, .27, 4.1]);
  box(4.3, .06, 3, C.tapis, root, [-3.9, .3, 5.1], .03);
  box(3.1, .7, 3.9, C.vert, lit, [0, .4, 0], .3); box(2.8, .5, 3.6, C.lait, lit, [0, .85, 0], .24);
  const drap = box(2.95, .52, 2.3, S0.poil('#ffffff', { map: brocart(), roughness: .55, clearcoat: .2 }), lit, [0, .98, .75], .25);
  const oreiller = box(2, .46, 1.05, C.nuage, lit, [0, 1.25, -1.1], .22); oreiller.rotation.x = .3;
  { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d'); x.strokeStyle = C.brun; x.lineWidth = 8; x.lineCap = 'round';
    for (const k of [70, 186]) { x.beginPath(); x.moveTo(k - 30, 48); x.quadraticCurveTo(k, 88, k + 30, 48); x.stroke(); for (const d of [-18, 0, 18]) { x.beginPath(); x.moveTo(k + d, 68 - Math.abs(d) / 5); x.lineTo(k + d * 1.4, 90 - Math.abs(d) / 5); x.stroke(); } }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = image(t, 1.8, .9, oreiller, [0, .245, 0]); m.rotation.set(-Math.PI / 2, 0, 0); }
  box(3.1, 1.7, .3, C.vert, lit, [0, .95, -1.95], .14);

  { const t = new THREE.Group(); t.position.set(-6.3, .27, 1.35); root.add(t); cyl(.5, .5, .1, C.bois, t, [0, 1.1, 0]); cyl(.08, .3, 1.05, C.bois, t, [0, .55, 0]); cyl(.07, .16, .5, C.jaune, t, [0, 1.4, 0]); const a = mesh(new THREE.CylinderGeometry(.24, .42, .44, 24, 1, true), S0.neuf(C.lait, { side: THREE.DoubleSide, emissive: C.jaune, emissiveIntensity: 0 }), t, [0, 1.8, 0], false); veilleuse.position.set(-6, 2.4, 1.6); veilleuse.userData.abat = a.material; }

  // ---- desk, book, lamp
  const bureau = thing('journal', [4.3, .27, -4.4]);
  box(3.3, .2, 1.7, C.lait, bureau, [0, 1.5, 0], .09);
  for (const [x, z] of [[-1.4, -.6], [1.4, -.6], [-1.4, .6], [1.4, .6]]) cyl(.08, .06, 1.45, C.bois, bureau, [x, .72, z]);
  const livre = new THREE.Group(); livre.position.set(-.3, 1.66, .15); bureau.add(livre);
  const pageG = box(.75, .09, 1, C.nuage, livre, [-.38, .05, 0], .04), pageD = box(.75, .09, 1, C.nuage, livre, [.38, .05, 0], .04); pageG.rotation.z = -.1; pageD.rotation.z = .1;
  for (const z of [-.28, -.05, .18]) { const l = box(.46, .02, .045, C.brun, livre, [-.38, .12, z], .008); l.rotation.z = -.1; }
  { const c = new THREE.CatmullRomCurve3([[0, 0, 0], [.06, .7, 0], [-.1, 1.25, 0], [-.48, 1.3, .05]].map(p => new THREE.Vector3(...p))); mesh(new THREE.TubeGeometry(c, 24, .045, 8), C.vert, bureau, [1.25, 1.6, -.3]); }
  const cloche = mesh(new THREE.ConeGeometry(.34, .46, 7, 1, true), S0.neuf(C.jaune, { side: THREE.DoubleSide, emissive: C.jaune, emissiveIntensity: 0 }), bureau, [.75, 2.7, -.25], false);
  cyl(.4, .44, .16, C.corail, bureau, [0, .92, -1.35]); cyl(.09, .28, .85, C.brun, bureau, [0, .44, -1.35]);
  const halo = new THREE.PointLight('#ffe08a', 0, 5, 1.2); halo.position.set(.6, 2.3, -.2); bureau.add(halo);

  const enseigne = new THREE.Group(); void enseigne; const OB = objets({ S0, C, R, box, ball, cyl, mesh, thing }); let minuterie = false;
  { const v = thing('fenetre', [4.1, 4.2, -R + .22]), m = new THREE.Mesh(new THREE.CircleGeometry(1.7, 32), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); v.add(m); }

  // ---- fig tree
  const arbre = thing('corps', [-5, .27, -5.75]);
  cyl(.72, .52, .85, S0.poil('#bb7359', { roughness: .8, clearcoat: 0 }), arbre, [0, .45, 0]); cyl(.62, .62, .08, C.brun, arbre, [0, .88, 0]);
  arbre.position.x = -3.6; arbre.scale.setScalar(.95); const branches = new THREE.Group(); branches.position.y = .9; arbre.add(branches);
  const tube = (p, r) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(q => new THREE.Vector3(...q))), 20, r, 9), C.brun, branches);
  const TIGES = [[[0, 0, 0], [.1, .6, 0], [-.06, 1.3, .03], [.05, 2.1, 0], [0, 2.95, .05]], [[0, .85, 0], [.45, 1.35, .15], [.95, 1.75, .3], [1.25, 2.3, .35]], [[0, 1.05, 0], [-.45, 1.5, .2], [-.9, 1.85, .4], [-1.2, 2.4, .4]], [[0, 1.35, 0], [.12, 1.7, .5], [.2, 2.0, .95], [.15, 2.45, 1.15]], [[0, 1.6, 0], [.45, 2.1, -.2], [.65, 2.7, -.2]], [[0, 1.75, 0], [-.4, 2.25, .1], [-.55, 2.9, .1]]];
  TIGES.forEach((p, i) => tube(p, i ? .055 : .12));
  // a fig leaf: a hand of five rounded lobes on a stalk, slightly cupped
  const feuille = (() => { const s = new THREE.Shape(), L = [[-2.15, .5], [-1.02, .8], [0, 1.05], [1.02, .8], [2.15, .5]], q = (a, r) => [Math.sin(a) * r, .3 + Math.cos(a) * r]; s.moveTo(0, 0); L.forEach(([a, r], i) => { const w = .3; s.bezierCurveTo(...q(a - w * 1.25, r * .62), ...q(a - w, r * .98), ...q(a, r)); const n = L[i + 1]; s.bezierCurveTo(...q(a + w, r * .98), ...q(a + w * 1.25, r * .62), ...(n ? q((a + n[0]) / 2, .3) : [0, 0])); });
    const g = new THREE.ExtrudeGeometry(s, { depth: .02, bevelEnabled: true, bevelSize: .025, bevelThickness: .02, bevelSegments: 2, curveSegments: 7 }), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, p.getZ(i) - x * x * .28 - Math.max(0, y - .3) ** 2 * .3 + Math.max(0, .05 - Math.abs(x)) * .8); } g.computeVertexNormals(); return g; })();
  { const verts = ['#7ba384', '#95b897', '#658f74'], poses = [], b = new THREE.Object3D(); let q = 5; const al = () => (q = q * 16807 % 2147483647) / 2147483647;
    TIGES.forEach((p, i) => { const c = new THREE.CatmullRomCurve3(p.map(v => new THREE.Vector3(...v))), n = i ? 7 : 6; for (let k = 0; k < n; k++) { const u = i ? .42 + .58 * k / (n - 1) : .68 + .32 * k / (n - 1), o = c.getPoint(u), a = k * 2.4 + i * 1.3; poses.push([o, a, u > .97 ? .35 : .95 + al() * .5, .46 + al() * .16]); } });
    verts.forEach((v, j) => { const L = poses.filter((_, i) => i % 3 === j), m = new THREE.InstancedMesh(feuille, S0.poil(v, { side: THREE.DoubleSide, roughness: .55, clearcoat: .25 }), L.length); L.forEach(([o, a, t, r], i) => { b.position.copy(o); b.rotation.set(0, 0, 0); b.rotateY(a); b.rotateX(t); b.scale.setScalar(r); b.updateMatrix(); m.setMatrixAt(i, b.matrix); }); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; branches.add(m); }); }
  // figs: small and green until the day's exercise ripens them
  const gFigue = new THREE.LatheGeometry(new THREE.SplineCurve([[.001, -.235], [.07, -.228], [.17, -.16], [.205, -.04], [.165, .1], [.085, .2], [.045, .27], [.035, .33], [.001, .335]].map(p => new THREE.Vector2(...p))).getPoints(30), 40); { const p = gFigue.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), k = 1 + .035 * Math.cos(a * 9); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } gFigue.computeVertexNormals(); }
  const verte = new THREE.Color('#a9cf86'), mure = new THREE.Color('#6b3f78');
  const figues = [[1.0, 1.42, .75], [-.95, 1.5, .85], [.25, 1.6, 1.35], [1.45, 1.95, .65], [-.3, 2.1, .85], [.55, 2.3, .8], [-1.45, 2.05, .75], [.05, 2.85, .6]].map((p, i) => { const g = new THREE.Group(); g.position.set(...p); const f = mesh(gFigue, S0.poil('#a9cf86', { roughness: .45, clearcoat: .5 }), g); const o = ball(.045, '#f3c9cf', g, [0, -.225, 0]); o.scale.y = .4; g.scale.setScalar(.72); g.userData = { s: +(i > 4), k: +(i > 4), m: f.material }; branches.add(g); return g; });

  // ---- shell with pearls
  const coq = thing('coquille', [1.5, .27, 5.5], Math.PI / 4);
cyl(.62, .7, .14, C.bois, coq, [0, .1, 0]); cyl(.2, .34, .5, C.bois, coq, [0, .4, 0]); cyl(.6, .3, .16, C.bois, coq, [0, .7, 0]);
  // a scallop: ribs fan out from the hinge to a scalloped rim, with the two little ears beside it
  function valve(k) {
    const P = [], K = [], I = [], A = 176, Q = 26, M = 1.16, N = 11, c = new THREE.Color(), tons = ['#fff1ea', '#f9b7bd', '#ffd9c9', '#f3a0b0', '#ffe4d6', '#f7b3ae'].map(q => new THREE.Color(q));
    for (let j = 0; j <= Q; j++) for (let i = 0; i <= A; i++) { const a = (i / A * 2 - 1) * M, r = j / Q, cote = Math.sqrt(Math.abs(Math.cos((i / A) * N * Math.PI + Math.PI / 2))), L = 1.86 * Math.pow(Math.cos(a * .88), .72) * (1 + .055 * (cote - .5) * r) * r, h = .5 * Math.pow(Math.sin(Math.PI * Math.min(1, .06 + .94 * Math.pow(r, .72))), .85) * (1 - .35 * (a / M) ** 2) + .085 * cote * Math.min(1, r * 1.6); P.push(Math.sin(a) * L, k * h, Math.cos(a) * L); const z = Math.min(4.999, r * 5), n = Math.floor(z); c.copy(tons[n]).lerp(tons[n + 1], z - n).multiplyScalar(.86 + .14 * cote); K.push(c.r, c.g, c.b); }
    for (let j = 0; j < Q; j++) for (let i = 0; i < A; i++) { const a = j * (A + 1) + i, b = a + A + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); g.setIndex(I); g.computeVertexNormals(); const m = S0.neuf('#ffffff', { side: THREE.DoubleSide }); m.vertexColors = true; const v = new THREE.Mesh(g, m); v.castShadow = v.receiveShadow = true;
    const s = new THREE.Shape(); s.moveTo(-.46, -.03); s.lineTo(.46, -.03); s.quadraticCurveTo(.36, .06, .34, .17); s.lineTo(-.34, .17); s.quadraticCurveTo(-.36, .06, -.46, -.03); const o = mesh(new THREE.ExtrudeGeometry(s, { depth: .05, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 2 }), '#fbc9c8', v, [0, k * .04, 0]); o.rotation.x = Math.PI / 2; return v;
  }
  const bas = valve(-1), hautV = valve(1); for (const v of [bas, hautV]) { v.position.set(0, 1.22, -.72); v.scale.setScalar(.82); coq.add(v); }
  bas.rotation.x = -.06; hautV.rotation.x = -1.7; let ouvert = -1.7;
  const perles = Array.from({ length: 7 }, (_, i) => { const p = ball(i ? .13 : .25, '#fffaf6', coq, i ? [Math.cos(i * 1.05 + .5) * .42, 1.06, .1 + Math.sin(i * 1.05 + .5) * .36] : [0, 1.12, .1]); p.visible = i < 1; return p; });

  // ---- ceramic piggy bank on a little cushion
  const cochon = thing('cochon', [5.5, .27, 5.5], Math.PI / 4);
  box(1.9, .34, 1.9, C.vert, cochon, [0, .17, 0], .16);
  const pig = makePig(S0); pig.position.y = .3; pig.scale.setScalar(.85); cochon.add(pig); const lueur = new THREE.PointLight('#ffd9b0', 0, 5, 1.2); lueur.position.set(0, 3, 2.6); cochon.add(lueur); let grosseur = .85;

  // ---- planet lamp (day / night) and spider web
  const planete = thing('nuit', [8.2, 8, -4.4]);
  const boule = ball(.78, S0.neuf(C.jaune, { emissive: C.jaune, emissiveIntensity: .1 }), planete, [0, 0, 0]);
  const anneau = mesh(new THREE.TorusGeometry(1.25, .1, 10, 60), C.lait, planete); anneau.scale.z = .5; anneau.rotation.set(1.15, .35, 0);
  // the web is a net of springy threads: it breathes, and shivers when touched
  const toile = thing('liens', [-6.85, 6.6, -6.85]);
  const RAY = 8, ANN = 5, SEG = 6, noeuds = []; const long = i => 3.5 + (i % 3) * .28;
  for (let i = 0; i < RAY; i++) { const a = i / (RAY - 1) * Math.PI / 2, creux = Math.sin(a * 2); noeuds.push([Math.cos(a), -.5 - .62 * creux, Math.sin(a), long(i)]); }
  const fils = []; // each thread point: ray a, ray b, blend, distance, sag
  for (let i = 0; i < RAY; i++) for (let k = 0; k < 10; k++) fils.push([[i, i, 0, k / 10], [i, i, 0, (k + 1) / 10]]);
  for (let i = 1; i < RAY; i++) for (let r = 1; r <= ANN; r++) for (let k = 0; k < SEG; k++) { const q = (r - .1 + (i % 2) * .16) / (ANN + .3), q2 = (r - .1 + ((i - 1) % 2) * .16) / (ANN + .3); fils.push([k, k + 1].map(z => { const u = z / SEG; return [i - 1, i, u, (q2 + (q - q2) * u) * (1 - .16 * Math.sin(u * Math.PI))]; })); }
  const tp = new Float32Array(fils.length * 6), tgeo = new LineSegmentsGeometry(); tgeo.setPositions(tp);
  const tmat = new LineMaterial({ color: C.fil, linewidth: 2.3 }); const filet = new LineSegments2(tgeo, tmat); filet.frustumCulled = false; filet.raycast = () => {}; toile.add(filet);
  const z0 = new THREE.Mesh(new THREE.SphereGeometry(1.9), new THREE.MeshBasicMaterial({ visible: false })); z0.position.set(1.2, -1.2, 1.2); toile.add(z0);
  const gouttes = [[1, .55], [2, .78], [3, .4], [4, .9], [5, .62], [6, .82], [3, .72], [5, .3], [2, .34]].map(([i, q], n) => { const o = new THREE.Mesh(new THREE.SphereGeometry(.05 + (n % 3) * .016, 14, 10), new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: .05, clearcoat: 1, transparent: true, opacity: .85 })); o.userData.p = [i, i, 0, q]; toile.add(o); return o; });
  const etoiles = [[1, .86], [6, .7], [3, .95], [5, .92], [2, .58], [4, .66]].map(([i, q]) => { const o = ball(.15, S0.neuf(C.jaune, { emissive: C.jaune, emissiveIntensity: .25 }), toile, [0, 0, 0]); o.userData.p = [i, i, 0, q]; o.visible = false; return o; });
  const araignee = new THREE.Group(); toile.add(araignee); { ball(.2, C.vert, araignee, [0, 0, 0]); for (const k of [-1, 1]) { ball(.075, '#ffffff', araignee, [.12 + k * .055, .05, .12 - k * .055], false); ball(.038, '#2b1d10', araignee, [.17 + k * .055, .05, .17 - k * .055], false); for (let i = 0; i < 4; i++) { const a = -.9 + i * .6, l = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[k * .1, 0, 0], [k * .28, .13, a * .16], [k * .4, -.1, a * .3]].map(p => new THREE.Vector3(...p))), 10, .017, 6), mat(C.brun)); l.rotation.y = Math.PI / 4; araignee.add(l); } } }
  let frisson = 0; const tv = [0, 0, 0];
  function point([i, j, u, q], t, out) { const a = noeuds[i], b = noeuds[j], L = (a[3] + (b[3] - a[3]) * u) * q, w = Math.sin(Math.min(1, q) * Math.PI) , o = Math.sin(t * 1.35 + (i + u) * .7 + q * 3) * .075 * w + Math.sin(t * 17 - q * 9 + i) * .2 * w * frisson; out[0] = (a[0] + (b[0] - a[0]) * u) * L + o * .7; out[1] = (a[1] + (b[1] - a[1]) * u) * L * .82 - q * q * .1 + Math.sin(t * 1.1 + i + q * 4) * .05 * w; out[2] = (a[2] + (b[2] - a[2]) * u) * L + o * .7; return out; }
  function tisse(t) {
    fils.forEach((f, n) => { for (let k = 0; k < 2; k++) { point(f[k], t, tv); tp[n * 6 + k * 3] = tv[0]; tp[n * 6 + k * 3 + 1] = tv[1]; tp[n * 6 + k * 3 + 2] = tv[2]; } });
    const b = tgeo.attributes.instanceStart.data; b.array.set(tp); b.needsUpdate = true; for (const o of [...gouttes, ...etoiles]) { point(o.userData.p, t, tv); o.position.set(...tv); }
    point([3, 4, .5, .97], t, tv); const d = 1 + Math.sin(t * .55) * .55; araignee.position.set(tv[0], tv[1] - d, tv[2]); araignee.rotation.z = Math.sin(t * 1.9) * .16; fil.geometry.attributes.position.setXYZ(0, ...tv); fil.geometry.attributes.position.setXYZ(1, tv[0], tv[1] - d + .15, tv[2]); fil.geometry.attributes.position.needsUpdate = true;
  }
  const fil = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: C.fil })); fil.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3)); fil.frustumCulled = false; toile.add(fil); tisse(0);

  // ---- the fairy, and how she moves around
  const chez = thing('fee', [0, 0, 0]), LUI = soi === 'lui', fee = makeFairy(S0, LUI ? 'ami' : qui); chez.add(fee, fee.userData.monde); const SOL = .27; fee.position.set(1.2, SOL, 3); fee.rotation.y = Math.PI / 4;
  const eclat = new THREE.PointLight('#ffe9c9', 0, 5.5, 1.3); chez.add(eclat);
  const F = Math.PI / 4, MIL = [1.2, 2.6], G = [4, .65]; let mode = 0;
  const lieux = { // via: way in on foot; at: where she stops; puis: seat, bed or air
    travail: { via: [[1.6, -1.6], [1.6, -5.75]], at: [2.7, -5.85], face: 0, pose: 'travail', puis: [4.3, SOL - .07, -5.75] },
    sommeil: { via: [[-1.8, 4]], at: [-2.9, 4.6], face: 0, pose: 'dort', puis: [-5.05, .84, 4.6], dure: 9 },
    cochon: { via: [], at: [3.75, 5], face: 1.25, pose: 'donne', dure: 3.4 }, coquille: { via: [], at: [.15, 4.9], face: 1.1, pose: 'parle', dure: 5 }, canele: { via: [], at: [.45, 1.9], face: -2, pose: 'parle', dure: 4 },
    ami: { via: [], at: [-3.85, -1.45], face: .95, pose: 'repos', dure: 9 }, livres: { via: [], at: [-.5, -5.05], face: Math.PI, pose: 'regarde', dure: 5 }, saison: { via: [], at: [-3.75, .95], face: -1.5, pose: 'parle', dure: 4 }, humeur: { via: [], at: MIL, face: F, pose: 'salut', dure: 3 }, nuit: { via: [], at: MIL, face: F, pose: 'salut', dure: 2.6 }, fee: { pose: 'salut', face: F, dure: 3 },
    liens: { via: [[.4, -3.4]], at: [-.6, -4.9], face: -2.3, pose: 'vole', puis: [-3.7, 2.7, -3.9], dure: 5 },
    ensemble: { via: [[-1.8, 4]], at: [-2.9, 4.6], face: 0, pose: 'couche1', puis: [-4.42, .84, 4.55], dure: 45 }, telephone: { via: [], at: [-.2, -5.05], face: 2.6, pose: 'telephone', dure: 8 },
    horloge: { via: [], at: [-4.45, -1.75], face: -1.57, pose: 'regarde', dure: 5 }, the: { via: [], at: [-.15, -3.35], face: -1.75, pose: 'parle', dure: 5 }, resol: { via: [[-1.8, 4]], at: [-2.9, 4.3], face: -1.57, pose: 'regarde', dure: 6 }, quiz: { via: [], at: [-.6, -5.05], face: Math.PI, pose: 'regarde', dure: 6 }, bisou: { via: [], at: [-3.9, -1.55], face: 2.3, pose: 'bisou', puis: [-3.22, SOL, -2.05], dure: 6 }, valise: { via: [[-1.8, 4.2]], at: [-3.1, 6.55], face: -1.57, pose: 'parle', dure: 4 },
    danse: { via: [], at: [4.2, .4], face: F, pose: 'danse', dure: 10 }, planche: { via: [], at: G, face: -F, pose: 'planche', dure: 10 }, yoga: { via: [], at: G, face: F, pose: 'yoga', dure: 11 }, force: { via: [], at: [4.7, 1.2], face: F, pose: 'force', dure: 10 }, corps: { via: [], at: G, face: F, pose: 'yoga', dure: 6 },
    flane1: { via: [], at: [1.2, 3], face: F, pose: 'repos', dure: 7 }, flane2: { via: [], at: [.9, -2.4], face: .5, pose: 'repos', dure: 7 }, flane3: { via: [], at: [-3.6, -1.4], face: 1.2, pose: 'repos', dure: 6 }, flane4: { via: [], at: [-1.6, 4.4], face: F, pose: 'repos', dure: 6 }
  }; { const e = fee.userData.Z - 1.3; lieux.travail.puis[1] -= e; lieux.sommeil.puis[1] -= e * .34; lieux.ensemble.puis[1] -= e * .34; } lieux.journal = { ...lieux.travail, dure: 9 };
  // seen from his phone, he is the one who moves: his chair is home, and she sits on a pouf nearby
  const CH = [-2.5, -2.75], CHAISE = [CH[0] - .085, CH[1] - .085], POUF = [.2, -2.2], CHEZ = LUI ? 'guitare' : 'flane1';
  if (LUI) { const dx = POUF[0] - CHAISE[0], dz = POUF[1] - CHAISE[1]; for (const n of ['ami', 'bisou']) { const l = lieux[n]; l.at = [l.at[0] + dx, l.at[1] + dz]; if (l.puis) l.puis = [l.puis[0] + dx, l.puis[1], l.puis[2] + dz]; } lieux.guitare = { via: [], at: [-1.5, -1.75], face: F, pose: 'guitare', puis: [CHAISE[0], SOL, CHAISE[1]] }; }
  // she keeps to the free floor: straight if clear, otherwise through a passage
  const NOEUDS = [[1.2, 2.8], [1.4, -.6], [1.6, -2.6], [-1.2, -2], [-3.7, -1.2], [-3.6, 1.4], [-1.8, 4.2], [3.4, 3.9], ...(LUI ? [[-.1, -.75]] : [])], MURS = [[-.9, 1.2, 1.25], [5.5, 5.5, 1.25], [1.5, 5.5, 1.1], [-2.35, .4, .5], [-1.7, 2.6, .5], [6, -1.1, .9], [6.2, 1.45, .9], [2.5, -1.35, .55], [-3.6, -5.75, .8], [-2.5, -2.75, 1], [-1.45, -3.7, .5], [-4.75, .7, .8], ...(LUI ? [[...POUF, .75]] : [])], BLOCS = [[2.55, 6.1, -5.4, -3.4], [-6.7, -3.35, 2, 6.2], [-7, -5.2, -5.2, .4], [-2.2, 1, -7, -5.8]];
  const libre = (a, b) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / .2) || 1; for (let i = 1; i < n; i++) { const x = a[0] + (b[0] - a[0]) * i / n, z = a[1] + (b[1] - a[1]) * i / n; if (MURS.some(([p, q, r]) => Math.hypot(x - p, z - q) < r) || BLOCS.some(([l, r, u, v]) => x > l && x < r && z > u && z < v)) return false; } return true; };
  function chemin(a, b) { if (libre(a, b)) return []; const N = [a, ...NOEUDS, b], D = N.map(() => Infinity), P = [], V = new Set(); D[0] = 0; while (V.size < N.length) { let u = -1; N.forEach((_, i) => { if (!V.has(i) && (u < 0 || D[i] < D[u])) u = i; }); if (D[u] === Infinity) break; V.add(u); N.forEach((p, i) => { const l = Math.hypot(p[0] - N[u][0], p[1] - N[u][1]); if (!V.has(i) && D[u] + l < D[i] && libre(N[u], p)) { D[i] = D[u] + l; P[i] = u; } }); } const r = []; for (let i = P[N.length - 1]; i > 0; i = P[i]) r.unshift(N[i]); return r; }
  let etapes = [], sortie = null, scene2 = null, reste = 4, auTravail = false, enScene = null, arrive = null, coupTour = 0;
  function va(n, alors) {
    const l = lieux[n]; if (!l) return; const g = things.find(t => t.userData.name === n); if (g && n !== 'fee') g.userData.hop = .7; if (n === 'liens') frisson = 1;
    if (enScene === n && !etapes.length) { reste = l.dure || Infinity; alors?.(); reveille(); return; }
    arrive = alors; enScene = n; etapes = [];
    if (n === 'fee' && LUI && sortie === lieux.guitare) { enScene = 'guitare'; reveille(); return; }
    if (n === 'fee' && !sortie) { scene2 = l; reste = l.dure; coupTour = Math.PI * 2; joue(l); reveille(); return; }
    if (sortie) { etapes.push({ p: sortie.at, y: SOL, saut: true }); for (const v of [...sortie.via].reverse()) etapes.push({ p: v }); sortie = null; }
    const L = l.at ? l : { ...l, via: [], at: MIL }; { let d = etapes.length ? etapes.at(-1).p : [fee.position.x, fee.position.z]; for (const v of [...L.via, L.at]) { for (const n of chemin(d, v)) etapes.push({ p: n }); etapes.push({ p: v }); d = v; } } if (l.puis) etapes.push({ p: [l.puis[0], l.puis[2]], y: l.puis[1], saut: true, fin: true });
    scene2 = L; if (calme.matches) { const e = etapes.at(-1); fee.position.set(e.p[0], e.y ?? SOL, e.p[1]); etapes = []; pose0(); } reveille();
  }
  const joue = l => { fee.userData.fait(l.pose); };
  function pose0() { const l = scene2; if (l.puis) sortie = l; reste = l.dure || Infinity; joue(l); fee.rotation.y = calme.matches ? l.face : fee.rotation.y; arrive?.(); arrive = null; }
  let saute = null; const tourne = (a, b, k) => a + (((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI) * k;
  function vit(d, m) {
    const p = fee.position;
    if (saute) { saute.t = Math.min(1, saute.t + d / saute.d); const k = saute.t, e = k * k * (3 - 2 * k); p.lerpVectors(saute.a, saute.b, e); p.y += Math.sin(k * Math.PI) * .7; if (scene2 && saute.fin) fee.rotation.y = tourne(fee.rotation.y, scene2.face, 1 - Math.exp(-7 * d)); if (k === 1) { saute = null; etapes.shift(); if (!etapes.length) pose0(); } }
    else if (etapes.length) {
      const e = etapes[0], dx = e.p[0] - p.x, dz = e.p[1] - p.z, r = Math.hypot(dx, dz);
      if (e.saut) { fee.userData.fait('vole'); saute = { a: p.clone(), b: new THREE.Vector3(e.p[0], e.y, e.p[1]), t: 0, d: Math.max(.6, r * .38), fin: e.fin }; }
      else if (r < .06) { etapes.shift(); if (!etapes.length) pose0(); }
      else { fee.userData.fait('marche'); const v = Math.min(r, 2.5 * d); p.x += dx / r * v; p.z += dz / r * v; p.y = SOL; fee.rotation.y = tourne(fee.rotation.y, Math.atan2(dx, dz), 1 - Math.exp(-10 * d)); }
    } else if (scene2) { fee.rotation.y = tourne(fee.rotation.y, scene2.face, 1 - Math.exp(-6 * d)); reste -= d; if (reste <= 0) { enScene = null; if (auTravail) va('travail'); else if (LUI || sortie || !m) { if (LUI) va('guitare'); else if (sortie) va('flane1'); else { scene2 = { face: F }; reste = Infinity; fee.userData.fait('repos'); } } else { const n = 'flane' + (1 + Math.floor(Math.random() * 4)); va(n); reste = 7; } } }
    if (coupTour > .01) { const k = coupTour * (1 - Math.exp(-4 * d)); coupTour -= k; fee.rotation.y += k; }
    eclat.position.set(fee.position.x + Math.sin(angle) * 2.2, fee.position.y + 3.4, fee.position.z + Math.cos(angle) * 2.2); eclat.intensity = 8 * sombreK * eclatQ;
    fee.userData.pas(d, m, (scene2?.pose === 'dort' || scene2?.pose === 'couche1') && !etapes.length ? 1.66 : SOL + .06);
  }
  // food of the month
  const etal = thing('saison', [-4.75, .27, .7]), etabli = table(-4.75, .7), crochet = new THREE.Group(), pot = new THREE.Group(); void etabli; etal.rotation.y = F; crochet.position.set(-R + .62, 4.95, .85); root.add(crochet); pot.position.set(-1.3, 1.6, -.4); bureau.add(pot); let moisVu = 0;
  function garnit(n) { if (n === moisVu) return; moisVu = n; for (const g of [etal, crochet, pot]) for (const o of [...g.children]) { g.remove(o); o.traverse(q => q.geometry?.dispose()); } const s = saison(n, S0); s.panier.position.y = .83; s.panier.scale.setScalar(.92); etal.add(s.panier); crochet.add(s.pend); pot.add(s.vase); s.vase.scale.setScalar(.8); }
  const bulle = document.createElement('p'); bulle.className = 'bulle-ami'; bulle.lang = 'fr'; bulle.setAttribute('aria-live', 'polite'); el.append(bulle); let parleFin = 0, couette = 0; const tv3 = new THREE.Vector3();
  const ami = thing('ami', [0, 0, 0]); chaise(CH[0], CH[1], F); const lui = makeFairy(S0, LUI ? qui : 'ami'), PLACE = LUI ? POUF : CHAISE, REPOS = LUI ? 'ecoute' : 'guitare', FACE = LUI ? .25 : F; lui.position.set(PLACE[0], SOL, PLACE[1]); lui.rotation.y = FACE; ami.add(lui, lui.userData.monde); lui.userData.fait(REPOS);
  if (LUI) { const p = new THREE.Group(), H = .5; p.position.set(POUF[0] - .05, SOL, POUF[1] - .12); for (const [r, y, c] of [[.56, .27, '#c9533d'], [.53, .62, '#e8b23f']]) { const q = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 24), S0.poil(c, { roughness: .8, clearcoat: 0 })); q.scale.y = H * .55 / r; q.position.y = y * H * 1.12; q.castShadow = q.receiveShadow = true; p.add(q); } root.add(p); }
  { const h = thing('the', [-1.45, 1.1, -3.7]), m = new THREE.Mesh(new THREE.SphereGeometry(.55, 12, 8), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); h.add(m); }
  // kisses: a flight of hearts; and the little cloud that shows how the other one feels
  const coeur = (() => { const c = new THREE.Shape(); c.moveTo(0, -.5); c.bezierCurveTo(-.75, .05, -.5, .62, 0, .28); c.bezierCurveTo(.5, .62, .75, .05, 0, -.5); return new THREE.ExtrudeGeometry(c, { depth: .16, bevelEnabled: true, bevelSize: .07, bevelThickness: .07, bevelSegments: 3 }); })(), coeurs = Array.from({ length: 14 }, (_, i) => { const m = new THREE.Mesh(coeur, S0.poil(['#e0563c', '#f29aa6', '#f7c4c0'][i % 3], { roughness: .3, clearcoat: 1, transparent: true })); m.visible = false; m.raycast = () => {}; root.add(m); return { m, t: -1 }; }); let bisous = 0;
  function embrasse() { const L = coeurs; L.forEach((c, i) => { c.t = -i * .22; c.x = (Math.random() - .5) * 1.2; c.v = Math.random() * 6; }); bisous = 1; reveille(); }
  const cAutre = document.createElement('canvas'); cAutre.width = 256; cAutre.height = 176; const tAutre = new THREE.CanvasTexture(cAutre); tAutre.colorSpace = THREE.SRGBColorSpace; const nuee = new THREE.Sprite(new THREE.SpriteMaterial({ map: tAutre, transparent: true, depthTest: false })); nuee.scale.set(1.5, 1.03, 1); nuee.renderOrder = 6; nuee.visible = false; nuee.raycast = () => {}; scene.add(nuee);
  const repose = (LUI ? fee : lui).userData.guitare().clone(); repose.scale.setScalar(1.95); repose.position.set(-3.35, .95, -2.35); repose.rotation.set(-.22, .9, 1.45, 'YXZ'); repose.visible = false; root.add(repose);
  // he leaves the guitar only to lie down beside her
  let trajet = [], lit2 = 0; const LIT = [[-3.2, -1.2], [-3.4, 1.6], [-2.6, 4.2]];
  function rejoint() { if (lit2) return; lit2 = 1; if (!LUI) repose.visible = true; trajet = [...(LUI ? [[1.05, -1.2], [-.1, -.75], [-3.3, -.95], [-3.4, 1.6], [-2.6, 4.2]] : LIT).map(p => ({ p })), { p: [-5.78, 4.55], y: .8, saut: 1 }]; }
  function rentre() { lit2 = 3; trajet = [{ p: LIT[2], y: SOL, saut: 1 }, { p: LIT[1] }, ...(LUI ? [[-3.3, -.95], [-.1, -.75], [1.05, -1.2]].map(p => ({ p })) : [{ p: LIT[0] }]), { p: PLACE }]; }
  function suit2(d) { const p = lui.position; if (!trajet.length) { const but = lit2 === 2 ? 0 : FACE; lui.rotation.y = tourne(lui.rotation.y, but, 1 - Math.exp(-7 * d)); return; } const e = trajet[0], dx = e.p[0] - p.x, dz = e.p[1] - p.z, r = Math.hypot(dx, dz); if (e.saut) { e.a ??= p.clone(); e.t = Math.min(1, (e.t || 0) + d / 1.1); const k = e.t * e.t * (3 - 2 * e.t); lui.userData.fait('repos'); p.lerpVectors(e.a, tv3.set(e.p[0], e.y, e.p[1]), k); p.y += Math.sin(k * Math.PI) * .7; if (e.t === 1) trajet.shift(); } else if (r < .06) trajet.shift(); else { lui.userData.fait('marche'); const v = Math.min(r, 2.3 * d); p.x += dx / r * v; p.z += dz / r * v; lui.rotation.y = tourne(lui.rotation.y, Math.atan2(dx, dz), 1 - Math.exp(-10 * d)); } if (!trajet.length) { if (lit2 === 1) { lit2 = 2; lui.userData.fait('couche2'); } else { lit2 = 0; if (!LUI) repose.visible = false; lui.userData.fait(REPOS); } } }
  scene2 = lieux[CHEZ]; if (LUI) { fee.position.set(CHAISE[0], SOL, CHAISE[1]); fee.userData.fait('guitare'); sortie = scene2; enScene = 'guitare'; reste = Infinity; } let porteVoix = lui;

  // ---- weather particles
  const NP = 170, pos = new Float32Array(NP * 3); for (let i = 0; i < NP; i++) pos.set([(Math.random() - .5) * 28, Math.random() * 17 - 4, (Math.random() - .5) * 28], i * 3);
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pc = document.createElement('canvas'); pc.width = pc.height = 64; const pt = new THREE.CanvasTexture(pc);
  const pluie = new THREE.Points(pg, new THREE.PointsMaterial({ map: pt, size: 9, sizeAttenuation: false, transparent: true, depthWrite: false })); pluie.visible = false; scene.add(pluie);
  let temps = 'soleil';
  const nuees = new THREE.Group(); scene.add(nuees); for (const [x, y, z, s] of [[-8, 10, 3, 1.3], [7, 11, -6, 1.1]]) { const g = new THREE.Group(); for (const [a, b, r] of [[0, 0, 1], [1, -.15, .75], [-1, -.15, .75]]) ball(r, matNuage, g, [a, b, 0], false).castShadow = false; g.position.set(x, y, z); g.scale.set(s, s * .75, s); nuees.add(g); } nuees.visible = false;

  // ---- view: drag to turn
  // on a phone the room fills the screen, seen from a little higher; gros and dec are how far she has zoomed in and moved
  let angle = Math.PI / 4, vise = angle, large = 11.7, rapport = 1, poche = false, gros = 1; const dec = { x: 0, y: 0 };
  const haut = () => (mode ? (poche ? Math.max(4.6, 4.4 / rapport) : 4.6) : large) / gros;
  function taille() { const w = renderer.domElement.clientWidth, h = renderer.domElement.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); tmat.resolution.set(w, h); rapport = w / h; large = poche ? Math.max(11.2, 10.5 / rapport) : Math.max(11.7, 11.9 / rapport); const v = haut(), a = rapport; cam.left = -v * a; cam.right = v * a; cam.top = v; cam.bottom = -v; cam.updateProjectionMatrix(); borne(); draw(); }
  function borne() { if (gros < 1.02) { dec.x = dec.y = 0; } const v = haut(), X = Math.max(0, 11.5 - v * rapport * .7), Y = Math.max(0, 11 - v * .7); dec.x = Math.max(-X, Math.min(X, dec.x)); dec.y = Math.max(-Y, Math.min(Y, dec.y)); }
  function grossit(g, px = 0, py = 0) { const h = renderer.domElement.clientHeight || 1, a = haut(); gros = Math.max(1, Math.min(4.5, g)); const k = (a - haut()) * 2 / h; dec.x += px * k; dec.y -= py * k; borne(); el.dispatchEvent(new CustomEvent('zoom', { detail: gros > 1.25 })); reveille(); }
  const doigts = new Map(), mire = new THREE.Vector3(0, 1.15, 0), vers = new THREE.Vector3(); let vue = 0;
  function camera(d = 1) { const e = poche ? .7 : .56; if (mode) vers.set(fee.position.x, fee.position.y + 1.7, fee.position.z); else vers.set(0, poche ? .4 : 1.15, 0); vers.x += Math.cos(angle) * dec.x - Math.sin(angle) * Math.sin(e) * dec.y; vers.y += Math.cos(e) * dec.y; vers.z -= Math.sin(angle) * dec.x + Math.cos(angle) * Math.sin(e) * dec.y; mire.lerp(vers, 1 - Math.exp(-(doigts.size ? 22 : 5) * d)); cam.position.set(mire.x + Math.sin(angle) * Math.cos(e) * 40, mire.y + Math.sin(e) * 40, mire.z + Math.cos(angle) * Math.cos(e) * 40); cam.lookAt(mire); cam.updateMatrixWorld(); }
  const ray = new THREE.Raycaster(), pt2 = new THREE.Vector2(); let bas0 = null, bouge = 0, survol = null;
  function touche(x, y) { const r = renderer.domElement.getBoundingClientRect(); pt2.set((x - r.left) / r.width * 2 - 1, -(y - r.top) / r.height * 2 + 1); ray.setFromCamera(pt2, cam); const hit = ray.intersectObjects(things, true).find(h => h.object.type === 'Mesh'); let o = hit?.object; while (o && !o.userData.name) o = o.parent; return o || null; }
  function vise2(e) { let o = touche(e.clientX, e.clientY); if (o || e.pointerType !== 'touch') return o; for (const r of [9, 17]) for (let i = 0; i < 6; i++) if ((o = touche(e.clientX + Math.cos(i * 1.047) * r, e.clientY + Math.sin(i * 1.047) * r))) return o; return null; } // fingers are wide
  function clique(o) { const n = o.userData.name; o.userData.hop = 1; va(n); if (n === 'cochon') pig.userData.bouge(); pick(n); }
  const toileC = renderer.domElement; let pince = null, tape = 0, multi = false;
  const ecart = () => { const [a, b] = [...doigts.values()], r = toileC.getBoundingClientRect(); return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, a: Math.atan2(b.y - a.y, b.x - a.x), x: (a.x + b.x) / 2 - r.left - r.width / 2, y: (a.y + b.y) / 2 - r.top - r.height / 2 }; };
  const glisse = (dx, dy) => { const k = haut() * 2 / (toileC.clientHeight || 1); dec.x -= dx * k; dec.y += dy * k; borne(); };
  toileC.addEventListener('pointerdown', e => { doigts.set(e.pointerId, { x: e.clientX, y: e.clientY }); toileC.setPointerCapture(e.pointerId); if (doigts.size === 1) { bas0 = { x: e.clientX, y: e.clientY, a: vise }; bouge = 0; multi = false; } else if (doigts.size === 2) { multi = true; pince = ecart(); } });
  toileC.addEventListener('pointermove', e => {
    const p = doigts.get(e.pointerId);
    if (!p) { if (e.pointerType === 'touch') return; const o = vise2(e); if (o !== survol) { survol = o; el.style.cursor = o ? 'pointer' : ''; if (o && !calme.matches) { o.userData.hop = .6; reveille(); } } return; }
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; if (bas0) bouge = Math.max(bouge, Math.hypot(e.clientX - bas0.x, e.clientY - bas0.y));
    if (doigts.size === 2 && pince) { const n = ecart(); glisse(n.x - pince.x, n.y - pince.y); grossit(gros * n.d / pince.d, n.x, n.y); let t = n.a - pince.a; if (t > Math.PI) t -= 2 * Math.PI; if (t < -Math.PI) t += 2 * Math.PI; vise = Math.max(.25, Math.min(1.32, vise - t)); pince = n; }
    else if (doigts.size === 1 && !multi) { if (gros > 1.15) glisse(dx, dy); else vise = Math.max(.25, Math.min(1.32, bas0.a - (e.clientX - bas0.x) * .006)); }
    reveille();
  });
  const leve = e => { doigts.delete(e.pointerId); if (doigts.size < 2) pince = null; if (!doigts.size) bas0 = null; };
  toileC.addEventListener('pointerup', e => {
    if (bas0 && doigts.size === 1 && !multi && bouge < (e.pointerType === 'touch' ? 11 : 6)) { const o = vise2(e); if (o) { tape = 0; clique(o); } else if (performance.now() - tape < 340) { tape = 0; const r = toileC.getBoundingClientRect(); grossit(gros > 1.25 ? 1 : 2.3, e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2); } else tape = performance.now(); }
    leve(e);
  });
  toileC.addEventListener('pointercancel', leve);
  toileC.addEventListener('wheel', e => { if (!e.ctrlKey && !poche) return; e.preventDefault(); const r = toileC.getBoundingClientRect(); grossit(gros * Math.exp(-e.deltaY * .006), e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2); }, { passive: false });
  // name tags: they say what each thing is for, and are real buttons
  const noms = document.createElement('div'); noms.id = 'noms'; noms.hidden = true; el.append(noms);
  const NOMS = [['liens', '惦记的人', -6, 4.9, -6], ['horloge', '时间', -6.6, 6.0, -1.5], ['saison', '菜谱', -4.75, 2.0, .7], ['sommeil', '睡眠', -5.05, 1.7, 4.3], ['ami', '他', ...(LUI ? [POUF[0] + .75, .1, POUF[1] + .75] : [-2.1, 1.0, -2.3])], ['canele', '法语课', -.9, 2.5, 1.2], ['livres', '书柜', -1.2, 1.2, -5.9], ['telephone', '家人', -.2, 2.75, -6.3], ['fenetre', '天气', 4.1, 4.6, -6.8], ['calendrier', '日历', 6.43, 5.1, -6.8], ['journal', '日记', 4.4, 2.0, -4.2], ['resol', '新年愿望', -6.7, 5.6, 4.15], ['quiz', '问答', -.62, 5.4, -6.7], ['the', '我们俩', ...(LUI ? [-.95, 3.1, -4.1] : [-1.3, 2.15, -3.9])], ['corps', '运动', 4.6, .9, .9], ['coquille', '冥想', 1.5, 3.0, 5.5], ['cochon', '小金库', 5.5, 2.4, 5.5], ['valise', '语言', -5.75, 1.5, 6.6], ['humeur', '心情', 6.2, -3.1, 6.2]].map(([n, l, x, y, z]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = l; b.onclick = () => clique(things.find(t => t.userData.name === n)); noms.append(b); return { n, b, p: new THREE.Vector3(x, y, z), w: 0 }; });
  function etiquette() { const W = toileC.clientWidth, H = toileC.clientHeight, L = NOMS.map(o => { o.w ||= o.b.offsetWidth; tv3.copy(o.p).project(cam); return { o, x: (tv3.x + 1) / 2 * W, y: (1 - tv3.y) / 2 * H }; }).sort((a, b) => a.y - b.y); L.forEach((a, i) => { const dehors = a.x < -14 || a.x > W + 14 || a.y < (poche && W < 520 ? 92 : 0) || a.y > H; a.o.b.style.visibility = dehors ? 'hidden' : ''; if (dehors) { a.y = -999; return; } a.x = Math.max(a.o.w / 2 + 4, Math.min(W - a.o.w / 2 - 4, a.x)); for (let k = 0; k < i; k++) { const b = L[k]; if (Math.abs(a.x - b.x) < (a.o.w + b.o.w) / 2 + 3 && Math.abs(a.y - b.y) < 27) a.y = b.y + 27; } a.o.b.style.transform = `translate(calc(${a.x.toFixed(1)}px - 50%),calc(${a.y.toFixed(1)}px - 50%))`; }); }

  // ---- loop; it pauses when the house is off screen
  let actif = true, visible = true, avant = performance.now(), nuit = false, demande = 0, sombreK = 0, eclatQ = 1, fini = false;
  function tend(a, b, k, d) { return a + (b - a) * (1 - Math.exp(-k * d)); }
  function pas(t) {
    demande = 0; const d = Math.max(0, Math.min(.05, (t - avant) / 1000)); avant = t; const s = t / 1000, m = calme.matches ? 0 : 1;
    angle = tend(angle, vise + (m && !bas0 && gros < 1.3 ? Math.sin(s * .35) * .035 : 0), 7, d); camera(d); { const z = tend(cam.top, haut(), doigts.size > 1 ? 40 : 6, d); if (Math.abs(z - cam.top) > .001) { cam.top = z; cam.bottom = -z; cam.left = -z * rapport; cam.right = z * rapport; cam.updateProjectionMatrix(); } }
    vit(d, m); if (LUI) repose.visible = etapes.length > 0 || scene2 !== lieux.guitare; suit2(d); if (lit2 && lit2 < 3 && enScene !== 'ensemble') rentre(); { const k = lit2 === 2 && enScene === 'ensemble' && !etapes.length ? 1 : 0; couette = tend(couette, k, 3, d); drap.scale.y = (1 + (veilleuse.userData.h || 0) / 40) * (1 - couette) + 1.95 * couette; oreiller.scale.x = 1 + .32 * couette; } lui.userData.pas(d, m, lit2 === 2 ? 1.6 : .3); pig.userData.pas(d, m); pig.scale.setScalar(tend(pig.scale.x, grosseur, 4, d)); frisson = tend(frisson, 0, 1.3, d); tisse(m ? s : 0); halo.intensity = tend(halo.intensity, auTravail ? (7 + 9 * sombreK) * eclatQ : 0, 4, d);
    for (const g of things) { const u = g.userData; if (u.hop > .01) { u.hop = tend(u.hop, 0, 3.4, d); g.position.y = u.y + Math.abs(Math.sin(u.hop * 9)) * u.hop * .55; } else g.position.y = u.y; }
    root.position.y = nuage.userData.sway = Math.sin(s * .8) * .12 * m;
    planete.rotation.y += d * .35 * m; planete.position.y += Math.sin(s * 1.2) * .08 * m;
    branches.rotation.z = Math.sin(s * .9) * .025 * m;
    hautV.rotation.x = tend(hautV.rotation.x, ouvert, 5, d);
    for (const f of figues) { const u = f.userData; u.k = tend(u.k, u.s, 3, d); f.scale.setScalar(.72 + .5 * u.k); u.m.color.copy(verte).lerp(mure, u.k); }
    if (pluie.visible && m) { const v = temps === 'pluie' ? 11 : 1.8; for (let i = 0; i < NP; i++) { pos[i * 3 + 1] -= v * d; if (temps === 'neige') pos[i * 3] += Math.sin(s + i) * .008; if (pos[i * 3 + 1] < -4) pos[i * 3 + 1] = 12; } pg.attributes.position.needsUpdate = true; }
    if (nuees.visible) nuees.position.x = Math.sin(s * .25) * .8 * m;
    for (const o of rayons.children) if (o.userData.z > .002) { o.userData.z = tend(o.userData.z, 0, 2.6, d); o.position.z = .1 + o.userData.z; } 
    if (sonnerie > .01) { sonnerie = tend(sonnerie, 0, .8, d); combine.position.y = .3 + Math.abs(Math.sin(s * 26)) * .07 * sonnerie; combine.rotation.x = Math.sin(s * 40) * .12 * sonnerie; }
    if (parleFin) { if (t > parleFin) { parleFin = 0; bulle.style.opacity = 0; } else { porteVoix.userData.tete.getWorldPosition(tv3); tv3.y += lit2 === 2 ? .9 : 1.55; tv3.project(cam); const w = renderer.domElement.clientWidth, h = renderer.domElement.clientHeight, l = bulle.offsetWidth / 2 + 8, x = (tv3.x + 1) / 2 * w, X = Math.max(l, Math.min(w - l, x)); bulle.style.transform = `translate(calc(${X.toFixed(1)}px - 50%),calc(${Math.max(bulle.offsetHeight + 14, (1 - tv3.y) / 2 * h).toFixed(1)}px - 100%))`; bulle.style.setProperty('--q', (x - X).toFixed(1) + 'px'); } }
    if (bisous) { let v = 0; lui.userData.tete.getWorldPosition(tv3); root.worldToLocal(tv3); for (const c of coeurs) { if (c.t > 1) { c.m.visible = false; continue; } v = 1; c.t += d / 2.4; c.m.visible = c.t > 0; if (c.t > 0) { const k = c.t; c.m.position.set(tv3.x + c.x + Math.sin(k * 6 + c.v) * .25 - .2, tv3.y + .5 + k * 3.4, tv3.z + .7 - c.x); c.m.rotation.set(0, angle, Math.sin(k * 5 + c.v) * .3); c.m.scale.setScalar(.34 * Math.min(1, k * 5)); c.m.material.opacity = Math.min(1, (1 - k) * 3); } } bisous = v; }
    if (nuee.visible) { lui.userData.tete.getWorldPosition(tv3); nuee.position.set(tv3.x, tv3.y + 2.05 + Math.sin(s * 1.4) * .06 * m, tv3.z); nuee.material.opacity = parleFin && porteVoix === lui ? 0 : 1; }
    OB.bat(m ? s : 0, minuterie); if (!noms.hidden) etiquette();
    renderer.render(scene, cam); if (images < 12 && ++images === 12) dessinee();
    if (actif && visible && (m || t < finCalme || parleFin || bisous || etapes.length)) boucle();
  }
  let finCalme = 0, images = 0, dessinee; const pret = new Promise(ok => dessinee = ok); // the hair has settled by the twelfth frame
  function boucle() { if (!demande && !fini) demande = requestAnimationFrame(pas); }
  function reveille() { finCalme = performance.now() + 2500; boucle(); }
  function draw() { reveille(); }
  new IntersectionObserver(e => { visible = e[0].isIntersecting; if (visible) { avant = performance.now(); boucle(); } }).observe(el);
  document.addEventListener('visibilitychange', () => { actif = !document.hidden; if (actif) { avant = performance.now(); boucle(); } });
  new ResizeObserver(taille).observe(el);
  dessineVisage(''); camera(); taille(); boucle();

  return {
    va, pret,
    fin() { fini = true; cancelAnimationFrame(demande); renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove(); bulle.remove(); noms.remove(); },
    heure(h, n, court) { OB.heure(h, n); if (minuterie !== court) { minuterie = court; reveille(); } }, jour(...a) { OB.jour(...a); reveille(); }, langue(l) { const zh = l === 'zh'; vapeur.visible = zh; canele.userData.socle.visible = !zh; reveille(); }, bisou(moi) { if (moi) va('bisou', embrasse); else embrasse(); reveille(); }, mur(n, f) { const o = murs[n]; o.x.setTransform(1, 0, 0, 1, 0, 0); f(o.x, o.W, o.H); o.t.needsUpdate = true; reveille(); }, autre(svg) { nuee.visible = !!svg; if (svg) { const i = new Image(); i.onload = () => { const x = cAutre.getContext('2d'); x.clearRect(0, 0, 256, 176); x.drawImage(i, 0, 0, 256, 176); tAutre.needsUpdate = true; reveille(); }; i.src = 'data:image/svg+xml,' + encodeURIComponent(svg); } reveille(); }, renomme(n, l) { const o = NOMS.find(o => o.n === n); if (o) { o.b.textContent = l; o.w = 0; } },
    dort(oui) { actif = !oui; if (actif) { avant = performance.now(); boucle(); } },
    poche(oui) { if (oui === poche) return; poche = oui; dec.x = dec.y = 0; const w = el.clientWidth, h = el.clientHeight; gros = oui ? (w < h ? 2 : 1.5) : 1; taille(); el.dispatchEvent(new CustomEvent('zoom', { detail: gros > 1.25 })); }, zoom() { grossit(gros > 1.25 ? 1 : 2.2); }, noms(oui) { noms.hidden = !oui; reveille(); },
    ensemble() { va('ensemble'); rejoint(); reveille(); }, sonne() { va('telephone'); sonnerie = 1; reveille(); },
    ami(t, moi) { porteVoix = moi ? fee : lui; bulle.textContent = t; bulle.style.opacity = 1; parleFin = performance.now() + 4500 + t.length * 65; reveille(); }, livres(L) { range(L); reveille(); }, mois(n) { garnit(n); reveille(); },
    suivre(oui) { mode = oui ? 1 : 0; gros = 1; dec.x = dec.y = 0; el.dispatchEvent(new CustomEvent('zoom', { detail: false })); reveille(); },
    ou() { return [fee.position.x, fee.position.z]; }, place(p) { if (p) fee.position.set(p[0], SOL, p[1]); },
    humeur(m) { dessineVisage(m); reveille(); },
    travail(oui) { if (oui === auTravail) return; auTravail = oui; if (oui) va('travail'); else va('danse', () => { reste = 4; }); cloche.material.emissiveIntensity = oui || nuit ? .9 : .05; reveille(); },
    nourrir() { va('cochon', () => pig.userData.nourrir()); },
    cochon(total) { grosseur = .82 + Math.min(.3, Math.log10(1 + Math.max(0, total)) * .075); reveille(); },
    sommeil(h) { drap.scale.set(1, 1 + h / 40, 1); drap.position.z = .75; veilleuse.userData.h = h; reveille(); },
    figues(n) { figues.forEach((f, i) => f.userData.s = i < n || i > 4 ? 1 : 0); reveille(); },
    perles(n) { perles.forEach((p, i) => p.visible = i < Math.max(1, n)); ouvert = n ? -1.95 : -1.65; reveille(); },
    liens(n) { etoiles.forEach((e, i) => e.visible = i < n); reveille(); },
    journal(oui) { livre.scale.setScalar(oui ? 1.15 : 1); reveille(); },
    temps(k) {
      temps = k; pluie.visible = k === 'pluie' || k === 'neige'; nuees.visible = k !== 'soleil'; const x = pc.getContext('2d'); x.clearRect(0, 0, 64, 64);
      if (k === 'pluie') { x.strokeStyle = C.vert; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(32, 8); x.lineTo(32, 56); x.stroke(); } else { x.fillStyle = '#fffdf8'; x.beginPath(); x.arc(32, 32, 24, 0, 7); x.fill(); }
      pt.needsUpdate = true; pluie.material.size = (k === 'pluie' ? 15 : 8) * renderer.getPixelRatio();
    },
    lumiere(alt, part) { // alt: height of the sun in degrees; part: how far through the day, -1 to 1
      const L = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, k = 1 - L(-7, 5, alt), or = L(-7, 1, alt) * (1 - L(6, 24, alt)), gris = temps === 'soleil' ? 1 : .72, mix = (c, a, b, x) => c.set(a).lerp(tmpC.set(b), x);
      sombreK = k; nuit = k > .5; if (sombre !== nuit) { sombre = nuit; dessineVisage(mine); }
      const f = { toon: .84, argile: .92, glace: .57, nacre: .37 }[S0.genre], q = { toon: .55, argile: 1, glace: .8, nacre: .62 }[S0.genre];
      mix(hemi.color, '#fff8f0', '#9db6d6', k); mix(hemi.groundColor, C.rose, '#3a3b58', k); hemi.intensity = ((2.15 * gris + .15) * (1 - k) + 1.05 * k / Math.max(f, .7) * .8) * f;
      mix(sun.color, '#fff4dc', '#ff9a5c', or * .85); sun.color.lerp(tmpC.set('#a9c4ee'), k); sun.intensity = ((2.1 - .3 * or) * gris * (1 - k) + .5 * k) * f; sun.position.set(9 - 7 * part, 4.5 + 13 * Math.max(.05, Math.sin(Math.max(0, alt) * Math.PI / 180)) + 7 * k, 9 + 7 * part);
      S0.reflets(1 - .85 * k); lampe.intensity = 75 * k * q; veilleuse.intensity = 9 * k * q; eclatQ = q; lueur.intensity = 9 * k * q; veilleuse.userData.abat.emissiveIntensity = .9 * k; boule.material.emissiveIntensity = .1 + .65 * k; cloche.material.emissiveIntensity = auTravail || nuit ? .9 : .05;
      mix(mVitre.color, C.ciel, '#ffb27d', or * .8); mVitre.color.lerp(tmpC.set('#12263a'), k); mEtoiles.opacity = k; reveille();
    }
  };
}
