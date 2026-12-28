// PROTOTYPE - NOT FOR PRODUCTION
// This game's own prize wallet and its screen. Each game keeps its own; the same file sits in every game folder.
// TRIAL ONLY: it lives in this browser, so a player can edit it. Real prizes need a server that
// keeps the points, the daily plays and the stock. Its numbers are in config.js (points_, prize_).
'use strict';
const WALLET = () => 'bay-86-vi-thu-' + GAME_ID, OLD_WALLET = 'bay-86-vi-thu'; // the old one was shared: its points are read once, never changed
const PRIZES = [
  { id: 'nho', name: 'Quà nhỏ', color: '#2474e5', stock: () => tune.prize_small_stock, cost: () => tune.prize_small_cost },
  { id: 'vua', name: 'Quà vừa', color: '#8a3ffc', stock: () => tune.prize_medium_stock, cost: () => tune.prize_medium_cost },
  { id: 'lon', name: 'Quà lớn', color: '#d91e5b', stock: () => tune.prize_large_stock, cost: () => tune.prize_large_cost },
];
const POINTS = () => [tune.points_common, tune.points_rare, tune.points_epic, tune.points_legendary, tune.points_mythic];
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; }; // the one rule on the real clock
const num = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.');
function wallet() {
  const w = { earned: 0, test: 0, claims: [], day: '', today: 0 };
  try {
    const d = JSON.parse(localStorage.getItem(WALLET()));
    if (d) { w.earned = Math.max(0, d.earned | 0); w.test = Math.max(0, d.test | 0); w.day = String(d.day || ''); w.today = Math.max(0, d.today | 0); w.claims = Array.isArray(d.claims) ? d.claims.filter(c => PRIZES.some(p => p.id === c.id)) : []; }
    else w.earned = Math.max(0, JSON.parse(localStorage.getItem(OLD_WALLET))?.earned?.[GAME_ID] | 0);
  } catch (e) { /* nothing saved, or not readable */ }
  return w;
}
function keepWallet(w) { try { localStorage.setItem(WALLET(), JSON.stringify(w)); } catch (e) { /* private window */ } }
function collectionPoints() { // worked out from the collection itself, so nothing is ever counted twice
  const p = POINTS(); return COUNTRIES.reduce((a, k) => a + (has(k) ? p[k.rar] : 0), 0) + CONTINENTS.reduce((a, c, i) => a + (members(i).every(has) ? tune.points_continent : 0), 0);
}
function earn() { const w = wallet(); w.earned = Math.max(w.earned, collectionPoints()); keepWallet(w); } // starting over never takes points away
const balance = (w = wallet()) => w.earned + w.test - w.claims.reduce((a, c) => a + (c.cost | 0), 0);
const playsLeft = () => { if (DEV) return Infinity; const w = wallet(); return Math.max(0, tune.trips_per_day - (w.day === today() ? w.today : 0)); };
function usePlay() { if (DEV) return; const w = wallet(); if (w.day !== today()) { w.day = today(); w.today = 0; } w.today++; keepWallet(w); }

