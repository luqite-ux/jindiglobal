import * as THREE from 'three'

export type AssemblyKey = 'line' | 'rds' | 'belt-press' | 'dryer'

export interface Assembly {
  group: THREE.Group
  update: (t: number, dt: number) => void
  radius: number
  target: THREE.Vector3
}

interface Part {
  group: THREE.Group
  update: (t: number, dt: number) => void
}

const C = {
  steel: 0xe4ebf3,
  steelMid: 0xb7c6d6,
  cobalt: 0x005eb8,
  azure: 0x0ea5e9,
  ink: 0x0f172a,
  belt: 0x23405f,
  glass: 0xcfe6f7,
}

let dotTex: THREE.CanvasTexture | null = null
function dotTexture() {
  if (dotTex) return dotTex
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')!
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 30)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.55, 'rgba(255,255,255,0.9)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 64, 64)
  dotTex = new THREE.CanvasTexture(c)
  return dotTex
}

const std = (color: number, opts: THREE.MeshStandardMaterialParameters = {}) =>
  new THREE.MeshStandardMaterial({ color, metalness: 0.2, roughness: 0.5, ...opts })

function addEdges(mesh: THREE.Mesh, color = C.cobalt, opacity = 0.6) {
  const e = new THREE.LineSegments(
    new THREE.EdgesGeometry(mesh.geometry, 25),
    new THREE.LineBasicMaterial({ color, transparent: true, opacity }),
  )
  mesh.add(e)
}

function box(w: number, h: number, d: number, x: number, y: number, z: number, opts: { color?: number; opacity?: number; edges?: boolean } = {}) {
  const { color = C.steel, opacity = 1, edges = true } = opts
  const m = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    std(color, opacity < 1 ? { transparent: true, opacity, depthWrite: false } : {}),
  )
  m.position.set(x, y, z)
  if (edges) addEdges(m)
  return m
}

function axisGroup(axis: 'x' | 'z') {
  const outer = new THREE.Group()
  const inner = new THREE.Group()
  if (axis === 'x') outer.rotation.z = Math.PI / 2
  else outer.rotation.x = Math.PI / 2
  outer.add(inner)
  return { outer, inner }
}

function cylinder(r: number, h: number, color = C.steelMid, segments = 32, open = false) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, segments, 1, open), std(color, { metalness: 0.35, roughness: 0.4 }))
  return m
}

function tubeAlong(points: THREE.Vector3[], radius = 0.06, color = C.cobalt) {
  const path = new THREE.CurvePath<THREE.Vector3>()
  for (let i = 0; i < points.length - 1; i++) path.add(new THREE.LineCurve3(points[i], points[i + 1]))
  const g = new THREE.Group()
  for (const c of path.curves) {
    g.add(new THREE.Mesh(new THREE.TubeGeometry(c, 2, radius, 12, false), std(color, { metalness: 0.1, roughness: 0.4 })))
  }
  points.forEach((p) => {
    const s = new THREE.Mesh(new THREE.SphereGeometry(radius, 12, 12), std(color))
    s.position.copy(p)
    g.add(s)
  })
  return { group: g, path }
}

class Tracers {
  points: THREE.Points
  private n: number
  private pos: Float32Array
  private tmp = new THREE.Vector3()
  constructor(
    n: number,
    color: number,
    size: number,
    private speed: number,
    private fn: (u: number, i: number, out: THREE.Vector3) => void,
  ) {
    this.n = n
    this.pos = new Float32Array(n * 3)
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3))
    this.points = new THREE.Points(
      geo,
      new THREE.PointsMaterial({
        color,
        size,
        map: dotTexture(),
        transparent: true,
        depthWrite: false,
        sizeAttenuation: false,
        alphaTest: 0.05,
      }),
    )
    this.points.frustumCulled = false
    this.update(0)
  }
  update(t: number) {
    for (let i = 0; i < this.n; i++) {
      const u = (i / this.n + t * this.speed) % 1
      this.fn(u, i, this.tmp)
      this.pos[i * 3] = this.tmp.x
      this.pos[i * 3 + 1] = this.tmp.y
      this.pos[i * 3 + 2] = this.tmp.z
    }
    this.points.geometry.attributes.position.needsUpdate = true
  }
}

