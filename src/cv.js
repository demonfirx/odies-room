import { CARTS, CV } from './data.js'
const el = (t, o, ...c) => { const e = Object.assign(document.createElement(t), o); e.append(...c); return e }, ART = { pixel: 'retro' }
document.getElementById('p').append(...CARTS.filter(c => c.url).map(c => el('li', {}, el('a', { href: c.url }, el('img', { src: `${import.meta.env.BASE_URL === './' ? '../' : '/'}bahan/kecil-${ART[c.art] ?? c.art}.webp`, alt: '', width: 460, height: 578 }), el('h3', { textContent: c.title }), el('p', { textContent: c.text })))))
document.getElementById('s').append(...CV.certs.map(([name, by, year]) => el('li', {}, el('h3', { textContent: name }), el('p', { textContent: `${by}, ${year}` }))))
