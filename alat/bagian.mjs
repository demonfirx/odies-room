import { chromium } from 'playwright-core'
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] }), p = await b.newPage({ viewport: { width: 1920, height: 1080 } })
await p.goto('http://127.0.0.1:5707/?diam&q=1&v=pintu'); await p.waitForFunction(() => window.__room && document.querySelector('#load').classList.contains('off'), null, { timeout: 60000 })
console.log(await p.evaluate(async () => {
  const R = __room, g = R.renderer.getContext(), px = new Uint8Array(4), out = []; R.quality(1)
  const ms = (tr = 15) => { const one = n => { for (let i = 0; i < n; i++) { R.train(tr); R.frame(.001) } g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px) }; one(6); const a = performance.now(); one(40); return ((performance.now() - a) / 40).toFixed(1) }
  const js = () => { const a = performance.now(); for (let i = 0; i < 5; i++) R.frame(.001); return ((performance.now() - a) / 5).toFixed(1) }
  out.push('dasar ' + ms(), 'kereta ' + ms(5)); for (let i = 0; i < 30; i++) js(); g.finish(); out.push('hanya prosesor ' + js()); { const f = {}; for (const [n, o] of [['room', R.room], ['dy', R.dy], ['outer', R.outer]]) { let c = 0; o.traverse(x => x.isMesh && c++); f[n] = c } out.push(JSON.stringify(f)) } for (const q of [0, 2]) { R.quality(q); out.push('mutu ' + q + ' ' + ms()) } R.quality(1); const P = R.comp.passes; for (const i of [2, 7]) { P[i].enabled = false; out.push('tanpa lapisan ' + i + ' ' + ms()); P[i].enabled = true }
  R.pre.visible = false; out.push('tanpa kedalaman dulu ' + ms()); R.pre.visible = true
  R.dbg.rt = 1; out.push('tanpa gambar luar ' + ms()); R.dbg.rt = 0; R.outer.visible = false; out.push('tanpa luar ' + ms()); R.outer.visible = true
  R.comp.renderTarget1.samples = R.comp.renderTarget2.samples = 0; R.comp.renderTarget1.dispose(); R.comp.renderTarget2.dispose(); out.push('tanpa penghalus ' + ms()); R.comp.renderTarget1.samples = R.comp.renderTarget2.samples = 4; R.comp.renderTarget1.dispose(); R.comp.renderTarget2.dispose()
  R.room.visible = R.pre.visible = false; out.push('tanpa kamar ' + ms()); R.room.visible = R.pre.visible = true; R.dy.visible = false; out.push('tanpa benda gerak ' + ms()); R.dy.visible = true
  let c = 0, t = 0; R.scene.traverseVisible(o => { if (o.isMesh) { c++; t += (o.geometry.index?.count ?? o.geometry.attributes.position.count) / 3 * (o.count ?? 1) } }); out.push(`benda ${c}, segitiga ${t | 0}`); return out.join('\n')
})); await b.close()