const jitter = (i: number, k: number) => (Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1

class BeltLoop {
  mesh: THREE.InstancedMesh
  private curve: THREE.CatmullRomCurve3
  private n: number
  private dummy = new THREE.Object3D()
  private p = new THREE.Vector3()
  private tan = new THREE.Vector3()
  constructor(pts: THREE.Vector3[], n: number, width: number, thickness: number, private speed: number, color = C.belt) {
    this.curve = new THREE.CatmullRomCurve3(pts, true, 'centripetal')
    this.curve.arcLengthDivisions = 400
    this.n = n
    const linkLen = (this.curve.getLength() / n) * 0.82
    this.mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(linkLen, thickness, width), std(color, { metalness: 0.1, roughness: 0.8 }), n)
    const a = new THREE.Color(color)
    const b = new THREE.Color(color).lerp(new THREE.Color(0x4a6a8f), 0.35)
    for (let i = 0; i < n; i++) this.mesh.setColorAt(i, i % 2 ? a : b)
    this.mesh.frustumCulled = false
    this.update(0)
  }
  update(t: number) {
    for (let i = 0; i < this.n; i++) {
      const u = (((i / this.n + t * this.speed) % 1) + 1) % 1
      this.curve.getPointAt(u, this.p)
      this.curve.getTangentAt(u, this.tan)
      this.dummy.position.copy(this.p)
      this.dummy.rotation.set(0, 0, Math.atan2(this.tan.y, this.tan.x))
      this.dummy.updateMatrix()
      this.mesh.setMatrixAt(i, this.dummy.matrix)
    }
    this.mesh.instanceMatrix.needsUpdate = true
  }
}

const v = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z)

/* ---------------------------------------------------------------- */
/* Parts                                                              */
/* ---------------------------------------------------------------- */

