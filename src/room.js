// Kamar. Satuan meter. Pintu di z = 0, kasur di ujung (z negatif), jendela dan rel di kanan (x positif).
import * as THREE from 'three'
import { box, add, cyl, plane, tube, group, surface, fold, n2, R, compact } from './geo.js'
import { canvasTex, JP, MONO, rng } from './tex.js'
import { buildChair, print, txt, screw, screwUp, glowMat, at } from './gear.js'

export { R }

const label = (text, o = {}) => {
  const w = o.w ?? 256, h = o.h ?? 64
  return new THREE.MeshStandardMaterial({ roughness: .8, transparent: !o.bg, map: canvasTex(w, h, g => {
    if (o.bg) { g.fillStyle = o.bg; g.fillRect(0, 0, w, h) }
    g.fillStyle = o.fg ?? '#1c1a16'; g.font = `${o.weight ?? 600} ${o.size ?? 40}px ${o.font ?? JP}`; g.textAlign = 'center'; g.textBaseline = 'middle'
    text.split('\n').forEach((t, i, a) => g.fillText(t, w / 2, h / 2 + (i - (a.length - 1) / 2) * (o.lh ?? 44)))
  }) })
}
export { label }

export function buildRoom(M, st, dy, act) {
  const { x: X, z: Z, h: H } = R
  // cangkang
  box(st, M.wall, .12, H, -Z + .1, -X - .06, H / 2, Z / 2, { r: 0 })
  box(st, M.wall, 2 * X + .24, H, .12, 0, H / 2, Z - .06, { r: 0 })
  box(st, M.wall, .12, 1.0, -Z + .1, X + .06, .5, Z / 2, { r: 0 })
  box(st, M.wall, .12, H - 2.02, -Z + .1, X + .06, (H + 2.02) / 2, Z / 2, { r: 0 })
  box(st, M.wall, .12, 1.02, .85, X + .06, 1.51, -3.975, { r: 0 }); box(st, M.wall, .12, 1.02, .55, X + .06, 1.51, -.275, { r: 0 })
  box(st, M.ceil, 2 * X + .24, .1, -Z + .3, 0, H + .05, Z / 2, { r: 0 })
  box(st, M.wall, .7, H, .12, -1.05, H / 2, .06, { r: 0 }); box(st, M.wall, .7, H, .12, 1.05, H / 2, .06, { r: 0 }); box(st, M.wall, 1.4, H - 2.1, .12, 0, (H + 2.1) / 2, .06, { r: 0 })
  // tatami dengan tepi kain gelap
  box(st, M.dark, 2.8, .04, -Z, 0, -.03, Z / 2, { r: 0 })
  for (const [x, z, w, d] of [[-.93, -.95, .9, 1.8], [-.02, -.95, .9, 1.8], [.9, -.95, .9, 1.8], [-.93, -2.78, .9, 1.8], [-.02, -2.78, .9, 1.8], [.9, -2.78, .9, 1.8], [-.02, -4.05, 2.7, .7]]) {
    box(st, M.tatami, w - .05, .03, d - .01, x, 0, z, { r: .004 }); box(st, M.black, .025, .031, d - .01, x - w / 2 + .013, 0, z, { r: 0 }); box(st, M.black, .025, .031, d - .01, x + w / 2 - .013, 0, z, { r: 0 })
  }
  // alas logam di ambang pintu
  box(st, M.steel, 1.4, .02, .26, 0, .012, .05); for (let i = 0; i < 9; i++) box(st, M.dark, 1.36, .012, .008, 0, .02, -.05 + i * .026, { r: 0 })

  // ---- jendela: bingkai logam bersudut bulat, karet hitam, ambang tebal, rel cokelat berbaut
  const wz = -2.05, wl = 3
  const hole = (P, x0, x1, y0, y1, r) => { P.moveTo(x0 + r, y0); P.lineTo(x1 - r, y0); P.quadraticCurveTo(x1, y0, x1, y0 + r); P.lineTo(x1, y1 - r); P.quadraticCurveTo(x1, y1, x1 - r, y1); P.lineTo(x0 + r, y1); P.quadraticCurveTo(x0, y1, x0, y1 - r); P.lineTo(x0, y0 + r); P.quadraticCurveTo(x0, y0, x0 + r, y0) }
  const frame = (m, out, ins, d, x, bev) => { const S = new THREE.Shape(); hole(S, ...out); for (const q of ins) { const k = new THREE.Path(); hole(k, ...q); S.holes.push(k) } return add(st, new THREE.ExtrudeGeometry(S, { depth: d, bevelEnabled: !!bev, bevelSize: bev, bevelThickness: bev, bevelSegments: 4, curveSegments: 14 }), m, x, 1.51, wz, { ry: -Math.PI / 2 }) }
  const P1 = [-1.405, -.02, -.43, .43], P2 = [.02, 1.405, -.43, .43], gr = (p, k) => [p[0] - k, p[1] + k, p[2] - k, p[3] + k, .085 + k]
  frame(M.white, [-1.56, 1.56, -.545, .545, .01], [gr([P1[0], P2[1], P1[2], P1[3]], .022)], .075, X + .06, .005); frame(M.black2, [-1.44, 1.44, -.466, .466, .1], [[...P1, .075], [...P2, .075]], .03, X + .052, .004); frame(M.steel, [-1.432, 1.432, -.458, .458, .1], [gr(P1, .007), gr(P2, .007)], .004, X + .0125)
  for (const z of [-1.47, 1.47]) for (const y of [-.4, 0, .4]) { const q = group(st, X - .0205, 1.51 + y, wz + z, -Math.PI / 2); screw(q, M, 0, 0, 0, .0055, z + y * 4) }
  box(st, M.white, .2, .036, wl + .2, X - .055, .985, wz, { r: .011, seg: 4 }); box(st, M.white, .02, .05, wl + .2, X - .145, .966, wz, { r: .007, seg: 3 }); box(st, M.white, .16, .05, wl + .14, X + .02, 2.045, wz, { r: .01 })
  box(st, M.wall, .03, .2, -Z - .1, X - .015, .88, Z / 2, { r: 0 }); for (const [y, h, d] of [[.905, .058, .034], [.83, .038, .046]]) { box(st, M.cab, d, h, -Z - .12, X - d / 2, y, Z / 2, { r: .007, seg: 3 }); for (let i = 0; i < 11; i++) { const q = group(st, X - d, y, -.32 - i * .385, -Math.PI / 2); cyl(q, M.black, .0085, .005, 0, 0, .0015, { rx: Math.PI / 2, seg: 24, r2: .0066 }); cyl(q, M.dark, .0035, .002, 0, 0, .0042, { rx: Math.PI / 2, seg: 6 }) } }
  // tirai
  const blind = group(dy, X - .045, 1.985, wz), slatG = surface(6, 1, (u, v) => { const a = (u - .5) * 2; return [a * .0235, .0045 * (1 - a * a), (.5 - v) * (wl - .06)] })
  const NS = 14, slats = new THREE.InstancedMesh(slatG, M.slat, NS); slats.castShadow = true; slats.receiveShadow = true; slats.frustumCulled = false; blind.add(slats)
  box(blind, M.slat, .058, .038, wl - .04, 0, .012, 0, { r: .004 }); const rail = box(blind, M.slat, .05, .014, wl - .06, 0, -.4, 0, { r: .005 })
  const cords = [-1.25, -.42, .42, 1.25].flatMap(z => [-.021, .021].map(x => cyl(blind, M.black, .0011, 1, x, 0, z, { seg: 5 })))
  const mm = new THREE.Matrix4(), qq = new THREE.Quaternion(), ax = new THREE.Vector3(0, 0, 1)
  const setBlind = k => { // k = 0 turun, 1 terangkat
    const drop = .46 - k * .37; qq.setFromAxisAngle(ax, .34 - k * .34)
    for (let i = 0; i < NS; i++) { mm.compose(new THREE.Vector3(0, -.02 - drop * (i + 1) / (NS + 1), 0), qq, new THREE.Vector3(1, 1, 1)); slats.setMatrixAt(i, mm) }
    slats.instanceMatrix.needsUpdate = true; rail.position.y = -.03 - drop; cords.forEach(c => { c.scale.y = drop; c.position.y = -drop / 2 - .02 })
  }
  setBlind(0)
  act.blind = { set: setBlind, group: blind }

  // ---- lemari atas
  box(st, M.white, .4, .03, 3.85, X - .2, 2.035, -2.45); box(st, M.white, .4, .03, 3.85, X - .2, 2.42, -2.45)
  for (let i = 0; i <= 4; i++) box(st, M.cab, .39, .37, .02, X - .2, 2.225, -.54 - i * .955)
  box(st, M.dark, .01, .36, 3.8, X - .008, 2.225, -2.45, { r: 0 })
  act.upper = []
  for (let i = 0; i < 4; i++) {
    const p = group(i === 1 || i === 2 ? dy : st, X - .4, 2.41, -1.02 - i * .955)
    box(p, i === 1 || i === 2 ? M.cab : M.white, .02, .355, .93, 0, -.18, 0, { r: .006 }); box(p, M.steel, .015, .018, .14, -.018, -.31, 0)
    if (i === 1 || i === 2) act.upper.push(compact(p))
  }
  // lampu kecil di bawah lemari
  box(st, new THREE.MeshStandardMaterial({ color: 0x111111, emissive: 0xbfeee2, emissiveIntensity: 1.6 }), .03, .012, .6, X - .3, 2.015, -1.0, { cast: false })

  // ---- dinding ujung
  box(st, M.dark, 1.2, 1.38, .03, .2, 1.33, Z + .012, { r: .006 }); box(st, M.panel, 1.12, 1.3, .034, .2, 1.33, Z + .036, { r: .02, seg: 5 }); box(st, M.dark, .02, 1.36, .05, -.38, 1.33, Z + .04, { r: .004 })
  print(st, 160, 90, .2, 1.4, Z + .0534, c => txt(c, '07', 80, 47, 62, { f: 'Arial', w: 600, fill: 'rgba(38,31,24,.78)' }), { px: 6 }); for (const y of [1.16, 1.2]) cyl(st, M.black, .0045, .003, .18, y, Z + .0535, { rx: Math.PI / 2, seg: 12 })
  for (const x of [-.32, .72]) for (const y of [.73, 1.13, 1.53, 1.93]) { cyl(st, M.dark, .0125, .006, x, y, Z + .055, { rx: Math.PI / 2, seg: 20, r2: .0105 }); cyl(st, M.steel, .007, .004, x, y, Z + .0585, { rx: Math.PI / 2, seg: 6 }) }
  // lampu merah: relung, dudukan kuningan, tabung kaca
  box(st, M.red, .34, 1.5, .03, -.62, 1.25, Z + .015); box(st, M.red, .13, 1.0, .022, -.6, 1.35, Z + .036, { r: .008 }); box(st, M.dark, .052, .98, .02, -.6, 1.35, Z + .05, { r: .004 })
  const tubeMat = new THREE.MeshStandardMaterial({ color: 0x220000, emissive: 0xff3418, emissiveIntensity: 7 }); cyl(st, tubeMat, .0185, .86, -.6, 1.35, Z + .088, { cast: false, recv: false, seg: 28 }); for (const s of [-1, 1]) { const y = 1.35 + s * .45; box(st, M.cream, .062, .046, .066, -.6, y, Z + .078, { r: .006, seg: 3 }); cyl(st, M.brass, .0225, .024, -.6, y - s * .03, Z + .088, { seg: 28 }); const q = group(st, -.6, y, Z + .111); screw(q, M, 0, 0, .0006, .005, s) }
  // papan lampu dalam rumah logam
  const sg = group(st, .06, 2.14, Z + .1), sw = 1.64, sh = .33; box(sg, M.black, sw, sh, .14, 0, 0, 0, { r: .008 }); for (const s of [-1, 1]) { box(sg, M.dark, sw + .05, .026, .19, 0, s * (sh / 2 + .006), .008, { r: .005 }); box(sg, M.dark, .024, sh + .03, .19, s * (sw / 2 + .012), 0, .008, { r: .005 }); for (const x of [-.78, 0, .78]) screwUp(sg, M, x, s * (sh / 2 + .0195), .06, .006); box(sg, M.steel, .035, .1, .03, s * .62, sh / 2 + .05, -.02, { r: .003 }) }
  const signTex = canvasTex(2048, 384, () => { }), signMat = new THREE.MeshBasicMaterial({ map: signTex, toneMapped: true }); signMat.color.setScalar(2.6); const signMesh = plane(dy, signMat, sw - .04, .3, .06, 2.14, Z + .1715, { recv: false }); act.sign = { tex: signTex, tex2: canvasTex(2048, 384, () => { }), mesh: signMesh }
  // pelat suara bundar
  { const q = group(st, 1.06, 1.9, Z + .02); box(q, M.caseDark, .165, .19, .05, 0, 0, .012, { r: .018, seg: 5 }); cyl(q, M.dark, .062, .008, 0, 0, .039, { rx: Math.PI / 2, seg: 48 }); add(q, new THREE.TorusGeometry(.062, .005, 10, 56), M.knobCap, 0, 0, .04); for (let i = 0; i < 4; i++) add(q, new THREE.TorusGeometry(.012 + i * .0125, .0016, 6, 40), M.black, 0, 0, .0435); for (const x of [-1, 1]) for (const y of [-1, 1]) screw(q, M, x * .068, y * .08, .0375, .0045, x + y * 3) }
  // stop kontak bundar, colokan, kabel, kotak sambungan
  { const q = group(st, .84, 1.8, Z + .012); box(q, M.grey, .125, .25, .02, 0, 0, .004, { r: .006 }); box(q, M.caseGreen, .11, .235, .034, 0, 0, .022, { r: .01, seg: 4 }); cyl(q, M.dark, .038, .014, 0, .038, .044, { rx: Math.PI / 2, seg: 44 }); cyl(q, M.black, .031, .006, 0, .038, .053, { rx: Math.PI / 2, seg: 44 }); box(q, M.mark, .004, .026, .006, 0, .05, .057, { r: .001, rz: .5 }); print(q, 80, 26, 0, .094, .0394, c => { txt(c, '電源', 40, 9, 12); txt(c, '100V 15A', 40, 20, 7) }); cyl(q, M.rubber, .019, .036, 0, -.052, .052, { rx: Math.PI / 2, seg: 30, r2: .016 }); for (const x of [-1, 1]) for (const y of [-1, 1]) screw(q, M, x * .044, y * .105, .0396, .004, x * 2 + y)
    const cb = [[.84, 1.748, Z + .08], [.842, 1.7, Z + .1], [.85, 1.62, Z + .045], [.848, 1.4, Z + .03], [.842, 1.2, Z + .03], [.842, 1.08, Z + .036]]; tube(st, M.rubber, cb, .0085, { n: 90, seg: 14 }); for (const y of [1.55, 1.24]) { box(st, M.steel, .062, .018, .003, .846, y, Z + .014, { r: .001 }); add(st, new THREE.TorusGeometry(.0105, .0018, 8, 24, Math.PI), M.steel, .846, y, Z + .03, { ry: Math.PI / 2, rx: 0 }); for (const s of [-1, 1]) screw(st, M, .846 + s * .023, y, Z + .0162, .004, y + s) }
    const j = group(st, .845, 1.0, Z + .01); cyl(j, M.brass, .0125, .03, 0, .082, .026, { seg: 6 }); box(j, M.cream, .105, .13, .05, 0, 0, .024, { r: .008, seg: 4 }); print(j, 62, 42, 0, 0, .0496, c => { c.strokeStyle = '#3a3222'; c.lineWidth = .8; c.strokeRect(1.5, 1.5, 59, 39); txt(c, '検査済', 31, 14, 13); txt(c, '97.11.07', 31, 30, 9) }, { bg: '#d2c27c' }); for (const x of [-1, 1]) for (const y of [-1, 1]) screw(j, M, x * .04, y * .052, .0496, .0052, x + y * 2) }
  box(st, M.dark, .012, .5, .006, .74, 1.44, Z + .058, { r: .002 }); for (const y of [1.22, 1.66]) screw(st, M, .74, y, Z + .0618, .005, y)
  // pipa hitam tebal dengan klem kuningan, naik lalu menikung mengikuti langit-langit
  const bend = (m, r, x, z, y0, y1, zEnd, R0 = .16) => { const p = [[x, y0, z], [x, (y0 + y1) / 2, z], [x, y1 - R0, z]]; for (let i = 1; i < 6; i++) { const a = i / 6 * Math.PI / 2; p.push([x, y1 - R0 + Math.sin(a) * R0, z + R0 - Math.cos(a) * R0]) } p.push([x, y1, z + R0], [x, y1, (z + zEnd) / 2], [x, y1, zEnd]); tube(st, m, p, r, { n: 140, seg: 26 }); for (const y of [y0 + .1, y1 - R0 - .06, (y0 + y1) / 2]) { cyl(st, M.brass, r + .0045, .026, x, y, z, { seg: 32 }); box(st, M.brass, .07, .022, .004, x + (x < 0 ? -.03 : .03), y, z - r - .004, { r: .001 }) } for (const q of [.12, .5, .85]) { const zz = z + R0 + (zEnd - z - R0) * q; add(st, new THREE.CylinderGeometry(r + .009, r + .009, .03, 32), M.pipe, x, y1, zz, { rx: Math.PI / 2 }); for (let i = 0; i < 6; i++) { const a = i * 1.047; cyl(st, M.dark, .005, .04, x + Math.cos(a) * (r + .003), y1 + Math.sin(a) * (r + .003), zz, { rx: Math.PI / 2, seg: 6 }) } } }
  bend(M.pipeBlack, .056, -X + .085, -2.86, .02, 2.2, -.2, .2); bend(M.pipeBlack, .033, -X + .06, -3.42, 1.06, 2.3, -.3, .15); bend(M.pipeBlack, .026, -X + .24, -4.3, 1.28, 2.08, -3.7, .1)
  for (const [x, y, z] of [[-X + .06, 1.0, -3.42], [-X + .24, 1.22, -4.3]]) { box(st, M.caseDark, .13, .13, .11, x, y, z, { r: .02, seg: 4 }); cyl(st, M.dark, .042, .02, x, y + .072, z, { seg: 6 }); for (const s of [-1, 1]) { const q = group(st, x + .065, y + s * .045, z + s * .035, Math.PI / 2); screw(q, M, 0, 0, .0005, .005, s) } }
  // pipa langit-langit dengan sambungan berbaut
  for (const [m, x, y, r] of [['pipeRed', -.92, 2.335, .055], ['pipe', -.75, 2.31, .07], ['pipe', -.56, 2.365, .04], ['pipeRed', .52, 2.385, .035], ['pipe', .64, 2.38, .026]]) { cyl(st, M[m], r, 4.2, x, y, Z / 2 - .05, { rx: Math.PI / 2, seg: 36 }); for (let i = 0; i < 4; i++) { const z = -.45 - i * 1.13; for (const o of [-.012, .012]) cyl(st, M[m], r + .018, .02, x, y, z + o, { rx: Math.PI / 2, seg: 36 }); for (let k = 0; k < 8; k++) { const a = k * .785; cyl(st, M.steel, .0055, .056, x + Math.cos(a) * (r + .0085), y + Math.sin(a) * (r + .0085), z, { rx: Math.PI / 2, seg: 6 }) } box(st, M.steel, .02, 2.45 - y, .003, x + r + .004, (2.45 + y) / 2, z + .3, { r: 0 }); add(st, new THREE.CylinderGeometry(r + .003, r + .003, .024, 30, 1, true), M.steel, x, y, z + .3, { rx: Math.PI / 2 }) } }
  // berkas kabel melendut di atas papan
  for (let i = 0; i < 15; i++) { const a = i * .73, y = 2.4 - (i % 5) * .012, sag = .05 + (i % 4) * .022, z0 = Z + .16 + (i % 5) * .022, w = Math.sin(a * 5) * .018; tube(st, i % 6 === 2 ? M.cableRed : i % 3 ? M.rubber : M.black, [[-1.38, y - .04, z0], [-1.0, y - sag * .6 + w, z0 + .02], [-.55, y - sag - w, z0 + .01], [-.05, y - .01 + w * .4, z0 + .02], [.45, y - sag * .95 + w, z0], [.92, y - .015 - w * .5, z0 + .02], [1.38, y - sag * .8, z0]], .0055 + (i % 4) * .0024, { n: 80, seg: 10 }) } for (const x of [-1.0, -.05, .92]) { box(st, M.steel, .02, .12, .16, x, 2.375, Z + .2, { r: .002 }) }
  for (const z of [-1.5, -2.9]) box(st, M.dark, 2.8, .08, .1, 0, 2.41, z)
  box(st, M.dark, .5, .05, .9, .05, 2.4, -2.2, { r: .01 }); box(st, M.grey, .4, .02, .8, .05, 2.372, -2.2)

  // ---- dinding kiri: kotak listrik, panel, lampu
  for (const [z, y, w, h, t, no] of [[-.7, 1.86, .54, .66, '主電源', 'KB-01'], [-1.32, 1.83, .42, .56, '変電盤', 'KB-02']]) {
    const q = group(st, -X, y, z, Math.PI / 2); box(q, M.caseDark, w, h, .17, 0, 0, .085, { r: .014, seg: 4 }); box(q, M.caseDark, w - .035, h - .035, .012, 0, 0, .175, { r: .005, seg: 3 }); box(q, M.black, .003, h - .06, .003, w / 2 - .03, 0, .1815, { r: 0 }); for (const s of [-1, 1]) box(q, M.hinge, .012, .06, .014, -w / 2 + .006, s * h * .3, .176, { r: .004 })
    print(q, 150, 62, -.03, h * .33, .1816, c => { c.strokeStyle = '#3a3222'; c.lineWidth = 1.2; c.strokeRect(3, 3, 144, 56); txt(c, t, 75, 27, 34); txt(c, no, 75, 50, 10) }, { bg: '#b9b292', rough: .8 })
    for (let i = 0; i < 3; i++) { const e = group(q, -w * .28 + i * w * .25, .05 - i * h * .1, .181); box(e, M.black, .058, .078, .012, 0, 0, .004, { r: .005 }); box(e, M.dark, .046, .064, .01, 0, 0, .012, { r: .004 }); const k = box(e, M.ivory, .034, .046, .026, 0, 0, .021, { r: .005, seg: 4 }); k.rotation.x = i === 1 ? -.38 : .38; box(e, glowMat(...(i === 1 ? [.25, .06, .02] : [.3, 2.6, 1.1])), .008, .008, .004, 0, .052, .003, { r: .001, cast: false }) }
    print(q, 120, 46, .06, -h * .36, .1816, c => { txt(c, '警告', 24, 16, 17, { fill: '#c9b13a' }); txt(c, '高電圧', 76, 16, 17, { fill: '#d9d2b8' }); txt(c, 'HIGH VOLTAGE 200V', 60, 36, 9.4, { fill: '#a9a48e' }) })
    for (const a of [-1, 1]) for (const b of [-1, 1]) screw(q, M, a * (w / 2 - .02), b * (h / 2 - .022), .1816, .006, a * 2 + b)
    for (const o of [-.1, .02, .12]) { tube(st, M.pipeBlack, [[-X + .08, y + h / 2 - .01, z + o], [-X + .08, 2.45, z + o]], .017, { seg: 18 }); cyl(st, M.steel, .024, .02, -X + .08, y + h / 2 + .008, z + o, { seg: 6 }) }
  }
  { // peta jalur kereta dalam bingkai, dan gambar kabel yang ditempel
    const q = group(st, -X, 1.03, -.7, Math.PI / 2); for (const e of [-1, 1]) { box(q, M.red, .035, .86, .035, e * .245, 0, .018, { r: .006 }); box(q, M.red, .525, .035, .035, 0, e * .43, .018, { r: .006 }) }
    print(q, 456, 826, 0, 0, .012, c => { c.fillStyle = '#d8d1b6'; c.fillRect(0, 0, 456, 826); c.fillStyle = '#7d1c1a'; c.fillRect(0, 0, 456, 92); txt(c, '神田夜間線 路線図', 228, 40, 40, { fill: '#efe6cc', w: 800 }); txt(c, 'KANDA NIGHT LINE  /  ROUTE MAP 07', 228, 73, 15, { fill: '#efe6cc' }); const L = [['#a5231d', [[60, 170], [150, 170], [240, 260], [240, 520], [330, 610], [400, 610]]], ['#1f6a5f', [[400, 160], [330, 230], [150, 230], [70, 310], [70, 560], [160, 650], [380, 650]]], ['#c08a2a', [[60, 440], [180, 440], [300, 320], [410, 320]]], ['#2d4a7d', [[130, 730], [130, 520], [240, 410], [400, 410], [400, 540]]]]; for (const [col, p] of L) { c.strokeStyle = col; c.lineWidth = 9; c.lineJoin = 'round'; c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); p.forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 8, 0, 7); c.fillStyle = '#efe9d6'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#222'; c.stroke() }) } const N = ['秋葉原', '御茶ノ水', '淡路町', '小川町', '岩本町', '新日本橋', '三越前', '末広町', '上野', '東京']; [[60, 150], [175, 158], [270, 262], [270, 520], [330, 595], [330, 218], [96, 560], [160, 672], [300, 300], [400, 392]].forEach(([x, y], i) => txt(c, N[i], x, y, 15)); c.fillStyle = '#a5231d'; c.beginPath(); c.arc(240, 410, 17, 0, 7); c.fill(); txt(c, '神田', 240, 411, 14, { fill: '#fff', w: 800 }); for (let i = 0; i < 7; i++) { c.fillStyle = 'rgba(40,34,24,.55)'; c.fillRect(44, 752 + i * 9, 368 - (i * 53 % 120), 2.4) } }, { bg: '#d8d1b6', px: 3.4, rough: .32 })
    const w = group(st, -X, .98, -1.31, Math.PI / 2, 0); print(w, 380, 540, 0, 0, .0165, c => { c.fillStyle = '#1d3a55'; c.fillRect(0, 0, 380, 540); c.strokeStyle = 'rgba(190,215,225,.22)'; c.lineWidth = .7; for (let i = 0; i < 20; i++) { c.beginPath(); c.moveTo(i * 20, 0); c.lineTo(i * 20, 540); c.moveTo(0, i * 28); c.lineTo(380, i * 28); c.stroke() } const r = rng(12), W = '#cfe2ea'; c.strokeStyle = W; c.lineWidth = 1.6; c.strokeRect(12, 12, 356, 516); txt(c, '通信配線図', 190, 40, 26, { fill: W }); txt(c, 'WIRING DIAGRAM / KANDA 07', 190, 62, 11, { fill: W }); for (let i = 0; i < 9; i++) { const x = 40 + (i % 3) * 112, y = 100 + (i / 3 | 0) * 118; c.strokeRect(x, y, 76, 46); txt(c, ['受信', '同期', '電源', '増幅', '表示', '記録', '送信', '端子', '接地'][i], x + 38, y + 24, 16, { fill: W }); for (let k = 0; k < 4; k++) { c.beginPath(); c.arc(x + 10 + k * 18, y + 52, 3, 0, 7); c.stroke(); c.beginPath(); c.moveTo(x + 10 + k * 18, y + 55); const yy = y + 66 + k * 9; c.lineTo(x + 10 + k * 18, yy); c.lineTo(Math.min(362, x + 60 + r() * 110), yy); c.stroke() } } c.strokeRect(210, 470, 146, 46); txt(c, 'ODIE  2026', 283, 486, 14, { fill: W }); txt(c, '縮尺 1:7', 283, 504, 11, { fill: W }) }, { bg: '#1d3a55', px: 5, rough: .85 }); for (const a of [-1, 1]) for (const b of [-1, 1]) box(w, M.cream, .05, .02, .0006, a * .18, b * .262, .0178, { r: 0, rz: a * b * .7, cast: false })
  }
  tube(st, M.black, [[-X + .06, .6, -1.3], [-X + .12, .45, -1.22], [-X + .1, .35, -1.05], [-X + .05, .5, -.95]], .012)
  // relung dengan lampu kertas
  box(st, M.dark, .06, 1.2, .36, -X + .02, 1.2, -2.28, { r: .01 }); box(st, M.red, .1, 1.24, .035, -X + .05, 1.2, -2.47); box(st, M.red, .1, 1.24, .035, -X + .05, 1.2, -2.09); box(st, M.red, .1, .035, .4, -X + .05, 1.82, -2.28)
  const lampMat = new THREE.MeshStandardMaterial({ color: 0x3a1408, emissive: 0xff7a30, emissiveIntensity: 1.05 })
  box(st, lampMat, .06, .82, .13, -X + .1, 1.25, -2.28, { r: .02, cast: false, recv: false }); for (const y of [.83, 1.12, 1.4, 1.67]) box(st, M.black, .066, .008, .136, -X + .1, y, -2.28, { r: 0, cast: false })
  for (let z = -.35; z > -4.3; z -= .93) box(st, M.dark, .02, 2.45, .035, -X + .005, 1.22, z, { r: 0 })
  tube(st, M.pipeBlack, [[-X + .06, 2.16, -1.76], [-X + .06, 1.4, -1.76], [-X + .06, .1, -1.76]], .042, { seg: 26 }); for (const y of [.95, 1.5, 1.98]) cyl(st, M.brass, .046, .024, -X + .06, y, -1.76, { seg: 30 }); tube(st, M.pipeBlack, [[-X + .045, 2.16, -1.89], [-X + .045, 1.2, -1.89]], .024, { seg: 20 })

  // ---- pintu
  for (const x of [-.735, .735]) box(st, M.dark, .07, 2.16, .2, x, 1.08, .05, { r: .01 })
  box(st, M.dark, 1.54, .09, .2, 0, 2.145, .05, { r: .01 })
  const mkLeaf = (x, z) => {
    const g = group(dy, x, 1.045, z); box(g, M.red, .72, 2.07, .035, 0, 0, 0, { r: .006 })
    for (const s of [1, -1]) { box(g, M.dark, .7, .03, .006, 0, -.98, s * .019, { r: 0 }); box(g, M.steel, .055, .2, .01, -s * 0 - .27, .0, s * .019, { r: .004 }); box(g, M.black, .032, .165, .012, -.27, 0, s * .0205, { r: .004 }) }
    return g
  }
  // sisi +x bergeser ke belakang sisi -x
  const leafA = mkLeaf(-.35, .075), leafB = mkLeaf(.35, .03); leafB.children.forEach(() => { })
  compact(leafA); compact(leafB); act.door = { leaf: leafB, fixed: leafA, set: k => { leafB.position.x = .35 - k * .7 } }
  // samping pintu, dilihat saat balik badan
  const back = (m, w, h, x, y, z = -.004) => plane(st, m, w, h, x, y, z, { ry: Math.PI })
  box(st, M.black, .14, .075, .012, -.9, 1.62, -.008); back(label('神田', { fg: '#cfc8b4', size: 60, w: 200, h: 100 }), .12, .06, -.9, 1.62, -.0155)
  box(st, M.cream, .07, .11, .02, -.9, 1.45, -.01); box(st, M.dark, .03, .04, .01, -.9, 1.45, -.023)
  cyl(st, M.brass, .008, .06, -1.1, 1.68, -.03, { rx: Math.PI / 2 })
  add(st, surface(24, 40, (u, v) => { const w = .15 + (1 - v) * .1, a = (u - .5) * 2; return [-1.1 + a * w * (.6 + .4 * Math.min(1, (1 - v) * 6)), 1.66 - (1 - v) * .85, -.05 - Math.cos(a * 1.4) * .05 - fold(u * 3, v * .6) * .045, u, v] }), M.coat)

  // ---- kasur
  const top = .5, fz = -3.22, bx0 = -1.36, bx1 = .82
  box(st, M.cab, bx1 - bx0, .3, 1.1, (bx0 + bx1) / 2, .17, -3.8); box(st, M.sheet, bx1 - bx0 - .02, .2, 1.1, (bx0 + bx1) / 2, .4, -3.8, { r: .06, seg: 4 })
  const drape = (x, s, amp, thick, low) => { // s: jarak dari dinding ujung ke depan, lalu jatuh
    const L = -fz + Z + .04 + .0, d = 4.36 + fz, f = fold(x * 1.5, s * 1.5), rad = .07
    let y, z; if (s < d) { z = -4.36 + s; y = top + thick } else { const t = s - d, k = Math.min(1, t / .11); z = fz + Math.sin(k * 1.57) * rad; y = top + thick - (1 - Math.cos(k * 1.57)) * rad - Math.max(0, t - .11) }
    const nrm = s < d ? 0 : Math.min(1, (s - d) / .11); y += f * amp * (1 - nrm); z += f * amp * nrm * 1.1 + thick * nrm; return [x, Math.max(low, y), z]
  }
  add(st, surface(240, 180, (u, v) => { const x = bx0 + .01 + u * (bx1 - bx0 - .03), s = (1 - v) * 1.45; const p = drape(x, s, .075, .012, .14); return [...p, x, s] }), M.sheet)
  add(st, surface(300, 280, (u, v) => {
    const s = (1 - v) * 1.62 + .12; let x = -.33 + u * 1.2 + Math.sin(s * 5) * .05 * (1 - u); const heap = Math.sin(Math.min(1, u * 1.15) * Math.PI) * .13 + .05
    const pf = Math.pow(Math.abs(Math.sin(x * Math.PI / .15) * Math.sin(s * Math.PI / .15)), .42) * .022; const p = drape(x, s, .1, .022 + pf + heap * (s < 1.2 ? 1 : .55), .06 + n2(x * 5, 1) * .12); if (x > bx1 - .02) { p[1] -= (x - bx1 + .02) * 2.2; p[0] = bx1 - .02 + (x - bx1 + .02) * .35 }
    if (u < .06 || v > .95) p[1] -= .03; return [...p, x, s]
  }), M.blanket)
  const pillow = (m, x, y, z, sx, sy, sz, ry, rx = 0, rz = 0) => {
    const g = new THREE.SphereGeometry(1, 64, 40), p = g.attributes.position, uv = g.attributes.uv, k = v => Math.sign(v) * Math.pow(Math.abs(v), .55)
    for (let i = 0; i < p.count; i++) { let a = k(p.getX(i)), b = p.getY(i), c = k(p.getZ(i)); const e = Math.max(Math.abs(a), Math.abs(c)); b *= Math.pow(1 - Math.min(1, e) ** 4 * .85, .8); const f = fold(a * 1.4 + x * 9, c * 1.4) * .13; p.setXYZ(i, a * sx, (b + f * Math.sign(b) * .9) * sy, c * sz); uv.setXY(i, a * sx, c * sz) }
    g.computeVertexNormals(); add(st, g, m, x, y, z, { ry, rx, rz })
  }
  pillow(M.sheet, -1.0, .62, -3.72, .3, .1, .2, .5, 0, .1); pillow(M.redPillow, -.78, .67, -4.14, .29, .11, .2, -.15, 1.05); pillow(M.redPillow, -.22, .67, -4.16, .27, .11, .19, .15, 1.1); pillow(M.redPillow, .18, .64, -4.1, .24, .1, .17, .4, .9)

  // ---- lemari laci: tutup kayu tebal, muka laci bertingkat, gagang krom, pelat label
  const cx = -1.12, cz = -1.62, cw = .52, cd = .58, ch = .8
  box(st, M.cabGreen, cw, .03, cd, cx, .075, cz); box(st, M.cabGreen, .02, ch - .06, cd, cx - cw / 2 + .01, ch / 2 + .03, cz); box(st, M.cabGreen, .02, ch - .06, cd, cx + cw / 2 - .01, ch / 2 + .03, cz); box(st, M.cabGreen, cw, ch - .06, .02, cx, ch / 2 + .03, cz - cd / 2 + .01)
  box(st, M.cab, cw + .04, .036, cd + .045, cx, ch + .014, cz + .004, { r: .011, seg: 5 }); box(st, M.steel, cw + .012, .012, cd + .014, cx, ch - .008, cz + .002, { r: .003 }); box(st, M.dark, cw - .04, .06, cd - .04, cx, .03, cz)
  { const q = group(st, cx + cw / 2, .43, cz, Math.PI / 2); box(q, M.cabGreen, cd - .07, .62, .008, 0, 0, .002, { r: .003 }); for (const s of [-1, 1]) cyl(q, M.steel, .007, .05, -cd / 2 + .045, s * .22, .008, { seg: 18 }); box(q, M.dark, .024, .075, .003, cd / 2 - .075, .03, .0065, { r: .001 }); cyl(q, M.chrome, .0085, .01, cd / 2 - .075, .04, .0105, { rx: Math.PI / 2, seg: 24 }); box(q, M.black, .002, .007, .001, cd / 2 - .075, .04, .0158, { r: 0 }); for (const a of [-1, 1]) for (const b of [-1, 1]) screw(q, M, a * (cd / 2 - .05), b * .295, .0064, .0045, a + b * 3) }
  act.drawers = []
  const hs = [.2, .235, .235]; let dyy = ch - .015
  hs.forEach((h, i) => {
    dyy -= h; const g = group(dy, cx, dyy + h / 2, cz + cd / 2); dyy -= .008; const w = cw - .046, H = h - .006
    box(g, M.cabGreen, w, H, .02, 0, 0, 0, { r: .006, seg: 4 }); for (const s of [-1, 1]) { box(g, M.cabGreen, w - .036, .013, .007, 0, s * (H / 2 - .024), .0125, { r: .003, seg: 3 }); box(g, M.cabGreen, .013, H - .036, .007, s * (w / 2 - .024), 0, .0125, { r: .003, seg: 3 }) }
    for (const s of [-1, 1]) { cyl(g, M.chrome, .0125, .004, s * .068, .037, .012, { rx: Math.PI / 2, seg: 32 }); cyl(g, M.chrome, .0095, .004, s * .068, .037, .0155, { rx: Math.PI / 2, seg: 32, r2: .007 }) } tube(g, M.chrome, [[-.068, .037, .014], [-.068, .037, .03], [-.066, .036, .038], [-.058, .035, .0425], [0, .0335, .0445], [.058, .035, .0425], [.066, .036, .038], [.068, .037, .03], [.068, .037, .014]], .0056, { n: 90, seg: 16 })
    box(g, M.steel, .118, .05, .003, 0, -.03, .0115, { r: .002 }); for (const s of [-1, 1]) screw(g, M, s * .0525, -.03, .0132, .0034, s + i); print(g, 88, 34, 0, -.03, .0133, c => { txt(c, 'KS-07 / 0' + (i + 1), 44, 12, 11.5, { w: 700 }); txt(c, ['工具', '部品', '書類'][i], 44, 26, 9) }, { bg: '#d5cba6' })
    box(g, M.dark, w - .024, .01, cd - .06, 0, -h / 2 + .02, -cd / 2 + .02); for (const s of [-1, 1]) { box(g, M.dark, .006, h - .06, cd - .06, s * (w / 2 - .012), -.015, -cd / 2 + .02); box(g, M.steel, .003, .014, cd - .08, s * (w / 2 - .0065), -.02, -cd / 2 + .02, { r: 0 }) } box(g, M.dark, w - .024, h - .06, .008, 0, -.015, -cd + .06)
    compact(g); act.drawers.push({ g, z0: g.position.z, h, out: .3 })
  })

  // ---- meja panjang
  const dz0 = -4.1, dz1 = -.18, dl = dz1 - dz0, dzc = (dz0 + dz1) / 2
  box(st, M.desk, .62, .04, dl, X - .31, .765, dzc, { r: .008 }); box(st, M.steel, .02, .05, dl + .004, X - .619, .763, dzc, { r: .007, seg: 4 }); box(st, M.cab, .016, .05, dl, X - .605, .725, dzc, { r: .004 })
  for (let i = 0; i < 11; i++) { const q = group(st, X - .6295, .761, dz1 - .12 - i * .37, -Math.PI / 2); cyl(q, M.dark, .0085, .004, 0, 0, .0015, { rx: Math.PI / 2, seg: 24, r2: .007 }); cyl(q, M.black, .0036, .002, 0, 0, .0034, { rx: Math.PI / 2, seg: 6 }) }
  box(st, M.paleGreen, .56, .7, .04, X - .3, .37, -4.0); box(st, M.paleGreen, .5, .5, .8, X - .27, .47, -3.42); for (const y of [.62, .38]) { box(st, M.beige, .02, .2, .74, X - .525, y, -3.42); box(st, M.steel, .02, .016, .16, X - .54, y + .02, -3.42) }
  // laci meja dan dinding samping
  box(st, M.cab, .5, .17, .42, X - .29, .655, -.45); box(st, M.beige, .02, .15, .39, X - .545, .655, -.45); box(st, M.steel, .018, .014, .11, X - .56, .665, -.45); box(st, M.dark, .5, .72, .03, X - .29, .38, -.2)
  // kulkas: rumah krem, ruang putih bergaris, rak tebal, lampu di dalam
  const fx = X - .3, fzc = -1.0, fw = .56, fh = .66, F0 = X - .555, IN = M.fridge
  for (const [w, h, d, x, y, z] of [[.51, .028, fw, fx + .005, .062, fzc], [.51, .028, fw, fx + .005, fh + .062, fzc], [.51, fh, .024, fx + .005, .392, fzc - fw / 2 + .012], [.51, fh, .024, fx + .005, .392, fzc + fw / 2 - .012]]) box(st, M.beige, w, h, d, x, y, z, { r: .006 })
  const iy0 = .092, iy1 = .69, iz = fw / 2 - .036, xb = X - .085; box(st, IN, .012, iy1 - iy0, 2 * iz, xb, (iy0 + iy1) / 2, fzc, { r: 0 }); box(st, IN, .45, .012, 2 * iz + .02, fx - .02, iy0, fzc, { r: .003 }); box(st, IN, .45, .012, 2 * iz + .02, fx - .02, iy1, fzc, { r: .003 }); for (const s of [-1, 1]) box(st, IN, .45, iy1 - iy0, .012, fx - .02, (iy0 + iy1) / 2, fzc + s * iz, { r: .003 })
  for (let i = 0; i < 9; i++) { const y = .16 + i * .058; box(st, IN, .008, .007, 2 * iz - .08, xb - .008, y, fzc, { r: .003, seg: 3 }); if (i % 2 === 0) for (const s of [-1, 1]) box(st, IN, .34, .008, .008, fx - .01, y, fzc + s * (iz - .008), { r: .0035, seg: 3 }) }
  for (let i = 0; i < 8; i++) box(st, M.black, .003, .006, .018, xb - .008, .645, fzc - .12 + i * .034, { r: .002 }); box(st, M.black, .003, .008, .05, xb - .008, .132, fzc, { r: .003 })
  for (const y of [.32, .52]) { box(st, IN, .37, .009, 2 * iz - .02, fx - .005, y, fzc, { r: .003 }); box(st, M.ivory, .012, .022, 2 * iz - .012, fx - .19, y, fzc, { r: .004, seg: 3 }); for (const s of [-1, 1]) box(st, IN, .37, .016, .008, fx - .005, y + .002, fzc + s * (iz - .012), { r: .003 }) }
  const flm = new THREE.MeshStandardMaterial({ color: 0xf4f4ea, emissive: 0xeafff4, emissiveIntensity: 0 }); box(dy, flm, .02, .014, .2, xb - .014, .672, fzc, { r: .005, cast: false, recv: false }); for (const s of [-1, 1]) box(st, M.rubber, .01, fh - .02, .012, F0 + .004, .392, fzc + s * (fw / 2 - .012), { r: .003 }); for (const y of [.068, .716]) box(st, M.rubber, .01, .012, fw - .02, F0 + .004, y, fzc, { r: .003 })
  const fr = group(dy, F0 - .012, .392, fzc - fw / 2); box(fr, M.beige, .034, fh + .012, fw - .006, -.008, 0, fw / 2, { r: .012, seg: 5 }); { const q = group(fr, -.0255, 0, fw / 2, -Math.PI / 2); for (const s of [-1, 1]) { cyl(q, M.chrome, .011, .018, s * .058, .235, .006, { rx: Math.PI / 2, seg: 28 }) } const hs2 = new THREE.CapsuleGeometry(.0125, .13, 8, 24); add(q, hs2, M.chrome, 0, .235, .0225, { rz: Math.PI / 2 }).scale.z = .7; print(q, 150, 30, -.13, .295, .0006, c => { txt(c, '冷蔵 / COLD', 75, 16, 17, { fill: '#d5ceb6', w: 700 }) }, { bg: '#1c1d1b' }); for (const y of [-.29, .16]) screw(q, M, -.235, y, .0004, .005, y * 9) }
  { const D2 = [fw / 2]; box(fr, IN, .014, fh - .06, fw - .07, .015, 0, fw / 2, { r: .005, seg: 3 }); for (const y of [-.27, -.06, .13]) { box(fr, IN, .05, .008, fw - .1, .044, y, fw / 2, { r: .003 }); box(fr, M.ivory, .006, .05, fw - .1, .07, y + .022, fw / 2, { r: .003 }); for (const s of [-1, 1]) box(fr, IN, .05, .05, .006, .044, y + .022, fw / 2 + s * (fw / 2 - .05), { r: .003 }) } } for (const y of [-.31, .31]) cyl(fr, M.steel, .009, .03, .004, y, .004, { seg: 18 })
  compact(fr); act.fridge = { g: fr, pos: [fx, .392, fzc], lamp: flm }

  buildChair(M, dy, act)

  // debu cahaya
  const dot = canvasTex(32, 32, g => { const q = g.createRadialGradient(16, 16, 0, 16, 16, 16); q.addColorStop(0, '#fff'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 32, 32) }), r = rng(5), dust = new Float32Array(260 * 3); for (let i = 0; i < 260; i++) { dust[i * 3] = -1.3 + r() * 2.6; dust[i * 3 + 1] = r() * 2.4; dust[i * 3 + 2] = -r() * 4.2 }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dust, 3)); const dp = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0x9fc9c0, size: .0035, map: dot, transparent: true, opacity: .5, depthWrite: false })); dy.add(dp); act.dust = dp
}
