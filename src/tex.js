// Semua tekstur dibuat dari kode, tidak ada berkas gambar dari situs lain.
import * as THREE from 'three'

export function rng(seed) {
  let s = seed >>> 0
  return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

// noise yang bisa diulang tanpa sambungan
export function noiseField(size, cells, seed) {
  const r = rng(seed), g = new Float32Array(cells * cells).map(() => r())
  const out = new Float32Array(size * size)
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const fx = x / size * cells, fy = y / size * cells, x0 = fx | 0, y0 = fy | 0
    let u = fx - x0, v = fy - y0; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v)
    const x1 = (x0 + 1) % cells, y1 = (y0 + 1) % cells
    out[y * size + x] = (g[y0 * cells + x0] * (1 - u) + g[y0 * cells + x1] * u) * (1 - v) + (g[y1 * cells + x0] * (1 - u) + g[y1 * cells + x1] * u) * v
  }
  return out
}
export function fbm(size, cells, oct, seed) {
  const out = new Float32Array(size * size); let a = 0.5, tot = 0
  for (let o = 0; o < oct; o++) { const n = noiseField(size, Math.min(size, cells << o), seed + o * 17); for (let i = 0; i < out.length; i++) out[i] += n[i] * a; tot += a; a *= 0.5 }
  for (let i = 0; i < out.length; i++) out[i] /= tot
  return out
}

const S = 512
const clamp = v => v < 0 ? 0 : v > 1 ? 1 : v
const smooth = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v) }
const hex = h => [(h >> 16 & 255), (h >> 8 & 255), (h & 255)]
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]

function maps(fn, rep = 1) {
  const mk = () => { const c = document.createElement('canvas'); c.width = c.height = S; return c }
  const cc = mk(), cr = mk(), cb = mk(), g = [cc, cr, cb].map(c => c.getContext('2d')), d = g.map(x => x.createImageData(S, S))
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = y * S + x, [col, ro, bu] = fn(x, y, i), j = i * 4
    d[0].data[j] = col[0]; d[0].data[j + 1] = col[1]; d[0].data[j + 2] = col[2]; d[0].data[j + 3] = 255
    const R = clamp(ro) * 255, B = clamp(bu) * 255
    d[1].data[j] = d[1].data[j + 1] = d[1].data[j + 2] = R; d[1].data[j + 3] = 255
    d[2].data[j] = d[2].data[j + 1] = d[2].data[j + 2] = B; d[2].data[j + 3] = 255
  }
  g.forEach((x, k) => x.putImageData(d[k], 0, 0))
  const t = [cc, cr, cb].map((c, k) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.anisotropy = 8; if (!k) t.colorSpace = THREE.SRGBColorSpace; return t })
  return { map: t[0], roughnessMap: t[1], bumpMap: t[2] }
}
const mat = (m, o) => new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0, ...m, ...o })

const nA = fbm(S, 4, 6, 11), nB = fbm(S, 8, 5, 47), nC = noiseField(S, 256, 5), nD = fbm(S, 3, 4, 91), nE = noiseField(S, 128, 71)

// cat di atas logam, dengan bagian terkelupas dan goresan
function paint(base, under, wear, rough, seed, metal = 0) {
  const c = hex(base), u = hex(under), r = rng(seed), scr = new Float32Array(S * S)
  for (let k = 0; k < 90; k++) { let x = r() * S, y = r() * S; const a = r() * 6.28, l = 10 + r() * 70; for (let q = 0; q < l; q++) { scr[((y | 0) & 511) * S + ((x | 0) & 511)] = .5 + r() * .5; x += Math.cos(a); y += Math.sin(a) } }
  const o = seed * 7919 % (S * S)
  return maps((x, y, i) => {
    const j = (i + o) % (S * S), n = nA[j], m = nB[(i + o * 3) % (S * S)], g = nC[i]
    const chip = smooth(1 - wear + .045, 1 - wear + .1, m * .72 + n * .30 + g * .08), dirt = smooth(.45, .8, nD[j])
    let col = mix(c, [c[0] * .62, c[1] * .6, c[2] * .56], dirt * .75)
    col = mix(col, u, chip * .9); col = mix(col, [col[0] * 1.5 + 12, col[1] * 1.5 + 12, col[2] * 1.45 + 10], scr[i] * .35)
    const f = .93 + g * .14; return [[col[0] * f, col[1] * f, col[2] * f], rough + (m - .5) * .35 + chip * .25 - scr[i] * .15, .5 - chip * .3 + (g - .5) * .12 - scr[i] * .15]
  })
}

