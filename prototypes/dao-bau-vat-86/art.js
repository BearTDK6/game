// PROTOTYPE - NOT FOR PRODUCTION
// Every figure, drawn in code. Shapes only: no rules of the game live here.
'use strict';
const INK = '#17385c', PAPER = '#fffaf0';
const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }; // looks only
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const backOut = t => { t = clamp(t, 0, 1) - 1; return Math.max(0, 1 + 2.7 * t * t * t + 1.7 * t * t); }; // never a hair below 0: a negative radius throws

function poly(g, p, fill) { g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } }
function rr(g, x, y, w, h, r, fill) { g.beginPath(); g.roundRect(x, y, w, h, Array.isArray(r) ? r : Math.max(0, r)); if (fill) { g.fillStyle = fill; g.fill(); } }
function smooth(g, p) { // a rounded closed coast through flat points
  const n = p.length / 2, X = i => p[(i % n) * 2], Y = i => p[(i % n) * 2 + 1];
  g.beginPath(); g.moveTo((X(0) + X(1)) / 2, (Y(0) + Y(1)) / 2);
  for (let i = 1; i <= n; i++) g.quadraticCurveTo(X(i), Y(i), (X(i) + X(i + 1)) / 2, (Y(i) + Y(i + 1)) / 2);
  g.closePath();
}

