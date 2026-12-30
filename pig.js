// The ceramic piggy bank. Used in the house and, on its own small stage, in the widget.
import * as THREE from 'three';
import { makeStyle } from './style.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export function makePig(S0) {
  const K = S0.c;
  const g = new THREE.Group(), corps = new THREE.Group(); g.add(corps);
  const glace = (color, o) => S0.neuf(color, o);
  const rose = glace(K.cochon), clair = glace(K.groin), noir = glace('#3a1f1c', { roughness: .05, envMapIntensity: .9 }), blanc = new THREE.MeshBasicMaterial({ color: '#ffffff' }), or = glace(K.jaune), vert = glace(K.vert);
  const S = (r, m, p, s, par = corps) => { const o = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 30), m); o.position.set(...p); if (s) o.scale.set(...s); o.castShadow = o.receiveShadow = true; if (S0.trait && r > .15 && m !== noir && !m.transparent) { const t = new THREE.Mesh(o.geometry, S0.ink); t.raycast = () => {}; o.add(t); } par.add(o); return o; };
  const tube = (pts, r, m, par = corps, bout = true) => { const o = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 20, r, 8), m); par.add(o); if (bout) S(r, m, pts[pts.length - 1], null, par); return o; };
  // body faces +z
  S(1, rose, [0, 1.12, 0], [1.06, .95, 1.08]);
  for (const [x, z] of [[-.5, .5], [.5, .5], [-.5, -.5], [.5, -.5]]) S(.27, rose, [x, .3, z], [1, 1.1, 1]);
  S(.36, clair, [0, 1.02, .98], [1.12, .84, .62]);
  for (const x of [-.13, .13]) S(.065, noir, [x, 1.03, 1.19], [.8, 1.25, .45]);
  tube([[-.13, .73, 1.02], [-.05, .67, 1.05], [.05, .67, 1.05], [.13, .73, 1.02]], .022, noir);
  const oreilles = [-1, 1].map(k => { const o = new THREE.Group(); o.position.set(k * .56, 1.84, .32); o.rotation.set(.5, 0, k * -.5); corps.add(o); S(.27, rose, [0, .1, 0], [.82, 1.15, .4], o); S(.18, clair, [0, .1, .075], [.75, 1.1, .3], o); return o; });
  const queue = tube(Array.from({ length: 16 }, (_, i) => [Math.cos(i * .75) * .13, 1.2 + Math.sin(i * .75) * .13, -1.02 - i * .025]), .045, rose);
  // big eyes, long lashes; the lids slide down to blink
  const paupieres = [];
  for (const k of [-1, 1]) {
    const y = new THREE.Group(); y.position.set(k * .42, 1.4, .82); y.rotation.set(-.3, k * .42, 0); corps.add(y);
    S(.265, noir, [0, 0, 0], [.92, 1.12, .55], y);
    S(.085, blanc, [-.07, .12, .135], [1, 1.15, .4], y); S(.042, blanc, [.09, -.09, .14], [1, 1, .4], y);
    const lid = new THREE.Group(); y.add(lid);
    const peau = new THREE.Mesh(new THREE.SphereGeometry(.292, 32, 20, 0, Math.PI * 2, 0, Math.PI / 2), rose); peau.scale.set(.95, 1.1, .62); lid.add(peau);
    for (let i = 0; i < 4; i++) { const a = .3 + i * .36, dx = k * Math.cos(a), dy = Math.sin(a); tube([[dx * .24, dy * .27, .06], [dx * .35, dy * .37, .15], [dx * .4, dy * .5, .17]], .019, noir, y); }
    lid.userData.y = y; paupieres.push(lid);
    S(.15, new THREE.MeshBasicMaterial({ color: '#ee7f72', transparent: true, opacity: .5 }), [k * .68, 1.02, .76], [1, .68, .35]);
  }
  // coin slot, and small painted flowers in her yellow and green
  const fente = new THREE.Mesh(new THREE.CapsuleGeometry(.05, .42, 6, 12), noir); fente.rotation.z = Math.PI / 2; fente.rotation.y = 0; fente.position.set(0, 2.05, -.02); corps.add(fente);
  for (const [a, b, s] of [[1.5, .28, 1], [1.95, -.12, .7], [-1.5, .28, 1], [-1.95, -.1, .7], [2.6, .3, .8]]) {
    const f = new THREE.Group(), n = new THREE.Vector3(Math.sin(a) * Math.cos(b), Math.sin(b), Math.cos(a) * Math.cos(b)); f.position.set(n.x * 1.06, 1.12 + n.y * .95, n.z * 1.08); f.lookAt(f.position.clone().add(n)); f.scale.setScalar(s); corps.add(f);
    for (let i = 0; i < 5; i++) S(.09, or, [Math.cos(i * 1.257) * .11, Math.sin(i * 1.257) * .11, 0], [1, 1, .2], f); S(.055, vert, [0, 0, .015], [1, 1, .4], f);
  }
  const piece = new THREE.Group(); { const c = new THREE.Mesh(new THREE.CylinderGeometry(.2, .2, .05, 30), or); c.rotation.x = Math.PI / 2; piece.add(c); } piece.visible = false; g.add(piece);
  let cligne = 2, t0 = 0, chute = -1, saut = 0, content = 0;
  g.userData.nourrir = () => { chute = 0; piece.visible = true; };
  g.userData.bouge = () => { saut = 1; };
  g.userData.pas = (d, m = 1) => {
    t0 += d; cligne -= d; let f = 0;
    if (cligne < 0) { f = cligne > -.2 ? Math.sin(-cligne / .2 * Math.PI) : 0; if (cligne < -.2) cligne = 2 + Math.random() * 3; }
    content = Math.max(0, content - d); if (content > 0) f = 1;
    for (const l of paupieres) l.rotation.x = -1.35 + f * 2.0;
    if (chute >= 0) { chute += d; const k = Math.min(1, chute / .75); piece.position.set(0, 3.5 - k * k * 1.7, -.02); piece.rotation.y = (1 - k) * 9; if (k === 1) { piece.visible = false; chute = -1; saut = 1; content = 1; } }
    saut = Math.max(0, saut - d * 1.3); const q = Math.sin(saut * 14) * saut * .16 * m, r = Math.sin(t0 * 1.6) * .012 * m;
    corps.scale.set(1 + q - r, 1 - q + r, 1 + q - r); corps.rotation.z = Math.sin(t0 * .9) * .025 * m; queue.rotation.z = Math.sin(t0 * 5) * .03 * m;
    oreilles.forEach((o, i) => o.rotation.z = (i ? -.5 : .5) + Math.sin(t0 * 2.1 + i) * .06 * m);
  };
  g.userData.pas(0);
  return g;
}
export const envOf = renderer => { const p = new THREE.PMREMGenerator(renderer), t = p.fromScene(new RoomEnvironment(), .04).texture; p.dispose(); return t; };

