// The look: every object shares one pearl material and one palette, so that the room reads as one world.
import * as THREE from 'three';

export const LOOKS = {
  nacre: { nom: '月光珍珠', genre: 'nacre', trait: 0,
    c: { mur1: '#f5e8d6', mur2: '#eee4d3', sol: '#deba98', lame: '#c49d7a', bord: '#80604c', tapis: '#fbf3e4', gym: '#b9cdbd', bois: '#8b6148', brun: '#4a332b', lait: '#fbf5ea', vert: '#7f9f8b', clair: '#c3d2c3', jaune: '#e6be73', corail: '#c9533d', rose: '#efc3b5', caramel: '#8a5440', figue: '#6b3f78', nuage: '#f4eef6', cochon: '#f5bccb', groin: '#fbdde4', peau: '#fde4de', cheveux: '#86c4bd', meche: '#aedcd2', robe: '#ffffff', aile: '#eae6fb', fil: '#cdb9a6', ciel: '#cfe0f5' } }
};

export function makeStyle(name, env) {
  const L = LOOKS[name] || LOOKS.nacre, garde = ['side', 'transparent', 'opacity', 'emissive', 'emissiveIntensity', 'depthWrite'], cache = {}, tous = [];
  const neuf = (color, o) => { const m = brut(color, o); tous.push([m, m.envMapIntensity]); return m; };
  const brut = (color, o = {}) => {
    const p = { color }; for (const k of garde) if (k in o) p[k] = o[k];
    return new THREE.MeshPhysicalMaterial({ ...p, roughness: .36, clearcoat: .6, clearcoatRoughness: .25, iridescence: 1, iridescenceIOR: 1.6, iridescenceThicknessRange: [180, 420], sheen: .6, sheenColor: new THREE.Color('#ffd9ea'), envMap: env, envMapIntensity: .45 });
  };
  const ink = new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { c: { value: new THREE.Color(L.c.brun) }, w: { value: L.trait } },
    vertexShader: 'uniform float w;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normalize(normal)*w,1.);}',
    fragmentShader: 'uniform vec3 c;void main(){gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}' });
  return { name, ...L, ink, neuf, reflets(k) { for (const [m, v] of tous) if (m.envMap) m.envMapIntensity = v * k; }, mat: c => cache[c] ??= neuf(c),
    // hair stays truly black: a silky sheen without the pearl colours
    poil(color, o) { const m = new THREE.MeshPhysicalMaterial({ color, roughness: .42, clearcoat: .35, clearcoatRoughness: .4, envMap: env, envMapIntensity: .35, ...o }); tous.push([m, .35]); return m; } };
}
