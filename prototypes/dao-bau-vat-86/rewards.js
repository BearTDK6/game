// PROTOTYPE - NOT FOR PRODUCTION
// This game's own prize wallet and its screen. Each game keeps its own; the same file sits in every game folder.
// TRIAL ONLY: it lives in this browser, so a player can edit it. Real prizes need a server that
// keeps the collection, the points, the plays and the stock. Its numbers are in config.js.
// Prizes are traded for whole continents of the collection, which are given up. Coins (xu) never buy a prize: they buy upgrades and extra plays, in workshop.js.
'use strict';
const WALLET = () => 'bay-86-vi-thu-' + GAME_ID, OLD_WALLET = 'bay-86-vi-thu'; // the old one was shared: its points are read once, never changed
const PRIZES = [
  { id: 'nho', name: 'Quà nhỏ', color: '#2474e5', stock: () => tune.prize_small_stock, sets: () => tune.prize_small_sets },
  { id: 'vua', name: 'Quà vừa', color: '#8a3ffc', stock: () => tune.prize_medium_stock, sets: () => tune.prize_medium_sets },
  { id: 'lon', name: 'Quà lớn', color: '#d91e5b', stock: () => tune.prize_large_stock, sets: () => tune.prize_large_sets },
];
const POINTS = () => [tune.points_common, tune.points_rare, tune.points_epic, tune.points_legendary, tune.points_mythic];
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; }; // the one rule on the real clock
const num = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.');
const WORD = () => ({ g1: 'bưu thiếp', g2: 'con dấu', g3: 'tem' })[GAME_ID];
const SHORT = ['Đại Dương', 'Mỹ', 'Phi', 'Âu', 'Á'];
let GEAR = {}; const lv = id => GEAR[id] | 0; // upgrade levels, refreshed each time the wallet is read
function wallet() { // earned: coins the collection has ever paid; base: the part paid by cards since given up; won: coins from play and from scrapping; spent: coins paid out; extra: exchanged plays, kept until used; dups: spare cards by rarity
  const w = { earned: 0, base: 0, won: 0, spent: 0, extra: 0, test: 0, claims: [], day: '', today: 0, buyDay: '', bought: 0, up: {}, dups: [0, 0, 0, 0, 0] };
  try {
    const d = JSON.parse(localStorage.getItem(WALLET()));
    if (d) {
      for (const f of ['earned', 'base', 'won', 'spent', 'extra', 'test', 'today', 'bought']) w[f] = Math.max(0, d[f] | 0); w.day = String(d.day || ''); w.buyDay = String(d.buyDay || ''); w.claims = Array.isArray(d.claims) ? d.claims.filter(c => PRIZES.some(p => p.id === c.id)) : [];
      if (Array.isArray(d.dups)) w.dups = w.dups.map((_, i) => Math.max(0, d.dups[i] | 0)); for (const k in d.up || {}) w.up[k] = clamp(d.up[k] | 0, 0, tune.up_levels);
    } else w.earned = Math.max(0, JSON.parse(localStorage.getItem(OLD_WALLET))?.earned?.[GAME_ID] | 0);
  } catch (e) { /* nothing saved, or not readable */ }
  GEAR = w.up; return w;
}
function keepWallet(w) { try { localStorage.setItem(WALLET(), JSON.stringify(w)); } catch (e) { /* private window */ } }
function collectionPoints() { // worked out from the collection itself, so nothing is ever counted twice
  const p = POINTS(); return COUNTRIES.reduce((a, k) => a + (has(k) ? p[k.rar] : 0), 0) + CONTINENTS.reduce((a, c, i) => a + (members(i).every(has) ? tune.points_continent : 0), 0);
}
function earn() { const w = wallet(); w.earned = Math.max(w.earned, w.base + collectionPoints()); keepWallet(w); }
function rebase() { const w = wallet(); w.base = Math.max(0, w.earned - collectionPoints()); keepWallet(w); } // after giving cards up: points stay, and winning them again pays again
const balance = (w = wallet()) => Math.max(0, w.earned + w.won + w.test - w.spent);
const dailyLeft = w => Math.max(0, tune.trips_per_day - (w.day === today() ? w.today : 0));
const playsLeft = () => { if (DEV) return Infinity; const w = wallet(); return dailyLeft(w) + w.extra; };
function usePlay() { if (DEV) return; const w = wallet(); if (w.day !== today()) { w.day = today(); w.today = 0; } if (dailyLeft(w)) w.today++; else w.extra = Math.max(0, w.extra - 1); keepWallet(w); } // today's own first, bought ones after
function addCoins(n) { if (n > 0) { const w = wallet(); w.won += Math.round(n); keepWallet(w); } }
function spend(n) { const w = wallet(); if (balance(w) < n) return false; w.spent += n; keepWallet(w); return true; }
function keepDup(rar) { const w = wallet(); w.dups[rar]++; keepWallet(w); } // a spare waits in the store room until it is scrapped
const playRoom = (w = wallet()) => Math.max(0, tune.extra_per_day - (w.buyDay === today() ? w.bought : 0)); // plays that can still be exchanged today
function givePlay(w) { if (w.buyDay !== today()) { w.buyDay = today(); w.bought = 0; } w.bought++; w.extra++; }
function buyPlay() { const w = wallet(); if (balance(w) < tune.play_cost || !playRoom(w)) return false; w.spent += tune.play_cost; givePlay(w); keepWallet(w); events.push('play:bought'); return true; }
// The first mythic is the hard one: once a player holds any, the next ones come this much more often.
const mythicBoost = () => COUNTRIES.some(k => k.rar === 4 && has(k)) ? tune.mythic_boost : 1;
const fullSets = () => CONTINENTS.map((c, i) => i).filter(i => members(i).every(has));
const given = n => fullSets().sort((a, b) => members(a).length - members(b).length).slice(0, n).sort((a, b) => a - b); // the smallest full continents go first
function giveUp(sets) { // these cards are gone; the continents can be collected again
  const f = save.cards ? 'cards' : 'stamps'; save[f] = save[f].filter(id => !sets.includes(COUNTRIES.find(k => k.id === id).c));
  if (save.traded) save.traded = save.traded.filter(id => !sets.includes(CONTINENTS.findIndex(c => c.id === id))); if ('done' in save) save.done = false; rebase(); store();
}

