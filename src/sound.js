// Every sound is made live in the browser. The radio songs were written for this site.
let ac, master, music, m2, morse, hiss, tone, rainG, trainG, rattleG, radioOn = true, ducked = false, lv = { m: .55, h: 0 }, st = [1, 0, 0], vol = .6, on = false, timer, step = 0, next = 0
const f = n => 440 * Math.pow(2, (n - 69) / 12)

function noise(sec) { const b = ac.createBuffer(1, ac.sampleRate * sec, ac.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; l = l * .97 + w * .03; d[i] = w * .5 + l * 3 } const s = ac.createBufferSource(); s.buffer = b; s.loop = true; s.start(); return s }
function filt(type, fr, q = .7) { const x = ac.createBiquadFilter(); x.type = type; x.frequency.value = fr; x.Q.value = q; return x }
function gain(v) { const g = ac.createGain(); g.gain.value = v; return g }

function init() {
  ac = new (window.AudioContext || window.webkitAudioContext)(); master = gain(0); const comp = ac.createDynamicsCompressor(); master.connect(comp).connect(ac.destination)
  rainG = gain(.09); noise(4).connect(filt('highpass', 900)).connect(filt('lowpass', 6500)).connect(rainG).connect(master)
  trainG = gain(0); const lp = filt('lowpass', 210, .9); noise(3).connect(lp).connect(trainG).connect(master); const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 46; const og = gain(.18); o.connect(filt('lowpass', 130)).connect(og).connect(trainG); o.start()
  rattleG = gain(0); noise(2).connect(filt('bandpass', 2300, 9)).connect(rattleG).connect(master)
  music = gain(.55); tone = filt('lowpass', 2700); const warm = filt('highpass', 160); music.connect(warm).connect(tone).connect(master); m2 = gain(0); m2.connect(warm); morse = gain(0); morse.connect(warm); hiss = gain(0); noise(3).connect(filt('bandpass', 1900, .5)).connect(hiss).connect(tone)
  const dl = ac.createDelay(1), fb = gain(.32); dl.delayTime.value = .42; music.connect(dl); m2.connect(dl); dl.connect(fb).connect(dl); fb.connect(tone)
}
function pluck(n, t, len, v, type = 'triangle', to = music) { const o = ac.createOscillator(), g = gain(0); o.type = type; o.frequency.value = f(n); o.detune.value = Math.sin(t * 3) * 6; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0008, t + len); o.connect(g).connect(to); o.start(t); o.stop(t + len + .05) }
// "Last Train", D minor, 78 beats per minute
const CH = [[50, 57, 60, 65], [46, 53, 57, 62], [41, 48, 57, 60], [48, 55, 58, 64], [50, 57, 60, 65], [43, 50, 58, 62], [45, 52, 55, 61], [45, 52, 57, 60]]
const ME = [77, 0, 0, 76, 74, 0, 72, 0, 69, 0, 0, 0, 0, 0, 67, 69, 72, 0, 0, 74, 72, 0, 69, 0, 67, 0, 0, 0, 64, 0, 67, 0, 77, 0, 0, 79, 81, 0, 77, 0, 74, 0, 0, 0, 70, 0, 74, 0, 73, 0, 0, 76, 73, 0, 69, 0, 69, 0, 0, 0, 0, 0, 0, 0]
// "Night Lamp", C major, three beats
const C2 = [[48, 55, 64], [45, 52, 60], [41, 48, 57], [43, 50, 59], [40, 47, 55], [45, 52, 60], [38, 45, 53], [43, 50, 59]], M2 = [76, 0, 79, 84, 0, 83, 81, 0, 0, 79, 0, 0, 74, 0, 76, 77, 0, 76, 74, 0, 71, 0, 0, 0]; let s2 = 0, n2 = 0
function sched2() { if (next < 0) return; const q = 60 / 92 / 1; if (n2 < ac.currentTime) n2 = ac.currentTime + .05; while (n2 < ac.currentTime + .4) { const c = C2[(s2 / 3 | 0) % 8], k = s2 % 3; if (!k) pluck(c[0], n2, 2.2, .3, 'sine', m2); else { pluck(c[1] + 12, n2, .8, .09, 'sine', m2); pluck(c[2], n2, .8, .09, 'triangle', m2) } const m = M2[s2 % 24]; if (m) pluck(m, n2, 1.6, .14, 'sine', m2); s2++; n2 += q } }
// Morse code: ODIE 07
let mn = 0; function schedM() { if (mn > ac.currentTime + .6) return; let t = Math.max(mn, ac.currentTime + .1); const u = .085; for (const w of ['---', '-..', '..', '.', ' ', '-----', '--...', ' ']) { if (w === ' ') { t += u * 5; continue } for (const c of w) { const l = c === '-' ? u * 3 : u, o = ac.createOscillator(), g = gain(0); o.frequency.value = 660; g.gain.setTargetAtTime(.22, t, .004); g.gain.setTargetAtTime(0, t + l, .006); o.connect(g).connect(morse); o.start(t); o.stop(t + l + .06); t += l + u } t += u * 2 } mn = t + 1.2 }
const mix = () => { if (!ac) return; const t = ac.currentTime, k = (radioOn ? 1 : 0) * (ducked ? .08 : 1) * vol, set = (n, v) => n.gain.setTargetAtTime(v, t, .06); set(music, st[0] * k * .57); set(m2, st[1] * k * .6); set(morse, st[2] * k * .5); set(hiss, (1 - Math.max(...st)) ** 1.5 * k * .11 + k * .004) }
function sched() { if (ac?.state === 'running' && st[1] > .01) sched2(); if (ac?.state === 'running' && st[2] > .01) schedM(); if (!ac || ac.state !== 'running') return; const s8 = 60 / 78 / 2; if (next < ac.currentTime) next = ac.currentTime + .05; while (next < ac.currentTime + .4) { const bar = (step >> 3) % 8, k = step % 8, c = CH[bar], hum = (Math.random() - .5) * .014; if (k === 0) pluck(c[0], next, 2.6, .3, 'sine'); if (k === 4) pluck(c[0] + 7, next, 1.4, .16, 'sine'); pluck(c[[1, 2, 3, 2, 1, 3, 2, 3][k]] + 12, next + hum, 1.1, .085); const m = ME[step % 64]; if (m && step % 128 >= 16) pluck(m, next + hum, 1.7, .15); step++; next += s8 * (step % 2 ? 1.08 : .92) } }

