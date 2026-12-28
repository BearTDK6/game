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

// ---- A country: a rounded island, pale until its postcard is won --------------------------
const COAST = 14;
const coastR = (n, i) => 0.84 + 0.2 * hash(n * 31 + (i % COAST) * 7.3); // share of the radius
function coast(n, r) { const p = []; for (let i = 0; i < COAST; i++) { const a = i / COAST * Math.PI * 2, q = r * coastR(n, i); p.push(Math.cos(a) * q, Math.sin(a) * q); } return p; }
function coastAt(n, r, a) { const f = ((a / (Math.PI * 2)) % 1 + 1) % 1 * COAST, i = Math.floor(f); return r * lerp(coastR(n, i), coastR(n, i + 1), f - i); }
function island(g, k, x, y, r, lit, glow = 0) { // lit 0 pale .. 1 vivid
  const c = CONTINENTS[k.c], p = coast(k.n, r);
  g.save(); g.translate(x, y);
  g.save(); g.scale(1.16, 1.16); smooth(g, p); g.fillStyle = 'rgba(255,255,255,.3)'; g.fill(); g.restore();
  g.save(); g.translate(0, 13); smooth(g, p); g.fillStyle = lit > .5 ? c.dark : '#93a7ae'; g.fill(); g.restore();
  smooth(g, p); g.fillStyle = '#fff0c9'; g.fill();
  if (glow) { g.strokeStyle = `rgba(255,255,255,${glow})`; g.lineWidth = 12; g.stroke(); }
  g.save(); g.scale(.9, .9); smooth(g, p); g.fillStyle = '#d7e2dc'; g.fill();
  if (lit > 0) { g.globalAlpha = lit; g.fillStyle = c.land; g.fill(); g.globalAlpha = 1; }
  g.clip(); g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.ellipse(-r * .3, -r * .5, r * .9, r * .45, -.4, 0, 7); g.fill(); g.restore();
  g.globalAlpha = lerp(.62, 1, lit); motif(g, k.motif, 0, r * .42, r * .95); g.globalAlpha = 1;
  g.restore();
}

