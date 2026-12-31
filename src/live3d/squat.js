// The app's squat: the body once, and snapshots of how its bones and muscles sit through one repeat.
// pose(u) blends the two snapshots either side of u (0 to 1), so the movement has no steps in it.
import * as THREE from 'three'
import { grain } from './body.js'
import { FRAGMENT, POSED } from './bodyShader.js'
import { load } from './turn.js'

const ROW = 2048

export default async function squat() {
  const buf = await load('/media/body3d/squat.bin.gz')
  const len = new DataView(buf).getUint32(0, true)
  const head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, len)))
  const { nv, ni, frames, bones, muscles, parts } = head
  let at = 4 + len
  const take = (Type, n) => { const a = new Type(buf, at, n); at += Math.ceil(a.byteLength / 4) * 4; return a }

  const pos = take(Uint16Array, nv * 4)
  const g = new THREE.BufferGeometry()
  g.setAttribute('aPos', new THREE.BufferAttribute(pos, 4, true))
  g.setAttribute('aNor', new THREE.BufferAttribute(take(Int8Array, nv * 4), 4, true))
  g.setAttribute('aFib', new THREE.BufferAttribute(take(Int8Array, nv * 4), 4, true))
  g.setAttribute('aPart', new THREE.BufferAttribute(take(Uint16Array, nv), 1))
  g.setAttribute('aBi', new THREE.BufferAttribute(take(Uint16Array, nv * 4), 4))
  g.setAttribute('aBw', new THREE.BufferAttribute(take(Uint8Array, nv * 4), 4, true))
  const index = take(Uint32Array, ni)
  // positions and indices are stored as steps from the one before
  for (let i = 4; i < pos.length; i++) pos[i] += pos[i - 4]
  for (let i = 1; i < ni; i++) index[i] += index[i - 1]
  g.setIndex(new THREE.BufferAttribute(index, 1))
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.85, 0), 2)

  // the snapshots: low bytes then high bytes, each the change from the one before
  const size = bones * 8 + muscles * 16
  const words = size * frames
  const low = take(Uint8Array, words * 2)
  const snaps = new Int16Array(words)
  for (let i = 0; i < words; i++) snaps[i] = (low[i] | (low[words + i] << 8)) + (i >= size ? snaps[i - size] : 0)
  const states = Array.from({ length: frames }, () => take(Uint8Array, parts * 4))

  const floats = (data, w, h) => Object.assign(new THREE.DataTexture(data, w, h, THREE.RGBAFormat, THREE.FloatType), { needsUpdate: true })
  const rows = Math.ceil(muscles / ROW) * 4
  const rig = floats(new Float32Array(bones * 8), bones, 2)
  const mus = floats(new Float32Array(ROW * rows * 4), ROW, rows)
  const state = new THREE.DataTexture(new Uint8Array(1024 * 2 * 4), 1024, 2, THREE.RGBAIntegerFormat, THREE.UnsignedByteType)
  state.internalFormat = 'RGBA8UI'
  const noise = grain()

  const pose = (u) => {
    const f = THREE.MathUtils.clamp(u, 0, 1) * (frames - 1)
    const a = Math.floor(f), b = Math.min(a + 1, frames - 1), k = f - a
    const mix = (i) => (snaps[a * size + i] * (1 - k) + snaps[b * size + i] * k) / 4096
    for (let i = 0; i < bones * 8; i++) rig.image.data[i] = mix(i)
    // four texels to each muscle ring, one below the other
    for (let m = 0; m < muscles; m++) {
      for (let r = 0; r < 4; r++) {
        const to = ((Math.floor(m / ROW) * 4 + r) * ROW + (m % ROW)) * 4
        for (let c = 0; c < 4; c++) mus.image.data[to + c] = mix(bones * 8 + m * 16 + r * 4 + c)
      }
    }
    // which muscles are lit: blue channel, under 128 for working, 128 and over for stretching
    const A = states[a], B = states[b], out = state.image.data
    out.set(A)
    for (let i = 2; i < A.length; i += 4) out[i] = A[i] < 128 === B[i] < 128 ? Math.round(A[i] * (1 - k) + B[i] * k) : (k < 0.5 ? A[i] : B[i])
    rig.needsUpdate = mus.needsUpdate = state.needsUpdate = true
  }

  const uniforms = {
    uSt: { value: state }, uRig: { value: rig }, uMus: { value: mus }, uN: { value: noise }, uPosed: { value: 1 }, uPass: { value: 1 }, uPull: { value: 0 },
    uLo: { value: new THREE.Vector3(...head.lo) }, uSc: { value: head.sc }, uDeep: { value: head.deep },
  }
  const mesh = new THREE.Mesh(g, new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: POSED, fragmentShader: FRAGMENT, uniforms }))
  mesh.frustumCulled = false
  const scene = new THREE.Scene()
  scene.add(mesh)

  // the app's own camera for this exercise, cropped to the box the still pictures use
  const camera = new THREE.Camera()
  camera.projectionMatrix.fromArray(head.projection)
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
  camera.matrixAutoUpdate = false
  camera.matrix.fromArray(head.world)
  camera.matrixWorldNeedsUpdate = true

  return { scene, camera, pose, free: () => { for (const t of [rig, mus, state, noise]) t.dispose() } }
}
