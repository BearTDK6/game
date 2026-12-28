// PROTOTYPE - NOT FOR PRODUCTION
// The 5 continents and 86 countries: id | name | size 1-5 | landmark drawn on it.
// The same stand-in list as game 1: edit it to match the real pictures.
window.CONTINENTS = [
  { id: 'dai-duong', name: 'Châu Đại Dương', land: '#ff9f43', dark: '#d9762b', sea: [38, 190, 200],
    shape: [158,70,166,66,172,68,176,65,184,76,180,86,172,86,164,82,156,84],
    list: `au|Úc|5|opera
nz|New Zealand|3|mountain
pg|Papua New Guinea|3|hut
fj|Fiji|2|palm
ws|Samoa|1|volcano` },
  { id: 'my', name: 'Châu Mỹ', land: '#ff6b7a', dark: '#d1435a', sea: [40, 170, 215],
    shape: [18,14,34,8,52,10,62,18,56,26,50,32,44,38,42,44,50,50,60,54,68,60,64,70,56,80,52,92,47,90,47,74,42,62,42,54,36,46,30,38,26,28,16,22],
    list: `us|Mỹ|5|statue
ca|Canada|5|pine
mx|Mexico|4|pyramid
cu|Cuba|2|palm
jm|Jamaica|1|palm
cr|Costa Rica|1|volcano
pa|Panama|1|bridge
co|Colombia|3|mountain
ve|Venezuela|3|palm
ec|Ecuador|2|volcano
pe|Peru|3|mountain
br|Brazil|5|statue
cl|Chile|3|volcano
ar|Argentina|4|pine
uy|Uruguay|2|lighthouse` },
  { id: 'phi', name: 'Châu Phi', land: '#ffd23f', dark: '#d9a21b', sea: [48, 196, 182],
    shape: [88,40,102,38,114,42,120,52,126,54,118,66,116,78,108,88,102,84,100,70,96,60,86,58,82,48],
    list: `eg|Ai Cập|4|pyramid
ma|Maroc|3|dome
tn|Tunisia|2|columns
dz|Algeria|5|cactus
ng|Nigeria|3|skyline
gh|Ghana|2|hut
sn|Senegal|2|palm
ci|Bờ Biển Ngà|2|palm
cm|Cameroon|3|volcano
ke|Kenya|3|acacia
tz|Tanzania|3|mountain
ug|Uganda|2|acacia
et|Ethiopia|4|columns
mg|Madagascar|3|acacia
za|Nam Phi|4|mountain
na|Namibia|3|cactus
bw|Botswana|3|acacia
mz|Mozambique|3|palm` },
  { id: 'au', name: 'Châu Âu', land: '#7ed957', dark: '#4fae35', sea: [58, 160, 226],
    shape: [94,12,108,8,118,10,120,22,116,32,108,32,104,36,100,31,90,36,86,32,92,26,90,18],
    list: `fr|Pháp|4|tower
gb|Anh|3|castle
de|Đức|3|castle
it|Ý|3|columns
es|Tây Ban Nha|3|windmill
pt|Bồ Đào Nha|2|lighthouse
nl|Hà Lan|1|windmill
be|Bỉ|1|skyline
ch|Thụy Sĩ|1|mountain
at|Áo|2|mountain
se|Thụy Điển|3|pine
no|Na Uy|3|mountain
fi|Phần Lan|3|pine
dk|Đan Mạch|1|lighthouse
is|Iceland|2|volcano
ie|Ireland|2|castle
pl|Ba Lan|3|castle
cz|Séc|2|bridge
hu|Hungary|2|bridge
gr|Hy Lạp|2|columns
ro|Romania|2|castle
ua|Ukraina|4|onion
ru|Nga|5|onion
hr|Croatia|1|lighthouse` },
  { id: 'a', name: 'Châu Á', land: '#b983ff', dark: '#8a55d6', sea: [36, 180, 190],
    shape: [122,10,140,6,164,8,184,12,180,22,170,28,166,38,160,46,156,56,150,46,144,46,140,56,134,44,126,46,120,38,122,28],
    list: `vn|Việt Nam|3|pagoda
cn|Trung Quốc|5|pagoda
jp|Nhật Bản|3|torii
kr|Hàn Quốc|2|pagoda
in|Ấn Độ|5|dome
th|Thái Lan|3|stupa
mm|Myanmar|3|stupa
la|Lào|2|stupa
kh|Campuchia|2|stupa
np|Nepal|2|mountain
lk|Sri Lanka|1|stupa
id|Indonesia|4|volcano
ph|Philippines|3|volcano
my|Malaysia|2|skyline
sg|Singapore|1|skyline
mn|Mông Cổ|4|hut
kz|Kazakhstan|5|hut
uz|Uzbekistan|3|dome
pk|Pakistan|3|mountain
sa|Ả Rập Xê Út|4|cactus
ae|UAE|1|skyline
ir|Iran|4|dome
jo|Jordan|1|columns
tr|Thổ Nhĩ Kỳ|3|dome` },
];
// Five rarities. A country not named here is common (0).
window.RARITY = [
  { name: 'Thường', color: '#5f7885', ids: '' },
  { name: 'Hiếm', color: '#2474e5', ids: 'nz fj cu pe cl co dz et mg ng tn ch nl se no pt at ua id sg my ph sa ae kh' },
  { name: 'Sử thi', color: '#8a3ffc', ids: 'au ca mx ar ma ke tz de es gr ru in kr th tr' },
  { name: 'Huyền thoại', color: '#c96a00', ids: 'us za it gb jp cn' },
  { name: 'Thần thoại', color: '#d91e5b', ids: 'br eg fr vn' },
];
window.COUNTRIES = [];
CONTINENTS.forEach((c, ci) => c.list.split('\n').forEach(l => {
  const [id, name, size, motif] = l.trim().split('|');
  COUNTRIES.push({ id, name, size: +size, motif, c: ci, n: COUNTRIES.length, rar: Math.max(0, RARITY.findIndex(r => r.ids.split(' ').includes(id))) });
}));
// Real pictures: put files in assets/ and name them here; the drawn stand-in shows until then.
//   cards: { vn: 'assets/cards/vietnam.png' }, continents: { a: 'assets/continents/asia.png' }
window.PICTURES = { cards: {}, continents: {} };