function buildDrumScreen(): Part {
  const group = new THREE.Group()
  const spinners: THREE.Group[] = []
  const R = 0.7
  const L = 2.0
  const cy = 0.35

  const { outer, inner } = axisGroup('x')
  outer.position.set(0, cy, 0)
  inner.add(cylinder(R, L, C.glass, 40, true))
  ;(inner.children[0] as THREE.Mesh).material = new THREE.MeshStandardMaterial({
    color: C.glass,
    transparent: true,
    opacity: 0.35,
    side: THREE.DoubleSide,
    depthWrite: false,
  })
  const barGeo = new THREE.BoxGeometry(0.03, L, 0.03)
  const barMat = std(C.steelMid, { metalness: 0.5 })
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2
    const b = new THREE.Mesh(barGeo, barMat)
    b.position.set(Math.cos(a) * R, 0, Math.sin(a) * R)
    inner.add(b)
  }
  for (const y of [-L / 2, -L / 4, 0, L / 4, L / 2]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(R, 0.025, 8, 48), std(C.cobalt))
    ring.rotation.x = Math.PI / 2
    ring.position.y = y
    inner.add(ring)
  }
  group.add(outer)
  spinners.push(inner)

  group.add(box(2.6, 0.08, 1.8, 0, -0.95, 0, { color: C.steel }))
  const tank = box(2.6, 0.75, 1.8, 0, -0.55, 0, { color: C.glass, opacity: 0.22 })
  group.add(tank)
  for (const z of [-0.9, 0.9]) group.add(box(2.6, 1.9, 0.05, 0, 0.0, z, { color: C.glass, opacity: 0.15 }))
  group.add(box(2.6, 0.06, 1.8, 0, 1.05, 0, { color: C.steel, opacity: 0.35 }))

  group.add(box(0.12, 0.12, 1.6, 0, cy + R + 0.12, 0, { color: C.cobalt }))
  const chute = box(0.9, 0.05, 1.2, 0, 0.55, 1.35, { color: C.steelMid })
  chute.rotation.x = -0.6
  group.add(chute)

  const motor = cylinder(0.22, 0.6, C.cobalt, 24)
  const { outer: mo } = axisGroup('x')
  mo.add(motor)
  mo.position.set(1.7, cy, 0)
  group.add(mo)
  group.add(box(0.4, 0.5, 0.5, 1.45, cy, 0, { color: C.steelMid }))

  const feed = tubeAlong([v(-2.6, cy, 0), v(-1.15, cy, 0), v(-0.4, cy, 0)], 0.1)
  group.add(feed.group)
  const outlet = tubeAlong([v(1.1, -0.65, 0), v(1.8, -0.65, 0), v(2.5, -0.65, 0)], 0.1)
  group.add(outlet.group)

  const feedT = new Tracers(34, C.azure, 6, 0.18, (u, i, o) => {
    const x = -2.6 + u * 2.2
    o.set(x, cy + jitter(i, 1) * 0.04, jitter(i, 2) * 0.04)
  })
  const filtrate = new Tracers(70, C.azure, 4, 0.5, (u, i, o) => {
    const x = -0.9 + (jitter(i, 3) * 0.5 + 0.5) * 1.8
    const z = jitter(i, 4) * 0.45
    o.set(x, cy - 0.55 - u * 0.95, z)
  })
  const outT = new Tracers(26, C.azure, 5, 0.2, (u, _i, o) => o.set(1.1 + u * 1.4, -0.65, 0))
  const solids = new Tracers(46, C.ink, 5, 0.22, (u, i, o) => {
    const x = -0.8 + (jitter(i, 5) * 0.5 + 0.5) * 1.6
    if (u < 0.7) {
      const th = -Math.PI / 2 + (u / 0.7) * Math.PI
      o.set(x, cy + Math.sin(th) * (R - 0.06), Math.cos(th) * (R - 0.06))
    } else {
      const k = (u - 0.7) / 0.3
      o.set(x, cy + R - 0.06 - k * 1.1, 0.1 + k * 1.45)
    }
  })
  group.add(feedT.points, filtrate.points, outT.points, solids.points)

  return {
    group,
    update: (t, dt) => {
      spinners.forEach((s) => (s.rotation.y -= dt * 0.9))
      feedT.update(t)
      filtrate.update(t)
      outT.update(t)
      solids.update(t)
    },
  }
}

function buildLamella(): Part {
  const group = new THREE.Group()
  group.add(box(2.2, 1.4, 1.5, 0, 0.3, 0, { color: C.glass, opacity: 0.22 }))
  for (let i = 0; i < 9; i++) {
    const p = box(0.03, 1.0, 1.35, -0.85 + i * 0.21, 0.35, 0, { color: C.steelMid, edges: false })
    p.rotation.z = (-55 * Math.PI) / 180
    group.add(p)
  }
  const hopper = new THREE.Mesh(new THREE.ConeGeometry(0.75, 0.7, 4, 1, true), std(C.steel, { side: THREE.DoubleSide }))
  hopper.rotation.set(Math.PI, Math.PI / 4, 0)
  hopper.position.set(0, -0.75, 0)
  addEdges(hopper)
  group.add(hopper)
  group.add(box(2.4, 0.08, 0.15, 0, 1.05, 0.82, { color: C.cobalt }))
  const rise = new Tracers(40, C.azure, 5, 0.25, (u, i, o) => {
    const x = -0.9 + (jitter(i, 1) * 0.5 + 0.5) * 1.8
    o.set(x, -0.2 + u * 1.2, jitter(i, 2) * 0.55)
  })
  const sludge = new Tracers(20, C.ink, 5, 0.3, (u, i, o) => {
    o.set(jitter(i, 3) * 0.2, -0.3 - u * 0.75, jitter(i, 4) * 0.2)
  })
  group.add(rise.points, sludge.points)
  return {
    group,
    update: (t) => {
      rise.update(t)
      sludge.update(t)
    },
  }
}