export function pigStage(el, nom) { // the widget's own little stage
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true }); r.setPixelRatio(Math.min(devicePixelRatio, 2)); el.replaceChildren(r.domElement);
  const s = new THREE.Scene(), c = new THREE.PerspectiveCamera(26, 1, .1, 50), pig = makePig(makeStyle(nom, envOf(r))); s.add(pig, new THREE.HemisphereLight('#fff6ec', '#f3c9b8', 1.7)); const l = new THREE.DirectionalLight('#fff', 1.7); l.position.set(3, 5, 5); s.add(l);
  const calme = matchMedia('(prefers-reduced-motion: reduce)'); let vu = true, av = performance.now(), dem = 0, tx = 0, dx = 0, fin = 0;
  let mort = false; const boucle = () => { if (!dem && !mort) dem = requestAnimationFrame(pas); };
  function pas(t) { dem = 0; const d = Math.max(0, Math.min(.05, (t - av) / 1000)); av = t; pig.userData.pas(d, calme.matches ? 0 : 1); dx += (tx - dx) * Math.min(1, d * 6); pig.rotation.y = -.32 + dx; r.render(s, c); if (vu && !document.hidden && (!calme.matches || t < fin)) boucle(); }
  const go = () => { fin = performance.now() + 2500; boucle(); };
  el.addEventListener('pointermove', e => { const b = el.getBoundingClientRect(); tx = ((e.clientX - b.left) / b.width - .5) * 1.1; go(); }); el.addEventListener('pointerleave', () => { tx = 0; });
  new IntersectionObserver(e => { vu = e[0].isIntersecting; if (vu) { av = performance.now(); go(); } }).observe(el); document.addEventListener('visibilitychange', go);
  new ResizeObserver(() => { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; r.setSize(w, h); c.aspect = w / h; c.position.set(0, 2.1, 7.8 * Math.max(1, 1.05 / c.aspect)); c.lookAt(0, 1.32, 0); c.updateProjectionMatrix(); go(); }).observe(el);
  return { fin() { mort = true; cancelAnimationFrame(dem); r.dispose(); r.forceContextLoss(); r.domElement.remove(); }, nourrir() { pig.userData.nourrir(); go(); }, bouge() { pig.userData.bouge(); go(); } };
}
