// The mouth: the app's gum and tooth materials and lamps, on a light copy of its model.
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { createGlassMaterial, createGumMaterial, createToothMaterial } from './materials.js'
import { load } from './turn.js'

const PICK = { position: ['position', 3], normal: ['normal', 3] }

function geometry({ buf, base }, m) {
  const read = (Type, [at, n]) => new Type(buf, base + at, n)
  const wide = ({ q, min, step }) => Float32Array.from(read(Uint16Array, q), (v, i) => min[i % min.length] + v * step[i % step.length])
  const g = new THREE.BufferGeometry()
  g.setIndex(new THREE.BufferAttribute(read(m.wide ? Uint32Array : Uint16Array, m.index), 1))
  g.setAttribute(PICK.position[0], new THREE.BufferAttribute(wide(m.position), PICK.position[1]))
  g.setAttribute(PICK.normal[0], new THREE.BufferAttribute(read(Int8Array, m.normal), PICK.normal[1], true))
  if (m.color) g.setAttribute('color', m.colorSize === 1
    ? new THREE.BufferAttribute(Uint8Array.from({ length: m.count * 3 }, (_, i) => read(Uint8Array, m.color)[(i / 3) | 0]), 3, true)
    : new THREE.BufferAttribute(read(Uint8Array, m.color), m.colorSize, true))
  if (m.uv) g.setAttribute('uv', new THREE.BufferAttribute(wide(m.uv), 2))
  if (m.gumD) g.setAttribute('gumD', new THREE.BufferAttribute(wide(m.gumD), 1))
  return g
}

function place(root, mesh, matrix) {
  mesh.matrixAutoUpdate = false
  mesh.matrix.fromArray(matrix)
  root.add(mesh)
  return mesh
}

export default async function mouth(renderer) {
  const buf = await load('/media/mouth/mouth.bin.gz')
  const len = new DataView(buf).getUint32(0, true)
  const data = { head: JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, len))), buf, base: 4 + len }
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.toneMappingExposure = 0.95

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04)
  pmrem.dispose()
  scene.environment = env.texture
  scene.environmentIntensity = 0.5
  scene.add(new THREE.HemisphereLight('#FFFFFF', '#D9C4BE', 0.7))

  // the lamps travel with the camera, so the front is always lit
  const rig = new THREE.Group()
  const aim = new THREE.Object3D()
  rig.add(aim)
  for (const [colour, power, x, y, z] of [['#FFF2E2', 1.35, 70, 75, 100], ['#E4ECFF', 0.45, -100, 5, 80], ['#C8DCFF', 0.7, -20, 55, -130]]) {
    const lamp = new THREE.DirectionalLight(colour, power)
    lamp.position.set(x, y, z)
    lamp.target = aim
    rig.add(lamp)
  }
  scene.add(rig)

  const gums = data.head.gums.map((m) => {
    const bone = m.name.startsWith('bone')
    const solid = bone ? null : createGumMaterial()
    const glass = createGlassMaterial(bone ? 'bone' : 'gum')
    const mesh = place(scene, new THREE.Mesh(geometry(data, m), solid || glass), m.matrix)
    return { mesh, solid, glass }
  })
  const shapes = {}
  for (const [k, m] of Object.entries(data.head.shapes)) shapes[k] = { geometry: geometry(data, m), material: createToothMaterial(+k.slice(1), m.crownHeight) }
  for (const t of data.head.teeth) place(scene, new THREE.Mesh(shapes[t.shape].geometry, shapes[t.shape].material), t.matrix)

  // the same view and crop the still pictures were taken with
  const camera = new THREE.PerspectiveCamera(30, 1000 / 860, 1, 2000)
  camera.setViewOffset(1000, 860, 17, 75, 965, 778)
  const target = new THREE.Vector3(0, 0, -10)

  const view = (angle) => {
    camera.position.set(target.x + 142 * Math.cos(0.1) * Math.sin(angle), target.y + 142 * Math.sin(0.1), target.z + 142 * Math.cos(0.1) * Math.cos(angle))
    camera.lookAt(target)
    rig.position.copy(target)
    rig.quaternion.copy(camera.quaternion)
  }
  const set = (gum) => {
    gums.forEach((g) => {
      g.mesh.visible = gum === 'glass' || !!g.solid
      g.mesh.material = gum === 'glass' ? g.glass : g.solid || g.glass
    })
  }
  // both gum styles are made ready at the start, so neither the first turn nor the first switch stalls
  const prepare = async () => {
    set('glass')
    await renderer.compileAsync(scene, camera)
    set('solid')
    await renderer.compileAsync(scene, camera)
  }
  return { scene, camera, view, set, prepare, free: () => env.dispose() }
}