function buildDosing(): Part {
  const group = new THREE.Group()
  group.add(box(2.2, 0.8, 0.9, 0, 0.1, 0, { color: C.steel }))
  group.add(box(0.5, 0.4, 0.5, -0.6, 0.7, 0, { color: C.steelMid }))
  const { outer, inner } = axisGroup('z')
  outer.rotation.set(0, 0, 0)
  outer.position.set(0.5, 0.65, 0)
  inner.add(cylinder(0.04, 1.0, C.steelMid, 12))
  const blade = box(0.5, 0.04, 0.04, 0, -0.4, 0, { color: C.cobalt, edges: false })
  inner.add(blade)
  const m = cylinder(0.14, 0.3, C.cobalt, 20)
  m.position.y = 0.6
  inner.add(m)
  group.add(outer)
  const tank = cylinder(0.45, 1.1, C.steel, 32)
  tank.position.set(-1.5, 0.15, 0)
  addEdges(tank, C.cobalt, 0.4)
  group.add(tank)
  const pipe = tubeAlong([v(-1.05, 0.0, 0), v(-0.4, -0.15, 0.6), v(1.4, -0.15, 0.6)], 0.05, C.ink)
  group.add(pipe.group)
  const dose = new Tracers(30, C.cobalt, 5, 0.3, (u, _i, o) => {
    const x = -1.05 + u * 2.45
    o.set(x, -0.15, 0.6)
  })
  group.add(dose.points)
  return {
    group,
    update: (t, dt) => {
      inner.rotation.y += dt * 4
      dose.update(t)
    },
  }
}

function buildThickener(): Part {
  const group = new THREE.Group()
  group.add(box(3.2, 0.12, 1.3, 0, -0.5, 0, { color: C.steel }))
  for (const x of [-1.4, 1.4]) for (const z of [-0.55, 0.55]) group.add(box(0.08, 0.7, 0.08, x, -0.15, z, { color: C.steelMid }))
  for (const z of [-0.68, 0.68]) group.add(box(3.2, 0.3, 0.05, 0, 0.1, z, { color: C.steel }))
  const belt = new BeltLoop([v(-1.6, 0.15), v(-0.4, 0.22), v(1.6, 0.18), v(1.7, 0.0), v(1.6, -0.15), v(-1.6, -0.15), v(-1.7, 0.0)], 56, 1.1, 0.04, 0.05)
  group.add(belt.mesh)
  const rollers: THREE.Group[] = []
  for (const [x, y] of [[-1.65, 0.0], [1.65, 0.0]]) {
    const { outer, inner } = axisGroup('z')
    inner.add(cylinder(0.14, 1.2, C.steelMid, 20))
    outer.position.set(x, y, 0)
    rollers.push(inner)
    group.add(outer)
  }
  const flocc = box(0.9, 0.5, 1.2, -1.0, 0.6, 0, { color: C.glass, opacity: 0.35 })
  group.add(flocc)
  const slurry = new Tracers(34, C.ink, 5, 0.12, (u, i, o) => o.set(-1.5 + u * 2.7, 0.22 + 0.04, jitter(i, 1) * 0.4))
  const water = new Tracers(30, C.azure, 4, 0.5, (u, i, o) => o.set(-1.0 + (jitter(i, 2) * 0.5 + 0.5) * 2.0, 0.1 - u * 0.55, jitter(i, 3) * 0.4))
  group.add(slurry.points, water.points)
  return {
    group,
    update: (t, dt) => {
      belt.update(t)
      rollers.forEach((r) => (r.rotation.y -= dt * 1.4))
      slurry.update(t)
      water.update(t)
    },
  }
}

