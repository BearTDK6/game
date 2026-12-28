// PROTOTYPE - NOT FOR PRODUCTION
// The flat drawings: passport stamps and buttons. The 3D figures are in models.js.
'use strict';
const INK = '#17385c', PAPER = '#fffaf0';
const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }; // looks only
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const backOut = t => { t = clamp(t, 0, 1) - 1; return 1 + 2.7 * t * t * t + 1.7 * t * t; };

function poly(g, p, fill) { g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } }
function rr(g, x, y, w, h, r, fill) { g.beginPath(); g.roundRect(x, y, w, h, r); if (fill) { g.fillStyle = fill; g.fill(); } }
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
function motif(g, kind, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); MOTIFS[kind](g); g.restore(); }

// ---- A passport stamp: one of four frames, the country's landmark inside ------------------
function stampFrame(g, kind, r) {
  g.beginPath();
  if (kind === 0) g.ellipse(0, 0, r, r, 0, 0, 7);
  else if (kind === 1) g.roundRect(-r, -r * .82, r * 2, r * 1.64, r * .22);
  else if (kind === 2) for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; g.lineTo(Math.cos(a) * r * 1.04, Math.sin(a) * r * 1.04); }
  else for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, q = r * (i % 2 ? .93 : 1.02); g.lineTo(Math.cos(a) * q, Math.sin(a) * q); }
  g.closePath();
}
function stamp(g, k, x, y, r, rot = (hash(k.n + 3) - .5) * .5) {
  const c = CONTINENTS[k.c], kind = Math.floor(hash(k.n * 3 + 1) * 4);
  g.save(); g.translate(x, y); g.rotate(rot); g.lineJoin = 'round';
  stampFrame(g, kind, r); g.fillStyle = '#ffffff'; g.fill(); g.strokeStyle = c.dark; g.lineWidth = r * .09; g.stroke();
  stampFrame(g, kind, r * .84); g.globalAlpha *= .3; g.fillStyle = c.land; g.fill(); g.globalAlpha /= .3; g.lineWidth = r * .035; g.stroke();
  const im = pic('cards', k.id); if (im) { stampFrame(g, kind, r * .84); g.clip(); fitPic(g, im, -r * .9, -r * .9, r * 1.8, r * 1.8, .42); } else motif(g, k.motif, 0, r * .48, r * .98);
  g.restore();
}

// ---- Rarity: a colour and a number of stars, so it never rests on colour alone ------------
function stars(g, x, y, r, n, c) {
  for (let i = 0; i < n; i++) { const p = [], cx = x + (i - (n - 1) / 2) * r * 2.35; for (let j = 0; j < 10; j++) { const a = -Math.PI / 2 + j * Math.PI / 5, q = j % 2 ? r * .45 : r; p.push(cx + Math.cos(a) * q, y + Math.sin(a) * q); } poly(g, p, c); }
}
