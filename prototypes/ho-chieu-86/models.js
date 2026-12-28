// PROTOTYPE - NOT FOR PRODUCTION
// Every 3D figure, built from soft blocks and baked into one coloured mesh each. No rules here.
'use strict';
const V3 = THREE.Vector3;
// The world bends down with distance, like a small planet: added to every material.
const bend = m => { m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n mvPosition.y -= mvPosition.z * mvPosition.z * .0009; gl_Position = projectionMatrix * mvPosition;'); }; return m; };
const MAT = bend(new THREE.MeshLambertMaterial({ vertexColors: true }));

function part(geo, c, x, y, z, o = {}) {
  const s = o.s || [1, 1, 1];
  geo.applyMatrix4(new THREE.Matrix4().compose(new V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(o.rx || 0, o.ry || 0, o.rz || 0)), new V3(...s)));
  return { geo, c };
}
// y is the bottom for box, cyl, cone and dome, and the middle for ball and ring
const box = (w, h, d, c, x = 0, y = 0, z = 0, o) => part(Math.min(w, h, d) < .2 ? new THREE.BoxGeometry(w, h, d) : new THREE.RoundedBoxGeometry(w, h, d, 2, Math.min(w, h, d) * .22), c, x, y + h / 2, z, o);
const cyl = (a, b, h, c, x = 0, y = 0, z = 0, o = {}) => part(new THREE.CylinderGeometry(a, b, h, o.n || 14), c, x, y + h / 2, z, o);
const cone = (r, h, c, x, y, z, o) => cyl(.02, r, h, c, x, y, z, o);
const ball = (r, c, x = 0, y = 0, z = 0, o) => part(new THREE.SphereGeometry(r, 14, 10), c, x, y, z, o);
const dome = (r, c, x = 0, y = 0, z = 0, o) => part(new THREE.SphereGeometry(r, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), c, x, y, z, o);
const ring = (r, t, c, x = 0, y = 0, z = 0, o = {}) => part(new THREE.TorusGeometry(r, t, 8, 20, o.arc || Math.PI * 2), c, x, y, z, o);
const pyr = (r, h, c, x, y, z) => cyl(.02, r, h, c, x, y, z, { n: 4, ry: Math.PI / 4 });
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).flat();
function bake(parts) {
  const pos = [], nor = [], col = [], c = new THREE.Color();
  for (const p of parts.flat(3)) {
    const g = p.geo.index ? p.geo.toNonIndexed() : p.geo, a = g.attributes.position.array, b = g.attributes.normal.array; c.set(p.c);
    for (let i = 0; i < a.length; i += 3) { pos.push(a[i], a[i + 1], a[i + 2]); nor.push(b[i], b[i + 1], b[i + 2]); col.push(c.r, c.g, c.b); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return g;
}

const WOOD = '#8a5a33', WHITE = '#fff8ea', RED = '#ff4d5e', DEEP = '#c9283e', GOLD = '#ffd23f', NAVY = '#17385c', STONE = '#cfd3e0', LEAF = '#35b567', LEAF2 = '#23904f';
const pagoda = (n, w, h) => [box(w * 1.25, .3, w * 1.25, STONE), times(n, i => { const q = w * (1 - i * .17), y = .3 + i * h; return [box(q * .8, h * .75, q * .8, WHITE, 0, y), box(q * .22, h * .5, .1, '#7a2e2e', 0, y, q * .4), cyl(q * .42, q * .86, h * .34, '#e63946', 0, y + h * .66, 0, { n: 4, ry: Math.PI / 4 }), box(q * 1.28, .1, q * 1.28, '#b3202e', 0, y + h * .62)]; }), cone(.13, .9, GOLD, 0, .3 + n * h)];
const lighthouse = h => [cyl(.95, 1.1, .4, STONE), cyl(.5, .8, h, WHITE, 0, .4), times(2, i => cyl(.655 - i * .1, .72 - i * .1, h * .2, '#e63946', 0, .4 + h * (.16 + i * .38))), cyl(.75, .75, .14, NAVY, 0, .4 + h), cyl(.42, .42, .6, '#ffef8a', 0, .54 + h), cone(.65, .55, '#e63946', 0, 1.14 + h)];
const cactus = (h, x = 0, z = 0) => [cyl(.3, .34, h, '#3aa66a', x, 0, z), ball(.3, '#3aa66a', x, h, z), ball(.13, '#ff7bac', x, h + .3, z), times(2, i => { const d = i ? 1 : -1, y = h * (i ? .5 : .32); return [cyl(.17, .17, .5, '#2f9159', x + d * .42, y - .08, z, { rz: Math.PI / 2 }), cyl(.17, .17, h * .32, '#3aa66a', x + d * .62, y + .1, z), ball(.17, '#3aa66a', x + d * .62, y + .1 + h * .32, z)]; })];
const palm = [times(6, i => cyl(.16, .2, .72, i % 2 ? '#a8743f' : '#96642f', Math.sin(i * .3) * .5 - .1, i * .62, 0, { rz: -.16 })), times(7, i => { const a = i / 7 * Math.PI * 2; return [ball(.9, i % 2 ? LEAF : LEAF2, .4 + Math.cos(a) * .85, 3.85, Math.sin(a) * .85, { s: [1, .13, .34], ry: -a, rz: -.32 })]; }), ball(.2, WOOD, .3, 3.6, .25), ball(.2, WOOD, .6, 3.6, .1)];
const pine = (h, x = 0, z = 0) => [cyl(.16, .2, h * .2, WOOD, x, 0, z), times(3, i => cone(h * (.3 - i * .065), h * .42, i % 2 ? '#2f9e64' : '#25834f', x, h * (.16 + i * .22), z))];
const giraffe = (dir, z = 0) => [times(4, i => cyl(.13, .11, 1.9, '#e8a33d', (i % 2 ? .3 : -.3), 0, z + (i < 2 ? .5 : -.5))), ball(.75, '#f2b34c', 0, 2.3, z, { s: [.75, .75, 1.1] }), times(5, i => ball(.2, '#a8622a', (i % 2 ? .5 : -.5), 2.15 + (i % 3) * .2, z - .5 + i * .25, { s: [.5, 1, 1] }))];

const MODELS = {
  // ---- Landmarks, by a country's motif: beside its border and along the way
  opera: () => [box(5, .5, 3, '#d9a57c'), times(3, i => [dome(1.25 - i * .12, i % 2 ? '#e6edf7' : '#ffffff', -1.5 + i * 1.35, .5, 0, { s: [.62, 1.75, .9], rz: -.28 })])],
  mountain: () => [cone(2.8, 4.6, '#8aa1d1', 0, 0, 0, { n: 7 }), cone(1.15, 1.9, '#ffffff', 0, 2.75, 0, { n: 7 }), cone(1.8, 2.7, '#6f86b8', -2, 0, .6, { n: 6 }), cone(.8, 1.2, '#ffffff', -2, 1.55, .6, { n: 6 })],
  hut: () => [cyl(1.2, 1.25, 1.4, '#ffe9c4', 0), cone(1.95, 1.7, '#c98a3c', 0, 1.2), box(.6, 1, .2, WOOD, 0, 0, 1.2), times(6, i => { const a = i / 6 * 6.28 + .5; return box(.3, .16, .08, '#e63946', Math.sin(a) * 1.25, 1, Math.cos(a) * 1.25, { ry: a }); })],
  palm: () => palm,
  volcano: () => [cyl(.85, 2.7, 3.3, '#8b5e4a', 0, 0, 0, { n: 9 }), cyl(.72, .8, .2, '#ff6b35', 0, 3.22), times(3, i => cyl(.14, .22, 1.3, '#ff6b35', Math.cos(i * 2.1 + 1.2) * 1.15, 2, Math.sin(i * 2.1 + 1.2) * 1.15, { rx: Math.sin(i * 2.1 + 1.2) * -.5, rz: Math.cos(i * 2.1 + 1.2) * .5 })), ball(.55, '#ffffff', .1, 4.2), ball(.75, '#f3f6fb', .5, 5), ball(.5, '#ffffff', -.2, 5.3)],
  statue: () => [box(2, 1, 2, STONE), box(1.4, .5, 1.4, WHITE, 0, 1), cyl(.38, .68, 2.2, '#66cdaa', 0, 1.5), box(3.2, .38, .38, '#55b795', 0, 3.05), ball(.42, '#7be0bf', 0, 4.05), times(5, i => cone(.1, .5, GOLD, -.32 + i * .16, 4.35, 0, { rz: .4 - i * .2 }))],
  pine: () => [pine(4.4), pine(3.2, 1.5, .7), pine(2.8, -1.4, .4)],
  pyramid: () => [pyr(3, 3.4, '#f7c65b', 0, 0, 0), pyr(1.7, 1.9, '#e9ac3c', 2.4, 0, 1.2), box(.6, .7, .3, '#a86f2a', 0, 0, 2)],
  bridge: () => [box(7, .3, 1.1, '#8f2c40', 0, 1.3), times(2, i => [box(.4, 4.6, .4, '#d1435a', i ? 1.9 : -1.9, 0, .5), box(.4, 4.6, .4, '#d1435a', i ? 1.9 : -1.9, 0, -.5), box(.3, .3, 1.2, '#d1435a', i ? 1.9 : -1.9, 3.7)]), times(9, i => { const x = -3.2 + i * .8, t = Math.min(Math.abs(Math.abs(x) - 1.9), 1.9) / 1.9; return box(.09, 2.8 * (1 - t) + .3, .09, '#ff9aa8', x, 1.6, .5); })],
  lighthouse: () => lighthouse(4),
  dome: () => [box(3.4, 1.9, 2.6, WHITE), dome(1.15, '#4cc9d0', 0, 2.1, 0, { s: [1, 1.25, 1] }), cyl(1, 1, .3, '#ffeccb', 0, 1.85), cone(.1, .7, GOLD, 0, 3.45), box(.9, 1.4, .2, '#2b7a86', 0, 0, 1.3), times(2, i => [cyl(.2, .24, 4, '#ffeccb', i ? 2.1 : -2.1), cone(.34, .8, '#4cc9d0', i ? 2.1 : -2.1, 4)])],
  columns: () => [box(4.6, .4, 2.8, '#e8dcc4'), times(5, i => [cyl(.22, .25, 2, '#fff6e2', -1.8 + i * .9, .4, 1), cyl(.22, .25, 2, '#fff6e2', -1.8 + i * .9, .4, -1)]), box(4.4, .4, 2.6, '#e8dcc4', 0, 2.4), part(new THREE.CylinderGeometry(1.35, 1.35, 2.5, 3), '#fff6e2', 0, 3.1, 0, { rx: Math.PI / 2, s: [1.9, 1, .62] })],
  cactus: () => [cactus(3), cactus(1.8, 1.7, .6)],
  skyline: () => [[-1.4, 3.6, '#6ea8ff'], [0, 5.6, '#4a7fe0'], [1.4, 4.4, '#8fc0ff']].map(([x, h, c]) => [box(1.25, h, 1.25, c, x), times(Math.floor(h / .7), i => [box(.28, .3, .08, '#fff3a8', x - .28, .35 + i * .68, .62), box(.28, .3, .08, '#fff3a8', x + .28, .35 + i * .68, .62)]), cone(.12, .9, NAVY, x, h)]),
  acacia: () => [cyl(.16, .26, 2.2, WOOD), cyl(.1, .14, 1.3, WOOD, .45, 1.9, 0, { rz: -.7 }), cyl(.1, .14, 1.3, WOOD, -.45, 1.9, 0, { rz: .7 }), ball(1.5, '#5fa83a', -.7, 3.2, 0, { s: [1, .28, .9] }), ball(1.5, '#7cc750', .7, 3.45, .1, { s: [1, .28, .9] })],
  tower: () => [times(4, i => { const x = i % 2 ? 1 : -1, z = i < 2 ? 1 : -1; return box(.42, 2.4, .42, '#a07a5f', x * .85, 0, z * .85, { rz: x * .3, rx: -z * .3 }); }), box(1.9, .22, 1.9, '#7d5a43', 0, 1.9), cyl(.3, .75, 2, '#a07a5f', 0, 2.1, 0, { n: 4, ry: Math.PI / 4 }), box(.95, .18, .95, '#7d5a43', 0, 3.9), cyl(.08, .28, 2, '#a07a5f', 0, 4.05, 0, { n: 4, ry: Math.PI / 4 }), cone(.07, .7, GOLD, 0, 6)],
  castle: () => [box(2.8, 2, 2, STONE), times(2, i => { const x = i ? 1.6 : -1.6; return [cyl(.72, .78, 3.4, '#e4e7f1', x), cone(1, 1.5, '#4a6fd6', x, 3.4), box(.22, .5, .1, NAVY, x, 2.1, .74)]; }), times(4, i => box(.4, .4, .4, STONE, -.9 + i * .6, 2, .8)), box(.9, 1.3, .2, WOOD, 0, 0, 1)],
  windmill: () => [cyl(.75, 1.15, 3.2, '#fff1e0'), cone(.95, 1, '#d1435a', 0, 3.2), box(.6, 1, .2, WOOD, 0, 0, 1.1), times(4, i => { const a = i * Math.PI / 2 + .5; return [box(.14, 2, .1, WOOD, Math.sin(a) * 1, 3 - 1 + Math.cos(a) * 1, 1.15, { rz: -a }), box(.5, 1.5, .06, '#ffffff', Math.sin(a) * 1.15 + Math.cos(a) * .3, 3 - .75 + Math.cos(a) * 1.15 - Math.sin(a) * .3, 1.12, { rz: -a })]; })],
  onion: () => [box(3.2, 1.7, 2.2, '#fff1e0'), box(.8, 1.1, .2, '#a3543c', 0, 0, 1.1), [[-1.1, 2.3, '#4aa8ff'], [1.1, 2.3, '#ff7bac'], [0, 3.2, '#ffc928']].map(([x, h, c]) => [cyl(.42, .46, h, '#ffe0c2', x), ball(.66, c, x, h + .4, 0, { s: [1, 1, 1] }), cone(.36, .9, c, x, h + .8)])],
  pagoda: () => pagoda(4, 2.2, 1.25),
  torii: () => [times(2, i => [cyl(.2, .24, 3.6, '#e63946', i ? 1.5 : -1.5), cyl(.32, .34, .35, NAVY, i ? 1.5 : -1.5)]), box(3.8, .3, .32, '#e63946', 0, 2.6), box(4.9, .4, .55, '#b3202e', 0, 3.5), box(5.2, .16, .65, NAVY, 0, 3.9), box(.5, .6, .2, GOLD, 0, 2.92)],
  stupa: () => [cyl(1.8, 1.95, .5, WHITE), cyl(1.4, 1.5, .4, '#ffe9bd', 0, .5), dome(1.3, '#ffc928', 0, .9, 0, { s: [1, 1.15, 1] }), cyl(.4, .5, .4, '#e0921a', 0, 2.25), cone(.42, 2.2, '#ffc928', 0, 2.6), ball(.12, '#ffffff', 0, 4.85)],
  baobab: () => baobab(3.6),
  house: () => [box(2.2, 1.7, 2, '#fff1e0'), part(new THREE.CylinderGeometry(1.45, 1.45, 2.3, 3), '#e2604f', 0, 2.15, 0, { rx: Math.PI / 2, s: [1.1, 1, .8] }), box(.5, 1, .1, WOOD, 0, 0, 1), box(.42, .42, .1, '#7fd3f0', -.7, .8, 1), box(.42, .42, .1, '#7fd3f0', .7, .8, 1)],

  // ---- Low ones: climb over (top at 1.9)
  low0: () => [ball(.7, '#7f8fb0', -.35, .25, 0, { s: [1.1, .8, 1] }), ball(.5, '#6b7a9c', .5, .2, .2, { s: [1, .9, 1] }), times(5, i => [cyl(.12, .17, 1.1 + (i % 2) * .35, i % 2 ? '#ff7bac' : '#ff9f43', -.6 + i * .3, .3, i % 2 ? .1 : -.15, { rz: .35 - i * .17 }), ball(.19, i % 2 ? '#ff9dc2' : '#ffbd7a', -.6 + i * .3 - (.35 - i * .17) * (1.2 + (i % 2) * .3) * .55, 1.45 + (i % 2) * .3, i % 2 ? .1 : -.15)])],
  low1: () => [cactus(1.45, -.35, 0), cactus(1.1, .45, .25), ball(.35, '#c9a06a', .75, .12, -.2)],
  low2: () => [[-.52, 1.35, '#d1435a'], [.12, 1.75, '#ff9f43'], [.68, 1.15, '#2b9ea6']].map(([x, h, c], i) => [cyl(.36, .22, h * .55, c, x, h * .45, i % 2 * .25), cyl(.22, .3, h * .45, c, x, 0, i % 2 * .25), cyl(.38, .38, .1, WHITE, x, h, i % 2 * .25), ring(.35, .04, GOLD, x, h * .82, i % 2 * .25, { rx: Math.PI / 2 })]),
  low3: () => [[-.45, .45], [.45, .45], [0, 1.25]].map(([x, y]) => [cyl(.45, .45, 1.1, '#b5733a', x, y - .55, 0, { rx: Math.PI / 2 }), times(2, i => ring(.45, .055, '#5a636e', x, y, i ? .32 : -.32)), cyl(.34, .34, .08, '#d9a05f', x, y - .04, .55, { rx: Math.PI / 2 })]),
  low4: () => [[-.5, 0], [.5, .15]].map(([x, z]) => [cyl(.42, .3, .62, '#d9a05f', x, 0, z), times(3, i => ball(.18, i % 2 ? '#ff9f43' : '#ffd23f', x - .2 + i * .2, .68, z + .1))]).concat([cone(.8, .55, '#f0d48a', 0, 1.05, 0), cone(.78, .5, '#e3c06a', 0, .8, 0), cone(.75, .5, '#f0d48a', 0, 1.35, 0), box(.7, .12, .1, RED, 0, 1.0, .55)]),
  // ---- High ones: dive under (open below 1.35)
  high0: () => [[-.55, 2.1, .1], [.5, 1.95, -.2], [0, 2.8, .1]].map(([x, y, z]) => [ball(.3, '#ffffff', x, y, z, { s: [.8, .8, 1.5] }), ball(.2, '#ffffff', x, y + .16, z + .42), cone(.08, .24, '#ff9f43', x, y + .1, z + .62, { rx: Math.PI / 2 }), times(2, i => box(.62, .09, .3, i ? '#e2e9f2' : '#d2dce8', x + (i ? .42 : -.42), y + .12, z, { rz: i ? .45 : -.45 })), times(2, i => box(.05, .06, .05, NAVY, x + (i ? .1 : -.1), y + .22, z + .6))]),
  high1: () => [box(.16, 3.6, .16, '#5a636e', -.88), box(.16, 3.6, .16, '#5a636e', .88), box(1.95, 1.75, .22, '#1f9d63', 0, 1.5), box(1.72, 1.52, .1, '#2fc27f', 0, 1.61, .1), box(.28, .7, .1, WHITE, 0, 2.2, .17), cyl(.02, .46, .5, WHITE, 0, 1.72, .17, { n: 3, rx: Math.PI, s: [1, 1, .2] })],
  high2: () => [box(.5, 1.7, .9, '#d9883a', -.95), box(.5, 1.7, .9, '#c97a30', .95), box(2.4, .9, 1.05, '#e89a4a', 0, 1.45), box(1.9, .6, .95, '#d9883a', .1, 2.25), box(1.2, .45, .8, '#e89a4a', -.1, 2.8), box(2.44, .16, 1.08, '#b5652a', 0, 1.8)],
  high3: () => [cyl(.08, .1, 3.3, WOOD, -.95), cyl(.08, .1, 3.3, WOOD, .95), box(2, .07, .07, WHITE, 0, 3), box(.62, 1.25, .1, '#4a9fe8', -.52, 1.75), box(.5, .35, .1, '#4a9fe8', -.52, 2.65), box(.6, 1.45, .1, '#ffd23f', .2, 1.55), box(.38, 1.1, .1, RED, .72, 1.9), times(3, i => box(.08, .18, .16, WOOD, -.55 + i * .62, 2.92))],
  high4: () => [cyl(.09, .1, 3.5, '#6fa84a', -.98), cyl(.09, .1, 3.5, '#6fa84a', .98), cyl(.08, .08, 2.2, '#5c9440', 0, 2.1, 0, { rz: Math.PI / 2 }), times(3, i => { const x = -.62 + i * .62, y = i === 1 ? 2.05 : 2.35; return [ball(.36, '#ff3b47', x, y, 0, { s: [.86, 1, .86] }), cyl(.16, .16, .1, GOLD, x, y + .32), cyl(.16, .16, .1, GOLD, x, y - .42), cyl(.03, .03, .32, GOLD, x, y - .7), cyl(.02, .02, .5, WOOD, x, y + .4)]; })],
  // ---- Tall ones: change lane
  wall0: () => lighthouse(4),
  wall1: () => [box(1.75, 4, 1.5, '#4a7fe0'), box(1.3, 1.3, 1.2, '#6ea8ff', 0, 3.9), box(.8, .7, .8, '#8fc0ff', 0, 5.1), cone(.12, 1, NAVY, 0, 5.7), times(5, i => times(3, j => box(.3, .42, .08, (i + j) % 3 ? '#fff3a8' : '#ffd23f', -.5 + j * .5, .4 + i * .72, .75)))],
  wall2: () => baobab(3.2),
  wall3: () => [box(1.6, 4.2, 1.5, '#d98a5f'), box(1.8, .25, 1.7, WHITE, 0, 3), box(1.8, .25, 1.7, WHITE, 0, 4.1), cyl(.55, .55, .1, WHITE, 0, 3.6, .77, { rx: Math.PI / 2 }), box(.07, .4, .05, NAVY, 0, 3.62, .86), box(.3, .07, .05, NAVY, .13, 3.6, .86), pyr(1.3, 1.7, '#3f8f7f', 0, 4.35, 0), box(.6, 1.2, .1, WOOD, 0, 0, .75)],
  wall4: () => pagoda(4, 1.45, 1.2),
  // ---- One special for each continent
  whale: () => [ball(1.6, '#2f6fa8', 0, .35, 0, { s: [1.95, .85, .8] }), ball(1.5, '#d8ecf8', -.1, .1, .12, { s: [1.95, .7, .8] }), times(2, i => ball(.6, '#2f6fa8', 3.05 + (i ? .28 : -.2), 1.35, 0, { s: [.75, .3, .8], rz: i ? .7 : 2.3 })), cyl(.2, .5, 1.2, '#2f6fa8', 2.75, .3, 0, { rz: -.4 }), ball(.17, '#ffffff', -1.95, .7, 1.05), ball(.09, NAVY, -1.98, .7, 1.2), times(3, i => cyl(.06, .1, .5, '#dff6ff', -.5 + (i - 1) * .16, 1.62, 0, { rz: (1 - i) * .5 }))],
  balloon: () => [box(.8, .65, .8, '#b5733a', 0, .5), box(.9, .14, .9, '#7a4a2a', 0, 1.1), times(4, i => cyl(.03, .03, 1.3, NAVY, i % 2 ? .36 : -.36, 1.15, i < 2 ? .36 : -.36)), times(10, i => part(new THREE.SphereGeometry(1.32, 4, 12, i / 10 * Math.PI * 2, Math.PI / 5), i % 2 ? '#ffffff' : (i % 4 ? '#ff4d5e' : '#ff9f43'), 0, 3.6, 0, { s: [1, 1.12, 1] })), cyl(.62, .36, .3, '#ff9f43', 0, 2.12)],
  giraffe: () => [giraffe(1), cyl(.2, .34, 1.5, '#f2b34c', .32, 2.5, .3, { rz: -.55 }), cyl(.17, .21, 1.9, '#f2b34c', 1.45, 2.32, .3, { rz: -1.75 }), ball(.4, '#f2b34c', 2.45, 2.0, .3, { s: [1.35, .8, .8] }), times(2, i => cyl(.05, .05, .35, '#a8622a', 2.2, 2.2, .3 + (i ? .16 : -.16))), box(.09, .12, .06, NAVY, 2.6, 2.08, .62), times(3, i => ball(.15, '#a8622a', .9 + i * .45, 3.0 - i * .22, .48, { s: [1, 1, .4] }))],
  drawbridge: () => [times(2, i => { const x = i ? 2.3 : -2.3; return [cyl(.78, .86, 4, '#e4e7f1', x, 0, 0), cone(1.05, 1.7, '#4a6fd6', x, 4), times(5, j => box(.3, .35, .3, STONE, x + Math.cos(j * 1.256) * .72, 3.8, Math.sin(j * 1.256) * .72)), box(.24, .6, .1, NAVY, x, 2.3, .8), box(.5, .9, .1, RED, x, .9, .84)]; }), box(2.7, .3, 1.1, '#6d4527', 0, 1.05), times(5, i => box(.44, .24, 1.2, i % 2 ? '#a8743f' : '#8a5a33', -.94 + i * .47, 1.3)), times(2, i => box(.09, 1.7, .09, NAVY, i ? 1.2 : -1.2, 1.4, .3, { rz: i ? -.35 : .35 })), times(2, i => box(.3, 1.1, .5, STONE, i ? 1 : -1, 0))],
  dragon: () => [times(9, i => { const x = -2.9 + i * .72, y = 2.35 + Math.sin(i * 1.1) * .28; return [ball(.5, i % 2 ? '#2fae60' : '#46cc78', x, y, 0, { s: [1, 1, .9] }), cone(.17, .42, GOLD, x, y + .4)]; }), times(3, i => cyl(.05, .05, 2.3, WOOD, [-3.15, 0, 3.15][i], 0, -.3)), box(1.05, .8, .95, '#ff4d5e', 3.35, 2.05, .1), box(.7, .3, .8, GOLD, 3.7, 1.95, .2), times(2, i => [ball(.17, '#ffffff', 3.5, 2.8, i ? .35 : -.2), ball(.09, NAVY, 3.55, 2.82, i ? .48 : -.06), cone(.1, .6, GOLD, 3.1, 2.8, i ? .35 : -.25, { rz: .5 })]), cone(.3, .9, GOLD, -3.4, 2.1, 0, { rz: 1.3 })],
  // ---- The player, the storm, the border and small things
  plane: () => [ball(.46, GOLD, 0, 0, .05, { s: [.92, .92, 2.3] }), box(2.1, .16, .62, RED, 0, -.1, -.12), box(.34, .17, .64, WHITE, .92, -.1, -.12), box(.34, .17, .64, WHITE, -.92, -.1, -.12), box(.95, .12, .36, RED, 0, .05, .95), box(.12, .55, .4, DEEP, 0, .1, .95), ball(.27, '#5ad1f0', 0, .36, -.18, { s: [.9, .8, 1.3] }), ball(.1, '#e2fbff', -.09, .53, -.26), cyl(.3, .34, .22, DEEP, 0, -.11, -.92, { rx: Math.PI / 2 }), ball(.13, NAVY, 0, 0, -1.1), times(2, i => [box(.07, .26, .1, NAVY, i ? .35 : -.35, -.42, -.2), cyl(.14, .14, .1, NAVY, i ? .35 : -.35, -.5, -.2, { rz: Math.PI / 2 })])],
  prop: () => [box(1.2, .1, .05, NAVY, 0, -.05), box(.1, 1.2, .05, NAVY, 0, -.6)],
  storm: () => [[0, .3, 0, 1.25], [-1.35, .1, .1, .95], [1.35, .1, .1, .95], [-.75, .95, .2, .9], [.75, .95, .2, .9], [-2.2, -.1, .2, .6], [2.2, -.1, .2, .6]].map(([x, y, z, r], i) => ball(r, i % 2 ? '#4b4a78' : '#5d5b91', x, y, z)).concat([times(3, i => { const x = -1.2 + i * 1.2; return [box(.24, .75, .14, '#ffe14a', x, -1.35, .3, { rz: -.35 }), box(.24, .75, .14, '#ffe14a', x - .02, -1.95, .3, { rz: -.35 }), box(.5, .16, .14, '#ffe14a', x, -1.42, .3)]; }), times(2, i => [ball(.24, '#ffffff', i ? .5 : -.5, .5, -1.15), ball(.12, '#d1224a', i ? .46 : -.46, .48, -1.35), box(.6, .14, .14, NAVY, i ? .5 : -.5, .78, -1.2, { rz: i ? .4 : -.4 })])]),
  gate: () => [times(2, i => { const x = i ? 4 : -4; return [box(1, .7, 1, NAVY, x), times(6, j => cyl(.3, .3, .95, j % 2 ? RED : WHITE, x, .7 + j * .95)), ball(.45, GOLD, x, 6.7)]; }), box(8.6, 1.75, .35, NAVY, 0, 5.1)],
  coin: () => [cyl(.42, .42, .12, '#ffb91f', 0, -.06, 0, { rx: Math.PI / 2, n: 18 }), cyl(.31, .31, .16, '#ffe06a', 0, -.08, 0, { rx: Math.PI / 2, n: 18 }), box(.36, .1, .2, '#e08a00', 0, -.05), box(.1, .4, .2, '#e08a00', 0, -.2)],
  can: () => [box(1.1, 1.15, .55, '#e02437', 0, -.6), box(.62, .5, .62, WHITE, 0, -.3), box(.7, .16, .3, DEEP, -.08, .62), cyl(.13, .15, .36, GOLD, .36, .55, 0, { rz: -.5 })],
  ...Object.fromEntries([1, 2, 3, 4].map(r => ['token' + r, () => { // a rare country's stamp, to be flown into
    const c = ['', '#2474e5', '#8a3ffc', '#ff9d1f', '#ff2f74'][r], s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? .24 : .52; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); }
    return [times(12, i => { const a = i / 12 * 6.283; return ball(.17, c, Math.cos(a) * .82, Math.sin(a) * .82, 0); }), cyl(.82, .82, .16, '#ffffff', 0, -.08, 0, { rx: Math.PI / 2, n: 20 }), part(new THREE.ExtrudeGeometry(s, { depth: .3, bevelEnabled: false }), c, 0, 0, -.15), times(r > 2 ? r : 0, i => cone(.13, .5, GOLD, (i - (r - 1) / 2) * .34, .92, 0))];
  }])),
  cloud: () => [ball(1.5, '#ffffff', 0, 0, 0, { s: [1.2, .8, .8] }), ball(1.1, '#ffffff', -1.7, -.25, 0, { s: [1.2, .8, .8] }), ball(1.1, '#f2f8ff', 1.7, -.2, 0, { s: [1.2, .8, .8] })],
  tuft: () => [cone(.13, .55, '#ffffff', 0, 0, 0, { n: 5 }), cone(.11, .4, '#ffffff', .2, 0, .06, { n: 5, rz: -.35 }), cone(.11, .4, '#ffffff', -.2, 0, 0, { n: 5, rz: .35 })],
};
function baobab(h) { return [cyl(.62, .85, h, '#a87852'), ball(.7, '#a87852', 0, h * .3, 0, { s: [1.15, 1.3, 1.1] }), times(5, i => { const a = i / 5 * 6.28; return [cyl(.1, .2, 1, '#96683f', Math.cos(a) * .5, h - .1, Math.sin(a) * .4, { rz: -Math.cos(a) * .8, rx: Math.sin(a) * .8 }), ball(.55, i % 2 ? '#6fb544' : '#8bd058', Math.cos(a) * .72, h + .95, Math.sin(a) * .6, { s: [1, .7, 1] })]; }), ball(.6, '#7cc750', 0, h + 1.25, 0, { s: [1.1, .7, 1] })]; }

