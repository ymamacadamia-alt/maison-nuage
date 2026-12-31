// The little person who lives here: a jointed body, loose hair and clothes, and the things she can do. QUI holds the designs.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const QUI = {
  ami: { nom: 'ami', tete: .7, Z: 1.62, nez: 'long', joue: .3, cheveux: 'boucles', pantalon: '#1b1a20', robe: '#1b1a20', haut: '#1b1a20', manches: 1, soulier: '#2a2830', ailes: 0, calme: 1, motif: 1, pyjama: 1, tissu: ['#1b1a20', '#3a3844'], lis: '#e9dcc2', col: '#26242c', yeux: 'regard', iris: '#3f9a5f', peau: '#e2b08c' },
  pyjA: { nom: '睡衣 A', tete: .76, Z: 1.46, nez: 'petit', joue: .9, cheveux: 'lotus', cote: 1, pantalon: '#bfdcf0', robe: '#bfdcf0', haut: '#bfdcf0', manches: 1, soulier: '#f3efe8', ailes: 0, motif: 1, pyjama: 1, yeux: 'feve' },
  pyjB: { nom: '睡衣 B', tete: .76, Z: 1.46, nez: 'petit', joue: .9, cheveux: 'lotus', cote: 1, pantalon: '#bfdcf0', robe: '#bfdcf0', haut: '#bfdcf0', manches: 1, soulier: '#f3efe8', ailes: 0, motif: 1, pyjama: 1, yeux: 'paupiere' },
  pyjC: { nom: '睡衣 C', tete: .76, Z: 1.46, nez: 'petit', joue: .9, cheveux: 'lotus', cote: 1, pantalon: '#bfdcf0', robe: '#bfdcf0', haut: '#bfdcf0', manches: 1, soulier: '#f3efe8', ailes: 0, motif: 1, pyjama: 1, yeux: 'regard' },

  lotus: { nom: '藕节辫', tete: .82, Z: 1.42, yeux: 'douce', nez: 'rond', joue: .9, cheveux: 'lotus', cote: 1, jupe: { long: .82, dents: 0, ample: .95, vague: .05 }, robe: '#a8d2f0', haut: '#a8d2f0', manches: 1, bouffant: 1, soulier: '#fdfbf8', ailes: 0, motif: 1 },
  lotusdos: { nom: '藕节辫', tete: .82, Z: 1.42, yeux: 'douce', nez: 'rond', joue: .9, cheveux: 'lotus', cote: 0, jupe: { long: .82, dents: 0, ample: .95, vague: .05 }, robe: '#a8d2f0', haut: '#a8d2f0', manches: 1, bouffant: 1, soulier: '#fdfbf8', ailes: 0, motif: 1 },
  muse: { nom: '画中人', tete: .7, Z: 1.46, yeux: 'amande', nez: 'long', joue: .1, cheveux: 'longs', jupe: { long: 1.5, dents: .1, ample: .52 }, robe: '#f4e3cf', haut: '#f4e3cf', manches: 0, soulier: '#caa56a', ailes: 1.25 },
  atelier: { nom: '短发眼镜', tete: .76, Z: 1.42, yeux: 'perle', nez: 'rond', joue: .16, cheveux: 'carre', pantalon: '#2b2932', robe: '#fbf6ee', haut: '#fbf6ee', manches: 1, soulier: '#c8694f', ailes: .85, lunettes: 1 },
  nattes: { nom: '双辫布偶', tete: .84, Z: 1.38, yeux: 'grain', nez: 'rond', joue: .34, cheveux: 'nattes', jupe: { long: 1.12, dents: .22, ample: .78 }, robe: '#6f8fd0', haut: '#fbf6ee', manches: 1, soulier: '#d9a441', ailes: .95 },
  scene: { nom: '舞者', tete: .68, Z: 1.48, yeux: 'baisse', nez: 'long', joue: .12, cheveux: 'chignon', jupe: { long: 1.3, dents: .06, ample: .95 }, robe: '#e9b9bd', haut: '#8d3b46', manches: 0, soulier: '#e9b9bd', ailes: 1.05 }
};
const lerp = (a, b, k) => a + (b - a) * k;