function buildBeltPress(): Part {
  const group = new THREE.Group()
  const lowerPts = [v(-5.2, 0), v(-0.8, 1.0), v(1.0, 1.0), v(2.0, 1.45), v(3.0, 1.0), v(4.0, 1.45), v(5.2, 1.1), v(5.2, -0.5), v(2.5, -0.9), v(-2, -0.9), v(-5.2, -0.5)]
  const upperPts = [v(-0.3, 1.35), v(1.0, 1.15), v(2.0, 1.75), v(3.0, 1.15), v(4.0, 1.75), v(5.0, 1.3), v(5.4, 2.4), v(2.5, 3.0), v(-0.3, 2.4)]
  const lower = new BeltLoop(lowerPts, 150, 1.25, 0.05, 0.035, C.belt)
  const upper = new BeltLoop(upperPts, 110, 1.25, 0.05, 0.04, 0x2f5a8a)
  upper.mesh.position.z = 0
  group.add(lower.mesh, upper.mesh)

  const rollers: THREE.Group[] = []
  const addRollers = (pts: THREE.Vector3[], r: number) =>
    pts.forEach((p) => {
      const { outer, inner } = axisGroup('z')
      inner.add(cylinder(r, 1.4, C.steelMid, 20))
      outer.position.copy(p)
      rollers.push(inner)
      group.add(outer)
    })
  addRollers(lowerPts, 0.1)
  addRollers(upperPts, 0.1)

  for (const z of [-0.78, 0.78]) {
    group.add(box(11.4, 0.1, 0.1, 0, -1.1, z, { color: C.steel }))
    group.add(box(0.1, 4.2, 0.1, -5.6, 0.9, z, { color: C.steel, edges: false }))
    group.add(box(0.1, 4.2, 0.1, 5.7, 0.9, z, { color: C.steel, edges: false }))
    group.add(box(0.1, 4.2, 0.1, 1.2, 0.9, z, { color: C.steel, edges: false }))
    group.add(box(11.4, 0.1, 0.1, 0, 3.15, z, { color: C.steel }))
  }
  group.add(box(5.4, 0.08, 1.6, -2.2, -1.3, 0, { color: C.glass, opacity: 0.4 }))
  group.add(box(1.6, 0.6, 1.4, -4.6, 1.8, 0, { color: C.glass, opacity: 0.45 }))
  group.add(box(0.6, 0.6, 1.2, 6.0, -0.4, 0, { color: C.steelMid }))

  const feedT = new Tracers(40, C.ink, 6, 0.1, (u, i, o) => {
    if (u < 0.12) {
      const k = u / 0.12
      o.set(-4.6, 1.7 - k * 1.5, jitter(i, 1) * 0.4)
    } else {
      const k = (u - 0.12) / 0.88
      const x = -5.0 + k * 4.2
      o.set(x, 0.08 + ((x + 5.2) / 4.4) * 1.0 + 0.06, jitter(i, 2) * 0.45)
    }
  })
  const drain = new Tracers(90, C.azure, 4, 0.55, (u, i, o) => {
    const x = -4.4 + (jitter(i, 3) * 0.5 + 0.5) * 6.4
    const y0 = 0.1 + ((Math.min(x, -0.8) + 5.2) / 4.4) * 0.9
    o.set(x, y0 - u * (y0 + 1.15), jitter(i, 4) * 0.5)
  })
  const cake = new Tracers(22, C.ink, 6, 0.25, (u, i, o) => {
    o.set(5.2 + u * 0.7, 1.1 - u * 1.6 - u * u * 0.5, jitter(i, 5) * 0.4)
  })
  group.add(feedT.points, drain.points, cake.points)

  return {
    group,
    update: (t, dt) => {
      lower.update(t)
      upper.update(t)
      rollers.forEach((r, i) => (r.rotation.y += dt * (i % 2 ? 1.4 : -1.4)))
      feedT.update(t)
      drain.update(t)
      cake.update(t)
    },
  }
}