// gambar bahan dan label, dibuat untuk situs ini
export const IM = {}
export async function loadImages(base, step) {
  const N = ['quilt', 'paint', 'tatami', 'wall', 'sheet', 'steel', 'black', 'wood', 'linen', 'teh', 'natsu', 'kola', 'danau', 'odie', 'retro', 'inter', 'sakura', 'quest', 'sketch', 'arena']; let k = 0
  await Promise.all(N.map(async n => { const i = new Image(); i.src = `${base}bahan/${n}.webp`; await i.decode(); IM[n] = i; step?.(++k / N.length) }))
}
export function imgTex(img, o = {}) { const t = new THREE.Texture(img); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; t.needsUpdate = true; return Object.assign(t, o) }
const pics = {}
// foto bahan: ukuran satu petak dalam meter, warna pengali, tepi aus
function photo(n, size, o = {}) {
  if (!pics[n]) { const a = document.createElement('canvas'); a.width = a.height = 1024; const g = a.getContext('2d'); g.filter = 'grayscale(1) contrast(1.6)'; g.drawImage(IM[n], 0, 0, 1024, 1024); pics[n] = a }
  const map = imgTex(IM[n]), bump = new THREE.CanvasTexture(pics[n]); bump.anisotropy = 8; for (const t of [map, bump]) { t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; t.repeat.set(1 / size, 1 / size) } if (o.turn) for (const t of [map, bump]) t.rotation = Math.PI / 2
  const { wear, turn, tint, k = 1, ...p } = o; const m = new THREE.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 1, roughness: .55, metalness: 0, ...p }); if (tint) m.color.set(tint).multiplyScalar(k); if (wear !== undefined) worn(m, wear); return m
}
// cat menipis di tepi benda dan sedikit noda di permukaan
export function worn(m, col, amt = 1) {
  const c = new THREE.Color(col); m.onBeforeCompile = s => { s.uniforms.wc = { value: c }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float wear;varying float vW;varying vec3 vP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=wear;vP=(modelMatrix*vec4(position,1.)).xyz;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying float vW;varying vec3 vP;uniform vec3 wc;float wh(vec3 p){return fract(sin(dot(p,vec3(12.98,78.23,37.72)))*43758.5);}float wn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(wh(i),wh(i+vec3(1,0,0)),f.x),mix(wh(i+vec3(0,1,0)),wh(i+vec3(1,1,0)),f.x),f.y),mix(mix(wh(i+vec3(0,0,1)),wh(i+vec3(1,0,1)),f.x),mix(wh(i+vec3(0,1,1)),wh(i+vec3(1,1,1)),f.x),f.y),f.z);}float gW=0.;`)
      .replace('#include <map_fragment>', `#include <map_fragment>\n{float a=wn(vP*vec3(46.,46.,46.)),b=wn(vP*190.),d=wn(vP*vec3(9.,3.5,9.));gW=smoothstep(.30,.62,vW*1.5+(a-.5)*.75+(b-.5)*.45-.12)*step(.02,vW)*${amt.toFixed(2)};diffuseColor.rgb*=.80+.28*d;float bg=wn(vP*vec3(1.9,.8,1.9))*.6+wn(vP*vec3(5.3,1.6,5.3))*.4;diffuseColor.rgb*=.70+.52*bg;float sk=wn(vec3(vP.x*21.,vP.y*.9,vP.z*21.));diffuseColor.rgb*=1.-.30*smoothstep(.62,.88,sk)*smoothstep(.35,.7,bg);diffuseColor.rgb*=1.-.22*smoothstep(.62,.85,a)*smoothstep(.45,.8,d);diffuseColor.rgb=mix(diffuseColor.rgb,wc*(.7+.6*b),gW*.85);}`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+(wn(vP*vec3(30.,12.,30.))-.5)*.26-gW*.12,.08,1.);') }
  m.customProgramCacheKey = () => 'aus' + amt; return m
}

