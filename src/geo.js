import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

// koordinat tekstur dalam meter, supaya ukuran butiran sama di semua benda
export function metreUV(g, off = 0) {
  if (g.index) g = g.toNonIndexed()
  const p = g.attributes.position, uv = new Float32Array(p.count * 2), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3()
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1).sub(a); c.fromBufferAttribute(p, i + 2).sub(a); b.cross(c)
    const x = Math.abs(b.x), y = Math.abs(b.y), z = Math.abs(b.z), k = x > y && x > z ? 0 : y > z ? 1 : 2
    for (let j = 0; j < 3; j++) {
      const q = i + j, X = p.getX(q), Y = p.getY(q), Z = p.getZ(q)
      uv[q * 2] = (k === 0 ? Z : X) + off; uv[q * 2 + 1] = (k === 1 ? Z : Y) + off * 1.7
    }
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return g
}
let seedOff = 0
export function box(parent, m, w, h, d, x = 0, y = 0, z = 0, o = {}) {
  const r = o.r ?? Math.min(.006, Math.min(w, h, d) * .2)
  const g = metreUV(r > 0.0004 ? new RoundedBoxGeometry(w, h, d, o.seg ?? 2, r) : new THREE.BoxGeometry(w, h, d), seedOff += .37)
  { const p = g.attributes.position, a = new Float32Array(p.count), k = Math.max(r, .0004), H = [w / 2, h / 2, d / 2]; for (let i = 0; i < p.count; i++) { const e = [H[0] - Math.abs(p.getX(i)), H[1] - Math.abs(p.getY(i)), H[2] - Math.abs(p.getZ(i))].sort((x, y) => x - y)[1]; a[i] = Math.max(0, 1 - e / k) } g.setAttribute('wear', new THREE.BufferAttribute(a, 1)) }
  return add(parent, g, m, x, y, z, o)
}
export function add(parent, g, m, x = 0, y = 0, z = 0, o = {}) {
  if (!g.attributes.wear) g.setAttribute('wear', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count), 1))
  const me = new THREE.Mesh(g, m); me.position.set(x, y, z)
  if (o.rx) me.rotation.x = o.rx; if (o.ry) me.rotation.y = o.ry; if (o.rz) me.rotation.z = o.rz
  me.castShadow = o.cast ?? true; me.receiveShadow = o.recv ?? true; parent.add(me); return me
}
export function cyl(parent, m, r, h, x, y, z, o = {}) { return add(parent, new THREE.CylinderGeometry(o.r2 ?? r, r, h, o.seg ?? 20), m, x, y, z, o) }
export function plane(parent, m, w, h, x, y, z, o = {}) { return add(parent, new THREE.PlaneGeometry(w, h), m, x, y, z, { cast: false, ...o }) }
export function tube(parent, m, pts, r, o = {}) {
  const c = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), false, 'centripetal')
  return add(parent, new THREE.TubeGeometry(c, o.n ?? 40, r, o.seg ?? 8), m, 0, 0, 0, o)
}
export function group(parent, x = 0, y = 0, z = 0, ry = 0) { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g); return g }

const h2 = (x, y) => { let n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n) }
export function n2(x, y) { const X = Math.floor(x), Y = Math.floor(y); let u = x - X, v = y - Y; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return (h2(X, Y) * (1 - u) + h2(X + 1, Y) * u) * (1 - v) + (h2(X, Y + 1) * (1 - u) + h2(X + 1, Y + 1) * u) * v }
export const fold = (x, y) => { const w = n2(x * .9 + 5, y * .9) * 2.4; return (1 - Math.abs(2 * n2(x * 2.1 + w, y * 1.2 + w) - 1)) * .62 + (1 - Math.abs(2 * n2(x * 4.7 - w, y * 3.1 + w * 1.4) - 1)) * .28 + n2(x * 11, y * 11) * .1 }

export function surface(nu, nv, f) {
  const g = new THREE.PlaneGeometry(1, 1, nu, nv), p = g.attributes.position, uv = g.attributes.uv
  for (let i = 0; i < p.count; i++) { const u = uv.getX(i), v = uv.getY(i), q = f(u, v); p.setXYZ(i, q[0], q[1], q[2]); if (q[3] !== undefined) uv.setXY(i, q[3], q[4]) }
  g.computeVertexNormals(); return g
}

// gabungkan benda diam yang bahannya sama
export function mergeStatic(root, dest) {
  root.updateMatrixWorld(true); const by = new Map()
  root.traverse(o => {
    if (!o.isMesh || o.isInstancedMesh || Array.isArray(o.material)) return
    const k = o.material.uuid + o.castShadow + o.receiveShadow; if (!by.has(k)) by.set(k, { m: o.material, c: o.castShadow, r: o.receiveShadow, g: [] })
    let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()
    for (const n of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'wear'].includes(n)) g.deleteAttribute(n)
    g.applyMatrix4(o.matrixWorld); if (o.matrixWorld.determinant() < 0) { const p = g.attributes; for (const n in p) { const a = p[n], s = a.itemSize; for (let i = 0; i < a.count; i += 3) for (let k = 0; k < s; k++) { const t = a.array[(i + 1) * s + k]; a.array[(i + 1) * s + k] = a.array[(i + 2) * s + k]; a.array[(i + 2) * s + k] = t } } }
    by.get(k).g.push(g)
  })
  const keep = []; root.traverse(o => { if (o.isInstancedMesh || o.isLight || Array.isArray(o.material)) keep.push(o) })
  keep.forEach(o => dest.attach(o))
  for (const e of by.values()) { const me = new THREE.Mesh(mergeGeometries(e.g), e.m); me.castShadow = e.c; me.receiveShadow = e.r; dest.add(me) }
  root.removeFromParent()
}

// satukan isi satu benda bergerak supaya kartu grafis bekerja lebih ringan
export function compact(g) {
  g.updateWorldMatrix(true, true); const inv = g.matrixWorld.clone().invert(), tmp = new THREE.Group(), keep = []; g.traverse(o => { if (o.isInstancedMesh || o.isLight || Array.isArray(o.material)) keep.push(o) }); keep.forEach(o => tmp.attach(o))
  const hold = new THREE.Group(); hold.applyMatrix4(inv); while (g.children.length) hold.add(g.children[0]); hold.children.forEach(c => { c.matrixAutoUpdate && c.updateMatrix() })
  // posisi dihitung dari kerangka benda itu sendiri
  hold.matrix.identity(); hold.position.set(0, 0, 0); hold.quaternion.identity(); hold.scale.set(1, 1, 1); mergeStatic(hold, g); keep.forEach(o => g.attach(o)); return g
}
// ukuran kamar dalam meter
export const R = { x: 1.4, z: -4.4, h: 2.45 }
