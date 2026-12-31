// The mouth's materials, as the CruDoc app draws them (dental3d/src/engine/materials.js and toothMaterial.js).
import * as THREE from 'three'

// Two small tiling pictures drawn once: the orange-peel dimples of firm gum (8 mm tile),
// and the fine vessels + uneven colour of the loose lining (32 mm tile).
let gumMaps = null;
function drawGumMaps() {
  if (gumMaps) return gumMaps;
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const make = (px, bg) => {
    const c = document.createElement('canvas'); c.width = c.height = px;
    const x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, px, px);
    return [c, x];
  };
  const tiled = (px, fn) => { for (const ox of [-px, 0, px]) for (const oy of [-px, 0, px]) fn(ox, oy); };
  const [dc, dx] = make(256, '#FFF');
  for (let i = 0; i < 150; i++) {
    const px = rnd() * 256, py = rnd() * 256, r = 7 + rnd() * 10, k = 0.35 + rnd() * 0.55;
    tiled(256, (ox, oy) => {
      const g = dx.createRadialGradient(px + ox, py + oy, 0, px + ox, py + oy, r);
      g.addColorStop(0, `rgba(0,0,0,${k})`); g.addColorStop(0.5, `rgba(0,0,0,${k * 0.55})`); g.addColorStop(1, 'rgba(0,0,0,0)');
      dx.fillStyle = g; dx.fillRect(px + ox - r, py + oy - r, 2 * r, 2 * r);
    });
  }
  // red = vessels, green = uneven tone
  const [vc, vx] = make(512, 'rgb(0,128,0)');
  vx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 26; i++) {
    const px = rnd() * 512, py = rnd() * 512, r = 40 + rnd() * 70, k = 0.10 + rnd() * 0.16;
    vx.globalCompositeOperation = i % 2 ? 'lighter' : 'multiply';
    tiled(512, (ox, oy) => {
      const g = vx.createRadialGradient(px + ox, py + oy, 0, px + ox, py + oy, r);
      const c = i % 2 ? '0,255,0' : '255,0,255';
      g.addColorStop(0, `rgba(${c},${k})`); g.addColorStop(1, `rgba(${c},0)`);
      vx.fillStyle = g; vx.fillRect(px + ox - r, py + oy - r, 2 * r, 2 * r);
    });
  }
  vx.globalCompositeOperation = 'lighter'; vx.lineCap = 'round';
  const vessel = (x, y, a, w, len, k) => {
    const pts = [[x, y]];
    for (let s = 0; s < len; s++) {
      a += (rnd() - 0.5) * 0.55; x += Math.cos(a) * 7; y += Math.sin(a) * 7; pts.push([x, y]);
      if (w > 0.9 && rnd() < 0.13) vessel(x, y, a + (rnd() < 0.5 ? -1 : 1) * (0.5 + rnd() * 0.5), w * 0.62, Math.round(len * 0.5), k * 0.8);
    }
    tiled(512, (ox, oy) => {
      vx.strokeStyle = `rgba(255,0,0,${k})`; vx.lineWidth = w; vx.beginPath();
      pts.forEach(([qx, qy], n) => (n ? vx.lineTo(qx + ox, qy + oy) : vx.moveTo(qx + ox, qy + oy))); vx.stroke();
    });
  };
  for (let i = 0; i < 15; i++) vessel(rnd() * 512, rnd() * 512, Math.PI / 2 + (rnd() - 0.5) * 1.3, 1.5 + rnd() * 1.6, 26 + rnd() * 26, 0.35 + rnd() * 0.3);
  // softened once, at the end: a blur on every stroke repaints the whole picture thousands of times
  const [sc, sx] = make(512, 'rgb(0,128,0)');
  sx.filter = 'blur(0.7px)'; sx.drawImage(vc, 0, 0);
  const tex = (c) => {
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
    t.colorSpace = THREE.NoColorSpace; return t;
  };
  gumMaps = { dimple: tex(dc), vessel: tex(sc) };
  return gumMaps;
}

