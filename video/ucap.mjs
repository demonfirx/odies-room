// Make a temporary voice for each line, then write its timing. node video/ucap.mjs piper.exe model.onnx ffmpeg
// If you recorded your own voice, save it as video/keluaran/suara/<id>.wav and run this with --pakai-rekaman.
import { execFileSync } from 'node:child_process'
import { writeFileSync, readFileSync } from 'node:fs'
import { NASKAH } from './naskah.mjs'
const [piper, model] = process.argv.slice(2).filter(a => a[0] !== '-'), rekam = process.argv.includes('--pakai-rekaman'), D = 'video/keluaran/suara/'
const lama = f => { const b = readFileSync(f); let p = 12, r = 0; while (p < b.length - 8) { const id = b.toString('ascii', p, p + 4), n = b.readUInt32LE(p + 4); if (id === 'fmt ') r = b.readUInt32LE(p + 16); if (id === 'data') return Math.min(n, b.length - p - 8) / r; p += 8 + n + n % 2 } }
if (!rekam) for (const n of NASKAH) execFileSync(piper, ['--model', model, '--output_file', D + n.id + '.wav', '--length_scale', '1.06', '--sentence_silence', '0.32', '--quiet'], { input: n.ucap ?? n.teks })
let t = 1.6; const w = {}; for (const n of NASKAH) { const d = lama(D + n.id + '.wav'); w[n.id] = [+t.toFixed(3), +(t + d).toFixed(3)]; t += d + n.jeda } w.akhir = +t.toFixed(3)
writeFileSync('video/waktu.json', JSON.stringify(w, null, 1)); console.log(w)
const j = s => new Date(s * 1000).toISOString().slice(11, 23).replace('.', ',')
// subtitles: one sentence each, time shared by text length
let i = 0, srt = ''; for (const n of NASKAH) { const k = n.teks.match(/[^.?]+[.?]+/g).map(s => s.trim()), L = k.join('').length; let a = w[n.id][0]; const d = w[n.id][1] - a; for (const s of k) { const e = a + d * s.length / L; srt += `${++i}\n${j(a)} --> ${j(e)}\n${s}\n\n`; a = e } }
writeFileSync('video/odies-room.srt', srt)
