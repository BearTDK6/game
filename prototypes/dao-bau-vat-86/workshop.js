// PROTOTYPE - NOT FOR PRODUCTION
// The workshop: coins (xu) buy upgrades and plays, spare cards are scrapped for coins or plays.
// The same file sits in every game folder; its numbers are in each config.js (up_, scrap_, play_cost, extra_per_day).
'use strict';
const PARTS = () => ({
  g1: [['fuel', 'Bình xăng', `Mỗi cấp bay thêm ${tune.up_fuel} đảo`], ['chute', 'Dù lớn', 'Dễ rơi trúng đảo hơn'], ['wing', 'Cánh vững', 'Gió đẩy dù ít hơn']],
  g2: [['fuel', 'Bình xăng', `Mỗi cấp thêm ${tune.up_fuel} giây xăng`], ['magnet', 'Nam châm', 'Hút xu và xăng từ xa hơn'], ['armor', 'Vỏ chống bão', 'Bão bỏ cuộc sớm hơn']],
  g3: [['fuel', 'Bình xăng', `Mỗi cấp thêm ${tune.up_fuel} giây xăng`], ['reel', 'Động cơ tời', 'Kéo hàng lên nhanh hơn'], ['hook', 'Móc lớn', 'Dễ móc trúng hơn']],
})[GAME_ID];
const SCRAP = () => ['common', 'rare', 'epic', 'legendary', 'mythic'].map(n => ({ coin: tune['scrap_coin_' + n], need: tune['scrap_need_' + n] }));
const upCost = n => Math.round(tune.up_cost * tune.up_growth ** n / 10) * 10; // from level n to the next
const PIC = { // about 1 unit each way
  dot(g, x, y, r, c) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = c; g.fill(); },
  path(g, p, c, w) { g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke(); },
  fuel(g) { rr(g, -.36, -.3, .72, .78, .09, '#d92f42'); rr(g, .14, -.3, .22, .78, [0, .09, .09, 0], '#a81f30'); PIC.path(g, [-.2, -.33, -.2, -.45, .1, -.45, .1, -.33], '#a81f30', .09); poly(g, [.16, -.32, .34, -.5, .46, -.4, .34, -.26], '#ffd23f'); g.beginPath(); g.moveTo(-.04, -.12); g.quadraticCurveTo(.24, .2, -.04, .32); g.quadraticCurveTo(-.32, .2, -.04, -.12); g.fillStyle = '#ffffff'; g.fill(); },
  chute(g) { for (const x of [-.38, -.13, .13, .38]) PIC.path(g, [x, -.02, 0, .4], INK, .035); g.beginPath(); g.moveTo(-.46, .02); g.bezierCurveTo(-.46, -.62, .46, -.62, .46, .02); g.quadraticCurveTo(.3, -.1, .15, .02); g.quadraticCurveTo(0, -.1, -.15, .02); g.quadraticCurveTo(-.3, -.1, -.46, .02); g.fillStyle = '#ff4d5e'; g.fill(); rr(g, -.14, .3, .28, .2, .03, '#ffe9bd'); },
  wing(g) { poly(g, [-.5, .2, .1, -.42, .42, -.42, .18, .2], '#ff4d5e'); poly(g, [-.5, .2, .18, .2, .15, .32, -.42, .32], '#c9283e'); poly(g, [.1, -.42, .42, -.42, .36, -.26, -.05, -.26], '#ffd23f'); for (const y of [-.1, .06]) PIC.path(g, [.3, y, .5, y], '#5ad1f0', .06); },
  magnet(g) { g.beginPath(); g.arc(0, .02, .3, 0, Math.PI); g.moveTo(-.3, .02); g.lineTo(-.3, -.3); g.moveTo(.3, .02); g.lineTo(.3, -.3); g.strokeStyle = '#d92f42'; g.lineWidth = .22; g.lineCap = 'butt'; g.stroke(); for (const x of [-.41, .19]) rr(g, x, -.46, .22, .18, .02, '#c5d0d8'); PIC.dot(g, 0, -.3, .1, '#ffb91f'); },
  armor(g) { g.beginPath(); g.moveTo(0, -.48); g.quadraticCurveTo(.2, -.34, .42, -.34); g.quadraticCurveTo(.44, .24, 0, .5); g.quadraticCurveTo(-.44, .24, -.42, -.34); g.quadraticCurveTo(-.2, -.34, 0, -.48); g.fillStyle = '#2474e5'; g.fill(); poly(g, [.08, -.28, -.18, .08, -.01, .08, -.08, .34, .2, -.04, .03, -.04], '#ffd23f'); },
  reel(g) { rr(g, -.44, .28, .88, .16, .04, INK); poly(g, [-.3, .3, -.1, -.1, .1, -.1, .3, .3], '#8fa5b5'); PIC.dot(g, 0, -.08, .34, '#e8a33d'); PIC.dot(g, 0, -.08, .22, '#c97d18'); PIC.dot(g, 0, -.08, .08, INK); PIC.path(g, [.32, -.1, .46, .2], '#e8c98a', .06); },
  hook(g) { PIC.path(g, [0, -.48, 0, -.24], '#e8c98a', .08); for (const d of [-1, 1]) for (const [c, q] of [[INK, .19], ['#dfe6ea', .09]]) PIC.path(g, [0, -.2, d * .36, -.02, d * .32, .28, d * .12, .42], c, q); },
};
let work = { back: 'title', tab: 0, no: 0, what: '' };
function openWork(back, tab = 0) { work = { back, tab, no: 0, what: '' }; to('work'); }
const wantsWork = () => pressed('KeyU') || inBox(B.work());
function giftBtns() { button(B.gift(), 'Đổi quà', 26, '#ffd23f', '#c9920c', INK); button(B.work(), 'Xưởng', 26, '#8fe3b0', '#4fae7a', INK); }
function fuelBar(x, y, w, h, f, s) { // f: share left; red when nearly dry
  const low = f < .25; rr(ctx, x, y, w, h, h / 2, low ? '#ffd9dc' : 'rgba(255,255,255,.95)'); if (f > 0) rr(ctx, x + 4, y + 4, Math.max(h - 8, (w - 8) * clamp(f, 0, 1)), h - 8, (h - 8) / 2, low ? '#ff6b7a' : '#8fe3b0');
  ctx.save(); ctx.translate(x + h * .62, y + h / 2); ctx.scale(h * .72, h * .72); PIC.fuel(ctx); ctx.restore(); text(s, x + w / 2 + h * .35, y + h / 2 + 1, h * .5, INK);
}
const workTab = i => ({ x: 36 + i * 328, y: 164, w: 320, h: 68 }), partRow = i => ({ x: 36, y: 262 + i * 200, w: W - 72, h: 184 }), partBuy = i => { const r = partRow(i); return { x: r.x + r.w - 214, y: r.y + 88, w: 194, h: 68 }; };
const playRow = () => ({ x: 36, y: 254, w: W - 72, h: 138 }), playBuy = () => { const r = playRow(); return { x: r.x + r.w - 214, y: r.y + 52, w: 194, h: 64 }; };
const dupRow = i => ({ x: 36, y: 452 + i * 98, w: W - 72, h: 88 }), dupCoin = i => ({ x: 272, y: dupRow(i).y + 12, w: 186, h: 58 }), dupPlay = i => ({ x: 472, y: dupRow(i).y + 12, w: 196, h: 58 });
const chime = (...n) => n.forEach((k, i) => later(i * .08, () => tone(523 * 2 ** (k / 12), .16, 'triangle', .35)));
function refuse(what) { work.no = 1.6; work.what = what; tone(170, .2, 'sine', .4); }
const workScene = {
  update(dt) {
    work.no = Math.max(0, work.no - dt);
    if (pressed('Escape') || go() || inBox(B.close())) { to(work.back); if (work.back === 'over') sceneT = 2; return; }
    for (const i of [0, 1]) if (inBox(workTab(i))) { work.tab = i; work.no = 0; return; }
    if (DEV) {
      if (inBox(devBtn(0))) { const w = wallet(); w.test += 10000; keepWallet(w); return; }
      if (inBox(devBtn(1))) { const w = wallet(); w.dups = w.dups.map((n, i) => n + SCRAP()[i].need); keepWallet(w); return; }
      if (inBox(devBtn(2))) { const w = wallet(); w.up = {}; w.bought = 0; keepWallet(w); wallet(); return; }
    }
    if (work.tab === 0) {
      const i = PARTS().findIndex((p, i) => inBox(partBuy(i))); if (i < 0) return; const id = PARTS()[i][0], n = lv(id); if (n >= tune.up_levels) return;
      if (!spend(upCost(n))) { refuse('Chưa đủ xu'); return; } const w = wallet(); w.up[id] = n + 1; keepWallet(w); wallet(); events.push(`up:${id}:${n + 1}`); chime(0, 4, 7, 12); return;
    }
    if (inBox(playBuy())) { if (buyPlay()) chime(0, 7); else refuse(playRoom() ? 'Chưa đủ xu' : 'Hôm nay đổi hết lượt rồi'); return; }
    SCRAP().forEach((q, i) => {
      const w = wallet(); if (inBox(dupCoin(i)) && w.dups[i]) { const v = w.dups[i] * q.coin; w.dups[i] = 0; w.won += v; keepWallet(w); events.push('scrap:' + v); chime(0, 5, 9); }
      else if (inBox(dupPlay(i))) { if (!playRoom(w)) refuse('Hôm nay đổi hết lượt rồi'); else if (w.dups[i] < q.need) refuse(`Cần ${q.need} tấm trùng`); else { w.dups[i] -= q.need; givePlay(w); keepWallet(w); events.push('scrap:play'); chime(0, 7); } }
    });
  },
  draw() {
    const w = wallet(), have = balance(w), grey = '#4b6478', off = (b, s, z = 26) => button(b, s, z, '#dfe6ea', '#c2ced5', grey);
    clear(PAPER); ctx.fillStyle = '#17385c'; ctx.fillRect(0, 0, W, 148); text('Xưởng máy bay', W / 2, 44, 46, '#ffffff'); text(`Ví: ${num(have)} xu`, W / 2, 106, 44, '#ffd23f');
    ['Nâng cấp', 'Đổi lượt và rã'].forEach((s, i) => { const b = workTab(i), on = work.tab === i; rr(ctx, b.x, b.y, b.w, b.h, 22, on ? '#17385c' : '#dfe6ea'); text(s, b.x + b.w / 2, b.y + b.h / 2 + 1, 28, on ? '#ffffff' : INK); });
    if (work.tab === 0) {
      PARTS().forEach(([id, name, what], i) => {
        const r = partRow(i), b = partBuy(i), n = lv(id), max = n >= tune.up_levels; rr(ctx, r.x, r.y, r.w, r.h, 28, '#ffffff'); ctx.strokeStyle = '#d5dfe6'; ctx.lineWidth = 3; ctx.stroke();
        ctx.save(); ctx.translate(r.x + 78, r.y + 92); ctx.scale(112, 112); PIC[id](ctx); ctx.restore(); text(name, r.x + 152, r.y + 38, 35, INK, 'left'); text(`Cấp ${n}/${tune.up_levels}`, r.x + r.w - 24, r.y + 38, 26, grey, 'right'); text(what, r.x + 152, r.y + 80, 24, grey, 'left');
        for (let k = 0; k < tune.up_levels; k++) rr(ctx, r.x + 152 + k * 52, r.y + 116, 44, 22, 11, k < n ? '#2f9e64' : '#dfe6ea');
        if (max) off(b, 'Tối đa'); else if (have >= upCost(n)) button(b, `${num(upCost(n))} xu`, 28, '#1f7a4a', '#125232'); else off(b, `${num(upCost(n))} xu`, 27);
      });
      text(work.no ? work.what : 'Nâng cấp có tác dụng từ chuyến sau và giữ mãi.', W / 2, 888, 25, work.no ? '#b3202e' : grey);
    } else {
      const r = playRow(), room = playRoom(w); rr(ctx, r.x, r.y, r.w, r.h, 28, '#fff3c4'); ctx.strokeStyle = '#eeb01f'; ctx.lineWidth = 3; ctx.stroke();
      text(`${num(tune.play_cost)} xu đổi 1 lượt chơi`, r.x + 26, r.y + 32, 31, INK, 'left'); text(DEV ? 'DEV: chơi không giới hạn' : `Còn ${playsLeft()} lượt${w.extra ? ` (${w.extra} lượt đã đổi)` : ' hôm nay'}`, r.x + 26, r.y + 72, 24, '#7a4e00', 'left'); text(`Hôm nay đổi thêm được ${room} lượt`, r.x + 26, r.y + 106, 24, '#7a4e00', 'left');
      if (room && have >= tune.play_cost) button(playBuy(), 'Đổi 1 lượt', 28, '#1f7a4a', '#125232'); else off(playBuy(), room ? 'Chưa đủ xu' : 'Hết hôm nay', 25);
      text(work.no ? work.what : 'Chỉ rã tấm trùng, bộ sưu tập vẫn còn nguyên.', W / 2, 424, 25, work.no ? '#b3202e' : grey);
      SCRAP().forEach((q, i) => {
        const r = dupRow(i), n = w.dups[i], c = RARITY[i].color; rr(ctx, r.x, r.y, r.w, r.h, 24, '#ffffff'); ctx.strokeStyle = '#d5dfe6'; ctx.lineWidth = 3; ctx.stroke(); rr(ctx, r.x + 14, r.y + 26, 122, 34, 17, c); stars(ctx, r.x + 75, r.y + 44, 9, i + 1, '#ffffff'); text(`×${num(n)}`, r.x + 186, r.y + 44, 27, n ? INK : grey);
        if (n) button(dupCoin(i), `+${num(n * q.coin)} xu`, 24, '#ffd23f', '#c9920c', INK); else off(dupCoin(i), `${num(q.coin)} xu/tấm`, 23); if (n >= q.need && room) button(dupPlay(i), `${q.need} tấm: 1 lượt`, 23, '#1f7a4a', '#125232'); else off(dupPlay(i), `${q.need} tấm: 1 lượt`, 23);
      });
    }
    if (DEV) ['+10.000 xu', 'Tặng tấm trùng', 'Xoá nâng cấp'].forEach((s, i) => button(devBtn(i), 'DEV: ' + s, 18, '#4b4a78', '#33325a'));
    button(B.close(), 'Đóng', 38);
  },
};