// ---- Landmarks: about 1 unit tall, standing on (0,0) -------------------------------------
const MOTIFS = {
  tower(g) { poly(g, [-.3,0,-.17,0,-.1,-.22,.1,-.22,.17,0,.3,0,.1,-.5,.03,-1,-.03,-1,-.1,-.5], '#8d6e63'); rr(g, -.2,-.32,.4,.06,.02,'#6d4c41'); rr(g, -.13,-.56,.26,.05,.02,'#6d4c41'); },
  pagoda(g) { for (let i = 0; i < 3; i++) { const y = -i * .29, w = .4 - i * .09; rr(g, -w * .62, y - .2, w * 1.24, .2, 0, '#fff1d6'); poly(g, [-w - .1, y - .2, -w * .5, y - .33, w * .5, y - .33, w + .1, y - .2, w, y - .17, -w, y - .17], '#e63946'); } rr(g, -.02, -1.03, .04, .14, 0, '#ffd23f'); rr(g, -.07, -.14, .14, .14, 0, '#7a2e2e'); },
  torii(g) { rr(g, -.32,-.75,.1,.75,.02,'#e63946'); rr(g, .22,-.75,.1,.75,.02,'#e63946'); rr(g, -.4,-.6,.8,.08,.02,'#e63946'); poly(g, [-.52,-.95,0,-.86,.52,-.95,.46,-.76,-.46,-.76], '#b3202e'); },
  stupa(g) { rr(g, -.42,-.12,.84,.12,.02,'#fff1d6'); g.beginPath(); g.moveTo(-.34,-.12); g.bezierCurveTo(-.34,-.5,-.1,-.45,-.05,-.7); g.lineTo(0,-1.05); g.lineTo(.05,-.7); g.bezierCurveTo(.1,-.45,.34,-.5,.34,-.12); g.fillStyle = '#ffc928'; g.fill(); rr(g, -.24,-.32,.48,.05,.02,'#e0921a'); rr(g, -.09,-.56,.18,.04,.02,'#e0921a'); },
  dome(g) { rr(g, -.3,-.4,.6,.4,.02,'#fff8ea'); g.beginPath(); g.moveTo(-.22,-.4); g.bezierCurveTo(-.4,-.72,-.06,-.74,0,-.95); g.bezierCurveTo(.06,-.74,.4,-.72,.22,-.4); g.fillStyle = '#4cc9d0'; g.fill(); for (const x of [-.45,.37]) { rr(g, x,-.7,.08,.7,.02,'#ffeccb'); poly(g, [x-.02,-.7,x+.04,-.86,x+.1,-.7], '#4cc9d0'); } g.beginPath(); g.moveTo(-.1,0); g.lineTo(-.1,-.18); g.quadraticCurveTo(0,-.36,.1,-.18); g.lineTo(.1,0); g.fillStyle = '#2b7a86'; g.fill(); },
  onion(g) { rr(g, -.36,-.38,.72,.38,.02,'#fff1e0'); [[-.24,.7,'#4aa8ff'],[.24,.7,'#ff7bac'],[0,1,'#ffc928']].forEach(([x,h,c]) => { rr(g, x-.08,-h+.3,.16,h-.3,0,'#ffe0c2'); g.beginPath(); g.moveTo(x-.08,-h+.32); g.bezierCurveTo(x-.24,-h+.12,x-.03,-h+.12,x,-h-.05); g.bezierCurveTo(x+.03,-h+.12,x+.24,-h+.12,x+.08,-h+.32); g.fillStyle = c; g.fill(); }); rr(g, -.08,-.2,.16,.2,.06,'#a3543c'); },
  castle(g) { rr(g, -.3,-.42,.6,.42,0,'#c9ccd8'); for (const x of [-.45,.23]) { rr(g, x,-.62,.22,.62,0,'#dfe2ec'); poly(g, [x-.04,-.62,x+.11,-.98,x+.26,-.62], '#4a6fd6'); rr(g, x+.07,-.48,.08,.12,.04,INK); } for (let i = 0; i < 3; i++) rr(g, -.2+i*.16,-.5,.09,.1,0,'#c9ccd8'); g.beginPath(); g.moveTo(-.1,0); g.lineTo(-.1,-.16); g.quadraticCurveTo(0,-.32,.1,-.16); g.lineTo(.1,0); g.fillStyle = '#7a4a2a'; g.fill(); },
  columns(g) { rr(g, -.48,-.1,.96,.1,0,'#e8dcc4'); for (let i = 0; i < 4; i++) rr(g, -.4+i*.24,-.55,.1,.46,.02,'#fff6e2'); rr(g, -.46,-.64,.92,.1,0,'#e8dcc4'); poly(g, [-.5,-.64,0,-.92,.5,-.64], '#fff6e2'); poly(g, [-.28,-.68,0,-.83,.28,-.68], '#d9c49c'); },
  windmill(g) { poly(g, [-.24,0,-.14,-.62,.14,-.62,.24,0], '#fff1e0'); poly(g, [-.18,-.62,0,-.8,.18,-.62], '#d1435a'); rr(g, -.07,-.18,.14,.18,.03,'#7a4a2a'); g.save(); g.translate(0,-.6); g.rotate(.5); for (let i = 0; i < 4; i++) { g.rotate(Math.PI/2); rr(g, 0,-.02,.46,.04,0,'#7a4a2a'); rr(g, .12,.02,.34,.11,.01,'#ffffff'); } g.restore(); },
  lighthouse(g) { poly(g, [-.17,0,-.11,-.72,.11,-.72,.17,0], '#ffffff'); poly(g, [-.155,-.16,-.135,-.36,.135,-.36,.155,-.16], '#e63946'); poly(g, [-.12,-.52,-.11,-.7,.11,-.7,.12,-.52], '#e63946'); rr(g, -.09,-.86,.18,.14,.02,'#ffe066'); poly(g, [-.14,-.86,0,-1,.14,-.86], INK); poly(g, [.09,-.84,.5,-.95,.5,-.68,.09,-.76], 'rgba(255,240,150,.6)'); },
  bridge(g) { g.strokeStyle = '#d1435a'; g.lineWidth = .045; g.beginPath(); g.moveTo(-.6,-.24); g.quadraticCurveTo(-.4,-.3,-.3,-.75); g.quadraticCurveTo(0,-.12,.3,-.75); g.quadraticCurveTo(.4,-.3,.6,-.24); g.stroke(); for (const x of [-.34,.26]) rr(g, x,-.82,.08,.82,.01,'#d1435a'); rr(g, -.6,-.26,1.2,.08,.02,'#8f2c40'); },
  skyline(g) { [[-.45,.5,'#6ea8ff'],[-.22,.82,'#4a7fe0'],[.02,.62,'#8fc0ff'],[.24,.96,'#5a90ee']].forEach(([x,h,c], k) => { rr(g, x,-h,.21,h,.02,c); for (let i = 0; i < h*6-1; i++) rr(g, x+.04+(i+k)%2*.08,-h+.08+i*.14,.05,.06,0,'#fff3a8'); }); poly(g, [.31,-.96,.345,-1.12,.38,-.96], '#5a90ee'); },
  statue(g) { rr(g, -.24,-.2,.48,.2,.02,'#c9ccd8'); rr(g, -.16,-.3,.32,.1,.01,'#dfe2ec'); poly(g, [-.14,-.3,-.09,-.7,.09,-.7,.14,-.3], '#66cdaa'); poly(g, [-.08,-.68,-.42,-.76,-.42,-.68,-.09,-.58], '#66cdaa'); poly(g, [.08,-.68,.42,-.76,.42,-.68,.09,-.58], '#55b795'); rr(g, -.075,-.87,.15,.18,.07,'#7be0bf'); poly(g, [-.12,-.84,-.1,-.98,-.04,-.89,0,-1.03,.04,-.89,.1,-.98,.12,-.84], '#ffd23f'); },
  opera(g) { rr(g, -.55,-.1,1.1,.1,.02,'#d9a57c'); [[-.5,.62],[-.24,.86],[.04,.62]].forEach(([x,h], i) => { g.beginPath(); g.moveTo(x,-.1); g.quadraticCurveTo(x+.04,-h*.8,x+.34,-h); g.quadraticCurveTo(x+.3,-.4,x+.46,-.1); g.fillStyle = i%2 ? '#ffffff' : '#eef3fb'; g.fill(); }); },
  pyramid(g) { poly(g, [-.55,0,-.1,-.78,.35,0], '#f7c65b'); poly(g, [-.1,-.78,.35,0,.06,0], '#d99a2b'); poly(g, [.12,0,.36,-.42,.62,0], '#f7c65b'); poly(g, [.36,-.42,.62,0,.45,0], '#d99a2b'); },
  mountain(g) { poly(g, [-.6,0,-.24,-.6,.1,0], '#6f86b8'); poly(g, [-.4,0,.1,-.95,.6,0], '#8aa1d1'); poly(g, [.1,-.95,.6,0,.25,0], '#6f86b8'); poly(g, [-.07,-.63,.1,-.95,.27,-.63,.18,-.7,.1,-.58,.02,-.7], '#ffffff'); },
  volcano(g) { poly(g, [-.55,0,-.15,-.66,.15,-.66,.55,0], '#8b5e4a'); poly(g, [-.15,-.66,.15,-.66,.2,-.5,.1,-.4,.03,-.52,-.06,-.34,-.13,-.5,-.2,-.5], '#ff6b35'); g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.ellipse(.03,-.78,.12,.08,0,0,7); g.ellipse(.14,-.9,.16,.1,0,0,7); g.ellipse(-.02,-.93,.1,.07,0,0,7); g.fill(); },
  palm(g) { g.strokeStyle = '#9c6b3f'; g.lineWidth = .09; g.lineCap = 'round'; g.beginPath(); g.moveTo(-.06,0); g.quadraticCurveTo(-.08,-.4,.08,-.72); g.stroke(); for (let i = 0; i < 6; i++) { const a = -Math.PI + i * Math.PI / 5; g.beginPath(); g.moveTo(.08,-.72); g.quadraticCurveTo(.08+Math.cos(a)*.26,-.9+Math.sin(a)*.14,.08+Math.cos(a)*.48,-.6+Math.sin(a)*.3); g.quadraticCurveTo(.08+Math.cos(a)*.2,-.74+Math.sin(a)*.1,.08,-.72); g.fillStyle = i%2 ? '#2fae60' : '#46cc78'; g.fill(); } g.fillStyle = '#7a4a2a'; g.beginPath(); g.ellipse(.04,-.66,.05,.06,0,0,7); g.ellipse(.14,-.65,.05,.06,0,0,7); g.fill(); },
  pine(g) { [[-.3,.7],[.26,.62],[0,1]].forEach(([x,h]) => { rr(g, x-.04,-.12,.08,.12,0,'#7a4a2a'); for (let i = 0; i < 3; i++) { const y = -.1 - i*h*.24, w = .24 - i*.05; poly(g, [x-w,y,x,y-h*.42,x+w,y], i%2 ? '#2f9e64' : '#25834f'); } }); },
  acacia(g) { g.strokeStyle = '#8a5a33'; g.lineWidth = .08; g.lineCap = 'round'; g.beginPath(); g.moveTo(0,0); g.lineTo(0,-.38); g.lineTo(-.26,-.62); g.moveTo(0,-.38); g.lineTo(.26,-.64); g.stroke(); g.fillStyle = '#5fa83a'; g.beginPath(); g.ellipse(-.24,-.68,.32,.12,0,0,7); g.ellipse(.26,-.72,.32,.13,0,0,7); g.fill(); g.fillStyle = '#7cc750'; g.beginPath(); g.ellipse(0,-.82,.34,.12,0,0,7); g.fill(); },
  cactus(g) { g.strokeStyle = '#3aa66a'; g.lineCap = g.lineJoin = 'round'; g.lineWidth = .17; g.beginPath(); g.moveTo(0,0); g.lineTo(0,-.85); g.stroke(); g.lineWidth = .12; g.beginPath(); g.moveTo(0,-.3); g.lineTo(-.28,-.34); g.lineTo(-.28,-.62); g.moveTo(0,-.42); g.lineTo(.28,-.46); g.lineTo(.28,-.76); g.stroke(); poly(g, [-.08,-.92,-.05,-1.04,0,-.96,.05,-1.04,.08,-.92], '#ff7bac'); },
  hut(g) { rr(g, -.32,-.36,.64,.36,.04,'#fff1d6'); poly(g, [-.5,-.32,-.1,-.8,.1,-.8,.5,-.32], '#c98a3c'); poly(g, [-.1,-.8,.1,-.8,.5,-.32,.12,-.32], '#a86f2a'); rr(g, -.09,-.24,.18,.24,.04,'#7a4a2a'); rr(g, -.32,-.12,.18,.05,0,'#e63946'); rr(g, .14,-.12,.18,.05,0,'#e63946'); },
};
MOTIFS.mailbox = g => { rr(g, -.06,-.4,.12,.4,.01,'#7a4a2a'); g.beginPath(); g.moveTo(-.4,-.34); g.lineTo(-.4,-.66); g.quadraticCurveTo(-.4,-.94,-.12,-.94); g.lineTo(.2,-.94); g.quadraticCurveTo(.42,-.94,.42,-.66); g.lineTo(.42,-.34); g.closePath(); g.fillStyle = '#ff4d5e'; g.fill(); g.beginPath(); g.moveTo(-.4,-.34); g.lineTo(-.4,-.66); g.quadraticCurveTo(-.4,-.94,-.18,-.94); g.quadraticCurveTo(.04,-.94,.04,-.66); g.lineTo(.04,-.34); g.closePath(); g.fillStyle = '#c9283e'; g.fill(); rr(g, -.32,-.68,.28,.07,.02,'#5e1220'); rr(g, .2,-1.12,.06,.42,.01,INK); poly(g, [.26,-1.12,.5,-1.03,.26,-.94], '#ffd23f'); };
function motif(g, kind, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); MOTIFS[kind](g); g.restore(); }

