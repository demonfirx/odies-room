import { CARTS, CV } from './data.js'
const el = (t, o, ...c) => { const e = Object.assign(document.createElement(t), o); e.append(...c); return e }, ART = { pixel: 'retro' }, $ = s => document.querySelector(s)
$('#p').append(...CARTS.filter(c => c.url).map(c => el('li', {}, el('a', { href: c.url }, el('img', { src: `${import.meta.env.BASE_URL === './' ? '../' : '/'}bahan/kecil-${ART[c.art] ?? c.art}.webp`, alt: '', width: 460, height: 578 }), el('div', {}, el('h3', { textContent: c.title }), el('p', { textContent: c.text }), el('span', { className: 'buka', textContent: 'Play with it' }))))))
$('#s').append(...CV.certs.map(([name, by, year]) => el('li', {}, el('h3', { textContent: name }), el('p', { textContent: `${by}, ${year}` }))))
const D = $('.dept'), bs = [...D.querySelectorAll('button')]; D.classList.add('js')
const open = b => bs.forEach(x => { const v = x === b; x.setAttribute('aria-expanded', v); x.closest('li').classList.toggle('open', v) })
bs.forEach((b, i) => { b.closest('li').addEventListener('click', e => { if (!e.target.closest('.isi') || !b.closest('li').classList.contains('open')) open(b) }); b.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); const n = bs[(i + d + 5) % 5]; n.focus(); open(n) } }) }); open(bs[0])
$('#pdf').onclick = () => print()