export function makeMaterials() {
  const M = {}
  const conc = (a, b) => maps((x, y, i) => {
    const n = nA[i], m = nB[i], g = nC[i], streak = nD[(x * 5 % S) + ((y >> 3) * S)]
    let col = mix(hex(a), hex(b), clamp(n * 1.15 - .1 + (streak - .5) * .45))
    const pit = smooth(.69, .74, nE[i] * .6 + g * .4)
    const f = (.9 + g * .13) * (1 - pit * .10); return [[col[0] * f, col[1] * f, col[2] * f], .82 + (m - .5) * .3, .5 + (n - .5) * .5 + (g - .5) * .12 - pit * .12]
  }, .7)
  M.ceil = mat(conc(0x4a443c, 0x28261f), { bumpScale: 1 })
  M.ground = mat(maps((x, y, i) => { const n = nA[i], g = nC[i]; const w = smooth(.52, .44, n); const c = mix([42, 46, 50], [24, 28, 33], w), f = .85 + g * .3 * (1 - w); return [[c[0] * f, c[1] * f, c[2] * f], .75 - w * .7, .5 + (g - .5) * .5 * (1 - w)] }, .45), { bumpScale: 1.2 })
  M.steel = mat(maps((x, y, i) => { const b = nC[(y * S + ((x >> 5) * 7)) % (S * S)], n = nA[i]; const v = 118 + b * 26 + (n - .5) * 60; return [[v, v * 1.0, v * .97], .34 + n * .3 + b * .1, .5 + (b - .5) * .3] }), { metalness: .85, bumpScale: .5 })
  M.chrome = new THREE.MeshStandardMaterial({ color: 0xc9ccc9, metalness: 1, roughness: .22 })
  M.brass = new THREE.MeshStandardMaterial({ color: 0xb98a45, metalness: 1, roughness: .34 })
  M.black = new THREE.MeshStandardMaterial({ color: 0x0b0c0c, roughness: .55, metalness: .2 })
  M.rubber = new THREE.MeshStandardMaterial({ color: 0x121313, roughness: .85 })
  M.cableRed = new THREE.MeshStandardMaterial({ color: 0x5c1612, roughness: .7 })
  M.pipe = mat(paint(0x2a2421, 0x6e4a33, .37, .45, 53), { metalness: .5 })
  M.pipeRed = mat(paint(0x6d2219, 0x3a2119, .36, .5, 59), { metalness: .4 })
  M.desk = mat(maps((x, y, i) => {
    const n = nA[i], m = nB[i], g = nC[i], grid = (x % 64 < 1 || y % 64 < 1) ? 1 : 0, rub = smooth(.5, .68, m)
    let c = mix([98, 122, 113], [150, 158, 148], rub * .8); c = mix(c, [70, 66, 54], smooth(.6, .8, n) * .6); const f = .93 + g * .12 + grid * .05
    return [[c[0] * f, c[1] * f, c[2] * f], .36 + (1 - rub) * .16 + (n - .5) * .35, .5 + (n - .5) * .25 + (g - .5) * .1]
  }, 1.2), { bumpScale: .7, metalness: .25 })
  M.tatami = mat(maps((x, y, i) => {
    const w = Math.sin(y / S * Math.PI * 2 * 90), t = Math.sin(x / S * Math.PI * 2 * 26 + (w > 0 ? Math.PI : 0)), g = nC[i], n = nA[i]
    const c = mix([120, 116, 66], [86, 92, 52], clamp(n * 1.3 - .2)), f = .78 + w * .13 + t * .07 + g * .2; return [[c[0] * f, c[1] * f, c[2] * f], .78, .5 + w * .32 + t * .15]
  }, 1.1), { bumpScale: 1.8 })
  const cloth = (a, b, stripe) => maps((x, y, i) => {
    const w = Math.sin(x / S * Math.PI * 2 * 128) * .5 + Math.sin(y / S * Math.PI * 2 * 128) * .5, g = nC[i], n = nB[i]
    const c = mix(hex(a), hex(b), clamp(n * 1.4 - .3)), f = .9 + w * .07 + g * .1; const s = stripe && x % 64 < 3 ? .72 : 1; return [[c[0] * f * s, c[1] * f * s, c[2] * f * s], .92, .5 + w * .3 + (g - .5) * .3]
  }, 3)
  M.bark = mat(maps((x, y, i) => { const r = Math.sin(x / S * 6.283 * 9 + nA[i] * 14) * .5 + .5, g = nC[i]; const c = mix([92, 58, 36], [38, 24, 17], r); const f = .8 + g * .35; return [[c[0] * f, c[1] * f, c[2] * f], .95, r * .7 + g * .2] }, 1), { bumpScale: 5 })
  M.needle = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .75, side: THREE.DoubleSide })
  M.moss = mat(maps((x, y, i) => { const g = nC[i], n = nB[i], c = mix([92, 106, 34], [36, 58, 22], n); const f = .6 + g * .8; return [[c[0] * f, c[1] * f, c[2] * f], .95, g] }, 6), { bumpScale: 4 })
  M.bowl = new THREE.MeshPhysicalMaterial({ color: 0x1f5a55, roughness: .3, clearcoat: .6, clearcoatRoughness: .25 })
  M.ceramic = new THREE.MeshPhysicalMaterial({ color: 0x9aa392, roughness: .33, clearcoat: .7, clearcoatRoughness: .2, side: THREE.DoubleSide })
  M.pcb = new THREE.MeshStandardMaterial({ color: 0x155c46, roughness: .45, metalness: .2 })
  M.plasticGrey = mat(paint(0x9c9ea3, 0x86888c, .2, .5, 61), { bumpScale: .3 })
  M.gold = new THREE.MeshStandardMaterial({ color: 0xe9b93a, metalness: .9, roughness: .3, bumpMap: M.plasticGrey.bumpMap, bumpScale: .3 })
  M.paper = new THREE.MeshStandardMaterial({ color: 0xd9ceb0, roughness: .9 })
  // bahan dari foto, menggantikan yang dibuat kode
  const P = photo, bare = 0xa9a597
  M.wall = P('wall', .9, { tint: 0xc6c8b8, roughness: .78, bumpScale: 1.6, wear: 0x5b5346 }); M.panel = P('wall', .8, { tint: 0xb5aa93, roughness: .62, wear: 0x4b3d2f }); M.green = P('paint', .55, { tint: 0x91a58f, roughness: .48, metalness: .12, wear: 0x9a917c }); M.paleGreen = P('paint', .6, { tint: 0xb9c2ae, roughness: .5, metalness: .1, wear: 0x7d7260 }); M.shelf = P('paint', .5, { tint: 0xb3b99c, roughness: .5, wear: 0x6e5d47 })
  M.white = P('paint', .7, { tint: 0xcfd1c6, roughness: .6, metalness: .1, wear: 0x7b7466 }); M.grey = P('paint', .5, { tint: 0x5d6763, roughness: .46, metalness: .3, wear: bare }); M.dark = P('black', .6, { tint: 0x8b8a85, roughness: .5, metalness: .4, wear: 0x8d877a }); M.cab = P('wood', .7, { tint: 0xc9a58c, roughness: .46, wear: 0x7e5a3e }); M.cream = P('paint', .4, { tint: 0xd6cba8, roughness: .5, wear: 0x8d7f63 }); M.red = P('wood', 1.3, { tint: 0xe0503c, roughness: .4, turn: 1, wear: 0x3a1d15 })
  M.desk = P('steel', .62, { tint: 0xbcc6bb, roughness: .46, metalness: .35, bumpScale: .5 }); M.steel = P('steel', .3, { tint: 0xd4d6cf, roughness: .34, metalness: .8, bumpScale: .5 }); M.tatami = P('tatami', .22, { tint: 0xa9a27c, roughness: .82, bumpScale: 2.2, turn: 1 }); M.sheet = P('sheet', .75, { tint: 0xe6dccb, roughness: .92, bumpScale: 1.4, side: 2 }); M.blanket = P('quilt', .42, { tint: 0xffa09c, k: 1.25, roughness: .72, bumpScale: 1.6, side: 2 }); M.redPillow = P('quilt', .4, { tint: 0xf0928e, k: 1.15, roughness: .8, bumpScale: 1.4 })
  M.seat = P('linen', .13, { tint: 0x7f8f52, roughness: .88, bumpScale: 1.4, side: 2 }); M.coat = P('linen', .11, { tint: 0x5f6c7c, roughness: .9, bumpScale: 1.4, side: 2 }); M.linen = P('linen', .12, { roughness: .85, bumpScale: 1.2 }); M.wood = P('wood', .5, { tint: 0xd9b493, roughness: .42 })
  M.caseGreen = P('paint', .45, { k: 1.2, tint: 0xb3ae98, roughness: .42, metalness: .25, wear: 0xb5ab95 }); M.caseDark = P('black', .5, { tint: 0x8d897e, roughness: .55, metalness: .35, wear: 0x857b69 }); M.caseBrown = P('black', .5, { tint: 0xa58e78, roughness: .5, metalness: .35, wear: 0x957f66 }); M.tan = P('wall', .5, { k: 1.45, tint: 0xc4bda8, roughness: .5, metalness: .22, wear: 0x4d3c2a }); M.plate = P('wall', .45, { k: 1.4, tint: 0xc6cabf, roughness: .42, metalness: .35, wear: 0x5a4c3b }); M.bezel = P('wall', .3, { k: 1.25, tint: 0xa8825c, roughness: .34, metalness: .45, wear: 0xd0ad79 })
  M.shell = P('paint', .4, { tint: 0xe3d9bc, roughness: .5, wear: 0x857861 }); M.beige = P('wall', .6, { tint: 0xf0dfb2, roughness: .55, wear: 0xb7a477 }); M.ivory = P('wall', .5, { tint: 0xf3ecd7, roughness: .5, wear: 0xc2b897 }); M.snes = P('wall', .5, { tint: 0xdedddc, roughness: .5, wear: 0xb9b6ad }); M.shellBrown = P('black', .6, { tint: 0xc0a68a, roughness: .42, metalness: .5, wear: 0xb39a78 })
  const flat = (c, r, mt = 0, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: mt, ...o }); M.nesDark = flat(0x3b3c42, .5); M.nesGrey = flat(0x86868c, .5); M.purple = flat(0x5b4a9c, .38); M.lilac = flat(0xa79bd0, .36); M.btnRed = flat(0xb01b16, .28); M.knob = flat(0x17181a, .42, .1); M.knobCap = flat(0x43454a, .3, .75); M.mark = flat(0xe9e2cc, .5); M.key = flat(0x1b1d1f, .6); M.hinge = flat(0x1a1b1c, .42, .4); M.black2 = flat(0x121313, .6, 0, { side: 2 }); M.slat = flat(0x222c35, .62, .25)
  M.nesGrey2 = P('wall', .5, { tint: 0x98a2b8, roughness: .52 }); M.snesCart = P('wall', .5, { tint: 0xd3d4da, roughness: .5 })
  M.gold = P('steel', .16, { tint: 0xffcf45, roughness: .34, metalness: .55, bumpScale: .35, emissive: 0x5a3a00, emissiveIntensity: .35 })
  M.pipeBlack = P('black', .4, { tint: 0x6d6964, roughness: .34, metalness: .5 }); M.cabGreen = P('paint', .5, { tint: 0x7d9384, roughness: .46, metalness: .12, wear: 0x8a7258 }); M.fridge = P('paint', .8, { tint: 0xf1f3e8, roughness: .36 }); M.beige.color.set(0xe8d3a2)
  M.lens = new THREE.MeshPhysicalMaterial({ color: 0x000000, transparent: true, opacity: .1, roughness: .05, clearcoat: 1, clearcoatRoughness: .04, depthWrite: false })
  // kaca layar hanya memantulkan ruangan, tanpa titik silau lampu
  M.lens.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.directSpecular*=0.;reflectedLight.directDiffuse*=0.;clearcoatSpecularDirect*=0.;') }; M.lens.customProgramCacheKey = () => 'kaca'
  return M
}

// kanvas bantu untuk label, layar, dan tulisan
export function canvasTex(w, h, draw, o = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h
  const g = c.getContext('2d', o.soft ? { willReadFrequently: true } : undefined); delete o.soft; draw(g, w, h)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; Object.assign(t, o)
  t.redraw = f => { f(g, w, h); t.needsUpdate = true }
  return t
}
export const JP = '"Yu Gothic","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","Meiryo",sans-serif'
export const MONO = '"Cascadia Mono","SF Mono",Menlo,Consolas,"Roboto Mono",monospace'
