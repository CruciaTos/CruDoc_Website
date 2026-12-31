// The body: the app's own model and shading, standing at rest, muscles outward.
import * as THREE from 'three'
import { FRAGMENT } from './bodyShader.js'
import { load } from './turn.js'

const VERTEX = `precision highp float;precision highp int;
uniform mat4 modelViewMatrix,projectionMatrix;uniform mat3 normalMatrix;uniform vec3 uLo;uniform float uSc;
in vec4 aPos,aNor,aFib;in vec2 aPart;
out vec3 vW,vV,vN,vF;out vec4 vQ;out float vT,vAO,vAO2;flat out uvec4 vS;flat out float vP;
void main(){vS=uvec4(1u,0u,0u,uint(aPart.y+.5));vP=floor(aPart.x+.5);vW=aPos.xyz*uSc+uLo;vN=normalMatrix*aNor.xyz;vF=aFib.xyz;vT=max(aNor.w,0.);vAO=aFib.w;vAO2=aPos.w;vQ=vec4(0.,0.,0.,1.);
vec4 mv=modelViewMatrix*vec4(vW,1.);vV=mv.xyz;gl_Position=projectionMatrix*mv;}`

async function geometry() {
  const buf = await load('/media/body3d/body.bin.gz')
  const len = new DataView(buf).getUint32(0, true)
  const { lo, sc, nv, ni } = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, len)))
  const base = 4 + len
  const pos = new Uint16Array(buf, base, nv * 4), index = new Uint32Array(buf, base + nv * 20, ni)
  // both are stored as steps from the one before
  for (let i = 4; i < pos.length; i++) pos[i] += pos[i - 4]
  for (let i = 1; i < ni; i++) index[i] += index[i - 1]
  const g = new THREE.BufferGeometry()
  g.setIndex(new THREE.BufferAttribute(index, 1))
  g.setAttribute('aPos', new THREE.BufferAttribute(pos, 4, true))
  g.setAttribute('aNor', new THREE.BufferAttribute(new Int8Array(buf, base + nv * 8, nv * 4), 4, true))
  g.setAttribute('aFib', new THREE.BufferAttribute(new Int8Array(buf, base + nv * 12, nv * 4), 4, true))
  g.setAttribute('aPart', new THREE.BufferAttribute(new Uint16Array(buf, base + nv * 16, nv * 2), 2))
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.85, 0), 2)
  return { g, lo, sc }
}

// the grain of the muscle fibres: the same seeded noise as the app
export function grain() {
  const n = 64, data = new Uint8Array(n ** 3)
  for (let i = 0, s = 7; i < data.length; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; data[i] = (s >> 16) & 255 }
  const t = new THREE.Data3DTexture(data, n, n, n)
  t.format = THREE.RedFormat
  t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping
  t.magFilter = THREE.LinearFilter
  t.minFilter = THREE.LinearMipmapLinearFilter
  t.generateMipmaps = true
  t.needsUpdate = true
  return t
}

// the soft shadow under the feet
function shadow() {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const x = c.getContext('2d'), fade = x.createRadialGradient(64, 64, 4, 64, 64, 64)
  for (const [at, a] of [[0, 0.55], [0.5, 0.2], [1, 0]]) fade.addColorStop(at, `rgba(0,0,0,${a})`)
  x.fillStyle = fade
  x.fillRect(0, 0, 128, 128)
  const map = new THREE.CanvasTexture(c)
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.55), new THREE.MeshBasicMaterial({ map, transparent: true, opacity: 0.6, depthWrite: false }))
  mesh.rotation.x = -Math.PI / 2
  mesh.position.set(0, 0.004, -0.01)
  mesh.renderOrder = -1
  return { mesh, map }
}

export default async function body(renderer) {
  const { g, lo, sc } = await geometry()
  const noise = grain()
  const material = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VERTEX, fragmentShader: FRAGMENT, uniforms: { uLo: { value: new THREE.Vector3(...lo) }, uSc: { value: sc }, uN: { value: noise }, uDeep: { value: 0.3 } } })
  const mesh = new THREE.Mesh(g, material)
  mesh.frustumCulled = false
  const floor = shadow()
  const scene = new THREE.Scene()
  scene.add(floor.mesh, mesh)

  // the same view and crop the still picture was taken with
  const far = 5.126
  const camera = new THREE.PerspectiveCamera(21, 760 / 1100, far - 1.6, far + 2.2)
  camera.setViewOffset(760, 1100, 130, 55, 500, 1043)
  const view = (angle) => {
    camera.position.set(far * Math.cos(0.04) * Math.sin(angle), 0.86 + far * Math.sin(0.04), far * Math.cos(0.04) * Math.cos(angle))
    camera.lookAt(0, 0.86, 0)
  }
  return { scene, camera, view, prepare: () => renderer.compileAsync(scene, camera), free: () => { noise.dispose(); floor.map.dispose() } }
}