function cloud(g, x, y, s, a) { g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = a; g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(-46, 6, 42, 24, 0, 0, 7); g.ellipse(0, -10, 50, 34, 0, 0, 7); g.ellipse(50, 6, 44, 24, 0, 0, 7); g.fill(); g.restore(); }

// ---- Real pictures, when PICTURES names one
const pics = {};
function pic(group, id) {
  const src = PICTURES[group][id]; if (!src) return null;
  if (!pics[src]) { pics[src] = new Image(); pics[src].src = src; }
  return pics[src].complete && pics[src].naturalWidth ? pics[src] : null;
}
function continent(g, ci, x, y, s, lit, inPlace = false) { // centred on (x,y); inPlace keeps world-map places
  const c = CONTINENTS[ci], xs = c.shape.filter((_, i) => i % 2 === 0), ys = c.shape.filter((_, i) => i % 2);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const im = !inPlace && lit && pic('continents', c.id);
  if (im) { const k = Math.min(420 / im.naturalWidth, 420 / im.naturalHeight) * s / 5; g.drawImage(im, x - im.naturalWidth * k / 2, y - im.naturalHeight * k / 2, im.naturalWidth * k, im.naturalHeight * k); return; }
  g.save(); g.translate(x, y); g.scale(s, s); g.translate(inPlace ? -100 : -(x0 + x1) / 2, inPlace ? -50 : -(y0 + y1) / 2);
  g.save(); g.translate(0, 2.2); smooth(g, c.shape); g.fillStyle = lit ? c.dark : '#8fa5ad'; g.fill(); g.restore();
  smooth(g, c.shape); g.fillStyle = lit ? c.land : '#dbe6e4'; g.fill(); g.strokeStyle = '#fff0c9'; g.lineWidth = 1.2; g.stroke();
  g.restore();
}
// ---- Rarity
function stars(g, x, y, r, n, c) {
  for (let i = 0; i < n; i++) { const p = [], cx = x + (i - (n - 1) / 2) * r * 2.35; for (let j = 0; j < 10; j++) { const a = -Math.PI / 2 + j * Math.PI / 5, q = j % 2 ? r * .45 : r; p.push(cx + Math.cos(a) * q, y + Math.sin(a) * q); } poly(g, p, c); }
}