export const Sound = {
  get on() { return on },
  toggle(v = !on) { if (!ac) init(); on = v; ac.resume(); master.gain.setTargetAtTime(on ? .8 : 0, ac.currentTime, .25); clearInterval(timer); if (on) { next = 0; mix(); timer = setInterval(sched, 120) } return on },
  hidden(h) { if (ac && on) h ? ac.suspend() : ac.resume() },
  train(k) { if (!ac || !on) return; const t = ac.currentTime; trainG.gain.setTargetAtTime(k * k * .5, t, .12); rattleG.gain.setTargetAtTime(Math.max(0, k - .35) * .05 * (.5 + .5 * Math.sin(t * 31)), t + .1, .03) },
  clack(k) { if (!ac || !on) return; const t = ac.currentTime; for (const d of [0, .11]) { const s = ac.createBufferSource(), b = ac.createBuffer(1, 2200, ac.sampleRate), a = b.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = (Math.random() * 2 - 1) * Math.exp(-i / 340); s.buffer = b; const g = gain(k * .3); s.connect(filt('lowpass', 700)).connect(g).connect(master); s.start(t + d) } },
  inside(k) { if (ac) rainG.gain.setTargetAtTime(k ? .06 : .15, ac.currentTime, .4) },
  radio(v = !radioOn) { radioOn = v; mix(); return radioOn }, get radioOn() { return radioOn },
  duck(v) { ducked = v; mix() },
  // strength of each station, volume and bandwidth
  tune(k, v, band) { st = k; vol = v; mix(); if (ac) tone.frequency.setTargetAtTime([1300, 2700, 5200][band], ac.currentTime, .05) },
  tick(kind = 'tap') { if (!ac || !on) return; const t = ac.currentTime, [fr, l, v, ty] = { tap: [190, .07, .25, 'triangle'], paper: [900, .05, .05, 'sawtooth'], slide: [95, .3, .3, 'triangle'], key: [1300, .025, .06, 'square'], ok: [660, .4, .16, 'triangle'], no: [120, .22, .14, 'square'] }[kind]; const o = ac.createOscillator(), g = gain(v); o.type = ty; o.frequency.setValueAtTime(fr, t); o.frequency.exponentialRampToValueAtTime(fr * (kind === 'ok' ? 1.5 : .6), t + l); g.gain.setTargetAtTime(0, t + l * .4, l * .3); o.connect(g).connect(master); o.start(t); o.stop(t + l * 2.5) },
}
