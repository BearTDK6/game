// PROTOTYPE - NOT FOR PRODUCTION
// The designed pictures: 86 postcards and 5 continent covers, kept once in ../pictures for all three games.
// The same file sits in every game folder. Until a picture has loaded, the drawn stand-in shows.
'use strict';
const PIC_DIR = '../pictures/';
const PICTURES = {
  cards: {"au": "oceania-uc", "nz": "oceania-new-zealand", "pg": "oceania-papua-new-guinea", "sb": "oceania-quan-dao-solomon", "ws": "oceania-samoa", "vu": "oceania-vanuatu", "us": "americas-hoa-ky", "ca": "americas-canada", "mx": "americas-mexico", "cu": "americas-cuba", "jm": "americas-jamaica", "gt": "americas-guatemala", "hn": "americas-honduras", "dm": "americas-dominica", "cr": "americas-costa-rica", "pa": "americas-panama", "co": "americas-colombia", "ve": "americas-venezuela", "ec": "americas-ecuador", "pe": "americas-peru", "br": "americas-brazil", "py": "americas-paraguay", "cl": "americas-chile", "ar": "americas-argentina", "eg": "africa-ai-cap", "ma": "africa-morocco", "dz": "africa-algeria", "ly": "africa-libya", "ng": "africa-nigeria", "gh": "africa-ghana", "gn": "africa-guinea", "sn": "africa-senegal", "cm": "africa-cameroon", "cf": "africa-cong-hoa-trung-phi", "cd": "africa-congo", "ke": "africa-kenya", "et": "africa-ethiopia", "mg": "africa-madagascar", "za": "africa-nam-phi", "na": "africa-namibia", "mz": "africa-mozambique", "fr": "europe-phap", "gb": "europe-anh", "de": "europe-duc", "it": "europe-y", "va": "europe-vatican", "es": "europe-tay-ban-nha", "pt": "europe-bo-dao-nha", "nl": "europe-ha-lan", "be": "europe-bi", "ch": "europe-thuy-si", "at": "europe-ao", "se": "europe-thuy-dien", "no": "europe-na-uy", "fi": "europe-phan-lan", "dk": "europe-dan-mach", "pl": "europe-ba-lan", "gr": "europe-hy-lap", "ua": "europe-ukraine", "ru": "europe-nga", "vn": "asia-viet-nam", "vh": "asia-viet-nam-ho-guom", "cn": "asia-trung-quoc", "jp": "asia-nhat-ban", "kr": "asia-han-quoc", "kp": "asia-trieu-tien", "in": "asia-an-do", "th": "asia-thai-lan", "np": "asia-nepal", "bt": "asia-bhutan", "lk": "asia-sri-lanka", "mv": "asia-maldives", "id": "asia-indonesia", "ph": "asia-philippines", "my": "asia-malaysia", "sg": "asia-singapore", "mn": "asia-mong-co", "sa": "asia-a-rap-xe-ut", "ae": "asia-uae", "qa": "asia-qatar", "ir": "asia-iran", "iq": "asia-iraq", "il": "asia-israel", "jo": "asia-jordan", "lb": "asia-liban", "tr": "asia-tho-nhi-ky"},
  continents: {"dai-duong": "oceania-cover", "my": "americas-cover", "phi": "africa-cover", "au": "europe-cover", "a": "asia-cover"},
};
const pics = {};
function pic(group, id) { // loads on first use; null until it is ready
  const src = PICTURES[group][id]; if (!src) return null;
  if (!pics[src]) { pics[src] = new Image(); pics[src].src = PIC_DIR + src + '.webp'; }
  return pics[src].complete && pics[src].naturalWidth ? pics[src] : null;
}
function fitPic(g, im, x, y, w, h, up = .4) { // fills the box; up: how much of what is cut comes off the top
  const s = Math.max(w / im.naturalWidth, h / im.naturalHeight), sw = w / s, sh = h / s; g.drawImage(im, (im.naturalWidth - sw) / 2, (im.naturalHeight - sh) * up, sw, sh, x, y, w, h);
}
function cover(ci, x, y, w) { // a continent's picture, centred, with its own name on it; false until it has loaded
  const im = pic('continents', CONTINENTS[ci].id), h = w * .634; if (!im || w < 2) return false;
  ctx.save(); rr(ctx, x - w / 2, y - h / 2 + w * .012, w, h, w * .045, 'rgba(10,40,70,.3)'); rr(ctx, x - w / 2, y - h / 2, w, h, w * .045, '#ffffff'); rr(ctx, x - w * .488, y - h / 2 + w * .012, w * .976, h - w * .024, w * .035); ctx.clip(); ctx.drawImage(im, x - w * .488, y - h / 2 + w * .012, w * .976, h - w * .024); ctx.restore(); return true;
}
function head(ci, sub) { // the top of a collection page
  const c = CONTINENTS[ci], on = cover(ci, 118, 75, 204), x = on ? 474 : W / 2; ctx.fillStyle = c.land; ctx.fillRect(0, 0, W, 150); cover(ci, 118, 75, 204);
  let z = 50; ctx.font = `800 ${z}px ${FONT}`; z = Math.min(z, z * 470 / ctx.measureText(c.name).width); text(c.name, x, 54, z, INK); z = 26; ctx.font = `800 ${z}px ${FONT}`; z = Math.min(z, z * (on ? 476 : 690) / ctx.measureText(sub).width); text(sub, x, 110, z, INK);
}