// ---- This game's own figures: designed in a box of about 50 each way, scaled by the radius --
const mix = (a, b, t) => { const p = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), x = p(a), y = p(b); return '#' + x.map((v, i) => Math.round(lerp(v, y[i], t)).toString(16).padStart(2, '0')).join(''); };
const circle = (g, x, y, r, c) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = c; g.fill(); };
const line = (g, p, c, w) => { g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke(); };
function at(g, x, y, s, f, a = 0) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); f(g); g.restore(); }

function sidePlane(g, x, y, t, strain = 0) { // seen from the side, with the winch under its belly
  g.save(); g.translate(x + Math.sin(t * 60) * strain * 2.5, y + Math.sin(t * 2.4) * 3 + strain * 5); g.rotate(-strain * .07);
  poly(g, [-86, -52, -62, -52, -44, -14, -84, -10], '#c9283e'); rr(g, -104, -20, 46, 13, 6, '#ff4d5e');
  g.beginPath(); g.moveTo(-92, -14); g.bezierCurveTo(-40, -44, 40, -50, 78, -18); g.quadraticCurveTo(92, 2, 70, 18); g.bezierCurveTo(30, 38, -30, 28, -92, -4); g.closePath(); g.fillStyle = '#ffd23f'; g.fill();
  g.beginPath(); g.moveTo(-92, -6); g.bezierCurveTo(-30, 14, 40, 18, 84, 2); g.quadraticCurveTo(82, 14, 70, 18); g.bezierCurveTo(30, 38, -30, 28, -92, -4); g.fillStyle = '#eeb01f'; g.fill();
  g.beginPath(); g.moveTo(6, -38); g.quadraticCurveTo(12, -64, 34, -58); g.quadraticCurveTo(56, -50, 58, -31); g.closePath(); g.fillStyle = '#5ad1f0'; g.fill(); line(g, [30, -58, 34, -34], '#d8f7ff', 5);
  for (let i = 0; i < 3; i++) circle(g, -44 + i * 20, -14, 6, '#5ad1f0');
  rr(g, -34, 2, 78, 15, 7, '#c9283e'); rr(g, -34, -1, 78, 13, 6, '#ff4d5e');
  rr(g, -15, 24, 30, 16, 5, INK); circle(g, 0, 36, 9, '#8fa5b5'); circle(g, 0, 36, 4, INK);
  for (const x of [-40, 40]) line(g, [x, 18, x + 4, 46], '#8fa5b5', 6); g.beginPath(); g.moveTo(-74, 44); g.lineTo(72, 44); g.quadraticCurveTo(92, 42, 88, 52); g.quadraticCurveTo(70, 62, -60, 60); g.quadraticCurveTo(-76, 56, -74, 44); g.fillStyle = '#ffffff'; g.fill(); rr(g, -66, 51, 146, 5, 2, '#ff4d5e'); // it lands on water
  rr(g, 82, -9, 12, 16, 6, INK); const w = Math.cos(t * 42) * 40; g.globalAlpha = .35; g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(96, -1, 7, 42, 0, 0, 7); g.fill(); g.globalAlpha = 1; rr(g, 93, -1 - Math.abs(w), 6, Math.abs(w) * 2, 3, INK);
  g.restore();
}
function claw(g, x, y, a, shut) { // the rope ends at (0,0); the arms close on a load
  g.save(); g.translate(x, y); g.rotate(-a); circle(g, 0, -4, 9, '#dfe6ea'); circle(g, 0, -4, 4, INK);
  for (const d of [-1, 1]) { g.save(); g.rotate(-d * (shut ? .05 : .42)); g.beginPath(); g.moveTo(d * 3, 0); g.quadraticCurveTo(d * 25, 8, d * 17, 31); g.lineTo(d * 5, 36); g.strokeStyle = INK; g.lineWidth = 11; g.lineCap = g.lineJoin = 'round'; g.stroke(); g.strokeStyle = '#dfe6ea'; g.lineWidth = 5; g.stroke(); g.restore(); }
  g.restore();
}
const WRAP = [['#1fa99a', '#14796e', '#ffe45c'], ['#ffc928', '#cf9208', '#d92f42'], ['#ff8f5a', '#cf6230', '#ffffff'], ['#d98f4e', '#a5642c', '#ffe45c']]; // paint, its shade, strap: they tell nothing about the inside
function box(g, n, lid = 0) { // lost cargo: a crate, a barrel or a sea chest, always with a question mark; lid 0 shut .. 1 thrown open
  const [c, d, b] = WRAP[Math.floor(hash(n) * 4)], kind = Math.floor(hash(n + 7) * 3), w = [41, 33, 46][kind], y = [-32, -36, -14][kind], h = 48 - y;
  if (kind === 1) { g.beginPath(); g.moveTo(-w + 5, y); g.quadraticCurveTo(-w - 9, y + h / 2, -w + 5, 48); g.lineTo(w - 5, 48); g.quadraticCurveTo(w + 9, y + h / 2, w - 5, y); g.closePath(); g.fillStyle = c; g.fill(); g.save(); g.clip(); g.fillStyle = d; g.fillRect(w * .45, y, w, h); g.fillStyle = b; g.fillRect(-50, y + 12, 100, 8); g.fillRect(-50, 28, 100, 8); g.restore(); }
  else {
    rr(g, -w, y, w * 2, h, kind ? 9 : 3, c); rr(g, w * .5, y, w * .5, h, [0, kind ? 9 : 3, kind ? 9 : 3, 0], d);
    if (kind) { for (const x of [-30, 22]) rr(g, x, y, 9, h, 0, b); for (const q of [-1, 1]) rr(g, q * w - 5, y + 18, 10, 20, 4, INK); }
    else { for (let i = 1; i < 4; i++) rr(g, -w, y + i * h / 4 - 1.5, w * 2, 3, 0, d); for (const x of [-w, w - 11]) rr(g, x, y, 11, h, 2, b); }
  }
  circle(g, 0, y + h * .56, Math.min(20, h * .36), '#ffffff'); g.font = '900 30px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = INK; g.fillText('?', 0, y + h * .59);
  g.save(); g.translate(0, y - lid * 46); g.rotate(lid * .5); rr(g, -w - 3, -11, w * 2 + 6, 14, kind ? 7 : 3, c); rr(g, -w - 3, -2, w * 2 + 6, 5, 2, d); rr(g, -9, -15, 18, 8, 3, b); g.restore();
}
function swimmer(g, shark, t) { // carries the runaway cargo on its back; faces right
  const f = Math.sin(t * 11) * 7;
  if (shark) { poly(g, [-44, 4, -74, -16 + f, -66, 4, -74, 22 + f], '#5f7f99'); g.beginPath(); g.moveTo(-50, 4); g.quadraticCurveTo(0, -30, 62, 2); g.quadraticCurveTo(10, 32, -50, 4); g.fillStyle = '#7f9fb8'; g.fill(); g.beginPath(); g.moveTo(-34, 9); g.quadraticCurveTo(10, 14, 58, 5); g.quadraticCurveTo(10, 30, -34, 9); g.fillStyle = '#eef5fa'; g.fill(); poly(g, [-4, 14, -20, 36, 14, 15], '#5f7f99'); poly(g, [34, 9, 38, 15, 42, 8, 46, 13, 49, 7], '#ffffff'); }
  else { for (const [x, q] of [[-26, 1], [22, -1]]) { g.save(); g.translate(x, 10); g.rotate(q * f * .06); g.beginPath(); g.ellipse(0, 9, 9, 17, .4, 0, 7); g.fillStyle = '#3aa66a'; g.fill(); g.restore(); } g.beginPath(); g.ellipse(50, -2, 16, 12, 0, 0, 7); g.fillStyle = '#5cc987'; g.fill(); g.beginPath(); g.ellipse(0, 2, 42, 17, 0, 0, 7); g.fillStyle = '#2f7d52'; g.fill(); for (const x of [-22, 0, 22]) poly(g, [x - 9, 0, x - 4, -9, x + 5, -9, x + 10, 0, x + 4, 9, x - 5, 9], '#7ed957'); }
  circle(g, shark ? 42 : 54, shark ? -5 : -5, 3.6, INK);
}

