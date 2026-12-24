import { CARTS, CV } from './data.js'
const li = (a, b, u) => { const l = document.createElement('li'), h = document.createElement('h3'); if (u) { const x = document.createElement('a'); x.href = u; x.textContent = a; h.append(x) } else h.textContent = a; const p = document.createElement('p'); p.className = 's'; p.style.margin = 0; p.textContent = b; l.append(h, p); return l }
document.getElementById('p').append(...CARTS.filter(c => c.url).map(c => li(c.title, c.text, c.url))); document.getElementById('s').append(...CV.certs.map(c => li(c[0], c[1] + ', ' + c[2])))
