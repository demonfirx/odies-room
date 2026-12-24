// Berapa lama tiap program gambar disiapkan
import { chromium } from 'playwright-core'
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] }), p = await b.newPage({ viewport: { width: 1280, height: 720 } })
await p.goto('http://127.0.0.1:5707/?diam&v=pintu&q=' + (process.env.Q || 1)); await p.waitForFunction(() => window.__room?.tm.length > 6, null, { timeout: 40000 })
console.log(await p.evaluate(() => { const o = {}; for (const q of __room.renderer.info.programs) { const k = q.name + ' ' + q.type; (o[k] ??= []).push(q.usedTimes) } return JSON.stringify([Object.entries(o).map(([k, v]) => k + ':' + v.length), __room.renderer.info.programs.map(q => q.cacheKey.slice(-150).replace(/\s+/g, ' ')).slice(0, 60)], null, 0) })); await b.close()