const stampCache = {};
function stamp(g, k, x, y, r) { // a postage stamp with a toothed edge: the country's landmark, or its real picture; r is half its height
  const im = pic('cards', k.id), s = r > 60 ? 340 : 130, key = k.id + s + (im ? 'p' : '');
  if (!stampCache[key]) {
    const cv = stampCache[key] = document.createElement('canvas'), q = cv.getContext('2d'), c = CONTINENTS[k.c], R = RARITY[k.rar].color, W0 = 84, H0 = 100; cv.width = s * W0 / 50; cv.height = s * 2; q.scale(s / 50, s / 50);
    q.fillStyle = '#ffffff'; q.fillRect(1, 1, W0 - 2, H0 - 2); q.globalCompositeOperation = 'destination-out'; for (let i = 0; i <= 8; i++) for (const e of [0, H0]) circle(q, 2 + i * (W0 - 4) / 8, e, 3.3, '#000'); for (let i = 0; i <= 10; i++) for (const e of [0, W0]) circle(q, e, 2 + i * (H0 - 4) / 10, 3.3, '#000'); q.globalCompositeOperation = 'source-over';
    q.save(); q.beginPath(); q.rect(8, 8, W0 - 16, H0 - 16); q.clip();
    if (im) { const z = Math.max((W0 - 16) / im.naturalWidth, (H0 - 32) / im.naturalHeight); q.drawImage(im, W0 / 2 - im.naturalWidth * z / 2, 8 + (H0 - 32) / 2 - im.naturalHeight * z / 2, im.naturalWidth * z, im.naturalHeight * z); }
    else { const sky = q.createLinearGradient(0, 8, 0, 76); sky.addColorStop(0, `hsl(${180 + Math.round(hash(k.n + 5) * 60)} 80% 70%)`); sky.addColorStop(1, '#fff3d6'); q.fillStyle = sky; q.fillRect(0, 0, W0, H0); circle(q, 65, 22, 7, '#fff6c9'); q.fillStyle = c.land; q.beginPath(); q.ellipse(W0 / 2, 82, 56, 20, 0, 0, 7); q.fill(); motif(q, k.motif, W0 / 2, 72, 52); }
    q.fillStyle = R; q.fillRect(0, 76, W0, 20); q.restore(); stars(q, W0 / 2, 85, 5.4, k.rar + 1, '#ffffff'); q.strokeStyle = R; q.lineWidth = 2; q.strokeRect(8, 8, W0 - 16, H0 - 16);
  }
  g.drawImage(stampCache[key], x - r * .84, y - r, r * 1.68, r * 2);
}