export function makeFairy(S0, nom) {
  const D = QUI[nom] || QUI.muse, Z = D.Z, T = D.tete, K = S0.c, ink = S0.ink, INK = K.brun;
  const g = new THREE.Group(), monde = new THREE.Group(); g.scale.setScalar(Z); // g moves around the room; monde holds the hair, in room space
  const mat = (c, o) => S0.neuf(c, o);
  const peau = D.pyjama || D.calme ? S0.poil(D.peau || '#f3d3bf', { roughness: .72, clearcoat: 0, envMapIntensity: .2, emissive: D.peau || '#f6cdb8', emissiveIntensity: D.calme ? .16 : .3 }) : mat('#f2cfb8'), robe0 = mat(D.robe, { side: THREE.DoubleSide }), haut0 = D.calme ? S0.poil(D.haut, { roughness: .8, clearcoat: 0 }) : mat(D.haut), cheveux = S0.poil('#15131a'), cheveux2 = S0.poil('#25212b'), noir = S0.poil('#141216'),
    tissu = (rx, ry) => { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); x.fillStyle = D.tissu?.[0] || (D.pyjama ? '#b4d6f0' : '#a9d4f2'); x.fillRect(0, 0, 512, 512); x.lineCap = 'round'; for (let j = 0; j < 8; j++) { x.beginPath(); for (let i = -8; i <= 520; i += 4) { const y = 32 + j * 64 + Math.sin(i / 512 * Math.PI * 4) * 17; i < 0 ? x.moveTo(i, y) : x.lineTo(i, y); } x.strokeStyle = D.tissu?.[1] || (j % 2 || D.pyjama ? '#ffffff' : '#6fb0e2'); x.lineWidth = D.pyjama ? 7 : j % 2 ? 15 : 9; x.stroke(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return S0.poil('#ffffff', { map: t, side: THREE.DoubleSide, roughness: .5, clearcoat: .3 }); }, jaune = mat(K.jaune, { emissive: K.jaune, emissiveIntensity: .15 });
  function M(geo, m, par, pos = [0, 0, 0], sc, trait = true) { const o = new THREE.Mesh(geo, m); o.position.set(...pos); if (sc) o.scale.set(...sc); o.castShadow = true; if (trait && S0.trait) { const t = new THREE.Mesh(geo, ink); t.raycast = () => {}; o.add(t); } par.add(o); return o; }
  const robe = D.motif ? tissu(4, 1) : robe0, haut = D.pyjama ? tissu(4, 2) : D.motif ? tissu(2, 1) : haut0, manche = D.pyjama ? tissu(2, .7) : haut;
  const J = (par, x, y, z) => { const j = new THREE.Group(); j.position.set(x, y, z); par.add(j); return j; };
  const sph = (r, a = 24) => new THREE.SphereGeometry(r, a, Math.round(a * .75)), cap = (r, l) => new THREE.CapsuleGeometry(r, l, 6, 14);

  const bassin = J(g, 0, .92, 0), buste = J(bassin, 0, .05, 0), cou = J(buste, 0, .66, 0), tete = J(cou, 0, .06, 0); tete.scale.setScalar(T);
  // legs, or wide trousers
  const toileP = D.pyjama ? tissu(2, 1) : D.pantalon && S0.poil(D.pantalon, { roughness: .7, clearcoat: .1 });
  const jambes = [-1, 1].map(k => { const h = J(bassin, k * .115, -.02, 0); M(cap(.075, .32), peau, h, [0, -.2, 0]); const n = J(h, 0, -.42, 0); M(cap(.066, .28), peau, n, [0, -.19, 0]); if (D.motif) M(sph(.074, 18), peau, n, [0, 0, 0]); M(sph(.1, 18), mat(D.soulier), n, [0, -.4, .05], [.8, .55, 1.45]);
    if (D.pyjama) { const l = M(new THREE.TorusGeometry(.164, .011, 8, 32), S0.poil(D.lis || '#35507f'), n, [0, -.35, 0], null, false); l.rotation.x = Math.PI / 2; } if (toileP) { const [a, b] = D.pyjama ? [.135, .165] : D.calme ? [.12, .125] : [.165, .225]; M(new THREE.CylinderGeometry(.13, a, .44, 24), toileP, h, [0, -.2, 0]); M(sph(a, 20), toileP, n, [0, 0, 0]); M(new THREE.CylinderGeometry(a, b, .36, 24), toileP, n, [0, -.18, 0]); } return { h, n }; });
  if (toileP) M(sph(.2, 24), toileP, bassin, [0, .03, 0], [1.0, .62, .84]);
  // body and skirt; the hem swings
  if (D.pyjama) { // loose shirt: notched collar, dark piping, buttons, a pocket
    const lis = S0.poil(D.lis || '#35507f', { roughness: .6, clearcoat: .1 }), V = (...p) => new THREE.Vector3(...p), fil = (p, r = .009, ferme) => M(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p, ferme), 40, r, 8, ferme), lis, buste, [0, 0, 0], null, false);
    const prof = [[.274, -.17], [.248, -.02], [.222, .16], [.212, .34], [.2, .46], [.15, .565], [.075, .625]], ch = M(new THREE.LatheGeometry(new THREE.SplineCurve(prof.map(p => new THREE.Vector2(...p))).getPoints(30), 48), haut, buste, [0, 0, 0], [1, 1, .84]); ch.castShadow = true;
    fil(Array.from({ length: 24 }, (_, i) => V(Math.cos(i / 24 * 6.2832) * .275, -.17, Math.sin(i / 24 * 6.2832) * .231)), .011, true); fil([V(.012, .47, .172), V(.012, .3, .184), V(.012, .1, .195), V(.012, -.03, .211), V(.012, -.165, .231)], .007);
    for (const y of [.36, .2, .04, -.1]) M(sph(.02, 12), mat('#fdfbf8'), buste, [-.022, y, .183 + (.36 - y) * .05 + Math.max(0, .1 - y) * .1], [1, 1, .55], false);
    for (const k of [-1, 1]) { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(k * .075, .15); s.lineTo(k * .16, .1); s.lineTo(k * .15, .02); s.lineTo(k * .105, .03); s.closePath(); const c = M(new THREE.ExtrudeGeometry(s, { depth: .012, bevelEnabled: true, bevelSize: .008, bevelThickness: .006, bevelSegments: 2 }), S0.poil(D.col || '#d8ebf8', { roughness: .6, clearcoat: .1 }), buste, [k * .004, .465, .178], null, false); c.rotation.set(-.42, k * .3, 0); }
    const q = M(new RoundedBoxGeometry(.1, .1, .014, 3, .006), S0.poil(D.col || '#d8ebf8', { roughness: .6 }), buste, [.112, .3, .162], null, false); q.rotation.y = .5; const ql = M(new RoundedBoxGeometry(.104, .012, .02, 2, .005), lis, q, [0, .048, 0], null, false); void ql;
  } else if (D.calme) { // open-necked shirt under a waistcoat
    const L = (p, m, sz) => M(new THREE.LatheGeometry(new THREE.SplineCurve(p.map(q => new THREE.Vector2(...q))).getPoints(26), 40), m, buste, [0, 0, 0], [1, 1, sz]);
    L([[.21, -.1], [.2, .05], [.205, .3], [.195, .46], [.14, .575], [.078, .63]], haut, .8); L([[.222, -.13], [.211, .05], [.216, .3], [.2, .43]], S0.poil('#a33d33', { roughness: .8, clearcoat: 0, side: THREE.DoubleSide }), .83);
    for (const k of [-1, 1]) { const c = M(new RoundedBoxGeometry(.1, .055, .02, 2, .009), haut, buste, [k * .055, .585, .105], null, false); c.rotation.set(-.6, k * .45, k * -.55); }
  } else M(new THREE.CapsuleGeometry(.155, .28, 8, 24), haut, buste, [0, .32, 0], [1.06, 1, .82]); M(new THREE.CylinderGeometry(.062, .075, .22, 16), peau, buste, [0, .66, 0]);
  if (D.bouffant) { const col = mat('#fdfbf8'); for (const k of [-1, 1]) { const c = M(sph(.1, 20), col, buste, [k * .075, .595, .075], [1.05, .22, .8]); c.rotation.set(.5, 0, k * -.3); } }
  if (!D.manches) M(sph(.14, 24), peau, buste, [0, .565, 0], [1.2, .42, .8]);
  const N = D.motif ? 128 : 48, R = D.motif ? 12 : 9, dp = new Float32Array((N + 1) * (R + 1) * 3), di = []; const ourlet = Array.from({ length: N + 1 }, (_, i) => { const a = (i % N) / N * 12, J0 = D.jupe || { long: .1, dents: 0 }; return (.5 + J0.dents * Math.abs((a % 2) - 1) + (J0.vague || .04) * Math.sin((i % N) / N * Math.PI * 2 * (J0.vague ? 8 : 3))) * J0.long; });
  for (let j = 0; j < R; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + N + 1; di.push(a, b, a + 1, b, b + 1, a + 1); }
  const jg = new THREE.BufferGeometry(); jg.setAttribute('position', new THREE.BufferAttribute(dp, 3)); jg.setIndex(di); { const uv = new Float32Array((N + 1) * (R + 1) * 2); for (let j = 0; j <= R; j++) for (let i = 0; i <= N; i++) { const o = (j * (N + 1) + i) * 2; uv[o] = i / N; uv[o + 1] = 1 - j / R * .62; } jg.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); }
  const jupe = M(jg, robe, buste, [0, .22, 0], null, false); jupe.frustumCulled = false; jupe.visible = !!D.jupe;
  const bord = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: INK, visible: !!S0.trait })); bord.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array((N + 1) * 3), 3)); bord.frustumCulled = false; jupe.add(bord);
  let evase = .55, ev2 = .55; const balance = new THREE.Vector2(), bv = new THREE.Vector2();
  function plisse(t, m) {
    if (!D.jupe) return;
    for (let j = 0; j <= R; j++) for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2, k = j / R, L = ourlet[i], r = .15 + (.1 + evase * D.jupe.ample) * Math.pow(k, .9) * Math.min(.62, L) * 1.25 + Math.sin(a * 8 + t * 2) * (D.motif ? .03 : .018) * k, y = -k * L * (1.12 - evase * .35); const o = (j * (N + 1) + i) * 3; dp[o] = Math.cos(a) * r + balance.x * k * k; dp[o + 1] = y + Math.sin(a * 3 + t * 2.4) * .015 * k * m; dp[o + 2] = Math.sin(a) * r * .92 + balance.y * k * k; }
    jg.attributes.position.needsUpdate = true; jg.computeVertexNormals(); const b = bord.geometry.attributes.position; for (let i = 0; i <= N; i++) { const o = (R * (N + 1) + i) * 3; b.setXYZ(i, dp[o] * 1.01, dp[o + 1], dp[o + 2] * 1.01); } b.needsUpdate = true;
  }
  if (D.manches && !D.bouffant) for (const y of [.46, .34, .22]) M(sph(.02, 10), noir, buste, [0, y, .135], null, false);
  // arms
  const bras = [-1, 1].map(k => { const e = J(buste, k * .185, .52, 0); if (D.bouffant) { M(sph(.135, 26), manche, e, [k * .015, -.05, 0], [1, .95, .95]); } else if (D.manches) { M(sph(D.pyjama ? .087 : .095, 18), manche, e, [0, -.01, 0]); M(new THREE.CylinderGeometry(.088, .105, .3, 20), manche, e, [0, -.15, 0]); } else M(sph(.072, 16), peau, e); M(cap(.05, .24), peau, e, [0, -.19, 0]); const c = J(e, 0, -.34, 0); M(cap(.046, .21), peau, c, [0, -.13, 0]); if (D.motif && !D.pyjama) M(sph(.05, 16), peau, c); if (D.calme && !D.pyjama) { M(sph(.103, 18), haut, c, [0, .01, 0]); M(new THREE.CylinderGeometry(.1, .075, .22, 20), haut, c, [0, -.1, 0]); } if (D.pyjama) { M(sph(.107, 20), manche, c, [0, .02, 0]); M(new THREE.CylinderGeometry(.103, .115, .2, 24), manche, c, [0, -.08, 0]); const l = M(new THREE.TorusGeometry(.112, .011, 8, 28), S0.poil(D.lis || '#35507f'), c, [0, -.18, 0], null, false); l.rotation.x = Math.PI / 2; } const main = M(sph(.062, 14), peau, c, [0, -.3, 0], [.85, 1.15, .7]); return { e, c, main }; });
  const style0 = D.cheveux;
  // head: small features, black eyes, a real nose
  M(sph(.52, 44), peau, tete, [0, .46, 0], [.96, 1.02, .95]);
  if (style0 !== 'lotus') for (const k of [-1, 1]) M(sph(.09, 14), peau, tete, [k * .5, .4, -.02], [.5, 1.1, .8]);
  if (D.nez === 'long') { const n = M(cap(.03, .1), peau, tete, [0, .385, .487], [1, 1, .9]); n.rotation.x = -.24; M(sph(.044, 14), peau, tete, [0, .33, .505], [1.05, .8, .85]); } else if (D.nez === 'petit') M(sph(.034, 16), peau, tete, [0, .365, .505], [1.05, .85, .8]); else M(sph(.052, 16), peau, tete, [0, .36, .512], [1.1, .9, .9]);
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 512; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  const face = new THREE.Mesh(new THREE.SphereGeometry(.526, 40, 30, Math.PI / 2 - 1.05, 2.1, Math.PI / 2 - .85, 1.75), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false })); face.position.y = .46; face.scale.set(.96, 1.02, .95); face.renderOrder = 2; tete.add(face);
  let dessin = '';
  function visage(yeux, bouche) {
    const id = yeux + bouche; if (id === dessin) return; dessin = id; const x = cv.getContext('2d'), N0 = '#151012'; x.clearRect(0, 0, 512, 512); x.lineCap = x.lineJoin = 'round';
    if (D.pyjama || D.calme) return visage2(x, yeux, bouche);
    for (const k of [-1, 1]) {
      const cx = 256 + k * (D.yeux === 'douce' ? 90 : 82), cy = 276, g0 = x.createRadialGradient(256 + k * 138, 338, 0, 256 + k * 138, 338, 46); if (D.yeux === 'douce') { g0.addColorStop(0, 'rgba(0,0,0,0)'); const g1 = x.createRadialGradient(256 + k * 158, 352, 0, 256 + k * 158, 352, 66); g1.addColorStop(0, 'rgba(255,184,200,.95)'); g1.addColorStop(.72, 'rgba(255,190,205,.88)'); g1.addColorStop(1, 'rgba(255,170,188,0)'); x.fillStyle = g1; x.beginPath(); x.ellipse(256 + k * 158, 352, 66, 55, 0, 0, 7); x.fill(); } g0.addColorStop(0, D.yeux === 'douce' ? 'rgba(0,0,0,0)' : `rgba(214,84,74,${D.joue})`); g0.addColorStop(1, 'rgba(214,84,74,0)'); x.fillStyle = g0; x.fillRect(0, 280, 512, 120);
      x.strokeStyle = x.fillStyle = N0; const P = (dx, dy) => [cx + k * dx, cy + dy], arc = (a, b, c) => { x.beginPath(); x.moveTo(...P(...a)); x.quadraticCurveTo(...P(...b), ...P(...c)); x.stroke(); }, o = (dx, dy, a, b) => { x.beginPath(); x.ellipse(...P(dx, dy), a, b, 0, 0, 7); x.fill(); };
      if (yeux === 'rit') { x.lineWidth = 8; arc([-26, 6], [0, -20], [26, 6]); }
      else if (yeux === 'dort') { x.lineWidth = 8; arc([-28, 0], [0, 20], [30, -2]); }
      else if (D.yeux === 'amande' || D.yeux === 'baisse') {
        const b = D.yeux === 'baisse' ? 7 : 0; x.save(); x.beginPath(); x.moveTo(...P(-38, 7)); x.quadraticCurveTo(...P(-2, -33 + b * 2), ...P(40, 1)); x.quadraticCurveTo(...P(4, 30), ...P(-38, 7)); x.fillStyle = '#fbf4ee'; x.fill(); x.clip(); x.fillStyle = N0; o(1, b ? 4 : 0, 20, 21); x.fillStyle = 'rgba(255,255,255,.8)'; o(-5, -5 + b, 3.6, 3.6); x.restore();
        x.strokeStyle = N0; x.lineWidth = 7.5; arc([-38, 7], [-2, -33 + b * 2], [43, 0]); x.lineWidth = 2; x.globalAlpha = .35; arc([-26, 14], [4, 27], [32, 8]); arc([-32, -11 + b], [0, -44 + b * 2], [38, -14 + b]); x.globalAlpha = 1;
      } else if (D.yeux === 'douce') { x.beginPath(); x.ellipse(...P(2, 2), 29, 39, 0, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.ellipse(cx - 9, cy - 13, 8.5, 10, 0, 0, 7); x.fill(); x.fillStyle = N0; x.lineWidth = 6; x.strokeStyle = N0; arc([20, -27], [31, -36], [40, -38]); arc([28, -12], [39, -18], [48, -18]); }
      else if (D.yeux === 'perle') { o(0, 0, 14, 18); x.fillStyle = 'rgba(255,255,255,.9)'; o(-4, -6, 4, 4.5); }
      else o(0, 2, 11, 13);
      x.globalAlpha = .75; x.strokeStyle = '#221a1c'; x.lineWidth = 7; const by = D.yeux === 'grain' ? -44 : D.yeux === 'douce' ? -66 : -52; arc([-28, by], [4, by - 9], [34, by + 6]); x.globalAlpha = 1;
    }
    x.strokeStyle = '#a5483f'; x.fillStyle = '#b9564b'; x.lineWidth = 6; x.beginPath();
    if (bouche === 'o') { x.ellipse(256, 384, 8, 9, 0, 0, 7); x.fill(); } else if (bouche === 'joie') { x.moveTo(232, 378); x.quadraticCurveTo(256, 408, 280, 378); x.quadraticCurveTo(256, 386, 232, 378); x.fill(); x.stroke(); }
    else if (D.nez === 'long') { x.moveTo(230, 377); x.quadraticCurveTo(246, 375, 256, 379); x.quadraticCurveTo(266, 375, 282, 377); x.quadraticCurveTo(256, 400, 230, 377); x.fill(); } else { x.moveTo(240, 380); x.quadraticCurveTo(256, 390, 272, 380); x.stroke(); }
    tx.needsUpdate = true;
  }
  // the quieter faces: matte ink eyes, blush rubbed in with a crayon
  function visage2(x, yeux, bouche) {
    const Y = D.yeux, N = '#17110f', GX = D.calme ? -9 : 9; let q = 11; const al = () => (q = q * 16807 % 2147483647) / 2147483647;
    for (const k of [-1, 1]) {
      const cx = 256 + k * 88, cy = 290, jx = 256 + k * 124, jy = 352, X = d => cx + k * d, arc = (a, b, c, w) => { x.lineWidth = w; x.beginPath(); x.moveTo(X(a[0]), cy + a[1]); x.quadraticCurveTo(X(b[0]), cy + b[1], X(c[0]), cy + c[1]); x.stroke(); }, o = (a, b, r, s) => { x.beginPath(); x.ellipse(X(a), cy + b, r, s, 0, 0, 7); x.fill(); };
      if (Y === 'paupiere') { x.save(); x.beginPath(); x.ellipse(jx, jy, 41, 33, 0, 0, 7); x.clip(); x.strokeStyle = '#f59cae'; for (let i = -14; i < 15; i++) { x.globalAlpha = .4 + al() * .45; x.lineWidth = 4 + al() * 3; x.beginPath(); x.moveTo(jx + i * 5.4 - 16, jy + 46); x.lineTo(jx + i * 5.4 + 16 + al() * 5, jy - 44); x.stroke(); } x.restore(); x.globalAlpha = 1; }
      else { const r = Y === 'feve' ? 40 : 52, g = x.createRadialGradient(jx, jy, 0, jx, jy, r); if (D.calme) x.globalAlpha = .35; g.addColorStop(0, 'rgba(246,150,168,.85)'); g.addColorStop(Y === 'feve' ? .8 : .35, 'rgba(247,160,176,.72)'); g.addColorStop(1, 'rgba(247,170,184,0)'); x.fillStyle = g; x.fillRect(jx - r, jy - r, r * 2, r * 2); x.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 260; i++) { x.globalAlpha = al() * .5; x.fillRect(jx - r + al() * r * 2, jy - r + al() * r * 2, 2.4, 2.4); } x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; }
      x.strokeStyle = x.fillStyle = N;
      if (yeux === 'rit') arc([-24, 6], [0, -18], [24, 6], 8); else if (yeux === 'dort') arc([-26, 0], [0, 16], [26, 0], 8);
      else if (Y === 'feve') o(0, 0, 21, 30);
      else if (Y === 'paupiere') { x.save(); x.beginPath(); x.moveTo(cx - 40, cy - 2); x.quadraticCurveTo(cx, cy - 32, cx + 40, cy - 2); x.lineTo(cx + 40, cy + 60); x.lineTo(cx - 40, cy + 60); x.clip(); o(0, 2, 27, 32); x.restore(); arc([-36, 0], [0, -34], [38, 2], 8); x.globalAlpha = .35; arc([-26, -23], [2, -44], [30, -21], 4); x.globalAlpha = 1; }
      else { x.save(); x.beginPath(); x.ellipse(cx, cy, 34, 30, 0, 0, 7); x.fillStyle = '#fffaf4'; x.fill(); x.clip(); x.fillStyle = N; x.beginPath(); x.arc(cx + GX, cy - 1, 22, 0, 7); x.fill(); if (D.iris) { x.fillStyle = D.iris; x.beginPath(); x.arc(cx + GX, cy - 1, 19, 0, 7); x.fill(); x.fillStyle = '#8fd07e'; x.beginPath(); x.arc(cx + GX, cy + 6, 11, 0, 7); x.fill(); x.fillStyle = N; x.beginPath(); x.arc(cx + GX, cy - 1, 9.5, 0, 7); x.fill(); } x.restore(); arc([-34, -4], [0, -54], [35, -4], 8); }
      x.globalAlpha = .8; if (Y === 'feve') arc([-14, -52], [4, -60], [24, -52], 6); else if (Y === 'paupiere') arc([-22, -54], [6, -64], [36, -50], 7); else arc([-22, -58], [6, -68], [34, -52], D.calme ? 13 : 7); x.globalAlpha = 1;
    }
    x.strokeStyle = '#a24b42'; x.fillStyle = '#b8574c'; x.lineWidth = 6; x.beginPath();
    if (bouche === 'o') { x.ellipse(256, 392, 7, 8, 0, 0, 7); x.fill(); } else if (bouche === 'joie') { x.moveTo(236, 386); x.quadraticCurveTo(256, 404, 276, 386); x.stroke(); } else { if (D.calme) { x.moveTo(232, 388); x.quadraticCurveTo(258, 402, 284, 382); } else { x.moveTo(243, 390); x.quadraticCurveTo(256, 394, 270, 388); } x.stroke(); }
    tx.needsUpdate = true;
  }
  if (D.lunettes) { for (const k of [-1, 1]) { const o = M(new THREE.TorusGeometry(.135, .013, 10, 36), noir, tete, [k * .172, .41, .5], null, false); o.rotation.y = k * .3; const b = M(new THREE.CylinderGeometry(.01, .01, .42, 6), noir, tete, [k * .41, .43, .27], null, false); b.rotation.set(Math.PI / 2, 0, k * -.0); b.rotation.z = k * .42; } M(new THREE.TorusGeometry(.045, .011, 8, 14, Math.PI), noir, tete, [0, .415, .535], null, false); }
  // hair: a cap that follows the skull, then locks that swing by themselves
  const style = D.cheveux, calotte = M(new THREE.SphereGeometry(.56, 48, 32, 0, Math.PI * 2, 0, style === 'lotus' ? 1.98 : 1.62), cheveux, tete, [0, .49, -.035], [.99, 1.03, 1]); calotte.rotation.x = style === 'chignon' ? -.56 : style === 'lotus' ? -.92 : -.7;
  // a shell joins the cap to the locks; the bob is all shell
  const coque = pts => { const o = M(new THREE.LatheGeometry(new THREE.SplineCurve(pts.map(p => new THREE.Vector2(...p))).getPoints(26), 48, 1.12, Math.PI * 2 - 2.24), S0.poil('#15131a', { side: THREE.DoubleSide }), tete, [0, 0, -.03]); return o; };
  const mobile = style === 'carre' ? coque([[.02, 1.075], [.32, 1.0], [.52, .78], [.592, .5], [.615, .24], [.6, .04], [.55, -.05]]) : style === 'longs' ? coque([[.02, 1.07], [.32, 1.0], [.51, .78], [.572, .5], [.57, .25], [.52, .02], [.45, -.12]]) : style === 'nattes' ? coque([[.02, 1.07], [.32, 1.0], [.51, .78], [.56, .5], [.53, .3], [.44, .16]]) : null;
  const pan = (x, y, z, sx, sy, sz, rz, ry = 0) => { const o = M(sph(.2, 22), cheveux, tete, [x, y, z], [sx, sy, sz]); o.rotation.set(-.5, ry, rz); };
  if (style === 'carre') M(new THREE.SphereGeometry(.578, 40, 16, Math.PI / 2 - 1.2, 2.4, .2, 1.02), S0.poil('#15131a', { side: THREE.DoubleSide }), tete, [0, .475, -.005], [.985, 1.03, .985]);
  else if (style === 'lotus') for (const k of [-1, 1]) pan(k * .27, .8, .2, 1.75, .95, .62, k * -.7, k * .5);
  else if (style === 'boucles') { // loose curls scattered over the skull
    let q = 9; const al = () => (q = q * 16807 % 2147483647) / 2147483647, P = [], b = new THREE.Object3D(), n = new THREE.Vector3(); for (let i = 0; i < 260; i++) { const y = 1 - 2 * (i + .5) / 260, r = Math.sqrt(1 - y * y), a = i * 2.39996; n.set(Math.cos(a) * r, y, Math.sin(a) * r); if (n.y < (n.z > .5 ? .5 + .12 * Math.abs(n.x) : n.z > .05 ? -.12 : -.5)) continue; P.push(n.clone()); }
    const an = new THREE.InstancedMesh(new THREE.TorusGeometry(.066, .036, 10, 18), cheveux, P.length), bo = new THREE.InstancedMesh(sph(.085, 14), cheveux2, P.length);
    P.forEach((p, i) => { const h = .56 + al() * .07 + Math.max(0, p.y) * .06; b.position.set(p.x * h, .48 + p.y * h, p.z * h - .02); b.rotation.set(al() * 6, al() * 6, 0); b.scale.setScalar(.85 + al() * .55); b.updateMatrix(); an.setMatrixAt(i, b.matrix); b.position.set(p.x * .55, .48 + p.y * .55, p.z * .55 - .02); b.scale.setScalar(.85); b.updateMatrix(); bo.setMatrixAt(i, b.matrix); });
    for (const m of [an, bo]) { m.castShadow = true; m.frustumCulled = false; tete.add(m); } }
  else if (style !== 'chignon') for (const k of [-1, 1]) pan(k * .25, .84, .285, 1.35, .62, .5, k * -.62, k * .3);
  if (style === 'chignon') { M(sph(.23, 28), cheveux, tete, [0, 1.12, -.2], [1, .9, 1]); M(new THREE.TorusGeometry(.17, .045, 10, 30), mat('#8d3b46'), tete, [0, .985, -.15], null, false).rotation.x = Math.PI / 2 - .3; }
  if (style === 'nattes') { for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; M(sph(.06, 12), mat('#f6e3a6'), tete, [.4 + Math.cos(a) * .07, .78 + Math.sin(a) * .07, .27], [1, 1, .5], false); } M(sph(.045, 10), mat('#d9a441'), tete, [.4, .78, .31], null, false); }
  if (style === 'lotus') { const q = D.cote ? [.44, .2, -.08] : [0, .12, -.48]; M(sph(.2, 26), cheveux, tete, q, D.cote ? [.72, 1.15, 1.05] : [1, .9, .9]); }
  const NS = style === 'lotus' ? 22 : 7, meches = [];
  // [angle, height, length, radius, points, braided]
  const plan = style === 'longs' ? Array.from({ length: 17 }, (_, i) => { const u = i / 16; return [1.04 + u * .92, .22, 1.35 + .3 * Math.sin(u * Math.PI) - .08 * (i % 2), .13, 11]; }) : style === 'carre' || style === 'boucles' ? [] : style === 'lotus' ? [D.cote ? [.06, .1, 1.3, .2, 13, 2] : [1.5, .03, 1.3, .2, 13, 2]] : style === 'nattes' ? [[1.02, .26, 1.15, .15, 17, 1], [1.98, .26, 1.15, .15, 17, 1]] : [[.95, .5, .42, .022, 6], [2.05, .5, .42, .022, 6], [1.45, .2, .28, .03, 5], [1.6, .2, .25, .03, 5]];
  for (const [i, [an, h, L, R0, NP, tresse]] of plan.entries()) {
    const a = an * Math.PI, geo = new THREE.BufferGeometry(), P = new Float32Array(NP * (NS + 1) * 3), Q = new Float32Array(P.length), I = []; geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(Q, 3));
    for (let a = 0; a < NP - 1; a++) for (let b = 0; b < NS; b++) { const u = a * (NS + 1) + b, v = u + NS + 1; I.push(u, u + 1, v, v, u + 1, v + 1); } geo.setIndex(I);
    const m = new THREE.Mesh(geo, i % 4 === 1 && !tresse ? cheveux2 : cheveux), t = new THREE.Mesh(geo, ink); m.frustumCulled = t.frustumCulled = false; m.castShadow = true; if (S0.trait) m.add(t); m.raycast = t.raycast = () => {}; monde.add(m);
    let noeud = null; const liens = []; if (tresse === 2) for (let q = 0; q <= 10; q += 2) { const o = new THREE.Mesh(new THREE.TorusGeometry(.066 * Z * T * 1.05, .024 * Z, 10, 24), D.pyjama ? S0.poil('#b8322c', { roughness: .5 }) : mat('#f7b9c8')); o.userData.i = q; o.raycast = () => {}; monde.add(o); liens.push(o); }
    const boules = []; if (tresse === 2) { m.visible = false; for (let q = 1; q < 12; q += 2) { const o = new THREE.Mesh(sph(1, 30), cheveux); o.castShadow = true; o.userData = { i: q, r: R0 * Z * T * (.98 - q * .018) }; o.raycast = () => {}; monde.add(o); boules.push(o); } }
    if (tresse === 1) { noeud = new THREE.Mesh(sph(.075 * Z, 14), mat('#d9a441')); noeud.raycast = () => {}; monde.add(noeud); }
    meches.push({ geo, P, Q, n: NP, tresse, noeud, liens, boules, court: L < .7, a: new THREE.Vector3(Math.cos(a) * (style === 'chignon' ? .5 : style === 'lotus' && D.cote ? .46 : .42), h, Math.sin(a) * (style === 'chignon' ? .4 : .42) - .06), seg: L * Z / (NP - 1), r: R0 * Z * T, p: Array.from({ length: NP }, () => new THREE.Vector3()), o: Array.from({ length: NP }, () => new THREE.Vector3()), neuf: true, ph: i });
  }
  const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), v3 = new THREE.Vector3(), tg = new THREE.Vector3(), n1 = new THREE.Vector3(), n2 = new THREE.Vector3(), centre = new THREE.Vector3(), dos = new THREE.Vector3(), inv = new THREE.Matrix4();
  function coiffe(d, t, sol, vent) {
    inv.copy(monde.matrixWorld).invert(); centre.set(0, .46, 0).applyMatrix4(tete.matrixWorld).applyMatrix4(inv); dos.set(0, .25, .02).applyMatrix4(buste.matrixWorld).applyMatrix4(inv);
    for (const m of meches) {
      v1.copy(m.a).applyMatrix4(tete.matrixWorld).applyMatrix4(inv); const p = m.p, o = m.o, NP = m.n;
      if (m.neuf || v1.distanceTo(p[0]) > 2) { for (let i = 0; i < NP; i++) { p[i].copy(v1); p[i].y -= i * m.seg; o[i].copy(p[i]); } m.neuf = false; }
      p[0].copy(v1); v3.copy(v1).sub(centre).setY(0).normalize();
      for (let i = 1; i < NP; i++) { v2.copy(p[i]).sub(o[i]).multiplyScalar(.93); if (v2.length() > .12) v2.setLength(.12); o[i].copy(p[i]); p[i].add(v2); p[i].y -= 13 * d * d + (p[i].y > centre.y + .1 && etat.rx > -.6 ? .012 : 0); p[i].x += Math.sin(t * 1.7 + m.ph + i * .5) * .00055 * vent; p[i].z += Math.cos(t * 1.3 + m.ph * 1.7 + i * .4) * .00055 * vent; if (i < 3) p[i].addScaledVector(v3, .0007); }
      for (let k = 0; k < 4; k++) for (let i = 1; i < NP; i++) {
        v2.copy(p[i]).sub(p[i - 1]); const l = v2.length() || 1e-5, e = (l - m.seg) / l; if (i > 1) { p[i - 1].addScaledVector(v2, e * .4); p[i].addScaledVector(v2, -e * .6); } else p[i].addScaledVector(v2, -e);
        for (const [c, r] of [[centre, .53 * Z * T], [dos, .2 * Z]]) { v2.copy(p[i]).sub(c); const q = v2.length(); if (q < r) p[i].copy(c).addScaledVector(v2, r / (q || 1)); } if (p[i].y < sol) p[i].y = sol;
      }
      for (let i = 0; i < NP; i++) {
        tg.copy(p[Math.min(NP - 1, i + 1)]).sub(p[Math.max(0, i - 1)]).normalize(); n1.set(0, 0, 1).cross(tg); if (n1.lengthSq() < .01) n1.set(1, 0, 0); n1.normalize(); n2.copy(tg).cross(n1); const u = i / (NP - 1), r = m.r * (i === NP - 1 ? (m.tresse === 2 ? .3 : .05) : m.tresse === 2 ? .32 + .74 * Math.pow(Math.abs(Math.sin(i / 8 * Math.PI)), .5) : m.tresse ? .62 + .42 * Math.abs(Math.sin(i * 1.05)) : m.court ? 1 - .35 * u : (1 - Math.pow(u, 3.2)) * (.95 + .12 * Math.sin(u * 3)));
        for (let b = 0; b <= NS; b++) { const a = b / NS * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), k = (i * (NS + 1) + b) * 3; m.Q[k] = n1.x * c + n2.x * s; m.Q[k + 1] = n1.y * c + n2.y * s; m.Q[k + 2] = n1.z * c + n2.z * s; m.P[k] = p[i].x + m.Q[k] * r; m.P[k + 1] = p[i].y + m.Q[k + 1] * r; m.P[k + 2] = p[i].z + m.Q[k + 2] * r; }
      }
      for (const o of m.boules) { const q = o.userData.i; o.position.copy(p[q]); tg.copy(p[q + 1]).sub(p[q - 1]); const l = tg.length(); tg.normalize(); o.quaternion.setFromUnitVectors(n1.set(0, 1, 0), tg); o.scale.set(o.userData.r, l * .56, o.userData.r); }
      for (const o of m.liens) { const q = o.userData.i; o.position.copy(p[q]); tg.copy(p[Math.min(NP - 1, q + 1)]).sub(p[Math.max(0, q - 1)]).normalize(); o.quaternion.setFromUnitVectors(n1.set(0, 0, 1), tg); }
      m.noeud?.position.copy(p[NP - 2]);
      m.geo.attributes.position.needsUpdate = m.geo.attributes.normal.needsUpdate = true;
    }
  }
  // wings
  const aile = (w, h) => { const s = new THREE.Shape(); s.moveTo(0, 0); s.bezierCurveTo(w * .25, h * .75, w * .8, h * 1.15, w, h * .8); s.bezierCurveTo(w * 1.15, h * .45, w * .65, -h * .05, 0, 0); return s; };
  const mA = mat(K.aile, { transparent: true, opacity: .8, side: THREE.DoubleSide, emissive: K.aile, emissiveIntensity: .15, depthWrite: false }), mT = new THREE.LineBasicMaterial({ color: K.fil });
  const ailes = [-1, 1].map(k => { const w = J(buste, k * .07, .42, -.2); for (const [a, b, rz] of [[.95, .95, .15], [.62, -.55, -.1]]) { const s = aile(a, b), o = new THREE.Mesh(new THREE.ShapeGeometry(s, 20), mA), pts = s.getPoints(20).map(p => new THREE.Vector3(p.x, p.y, 0)); o.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mT)); for (const q of [.35, .62]) o.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(a * q, b * (.95 - q * .3) * .7, 0), new THREE.Vector3(a * .85, b * q, 0)]), mT)); o.scale.x = k; o.rotation.z = rz * k; w.add(o); } w.scale.setScalar(.92 * (D.ailes || .001)); w.visible = !!D.ailes; return w; });
  // props
  const crayon = M(new THREE.CylinderGeometry(.022, .022, .36, 8), mat(K.corail), bras[1].main, [0, 0, .06], null, false); crayon.rotation.x = .9; crayon.visible = false;
  // archtop jazz guitar: sunburst, f-holes, a soft cutaway. The arms reach for the strings by themselves
  let guitare = null; const visee = [new THREE.Vector3(), new THREE.Vector3()];
  if (D.calme) {
    guitare = J(buste, .05, .2, .285); guitare.rotation.set(-.12, .12, .36); guitare.scale.setScalar(1.22);
    const V2 = (...p) => new THREE.Vector2(...p), s = new THREE.Shape(new THREE.SplineCurve([[-.3, 0], [-.272, .115], [-.17, .185], [-.05, .16], [.03, .122], [.12, .142], [.195, .12], [.235, .05], [.232, -.02], [.185, -.05], [.2, -.115], [.15, -.145], [.09, -.138], [.03, -.122], [-.05, -.16], [-.17, -.185], [-.272, -.115], [-.3, 0]].map(p => V2(...p))).getPoints(90));
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 720; const x = cv.getContext('2d'), X = u => (u + .32) / .58 * 1024, Y = v => (.2 - v) / .4 * 720, g0 = x.createRadialGradient(X(-.09), Y(0), 60, X(-.05), Y(0), 520); for (const [k, c] of [[0, '#f6b44a'], [.38, '#e58a2c'], [.68, '#a83c1c'], [.9, '#3a130d'], [1, '#1d0a08']]) g0.addColorStop(k, c); x.fillStyle = g0; x.fillRect(0, 0, 1024, 720); x.lineCap = 'round'; x.strokeStyle = '#1c0d0a';
    for (const k of [-1, 1]) { x.lineWidth = 15; x.beginPath(); x.moveTo(X(-.01), Y(k * .075)); x.bezierCurveTo(X(-.03), Y(k * .055), X(-.1), Y(k * .15), X(-.15), Y(k * .115)); x.stroke(); for (const [a, b] of [[-.01, .083], [-.15, .106]]) { x.beginPath(); x.arc(X(a), Y(k * b), 15, 0, 7); x.fillStyle = '#1c0d0a'; x.fill(); } }
    x.fillStyle = '#20100d'; x.beginPath(); x.moveTo(X(.17), Y(-.035)); x.lineTo(X(-.03), Y(-.035)); x.lineTo(X(.02), Y(-.088)); x.lineTo(X(.14), Y(-.08)); x.fill(); x.fillRect(X(-.085), Y(.055), 18, Y(-.055) - Y(.055)); x.fillStyle = '#e7c56b'; x.beginPath(); x.moveTo(X(-.29), Y(.022)); x.lineTo(X(-.19), Y(.038)); x.lineTo(X(-.19), Y(-.038)); x.lineTo(X(-.29), Y(-.022)); x.fill(); x.fillRect(X(.1), Y(.034), 40, Y(-.034) - Y(.034));
    x.strokeStyle = '#fbeec8'; x.lineWidth = 3; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(X(-.19), Y(-.025 + i * .01)); x.lineTo(X(.25), Y(-.02 + i * .008)); x.stroke(); }
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const fg = new THREE.ShapeGeometry(s, 40), u = fg.attributes.uv, p = fg.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, (p.getX(i) + .32) / .58, 1 - (.2 - p.getY(i)) / .4);
    M(new THREE.ExtrudeGeometry(s, { depth: .085, bevelEnabled: true, bevelSize: .008, bevelThickness: .008, bevelSegments: 3 }), S0.poil('#4a1c12', { roughness: .25, clearcoat: 1 }), guitare, [0, 0, -.05]); M(fg, S0.poil('#ffffff', { map: t, roughness: .3, clearcoat: 1, clearcoatRoughness: .1 }), guitare, [0, 0, .0455], null, false);
    M(new RoundedBoxGeometry(.52, .052, .032, 2, .01), S0.poil('#3b1810'), guitare, [.44, 0, .035]); M(new THREE.BoxGeometry(.56, .046, .008), S0.poil('#17100f'), guitare, [.41, 0, .055], null, false); for (let i = 0; i < 6; i++) M(new THREE.BoxGeometry(.53, .0022, .003), S0.poil('#f4e6bd'), guitare, [.43, -.018 + i * .0072, .061], null, false);
    for (const q of [.3, .38, .46, .54, .61]) M(new THREE.BoxGeometry(.012, .026, .003), S0.poil('#fbf6ea'), guitare, [q, 0, .0595], null, false);
    const te = M(new RoundedBoxGeometry(.15, .085, .026, 2, .012), S0.poil('#17100f', { clearcoat: 1 }), guitare, [.765, 0, .025]); te.rotation.y = .16; for (const k of [-1, 1]) for (const q of [-.045, 0, .045]) M(sph(.013, 10), mat(K.jaune), te, [q, k * .055, 0], null, false);
  }
  const qa = new THREE.Quaternion(), ik = (b, k, but) => { // two-bone reach, in torso space
    const a = .34, c = .3, d = v1.copy(but).sub(b.e.position), l = Math.min(.635, Math.max(.12, d.length())); d.normalize(); const q = (a * a - c * c + l * l) / (2 * l), h = Math.sqrt(Math.max(0, a * a - q * q)); v2.set(k < 0 ? -1 : .75, k < 0 ? -.35 : -1, k < 0 ? -.15 : .1); v2.addScaledVector(d, -v2.dot(d)).normalize(); v3.copy(d).multiplyScalar(q).addScaledVector(v2, h); tg.copy(d).multiplyScalar(l).sub(v3).normalize(); v3.normalize(); n1.set(0, -1, 0); b.e.quaternion.setFromUnitVectors(n1, v3); qa.setFromUnitVectors(n1, tg); b.c.quaternion.copy(b.e.quaternion).invert().multiply(qa); };
  const halteres = bras.map(b => { const h = new THREE.Group(); const c = M(new THREE.CylinderGeometry(.03, .03, .42, 10), mat(INK), h, [0, 0, 0], null, false); c.rotation.z = Math.PI / 2; for (const x of [-.2, .2]) { const d = M(new THREE.CylinderGeometry(.12, .12, .09, 20), mat(K.corail), h, [x, 0, 0]); d.rotation.z = Math.PI / 2; } h.visible = false; b.main.add(h); return h; });

  // ---- poses. Each returns joint angles; the body eases from one to the next
  const cles = ['y', 'rx', 'rz', 'bx', 'by', 'bz', 'tx', 'ty', 'tz', 'jgx', 'jgz', 'ngx', 'jdx', 'jdz', 'ndx', 'agx', 'agz', 'cgx', 'adx', 'adz', 'cdx', 'cgz', 'cdz', 'ev'], etat = Object.fromEntries(cles.map(k => [k, 0])); etat.y = .92;
  const S = Math.sin, A = Math.abs;
  const poses = {
    repos: t => ({ y: .92 + S(t * 2) * .012, bz: S(t * .9) * .03, tz: S(t * .7) * .07, ty: S(t * .43) * .35, agz: -.22 - S(t * 2) * .03, adz: .22 + S(t * 2) * .03, agx: S(t * .9) * .08, adx: -S(t * .9) * .08, cgx: -.25, cdx: -.25 }),
    marche: t => { const p = t * 8.5, s = S(p); return { y: .92 + A(Math.cos(p)) * .05, bx: .08, by: s * .1, tz: s * .04, jgx: s * .62, jdx: -s * .62, ngx: Math.max(0, S(p - 1.9)) * .9, ndx: Math.max(0, S(p + 1.24)) * .9, agx: -s * .6, adx: s * .6, agz: -.18, adz: .18, cgx: -.45, cdx: -.45 }; },
    guitare: t => ({ y: .5, bx: .1 + S(t * 1.65) * .02, bz: S(t * .82) * .03, jgx: -1.45, jdx: -1.5, jgz: -.2, jdz: .16, ngx: 1.42, ndx: 1.35 + Math.max(0, S(t * 6.6)) * .12, tx: .16 + S(t * 1.65) * .05, ty: -.3 + S(t * .4) * .16, tz: S(t * .82) * .09 }),
    ecoute: t => ({ y: .5, bx: .2 + S(t * 1.65) * .03, bz: S(t * .82) * .06, jgx: -1.42, jdx: -1.42, jgz: -.06, jdz: .06, ngx: 1.4, ndx: 1.4 - Math.max(0, S(t * 3.3)) * .14, agx: -.75, adx: -.75, agz: .16, adz: -.16, cgx: -.6, cdx: -.6, ty: -.5 + S(t * .4) * .2, tz: S(t * .82) * .12, tx: -.02 }),
    couche1: t => ({ y: .34, rx: -1.5, tx: .12, tz: .3 + S(t * .5) * .03, agz: -.5, adz: .3, agx: -.1, adx: -.3, cgx: -.2, cdx: -.25, bx: S(t * 1.4) * .025, ev: -.35 }),
    couche2: t => ({ y: .34, rx: -1.5, tx: .12, tz: -.3 + S(t * .5 + 1) * .03, agz: -.18, adz: .5, agx: -.1, adx: -.1, cgx: -.2, cdx: -.2, bx: S(t * 1.3 + 1) * .025, ev: -.35 }),
    bisou: t => ({ y: .94, bx: .3 + S(t * 2) * .02, tx: -.12, tz: .16, agx: -.7, adx: -.7, cgx: -.9, cdx: -.9, agz: .1, adz: -.1, ev: -.35 }),
    telephone: t => ({ y: .92, tz: .16 + S(t * 1.4) * .05, ty: -.15, adx: -.5, adz: .55, cdx: -2.3, cdz: -.55, agx: -.3, agz: -.25, cgx: -.9, bz: S(t * .9) * .05 }),
    travail: t => { const reve = S(t * .28) > .82; return { y: 1.0, bx: .16, jgx: -1.5, jdx: -1.5, ngx: 1.45, ndx: 1.45, agx: -.95, adx: -.95 + S(t * 9) * .05, agz: .22, adz: -.12 + S(t * 2.3) * .16, cgx: -.75, cdx: -.72 + S(t * 11) * .07, tx: reve ? -.2 : .24 + S(t * 1.1) * .03, ty: reve ? .35 : S(t * 2.3) * .08, tz: reve ? .2 : -.06, ev: -.12 }; },
    danse: t => { const s = S(t * 4.6), c = Math.cos(t * 4.6); return { y: .93 + A(s) * .16, bz: s * .2, by: c * .3, tz: -s * .22, agz: -1.7 - s * .75, adz: 1.7 - s * .75, cgz: -.5, cdz: .5, cgx: -.2, cdx: -.2, jgz: -.12 - Math.max(0, s) * .5, jdz: .12 + Math.max(0, -s) * .5, ngx: Math.max(0, -s) * .7, ndx: Math.max(0, s) * .7, ev: .32 }; },
    planche: t => ({ y: .5 + S(t * 3) * .012, rx: 1.4, tx: -.62, ty: 1.0 + S(t * .8) * .12, agx: -1.42, adx: -1.42, cgx: -1.45, cdx: -1.45, agz: -.06, adz: .06, jgx: .06, jdx: .06, jgz: -.05, jdz: .05, bx: S(t * 13) * .008, ev: -.3 }),
    yoga: t => { const k = (S(t * .9) + 1) / 2; return { y: .92, bz: S(t * .45) * .5, tz: -S(t * .45) * .2, agz: -2.75 + k * .3, adz: 2.75 - k * .3, cgz: -.2, cdz: .2, jgz: -.32, jdz: .32, ev: .15 }; },
    force: t => { const k = (S(t * 2.6) + 1) / 2; return { y: .92 - k * .02, bx: -.04, agz: -.3 - k * 1.1, adz: .3 + k * 1.1, cgz: -1.9 * k, cdz: 1.9 * k, cgx: -.5, cdx: -.5, tx: -.08 * k, jgz: -.14, jdz: .14 }; },
    dort: t => ({ y: .34, rx: -1.5, tx: .12, tz: .18 + S(t * .5) * .04, agz: -.35, adz: .35, agx: -.35, adx: -.35, cgx: -1.6, cdx: -1.6, jgz: -.04, jdz: .04, bx: S(t * 1.4) * .025, ev: -.35 }),
    donne: t => ({ y: .92, bx: .16, tx: .1, adx: -2.3 - S(t * 5) * .16, adz: .1, cdx: -.35, agx: -.4, agz: -.35, cgx: -.9, tz: .12 }),
    parle: t => ({ y: .72, bx: .42, jgx: -.7, jdx: -.7, ngx: 1.2, ndx: 1.2, agx: -1.5, adx: -1.5, cgx: -1.1, cdx: -1.1, agz: .35, adz: -.35, tx: -.1, tz: S(t * 2) * .12 }),
    vole: t => ({ y: 1 + S(t * 3) * .07, bx: .2, tx: -.35, jgx: .35 + S(t * 3) * .1, jdx: .55 - S(t * 3) * .1, ngx: .6, ndx: .4, agx: -2.4 + S(t * 3.4) * .2, adx: -1.5, agz: -.2, adz: .5, cdx: -.4, ev: .3 }),
    salut: t => ({ y: .92 + A(S(t * 5)) * .07, tz: S(t * 5) * .1, adx: -.5, adz: 2.05, cdz: .5 + S(t * 11) * .5, agz: -.3, cgx: -.4, ev: .1 }),
    regarde: t => ({ y: .92, tx: -.3, tz: S(t) * .12, agx: -.35, adx: -.9, cgx: -1.3, cdx: -1.9, agz: .3, adz: -.25 })
  };
  let mainG = .5, pose = 'repos', depuis = 0, temps = 0, cligne = 2; const avant = new THREE.Vector3(), vit = new THREE.Vector3();
  g.userData = {
    monde, Z, tete, guitare: () => guitare,
    fait(p) { if (p === pose) return; pose = p; depuis = temps; crayon.visible = p === 'travail'; for (const h of halteres) h.visible = p === 'force'; if (guitare) guitare.visible = p === 'guitare'; },
    pas(d, m, sol) { // sol: floor height for the hair, in room space
      temps += d; const cible = poses[pose](m ? temps : 1.2), k = 1 - Math.exp(-(pose === 'marche' ? 14 : 8) * d); for (const q of cles) etat[q] = lerp(etat[q], cible[q] ?? 0, k); const e = etat;
      bassin.position.y = e.y; bassin.rotation.set(e.rx, 0, e.rz); buste.rotation.set(e.bx, e.by, e.bz); tete.rotation.set(e.tx - .2, e.ty, e.tz);
      jambes[0].h.rotation.set(e.jgx, 0, e.jgz); jambes[1].h.rotation.set(e.jdx, 0, e.jdz); jambes[0].n.rotation.x = e.ngx; jambes[1].n.rotation.x = e.ndx;
      bras[0].e.rotation.set(e.agx, 0, e.agz); bras[1].e.rotation.set(e.adx, 0, e.adz); bras[0].c.rotation.set(e.cgx, 0, e.cgz); bras[1].c.rotation.set(e.cdx, 0, e.cdz);
      if (pose === 'guitare') { const ac = [.5, .4, .56, .33][Math.floor(temps / 1.9) % 4]; mainG = lerp(mainG, ac, 1 - Math.exp(-7 * d)); guitare.updateMatrix(); ik(bras[0], -1, visee[0].set(-.02, .02 + S(temps * 6.6) * .045, .115).applyMatrix4(guitare.matrix)); ik(bras[1], 1, visee[1].set(mainG, -.045, .055).applyMatrix4(guitare.matrix)); }
      const vif = pose === 'vole' ? 26 : pose === 'marche' || pose === 'danse' ? 11 : 3.2, amp = pose === 'dort' ? .05 : pose === 'vole' ? .5 : .26; ailes.forEach((w, i) => w.rotation.y = (i ? -1 : 1) * -(.5 + S(temps * vif) * amp * m) + 0);
      vit.copy(g.position).sub(avant); avant.copy(g.position); const c = Math.cos(g.rotation.y), s = S(g.rotation.y), dx = d ? -(vit.x * c - vit.z * s) / d * .06 : 0, dz = d ? -(vit.x * s + vit.z * c) / d * .06 : 0;
      bv.x += ((dx - e.bz * .35) - balance.x) * 60 * d; bv.y += ((dz - e.bx * .3) - balance.y) * 60 * d; bv.multiplyScalar(Math.exp(-6 * d)); balance.addScaledVector(bv, d * 2.2).clampLength(0, .28);
      ev2 = lerp(ev2, .42 + e.ev, 1 - Math.exp(-6 * d)); evase = ev2; plisse(temps, m);
      cligne -= d; const ferme = cligne < 0 && cligne > -.13; if (cligne < -.13) cligne = 1.8 + Math.random() * 3.2;
      visage(pose === 'bisou' || pose === 'dort' || pose.startsWith('couche') ? 'dort' : pose === 'danse' ? 'rit' : ferme ? 'dort' : 'ouvert', pose === 'danse' || pose === 'salut' || pose === 'donne' ? 'joie' : pose === 'planche' || pose === 'force' || pose === 'parle' ? 'o' : 'sourit');
      if (mobile) mobile.rotation.set(-balance.y * .25 + Math.sin(temps * 1.7) * .008 * m, 0, balance.x * .25);
      g.updateWorldMatrix(true, true); const n = Math.max(1, Math.round(d / .0084)); for (let i = 0; i < n; i++) coiffe(Math.min(.0167, d / n || .008), temps, sol, m);
    }
  };
  visage('ouvert', 'sourit'); return g;
}