// Each continent: its colours, what stands beside the way, and its special
const THEMES = [
  { top: '#2aa7e8', haze: '#c4f1f5', ground: '#2cc4cc', way: '#ffe3a3', dash: '#ffffff', tuft: '#bff5f2', side: ['palm', 'palm', 'hut', 'lighthouse', 'volcano', 'opera'], special: 'whale' },
  { top: '#3d8df0', haze: '#ffe0cf', ground: '#e98a5c', way: '#ffc79a', dash: '#ffffff', tuft: '#8fbf4a', side: ['cactus', 'cactus', 'skyline', 'pine', 'pyramid', 'mountain'], special: 'balloon' },
  { top: '#f39a3d', haze: '#ffeeb8', ground: '#e8b843', way: '#ffe08a', dash: '#fffbe6', tuft: '#a8b63a', side: ['acacia', 'acacia', 'hut', 'baobab', 'pyramid', 'acacia'], special: 'giraffe' },
  { top: '#4b9df2', haze: '#dff3ff', ground: '#79cf58', way: '#c9efa0', dash: '#ffffff', tuft: '#3f9e3c', side: ['pine', 'house', 'house', 'castle', 'windmill', 'pine'], special: 'drawbridge' },
  { top: '#8a6bf0', haze: '#ffd9ec', ground: '#a98be8', way: '#e6d3ff', dash: '#ffffff', tuft: '#ff9dc8', side: ['pagoda', 'torii', 'stupa', 'mountain', 'dome', 'pagoda'], special: 'dragon' },
];
const FIGURE_NAMES = { low: ['San hô', 'Xương rồng', 'Trống', 'Thùng gỗ', 'Nón lá'], high: ['Hải âu', 'Biển báo', 'Cổng đá', 'Dây phơi', 'Đèn lồng'], wall: ['Hải đăng', 'Cao ốc', 'Bao báp', 'Tháp chuông', 'Chùa'], special: ['Cá voi', 'Khinh khí cầu', 'Hươu cao cổ', 'Cầu tháp', 'Rồng'] };