// ---- Flight trouble: six kinds, six outlines ----------------------------------------------
const TROUBLE = {
  delay(g) { // a fat alarm clock, asleep
    line(g, [-26, 34, -36, 48], INK, 8); line(g, [26, 34, 36, 48], INK, 8); for (const d of [-1, 1]) { g.save(); g.translate(d * 27, -33); g.rotate(d * .65); g.beginPath(); g.arc(0, 0, 17, Math.PI, 0); g.fillStyle = '#ffd23f'; g.fill(); g.restore(); } line(g, [0, -40, 0, -48], INK, 7);
    circle(g, 0, 2, 41, '#c9283e'); circle(g, 0, 2, 32, PAPER); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; circle(g, Math.cos(a) * 26, 2 + Math.sin(a) * 26, 2, INK); }
    line(g, [-19, -3, -13, 0, -7, -3], INK, 3.6); line(g, [7, -3, 13, 0, 19, -3], INK, 3.6); g.beginPath(); g.ellipse(0, 13, 5, 7, 0, 0, 7); g.fillStyle = INK; g.fill();
    for (const [x, y, s] of [[34, -34, 11], [46, -47, 7]]) line(g, [x - s / 2, y - s / 2, x + s / 2, y - s / 2, x - s / 2, y + s / 2, x + s / 2, y + s / 2], '#ffffff', 3.4);
  },
  gate(g) { // a post with signs pointing everywhere
    rr(g, -5, -48, 10, 98, 3, '#7a4a2a'); g.beginPath(); g.ellipse(0, 48, 24, 6, 0, 0, 7); g.fillStyle = '#5b3520'; g.fill();
    poly(g, [-34, -42, 30, -42, 48, -29, 30, -16, -34, -16], '#ffd23f'); poly(g, [38, -10, -28, -10, -48, 3, -28, 16, 38, 16], '#2474e5'); poly(g, [-28, 20, 24, 20, 40, 31, 24, 42, -28, 42], '#2f9e64');
    g.font = '900 20px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = INK; g.fillText('A1', 0, -28); g.fillStyle = '#ffffff'; g.fillText('B86', 0, 4); g.fillText('C?', 0, 32);
  },
  swap(g) { // a boarding pass with two arrows chasing round it
    g.save(); g.rotate(-.18); rr(g, -34, -21, 68, 42, 6, PAPER); rr(g, -34, -21, 68, 12, [6, 6, 0, 0], '#8a3ffc'); line(g, [13, -7, 13, 18], '#b9c6cf', 2.5); rr(g, -27, -2, 30, 5, 2, '#8fa5b5'); rr(g, -27, 8, 21, 5, 2, '#8fa5b5'); for (let i = 0; i < 4; i++) rr(g, 18 + i * 3.6, -4, 2, 20, 0, INK); g.restore();
    for (const a of [0, Math.PI]) { g.save(); g.rotate(a); g.beginPath(); g.arc(0, 0, 42, -2.5, -.55); g.strokeStyle = '#38d6a0'; g.lineWidth = 8; g.lineCap = 'butt'; g.stroke(); poly(g, [26, -30, 50, -33, 43, -7], '#38d6a0'); g.restore(); }
  },
  cancel(g) { // a paper plane, crumpled nose down, with a red cross
    g.save(); g.translate(-3, -4); g.rotate(.55); g.scale(1.12, 1.12); poly(g, [-46, -22, 46, 0, -14, 12], '#ffffff'); poly(g, [-14, 12, 46, 0, -20, 36], '#b9c6cf'); poly(g, [-46, -22, 46, 0, -4, 3], '#dfe6ea'); line(g, [-34, -13, -20, -6, -24, 2], '#8fa5b5', 2.5); g.restore();
    for (const [c, w] of [['#ffffff', 15], ['#e02437', 9]]) { line(g, [12, -40, 38, -14], c, w); line(g, [38, -40, 12, -14], c, w); }
  },
  lost(g) { // a tall trolley case with a question tag and one sock hanging out
    line(g, [-15, -30, -15, -49, 15, -49, 15, -30], '#8fa5b5', 6); rr(g, -35, -32, 70, 74, 12, '#1f8f86'); rr(g, -35, -32, 70, 13, [12, 12, 0, 0], '#2fb8ab'); for (const x of [-18, 0, 18]) line(g, [x, -12, x, 34], '#17736c', 4); for (const x of [-24, 24]) circle(g, x, 45, 6, INK);
    poly(g, [18, -20, 47, -13, 41, 12, 13, 4], PAPER); g.font = '900 22px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#e02437'; g.fillText('?', 30, -3); at(g, -36, 8, .6, sock);
  },
  heavy(g) { // a bursting backpack on a scale that has given up
    rr(g, -46, 36, 92, 12, 5, '#8fa5b5'); g.beginPath(); g.moveTo(-42, 32); g.bezierCurveTo(-58, -14, -36, -42, 0, -42); g.bezierCurveTo(36, -42, 58, -14, 42, 32); g.closePath(); g.fillStyle = '#d9762b'; g.fill(); line(g, [-13, -40, -13, -49, 13, -49, 13, -40], '#8a4517', 6);
    rr(g, -28, 0, 56, 27, 9, '#ff9f43'); line(g, [-40, -11, 40, -11], '#8a4517', 7); rr(g, -8, -18, 16, 14, 3, '#ffd23f'); line(g, [-33, -31, -45, -45], '#2f9e64', 8); line(g, [31, -33, 41, -46], '#e02437', 8); g.font = '900 17px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = INK; g.fillText('86KG', 0, 15);
  },
};
function sock(g) { poly(g, [-14, -34, 12, -34, 12, 2, 32, 14, 28, 30, 4, 30, -14, 12], '#ff7bac'); rr(g, -16, -40, 30, 11, 4, '#ffffff'); line(g, [-12, -18, 11, -18], '#ffffff', 5); line(g, [-12, -6, 11, -6], '#ffffff', 5); }
const GOODS = {
  bomb(g) { for (const q of [-1, 1]) { line(g, [q * -15, 12, q * 20, -44], q > 0 ? '#dfe6ea' : '#b9c6cf', 11); g.beginPath(); g.ellipse(q * -20, 27, 13, 16, q * .4, 0, 7); g.strokeStyle = '#e02437'; g.lineWidth = 9; g.stroke(); } circle(g, 0, -12, 5, INK); line(g, [-44, -30, -14, -30], '#e8c98a', 6); line(g, [15, -30, 44, -30], '#e8c98a', 6); }, // scissors: they cut the rope
  drink(g) { rr(g, -23, -42, 46, 86, 9, '#2474e5'); rr(g, -20, -46, 40, 9, 4, '#dfe6ea'); rr(g, -20, 38, 40, 8, 4, '#dfe6ea'); poly(g, [6, -30, -15, 6, -2, 6, -7, 32, 16, -6, 2, -6], '#ffd23f'); },
  time(g) { rr(g, -7, -49, 14, 13, 3, INK); circle(g, 0, 5, 40, '#2f9e64'); circle(g, 0, 5, 31, PAPER); g.beginPath(); g.moveTo(0, 5); g.arc(0, 5, 25, -1.57, .5); g.fillStyle = '#a7ecc6'; g.fill(); line(g, [0, -13, 0, 5, 14, 12], INK, 6); },
};
function tapHand(g) { // a pointing hand in a pilot's sleeve: index finger first, thumb out, three fingers folded beside it
  g.beginPath(); for (const q of [0, 1]) { g.beginPath(); g.arc(-24, -40, 20 + q * 15, 0, 7); g.strokeStyle = `rgba(255,239,92,${.95 - q * .4})`; g.lineWidth = 6; g.stroke(); }
  const shape = () => { g.beginPath(); g.moveTo(-36, 34); g.lineTo(-36, -34); g.arc(-24, -34, 12, Math.PI, 0); g.lineTo(-12, 10); g.lineTo(-10, 6); g.arc(0, 8, 11, Math.PI, 0); g.arc(22, 12, 11, Math.PI, 0); g.arc(43, 18, 10, Math.PI, 0); g.lineTo(53, 62); g.quadraticCurveTo(50, 92, 28, 94); g.lineTo(-10, 94); g.quadraticCurveTo(-26, 90, -40, 70); g.lineTo(-66, 42); g.quadraticCurveTo(-68, 24, -52, 26); g.closePath(); };
  shape(); g.strokeStyle = INK; g.lineWidth = 9; g.lineJoin = 'round'; g.stroke(); g.fillStyle = '#ffd9b3'; g.fill(); for (const [x, y] of [[-11, 12], [11, 14], [33, 18]]) line(g, [x, y, x, y + 24], '#d99a6c', 4);
  rr(g, -22, 88, 62, 30, 8, INK); rr(g, -22, 96, 62, 7, 0, '#ffd23f');
}