function giftIcon(g, x, y, s, c, big) {
  g.save(); g.translate(x, y); g.scale(s, s);
  if (big) { rr(g, -.3, .3, .6, .14, .03, '#7a4a2a'); rr(g, -.08, .05, .16, .3, 0, '#eeb01f'); g.beginPath(); g.moveTo(-.34, -.5); g.lineTo(.34, -.5); g.quadraticCurveTo(.34, .12, 0, .14); g.quadraticCurveTo(-.34, .12, -.34, -.5); g.fillStyle = '#ffd23f'; g.fill(); g.strokeStyle = '#eeb01f'; g.lineWidth = .08; for (const d of [-1, 1]) { g.beginPath(); g.moveTo(d * .34, -.4); g.quadraticCurveTo(d * .62, -.38, d * .5, -.12); g.quadraticCurveTo(d * .42, .02, d * .24, -.02); g.stroke(); } stars(g, 0, -.2, .15, 1, c); }
  else { rr(g, -.4, -.12, .8, .56, .06, c); rr(g, -.46, -.28, .92, .2, .05, c); rr(g, -.46, -.12, .92, .04, 0, 'rgba(0,0,0,.18)'); rr(g, -.08, -.28, .16, .72, 0, '#ffd23f'); for (const d of [-1, 1]) { g.beginPath(); g.moveTo(0, -.28); g.quadraticCurveTo(d * .12, -.62, d * .32, -.5); g.quadraticCurveTo(d * .4, -.32, 0, -.28); g.fillStyle = '#ffd23f'; g.fill(); } }
  g.restore();
}
let shop = { back: 'title', ask: '', no: 0 };
function openShop(back) { shop = { back, ask: '', no: 0 }; to('gifts'); }
const shopRow = i => ({ x: 36, y: 306 + i * 172, w: W - 72, h: 156 }), shopBuy = i => { const r = shopRow(i); return { x: r.x + r.w - 214, y: r.y + 74, w: 194, h: 64 }; };
const devAdd = () => ({ x: 36, y: H - 226, w: 316, h: 66 }), devWipe = () => ({ x: W - 352, y: H - 226, w: 316, h: 66 });
const giftScene = {
  update(dt) {
    shop.no = Math.max(0, shop.no - dt);
    if (pressed('Escape') || go() || inBox(B.close())) { to(shop.back); if (shop.back === 'over') sceneT = 2; return; }
    if (DEV && inBox(devAdd())) { const w = wallet(); w.test += 1000; keepWallet(w); return; }
    if (DEV && inBox(devWipe())) { const w = wallet(); w.test = 0; w.claims = []; keepWallet(w); shop.ask = ''; return; }
    const i = PRIZES.findIndex((p, i) => inBox(shopBuy(i))); if (i < 0) { if (tap) shop.ask = ''; return; }
    const p = PRIZES[i], w = wallet(); if (w.claims.length || p.stock() < 1) return;
    if (balance(w) < p.cost()) { shop.no = .4; tone(170, .2, 'sine', .4); return; }
    if (shop.ask !== p.id) { shop.ask = p.id; tone(520, .1, 'triangle', .3); return; } // asks twice: points are spent
    w.claims.push({ id: p.id, cost: p.cost(), code: 'THU-' + Date.now().toString(36).slice(-6).toUpperCase() }); keepWallet(w); shop.ask = ''; events.push('gift:' + p.id);
    [0, 4, 7, 12, 16].forEach((n, i) => later(i * .1, () => tone(392 * 2 ** (n / 12), .3, 'triangle', .4)));
  },
  draw() {
    const w = wallet(), have = balance(w), got = w.claims[0], P = POINTS();
    clear(PAPER); ctx.fillStyle = '#17385c'; ctx.fillRect(0, 0, W, 214); text('Đổi quà', W / 2, 52, 52, '#ffffff'); text(`${num(have)} điểm`, W / 2, 122, 66, '#ffd23f');
    text(`Kiếm được trong game này: ${num(w.earned)}${w.test ? ` · điểm thử ${num(w.test)}` : ''}`, W / 2, 184, 25, '#ffffff');
    label('BẢN THỬ: chưa phải quà thật', W / 2, 258, 28, '#ffffff', '#b3202e');
    PRIZES.forEach((p, i) => {
      const r = shopRow(i), b = shopBuy(i), mine = got && got.id === p.id, left = p.stock() - (mine ? 1 : 0), ok = !got && have >= p.cost() && left > 0;
      rr(ctx, r.x, r.y, r.w, r.h, 28, '#ffffff'); ctx.strokeStyle = mine ? '#2f9e64' : '#d5dfe6'; ctx.lineWidth = mine ? 6 : 3; ctx.stroke();
      giftIcon(ctx, r.x + 78, r.y + 82, [82, 104, 112][i], p.color, i === 2); text(p.name, r.x + 156, r.y + 42, 36, INK, 'left'); text(`Còn ${left}/${p.stock()}`, r.x + r.w - 22, r.y + 42, 25, '#4b6478', 'right');
      if (mine) { text('Mã nhận quà thử', r.x + 156, r.y + 86, 25, '#4b6478', 'left'); text(got.code, r.x + 156, r.y + 122, 36, '#1f7a4a', 'left'); return; }
      text(`${num(p.cost())} điểm`, r.x + 156, r.y + 86, 30, '#8a5a00', 'left'); const need = p.cost() - have;
      if (!got && need > 0) text(`Thiếu ${num(need)}`, r.x + 156, r.y + 124, 24, shop.no ? '#b3202e' : '#4b6478', 'left');
      if (ok) button(b, shop.ask === p.id ? 'Chắc chưa?' : 'Đổi', 30, shop.ask === p.id ? '#1f7a4a' : '#d92f42', shop.ask === p.id ? '#125232' : '#96172a'); else button(b, got ? 'Đã đổi quà' : left > 0 ? 'Chưa đủ' : 'Hết quà', 26, '#dfe6ea', '#c2ced5', '#4b6478');
    });
    const y = 842; text('Càng hiếm càng khó, càng nhiều điểm', W / 2, y, 28, INK);
    RARITY.forEach((q, i) => { const x = 36 + (W - 72) / 5 * (i + .5); rr(ctx, x - 60, y + 26, 120, 34, 17, q.color); stars(ctx, x, y + 43, 9, i + 1, '#ffffff'); text(`+${P[i]}`, x, y + 84, 28, INK); });
    text(`Đủ một châu: +${tune.points_continent} · mỗi người đổi 1 quà`, W / 2, y + 126, 26, '#4b6478');
    if (DEV) { button(devAdd(), 'DEV: +1.000 điểm thử', 24, '#4b4a78', '#33325a'); button(devWipe(), 'DEV: xoá quà thử', 24, '#4b4a78', '#33325a'); }
    button(B.close(), 'Đóng', 38);
  },
};