function buildDryer(): Part {
  const group = new THREE.Group()
  group.add(box(4.4, 2.2, 1.5, 0, 0, 0, { color: C.glass, opacity: 0.16 }))
  const belts: BeltLoop[] = []
  const tiers = [-0.7, -0.25, 0.2, 0.65]
  tiers.forEach((y, k) => {
    const dir = k % 2 ? 1 : -1
    const b = new BeltLoop(
      [v(-1.9, y + 0.08), v(0, y + 0.08), v(1.9, y + 0.08), v(2.0, y), v(1.9, y - 0.08), v(0, y - 0.08), v(-1.9, y - 0.08), v(-2.0, y)],
      54,
      1.15,
      0.035,
      0.04 * dir,
      k % 2 ? 0x2f5a8a : C.belt,
    )
    belts.push(b)
    group.add(b.mesh)
  })
  group.add(box(2.0, 1.7, 1.3, 3.5, -0.2, 0, { color: C.steel }))
  group.add(box(0.7, 0.4, 0.4, 3.1, 0.9, 0.5, { color: C.cobalt }))
  const feedHopper = box(0.8, 0.5, 0.8, -1.6, 1.4, 0, { color: C.steelMid })
  group.add(feedHopper)

  const loopPts = [v(1.7, 1.0), v(1.7, 1.7), v(3.5, 1.7), v(3.5, 0.65), v(3.5, -1.05), v(3.5, -1.7), v(1.7, -1.7), v(1.7, -1.0)]
  const duct = tubeAlong(loopPts, 0.07, C.cobalt)
  group.add(duct.group)
  const segs: { a: THREE.Vector3; b: THREE.Vector3; len: number; cum: number }[] = []
  let totalLen = 0
  for (let i = 0; i < loopPts.length; i++) {
    const a = loopPts[i]
    const b = loopPts[(i + 1) % loopPts.length]
    const len = a.distanceTo(b)
    segs.push({ a, b, len, cum: totalLen })
    totalLen += len
  }

  const cones = new THREE.InstancedMesh(new THREE.ConeGeometry(0.1, 0.28, 12), std(C.azure, { emissive: C.azure, emissiveIntensity: 0.25 }), 26)
  cones.frustumCulled = false
  const dummy = new THREE.Object3D()
  const p = new THREE.Vector3()
  const tan = new THREE.Vector3()
  const up = new THREE.Vector3(0, 1, 0)
  const updateCones = (t: number) => {
    for (let i = 0; i < 26; i++) {
      const u = (((i / 26 + t * 0.09) % 1) + 1) % 1
      const d = u * totalLen
      let seg = segs[segs.length - 1]
      for (let s = 0; s < segs.length; s++) {
        if (d <= segs[s].cum + segs[s].len || s === segs.length - 1) {
          seg = segs[s]
          break
        }
      }
      const local = seg.len > 0 ? Math.min(1, Math.max(0, (d - seg.cum) / seg.len)) : 0
      p.lerpVectors(seg.a, seg.b, local)
      tan.subVectors(seg.b, seg.a).normalize()
      dummy.position.copy(p)
      dummy.quaternion.setFromUnitVectors(up, tan)
      dummy.updateMatrix()
      cones.setMatrixAt(i, dummy.matrix)
    }
    cones.instanceMatrix.needsUpdate = true
  }
  updateCones(0)
  group.add(cones)

  const vapor = new Tracers(50, C.azure, 4, 0.2, (u, i, o) => {
    o.set(-1.6 + (jitter(i, 1) * 0.5 + 0.5) * 3.2, -0.8 + u * 1.9, jitter(i, 2) * 0.5)
  })
  const feedSludge = new Tracers(14, C.ink, 5, 0.25, (u, i, o) => o.set(-1.6 + jitter(i, 4) * 0.1, 1.15 - u * 0.4, 0))
  group.add(vapor.points, feedSludge.points)

  return {
    group,
    update: (t) => {
      belts.forEach((b) => b.update(t))
      updateCones(t)
      vapor.update(t)
      feedSludge.update(t)
    },
  }
}