// Solid gum. The vertex colour carries (root bulge, redness, palate, fade) and `gumD` the distance
// from the gum edge; the colours, dimples and vessels are worked out per pixel from those.
// Vertex alpha dissolves the far edge (transparent, depth-written, so no sorting artefacts).
export function createGumMaterial() {
  const maps = drawGumMaps();
  const m = new THREE.MeshPhysicalMaterial({
    color: '#FFFFFF', vertexColors: true, roughness: 0.45, metalness: 0,
    clearcoat: 0.45, clearcoatRoughness: 0.34, sheen: 0.25, sheenRoughness: 0.5, sheenColor: new THREE.Color('#FFB9AE'),
    transparent: true, depthWrite: true, side: THREE.FrontSide,
  });
  m.userData.solid = { value: 0 }; // 1: lips and cheeks cover its far edge, so it need not dissolve
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uSolid = m.userData.solid;
    shader.uniforms.uDimple = { value: maps.dimple };
    shader.uniforms.uVessel = { value: maps.vessel };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float gumD; varying float vD; varying vec2 vMm; varying vec2 vFlat;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvD = gumD; vMm = uv; vFlat = position.xz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
uniform float uSolid; uniform sampler2D uDimple; uniform sampler2D uVessel;
varying float vD; varying vec2 vMm; varying vec2 vFlat;
float gLoose; float gFirm;
// walls carry their own unrolled map; the roof of the mouth is mapped from below, so no seam shows where they meet
vec4 gumTex(sampler2D t, float mm, float turn, float roof) {
  vec2 a = turn > 0.5 ? vMm.yx : vMm, b = turn > 0.5 ? vFlat.yx : vFlat;
  return mix(texture2D(t, a / mm + turn * 0.37), texture2D(t, b / mm + turn * 0.37), smoothstep(0.0, 0.95, roof));
}
vec3 srgb(float r, float g, float b) { return pow(vec3(r, g, b) / 255.0, vec3(2.2)); }`)
      .replace('#include <color_fragment>', `
      vec4 vs = gumTex(uVessel, 32.0, 0.0, vColor.b);
      vec4 vs2 = gumTex(uVessel, 19.0, 1.0, vColor.b);
      float tone = (vs.g + vs2.g) - 1.0;
      float palate = vColor.b, red = clamp(vColor.g, 0.0, 1.0);
      // firm pale gum near the teeth, loose dark lining beyond a wavy line
      gLoose = smoothstep(4.6, 8.6, vD + tone * 2.4) * (1.0 - palate);
      gFirm = (1.0 - gLoose) * smoothstep(0.7, 2.0, vD);
      vec3 gumC = srgb(220.0, 154.0, 148.0);
      gumC = mix(gumC, srgb(207.0, 130.0, 129.0), (1.0 - smoothstep(0.0, 1.5, vD)) * 0.75);
      gumC = mix(gumC, srgb(235.0, 172.0, 160.0), vColor.r * 0.4 * (1.0 - gLoose));
      gumC = mix(gumC, srgb(214.0, 152.0, 147.0), palate * 0.8);
      gumC = mix(gumC, srgb(191.0, 110.0, 109.0), gLoose);
      gumC = mix(gumC, srgb(168.0, 82.0, 86.0), smoothstep(8.0, 16.0, vD) * gLoose * 0.75);
      gumC *= 1.0 + tone * 0.55;
      float vein = max(vs.r, vs2.r * 0.55);
      gumC = mix(gumC, srgb(142.0, 34.0, 46.0), vein * (0.06 * gFirm + 0.36 * gLoose));
      gumC = mix(gumC, srgb(186.0, 34.0, 44.0), red * 0.72);
      gumC *= mix(1.0, 0.3, smoothstep(0.0, 0.75, -vD)); // the shaded groove against the tooth
      diffuseColor.rgb = gumC;
      diffuseColor.a *= mix(vColor.a, 1.0, uSolid * vColor.b) * (1.0 - uSolid * (1.0 - vColor.b) * smoothstep(9.0, 12.5, vD));
      if (diffuseColor.a < 0.01) discard;`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
      roughnessFactor = mix(0.5, 0.3, gLoose);`)
      .replace('#include <normal_fragment_maps>', `
      {
        // dimples on the firm gum; swollen gum loses them, as it does in life
        vec2 q = (vColor.b > 0.5 ? vFlat : vMm) / 6.0, qx = dFdx(q), qy = dFdy(q);
        float amp = 0.034 * gFirm * (1.0 - red) * (1.0 - 0.6 * vColor.b) * smoothstep(0.03, 0.3, abs(vColor.b - 0.5));
        float h0 = texture2D(uDimple, q).r;
        float hx = (texture2D(uDimple, q + qx).r - h0) * amp, hy = (texture2D(uDimple, q + qy).r - h0) * amp;
        vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
        vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
        float det = dot(sx, r1) * faceDirection;
        normal = normalize(abs(det) * normal - sign(det) * (hx * r1 + hy * r2));
      }`)
      .replace('#include <clearcoat_normal_fragment_begin>', `#ifdef USE_CLEARCOAT
        vec3 clearcoatNormal = normalize(mix(nonPerturbedNormal, normal, 0.7));
      #endif`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      totalEmissiveRadiance += diffuseColor.rgb * (vec3(0.13, 0.05, 0.04) + vec3(0.2, 0.15, 0.14) * (1.0 - smoothstep(0.3, 3.0, vD))); // light carried through soft tissue`)
      // the dissolving far edge faces away from the camera: kill its grazing-angle reflections so it fades to nothing, not to white
      .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
      float fadeK = smoothstep(0.7, 1.0, mix(vColor.a, 1.0, uSolid * vColor.b)) * (1.0 - smoothstep(0.0, 0.5, -vD));
      material.clearcoat *= fadeK * mix(0.75, 1.0, gLoose); material.specularF90 *= fadeK; material.sheenColor *= fadeK; material.specularColor *= fadeK;`);
  };
  m.customProgramCacheKey = () => 'gum-real-v9';
  return m;
}

// Glass shell for gum / bone: pale, Fresnel-lit, rim brighter, far edge dissolved by vertex alpha.
export function createGlassMaterial(kind) {
  const gum = kind === 'gum';
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
    uniforms: {
      uOpacity: { value: gum ? 0.26 : 0.18 },
      uCore: { value: new THREE.Color(gum ? '#EFD3D6' : '#E4E9F0') },
      uRim: { value: new THREE.Color(gum ? '#FFFDFC' : '#FFFFFF') },
      uSel: { value: 0 },
    },
    vertexShader: `
      attribute vec4 color;
      varying vec3 vN; varying vec3 vV; varying float vFade;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        vFade = color.a;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform float uOpacity; uniform vec3 uCore; uniform vec3 uRim; uniform float uSel;
      varying vec3 vN; varying vec3 vV; varying float vFade;
      void main() {
        vec3 N = normalize(vN); vec3 V = normalize(vV);
        float ndv = clamp(abs(dot(N, V)), 0.0, 1.0);
        float f = pow(1.0 - ndv, 2.0);
        vec3 H = normalize(normalize(vec3(0.35, 0.6, 0.7)) + V);
        float spec = pow(max(dot(N * sign(dot(N, V)), H), 0.0), 36.0);
        vec3 col = mix(uCore, uRim, f) + vec3(spec * 0.3);
        col = mix(col, vec3(0.23, 0.51, 0.96), uSel * 0.45);
        float a = clamp(uOpacity * (0.75 + 1.5 * f) + spec * 0.16 + uSel * 0.22, 0.0, 0.55) * vFade;
        gl_FragColor = vec4(col, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}

// The app's enamel for a healthy tooth: shade A2, a curved neck line, cream root and a grey biting edge on front teeth.
// How far the neck line rises between the teeth, dips on the cheek side and sits higher towards the middle, by tooth position.
const NECK = [null, [2.6, 0.7, 0.17], [2.0, 0.7, 0.3], [1.4, 0.7, 0.45], [0.55, 0.4, 0.35], [0.55, 0.4, 0.35], [0.4, 0.35, 0.3], [0.4, 0.35, 0.3], [0.4, 0.35, 0.3]]

export function createToothMaterial(position, crownHeight) {
  const u = {
    uShade: { value: new THREE.Color('#E9DEC4') }, uCementum: { value: new THREE.Color('#DDCEB2') }, uIncisal: { value: new THREE.Color('#B4C0CC') },
    uCrownH: { value: crownHeight }, uNeck: { value: new THREE.Vector3(...NECK[position]) }, uAnterior: { value: position <= 3 ? 1 : 0 },
  }
  const mat = new THREE.MeshPhysicalMaterial({ color: '#FFFFFF', roughness: 0.3, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.2, sheen: 0.3, sheenRoughness: 0.6, sheenColor: new THREE.Color('#FFE6D8'), vertexColors: true })
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, u)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vLocalPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvLocalPos = transformed;')
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec3 vLocalPos;
uniform vec3 uShade; uniform vec3 uCementum; uniform vec3 uIncisal; uniform float uCrownH; uniform float uAnterior; uniform vec3 uNeck;
float gRootW;`)
      .replace('#include <color_fragment>', `
      float yN = vLocalPos.y / max(uCrownH, 0.001);
      float x2 = vLocalPos.x * vLocalPos.x;
      float side = x2 / (x2 + 0.55 * vLocalPos.z * vLocalPos.z + 0.02);
      float neck = side * (uNeck.x + uNeck.y) - uNeck.y + side * uNeck.z * clamp(vLocalPos.x / 3.2, -1.0, 1.0);
      neck *= 1.0 - smoothstep(2.5, 6.0, abs(vLocalPos.y));
      gRootW = 1.0 - smoothstep(-0.45, 0.35, vLocalPos.y - neck);
      float shLum = dot(uShade, vec3(0.2126, 0.7152, 0.0722));
      vec3 studioShade = mix(uShade, min(mix(vec3(shLum), uShade, 0.4) * 1.03, vec3(0.88)), smoothstep(0.55, 0.72, shLum));
      studioShade *= mix(vec3(0.96, 0.92, 0.84), vec3(1.0), smoothstep(0.0, 0.45, yN));
      vec3 base = mix(studioShade, uCementum, gRootW);
      base = mix(base, uIncisal, smoothstep(0.88, 1.0, yN) * uAnterior * 0.45);
      diffuseColor.rgb = base * mix(0.86, 1.0, vColor.r);`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.82, 0.74) * 0.04;')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.62, gRootW);')
  }
  mat.customProgramCacheKey = () => 'site-enamel'
  return mat
}