// ---- The things that move -----------------------------------------------------------------
function planeShape(g) { g.beginPath(); g.ellipse(0, 0, 21, 50, 0, 0, 7); g.roundRect(-78, -22, 156, 32, 16); g.roundRect(-32, 34, 64, 18, 9); }
function plane(g, x, y, tilt, t, s = 1) {
  g.save(); g.translate(x, y); g.rotate(tilt); g.scale(s, s);
  rr(g, -78, -18, 156, 34, 17, '#c9283e'); rr(g, -78, -23, 156, 32, 16, '#ff4d5e');
  rr(g, -78, -23, 24, 32, [16, 0, 0, 16], '#ffffff'); rr(g, 54, -23, 24, 32, [0, 16, 16, 0], '#ffffff');
  rr(g, -32, 34, 64, 18, 9, '#ff4d5e');
  g.beginPath(); g.moveTo(-23, -28); g.bezierCurveTo(-28, -62, 28, -62, 23, -28); g.bezierCurveTo(26, 20, 12, 46, 0, 56); g.bezierCurveTo(-12, 46, -26, 20, -23, -28); g.fillStyle = '#ffd23f'; g.fill();
  g.beginPath(); g.moveTo(23, -28); g.bezierCurveTo(26, 20, 12, 46, 0, 56); g.bezierCurveTo(10, 30, 12, 0, 10, -48); g.fillStyle = '#eeb01f'; g.fill();
  rr(g, -13, -26, 26, 24, 11, '#5ad1f0'); rr(g, -9, -23, 8, 12, 4, '#d8f7ff');
  rr(g, -4, 26, 8, 30, 4, '#c9283e'); rr(g, -8, -64, 16, 12, 6, INK);
  g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(0, -60, 38, 7, 0, 0, 7); g.fill();
  const w = Math.cos(t * 40) * 36; rr(g, -Math.abs(w), -63, Math.abs(w) * 2, 6, 3, 'rgba(23,56,92,.75)');
  g.restore();
}
function shadow(g, x, y, tilt, s, on) { g.save(); g.translate(x, y); g.rotate(tilt); g.scale(s, s); planeShape(g); g.fillStyle = on ? 'rgba(10,50,80,.5)' : 'rgba(10,50,80,.3)'; g.fill(); g.restore(); }
function chute(g, x, y, s, open = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.strokeStyle = INK; g.lineWidth = 2.5; g.beginPath();
  for (const k of [-32, -11, 11, 32]) { g.moveTo(k * open, -26); g.lineTo(0, 16); } g.stroke();
  g.save(); g.scale(lerp(.3, 1, open), 1);
  g.beginPath(); g.moveTo(-36, -24); g.bezierCurveTo(-36, -72, 36, -72, 36, -24); g.quadraticCurveTo(24, -34, 12, -24); g.quadraticCurveTo(0, -34, -12, -24); g.quadraticCurveTo(-24, -34, -36, -24); g.fillStyle = '#ff4d5e'; g.fill();
  g.beginPath(); g.moveTo(-12, -24); g.quadraticCurveTo(-14, -56, 0, -60); g.quadraticCurveTo(14, -56, 12, -24); g.quadraticCurveTo(0, -34, -12, -24); g.fillStyle = '#ffffff'; g.fill(); g.restore();
  rr(g, -15, 10, 30, 22, 4, PAPER); g.strokeStyle = INK; g.lineWidth = 2.5; g.stroke(); g.beginPath(); g.moveTo(-15, 12); g.lineTo(0, 23); g.lineTo(15, 12); g.stroke();
  g.restore();
}
function boat(g, x, y, s, t) { g.save(); g.translate(x, y); g.rotate(Math.sin(t * 2 + x) * .07); g.scale(s, s); poly(g, [-26, 0, 26, 0, 16, 15, -16, 15], '#a3543c'); rr(g, -2, -40, 4, 40, 0, '#7a4a2a'); poly(g, [4, -40, 25, -6, 4, -6], '#ffffff'); poly(g, [-4, -32, -20, -6, -4, -6], '#ffd23f'); g.fillStyle = 'rgba(255,255,255,.6)'; rr(g, -30, 15, 60, 4, 2, 'rgba(255,255,255,.6)'); g.restore(); }
function whale(g, x, y, s, t) { g.save(); g.translate(x, y + Math.sin(t * 1.6) * 4); g.scale(s, s); g.beginPath(); g.moveTo(-42, 8); g.bezierCurveTo(-40, -28, 14, -30, 26, -2); g.quadraticCurveTo(36, -4, 34, -22); g.quadraticCurveTo(44, -18, 48, -26); g.quadraticCurveTo(54, 0, 34, 10); g.quadraticCurveTo(0, 22, -42, 8); g.fillStyle = '#2f6fa8'; g.fill(); g.beginPath(); g.moveTo(-41, 6); g.quadraticCurveTo(-16, 10, 2, 13); g.quadraticCurveTo(-24, 18, -41, 8); g.fillStyle = '#d8ecf8'; g.fill(); rr(g, -28, -7, 5, 6, 2.5, '#fff'); g.strokeStyle = '#e8fbff'; g.lineWidth = 3; g.beginPath(); g.moveTo(-12, -24); g.quadraticCurveTo(-14, -38, -24, -38); g.moveTo(-12, -24); g.quadraticCurveTo(-10, -40, 0, -40); g.stroke(); g.restore(); }
function cloud(g, x, y, s, a) { g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = a; g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(-46, 6, 42, 24, 0, 0, 7); g.ellipse(0, -10, 50, 34, 0, 0, 7); g.ellipse(50, 6, 44, 24, 0, 0, 7); g.fill(); g.restore(); }