function giftIcon(g, x, y, s, c, big) {
  g.save(); g.translate(x, y); g.scale(s, s);
  if (big) { rr(g, -.3, .3, .6, .14, .03, '#7a4a2a'); rr(g, -.08, .05, .16, .3, 0, '#eeb01f'); g.beginPath(); g.moveTo(-.34, -.5); g.lineTo(.34, -.5); g.quadraticCurveTo(.34, .12, 0, .14); g.quadraticCurveTo(-.34, .12, -.34, -.5); g.fillStyle = '#ffd23f'; g.fill(); g.strokeStyle = '#eeb01f'; g.lineWidth = .08; for (const d of [-1, 1]) { g.beginPath(); g.moveTo(d * .34, -.4); g.quadraticCurveTo(d * .62, -.38, d * .5, -.12); g.quadraticCurveTo(d * .42, .02, d * .24, -.02); g.stroke(); } stars(g, 0, -.2, .15, 1, c); }
  else { rr(g, -.4, -.12, .8, .56, .06, c); rr(g, -.46, -.28, .92, .2, .05, c); rr(g, -.46, -.12, .92, .04, 0, 'rgba(0,0,0,.18)'); rr(g, -.08, -.28, .16, .72, 0, '#ffd23f'); for (const d of [-1, 1]) { g.beginPath(); g.moveTo(0, -.28); g.quadraticCurveTo(d * .12, -.62, d * .32, -.5); g.quadraticCurveTo(d * .4, -.32, 0, -.28); g.fillStyle = '#ffd23f'; g.fill(); } }
  g.restore();
}
let shop = { back: 'title', ask: '', no: 0 };
function openShop(back) { shop = { back, ask: '', no: 0 }; to('gifts'); }
const shopRow = i => ({ x: 36, y: 226 + i * 150, w: W - 72, h: 138 }), shopBuy = i => { const r = shopRow(i); return { x: r.x + r.w - 214, y: r.y + 60, w: 194, h: 60 }; };
const devBtn = i => ({ x: 36 + i * 220, y: H - 194, w: 208, h: 50 });
const giftScene = {
  update(dt) {
    shop.no = Math.max(0, shop.no - dt);
    if (pressed('Escape') || go() || inBox(B.close())) { const b = shop.back === 'results' && !COUNTRIES.every(has) ? 'title' : shop.back; if (b !== shop.back) reset(); to(b); if (b === 'over') sceneT = 2; return; }
    if (DEV && inBox(devBtn(0))) { const w = wallet(); w.test += 1000; keepWallet(w); return; }
    if (DEV && inBox(devBtn(1))) { const c = CONTINENTS.findIndex((c, i) => !members(i).every(has)); if (c >= 0) { (save.cards || save.stamps).push(...members(c).filter(k => !has(k)).map(k => k.id)); store(); } return; }
    if (DEV && inBox(devBtn(2))) { const w = wallet(); w.claims = []; keepWallet(w); shop.ask = ''; return; }
    const i = PRIZES.findIndex((p, i) => inBox(shopBuy(i))); if (i < 0) { if (tap) shop.ask = ''; return; }
    const p = PRIZES[i], w = wallet(); if (w.claims.length || p.stock() < 1) return;
    if (fullSets().length < p.sets()) { shop.ask = ''; tone(170, .2, 'sine', .4); return; }
    if (shop.ask !== p.id) { shop.ask = p.id; tone(520, .1, 'triangle', .3); return; } // asks twice: the cards are given up
    const sets = given(p.sets()); w.claims.push({ id: p.id, sets: sets.map(i => CONTINENTS[i].id), code: 'THU-' + Date.now().toString(36).slice(-6).toUpperCase() }); keepWallet(w); giveUp(sets); shop.ask = ''; events.push('gift:' + p.id);
    [0, 4, 7, 12, 16].forEach((n, i) => later(i * .1, () => tone(392 * 2 ** (n / 12), .3, 'triangle', .4)));
  },
  draw() {
    const w = wallet(), full = fullSets(), got = w.claims[0], word = WORD(), grey = '#4b6478';
    clear(PAPER); ctx.fillStyle = '#17385c'; ctx.fillRect(0, 0, W, 210); text(`Đổi ${word} lấy quà`, W / 2, 42, 44, '#ffffff'); text('BẢN THỬ: chưa phải quà thật', W / 2, 88, 24, '#ffd23f');
    CONTINENTS.forEach((c, i) => { const m = members(i), n = m.filter(has).length, on = n === m.length, x = 24 + i * 136; rr(ctx, x, 116, 128, 78, 18, on ? c.land : 'rgba(255,255,255,.14)'); text(SHORT[i], x + 64, 140, 23, on ? INK : '#ffffff'); text(on ? 'Đủ bộ' : `${n}/${m.length}`, x + 64, 171, 23, on ? INK : '#cfdde8'); });
    PRIZES.forEach((p, i) => {
      const r = shopRow(i), b = shopBuy(i), mine = got && got.id === p.id, left = p.stock() - (mine ? 1 : 0), ok = !got && full.length >= p.sets() && left > 0, ask = ok && shop.ask === p.id;
      rr(ctx, r.x, r.y, r.w, r.h, 28, '#ffffff'); ctx.strokeStyle = mine || ask ? '#2f9e64' : '#d5dfe6'; ctx.lineWidth = mine || ask ? 6 : 3; ctx.stroke();
      giftIcon(ctx, r.x + 76, r.y + 74, [76, 94, 100][i], p.color, i === 2); text(p.name, r.x + 150, r.y + 34, 34, INK, 'left'); text(`Còn ${left}/${p.stock()}`, r.x + r.w - 22, r.y + 32, 24, grey, 'right');
      if (mine) { text('Mã nhận quà thử', r.x + 150, r.y + 74, 24, grey, 'left'); text(got.code, r.x + 150, r.y + 108, 34, '#1f7a4a', 'left'); return; }
      text(p.sets() >= 5 ? 'Đủ bộ cả 5 châu' : `Đủ bộ ${p.sets()} châu`, r.x + 150, r.y + 74, 28, '#8a5a00', 'left'); if (!got) text(`Bạn có ${Math.min(full.length, p.sets())}/${p.sets()}`, r.x + 150, r.y + 109, 24, grey, 'left');
      if (ok) button(b, ask ? 'Chắc chưa?' : 'Đổi', 29, ask ? '#1f7a4a' : '#d92f42', ask ? '#125232' : '#96172a'); else button(b, got ? 'Đã đổi quà' : left > 0 ? 'Chưa đủ' : 'Hết quà', 26, '#dfe6ea', '#c2ced5', grey);
    });
    const p = PRIZES.find(p => p.id === shop.ask);
    if (p && !got) { const s = given(p.sets()), n = s.reduce((a, i) => a + members(i).length, 0); text(`Đưa ${n} ${word}: ${s.map(i => SHORT[i]).join(', ')}`, W / 2, 692, 25, '#b3202e'); text('Đưa rồi là mất, không lấy lại được!', W / 2, 726, 25, '#b3202e'); }
    else { text(`Đổi quà thì đưa ${word} của các châu đó.`, W / 2, 692, 25, grey); text('Mỗi người đổi 1 quà.', W / 2, 726, 25, grey); }
    rr(ctx, 36, 764, W - 72, 92, 24, '#fff3c4'); text(`Ví: ${num(balance(w))} xu`, W / 2, 792, 30, INK); text('Xu để nâng cấp và đổi lượt trong Xưởng, không đổi được quà.', W / 2, 830, 22, '#7a4e00');
    if (DEV) ['+1.000 xu', 'Tặng đủ 1 châu', 'Xoá quà thử'].forEach((s, i) => button(devBtn(i), 'DEV: ' + s, 18, '#4b4a78', '#33325a'));
    button(B.close(), 'Đóng', 38);
  },
};