/* ---------------------------------------------------------------- */
/* Assemblies                                                         */
/* ---------------------------------------------------------------- */

function fromPart(part: Part, radius: number, target = v(0, 0.3, 0)): Assembly {
  return { group: part.group, update: part.update, radius, target }
}

function buildLine(): Assembly {
  const group = new THREE.Group()
  const xs = [-9, -5.4, -1.8, 1.8, 5.4, 9]
  const parts: { part: Part; scale: number; y: number }[] = [
    { part: buildDrumScreen(), scale: 0.95, y: 0.2 },
    { part: buildLamella(), scale: 1.05, y: 0.2 },
    { part: buildDosing(), scale: 1.05, y: 0.2 },
    { part: buildThickener(), scale: 0.98, y: 0.4 },
    { part: buildBeltPress(), scale: 0.3, y: 0.0 },
    { part: buildDryer(), scale: 0.55, y: 0.3 },
  ]
  parts.forEach(({ part, scale, y }, i) => {
    part.group.scale.setScalar(scale)
    part.group.position.set(xs[i] - (i === 4 ? 0.2 : 0), y, 0)
    if (i === 4) part.group.position.x = xs[i] - 0.1
    if (i === 5) part.group.position.x = xs[i] - 0.9
    group.add(part.group)
  })

  const pipePts = [v(-11, 0.2, 1.8), v(11, 0.2, 1.8)]
  group.add(tubeAlong(pipePts, 0.07, C.cobalt).group)
  xs.forEach((x) => group.add(tubeAlong([v(x, 0.2, 1.8), v(x, 0.2, 0.9)], 0.04, C.cobalt).group))
  const line = new Tracers(150, C.azure, 6, 0.04, (u, i, o) => o.set(-11 + u * 22, 0.2 + jitter(i, 1) * 0.02, 1.8 + jitter(i, 2) * 0.02))
  group.add(line.points)

  const grid = new THREE.GridHelper(26, 26, 0xe2e8f0, 0xe2e8f0)
  grid.position.y = -1.2
  group.add(grid)

  return {
    group,
    radius: 15,
    target: v(0, 0.3, 0),
    update: (t, dt) => {
      parts.forEach(({ part }) => part.update(t, dt))
      line.update(t)
    },
  }
}

export function buildAssembly(key: AssemblyKey): Assembly {
  switch (key) {
    case 'line':
      return buildLine()
    case 'rds': {
      const a = fromPart(buildDrumScreen(), 4.2, v(0, 0.1, 0.2))
      const grid = new THREE.GridHelper(8, 16, 0xe2e8f0, 0xe2e8f0)
      grid.position.set(0, -1.0, 0)
      a.group.add(grid)
      return a
    }
    case 'belt-press': {
      const a = fromPart(buildBeltPress(), 9, v(0.2, 1.0, 0))
      const grid = new THREE.GridHelper(16, 32, 0xe2e8f0, 0xe2e8f0)
      grid.position.set(0, -1.35, 0)
      a.group.add(grid)
      return a
    }
    case 'dryer': {
      const a = fromPart(buildDryer(), 6.5, v(1.0, 0, 0))
      const grid = new THREE.GridHelper(12, 24, 0xe2e8f0, 0xe2e8f0)
      grid.position.set(0, -1.2, 0)
      a.group.add(grid)
      return a
    }
  }
}

export function disposeObject(obj: THREE.Object3D) {
  obj.traverse((o) => {
    const m = o as THREE.Mesh
    if (m.geometry) m.geometry.dispose()
    const mat = (m as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined
    if (Array.isArray(mat)) mat.forEach((x) => x.dispose())
    else mat?.dispose()
  })
}