// ---- Continents and postcards: a real picture when PICTURES names one ---------------------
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
const cardCache = {};
function postcard(k, w) { // a cached canvas, 3:2, drawn at twice its size
  const im = pic('cards', k.id), key = k.id + w + (im ? 'p' : '');
  if (cardCache[key]) return cardCache[key];
  const cv = document.createElement('canvas'), h = Math.round(w * 2 / 3); cv.width = w * 2; cv.height = h * 2;
  const g = cv.getContext('2d'), c = CONTINENTS[k.c], b = w * .035, hue = Math.round(hash(k.n + 5) * 70) + 180; g.scale(2, 2);
  rr(g, 0, 0, w, h, w * .04, '#ffffff'); g.save(); rr(g, b, b, w - 2 * b, h - 2 * b, w * .025); g.clip();
  if (im) { const s = Math.max(w / im.naturalWidth, h / im.naturalHeight); g.drawImage(im, (w - im.naturalWidth * s) / 2, (h - im.naturalHeight * s) / 2, im.naturalWidth * s, im.naturalHeight * s); }
  else {
    const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, `hsl(${hue} 85% 68%)`); sky.addColorStop(1, '#fff0d0'); g.fillStyle = sky; g.fillRect(0, 0, w, h);
    g.save(); g.translate(w * .22, h * .3); g.fillStyle = 'rgba(255,236,150,.9)'; g.beginPath(); for (let i = 0; i < 24; i++) { const q = i % 2 ? h * .13 : h * .19, a = i / 24 * Math.PI * 2; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.fill(); g.restore();
    cloud(g, w * .6, h * .2, w / 520, .8);
    g.fillStyle = c.dark; g.beginPath(); g.moveTo(0, h); g.lineTo(0, h * .68); g.quadraticCurveTo(w * .3, h * .5, w * .62, h * .7); g.quadraticCurveTo(w * .85, h * .56, w, h * .66); g.lineTo(w, h); g.fill();
    g.fillStyle = c.land; g.beginPath(); g.moveTo(0, h); g.lineTo(0, h * .84); g.quadraticCurveTo(w * .5, h * .7, w, h * .84); g.lineTo(w, h); g.fill();
    motif(g, k.motif, w * .52, h * .88, h * .68);
    rr(g, w * .8, h * .09, w * .12, h * .22, 1, '#ffffff'); rr(g, w * .815, h * .115, w * .09, h * .17, 1, c.land); // the stamp
  }
  g.restore(); return cardCache[key] = cv;
}

// ---- Rarity: a colour and a number of stars, so it never rests on colour alone ------------
function stars(g, x, y, r, n, c) {
  for (let i = 0; i < n; i++) { const p = [], cx = x + (i - (n - 1) / 2) * r * 2.35; for (let j = 0; j < 10; j++) { const a = -Math.PI / 2 + j * Math.PI / 5, q = j % 2 ? r * .45 : r; p.push(cx + Math.cos(a) * q, y + Math.sin(a) * q); } poly(g, p, c); }
}
function envelope(g, x, y, w, open, seal) {
  const h = w * .66; g.save(); g.translate(x, y);
  rr(g, -w / 2 + 6, -h / 2 + 12, w, h, w * .05, 'rgba(10,50,80,.3)'); rr(g, -w / 2, -h / 2, w, h, w * .05, PAPER);
  poly(g, [-w * .48, h * .46, 0, -h * .02, w * .48, h * .46], '#f0e2c6'); poly(g, [-w * .49, -h * .46, w * .49, -h * .46, 0, h * .14], '#ffe9bd');
  g.strokeStyle = '#d9c08e'; g.lineWidth = w * .012; g.beginPath(); g.moveTo(-w * .49, -h * .46); g.lineTo(0, h * .14); g.lineTo(w * .49, -h * .46); g.stroke();
  const p = []; for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, q = w * (i % 2 ? .098 : .115); p.push(Math.cos(a) * q, h * .1 + Math.sin(a) * q); } poly(g, p, seal); stars(g, 0, h * .1, w * .055, 1, '#ffffff');
  g.restore();
}
