// Make the room sound from each scene's log, then mix it with the narration.
// node video/suara.mjs ffmpeg.exe     Needs a running npm run dev and recorded scenes.
import { chromium } from 'playwright-core'
import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { NASKAH } from './naskah.mjs'
const ff = process.argv[2], O = 'video/keluaran/', W = JSON.parse(readFileSync('video/waktu.json')), D = W.akhir + .5
const nama = readdirSync(O + 'adegan').filter(f => f.endsWith('.json')).sort(), cat = nama.flatMap(f => { const c = JSON.parse(readFileSync(O + 'adegan/' + f)); return c.some(e => e[1] === 'train') ? c : [...c, [c[0]?.[0] ?? 0, 'train', [0]]] }).sort((a, b) => a[0] - b[0])
const ketik = (a, b, n) => { for (let i = 0; i < n; i += 2) cat.push([a + (b - a) * i / n + (i * 7 % 5) * .006, 'tick', ['key']]) }; ketik(W.alamat[0] + 2.4, W.alamat[0] + 4.2, 30); ketik(W.perintah[0] + 1.2, W.perintah[1] + 2.6, 96); for (let i = 0; i < 9; i++) cat.push([W.versi[0] + .1 + i * .62, 'tick', ['paper']]); for (let i = 1; i < 9; i++) cat.push([W.cahaya[0] - .35 + .5 + i * .42, 'tick', ['paper']]); cat.sort((a, b) => a[0] - b[0])
const b = await chromium.launch({ channel: 'chrome', headless: true }), p = await b.newPage(); p.on('pageerror', e => console.log('GALAT', e.message)); await p.goto('http://127.0.0.1:5707/cv/')
const s64 = await p.evaluate(async ({ cat, D }) => {
  const o = new OfflineAudioContext(2, Math.ceil(D * 48000), 48000), lanjut = o.resume.bind(o); let jadwal; o.resume = () => Promise.resolve(); Object.defineProperty(o, 'state', { get: () => 'running' }); window.AudioContext = function () { return o }; const si = window.setInterval; window.setInterval = f => { jadwal = f; return 1 }
  const { Sound } = await import('/src/sound.js'); Sound.toggle(true); window.setInterval = si; let i = 0; const L = 1 / 30
  const maju = t => { while (i < cat.length && cat[i][0] <= t + L / 2) { const [, n, a] = cat[i++]; Sound[n](...a) } if (t > .1) jadwal() }; maju(0)
  const pasang = k => { const t = k * L; if (t >= D - .05) return; o.suspend(t).then(() => { maju(t); pasang(k + 1); lanjut() }) }; pasang(1)
  const B = await o.startRendering(), l = B.getChannelData(0), r = B.getChannelData(1), x = new Int16Array(l.length * 2); for (let n = 0; n < l.length; n++) { x[n * 2] = Math.max(-1, Math.min(1, l[n])) * 32767; x[n * 2 + 1] = Math.max(-1, Math.min(1, r[n])) * 32767 }
  return await new Promise(res => { const f = new FileReader(); f.onload = () => res(f.result.split(',')[1]); f.readAsDataURL(new Blob([x])) }) }, { cat, D })
await b.close(); const pcm = Buffer.from(s64, 'base64'), h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(48000, 24); h.writeUInt32LE(192000, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40); writeFileSync(O + 'kamar.wav', Buffer.concat([h, pcm]))
const N = NASKAH.length, masuk = NASKAH.flatMap(n => ['-i', `${O}suara/${n.id}.wav`]), akhir = `afade=t=out:st=${(W.akhir - 1.6).toFixed(2)}:d=1.6`
const f = NASKAH.map((n, i) => `[${i + 1}:a]aresample=48000,aformat=channel_layouts=stereo,adelay=${Math.round(W[n.id][0] * 1000)}:all=1[n${i}]`).join(';') + `;${NASKAH.map((_, i) => `[n${i}]`).join('')}amix=inputs=${N}:normalize=0,apad=whole_dur=${D},highpass=f=85,equalizer=f=220:t=q:w=1:g=-2,equalizer=f=3200:t=q:w=1.2:g=2.5,acompressor=threshold=-22dB:ratio=3:attack=6:release=140:makeup=4dB,asplit[nr][kunci];[0:a]volume=1.0[k0];[k0][kunci]sidechaincompress=threshold=0.02:ratio=5:attack=60:release=520[km];[km][nr]amix=inputs=2:normalize=0,loudnorm=I=-15:TP=-1.2:LRA=11,aresample=48000,${akhir}[out]`
execFileSync(ff, ['-loglevel', 'error', '-y', '-i', O + 'kamar.wav', ...masuk, '-filter_complex', f, '-map', '[out]', '-t', String(W.akhir), O + 'campur.wav'], { stdio: 'inherit' })
execFileSync(ff, ['-loglevel', 'error', '-y', '-i', O + 'kamar.wav', '-af', `loudnorm=I=-20:TP=-1.5,aresample=48000,${akhir}`, '-t', String(W.akhir), O + 'tanpa-narasi.wav'], { stdio: 'inherit' }); console.log('suara jadi', cat.length, 'kejadian')
