// The endless quiz. Rounds of five are drawn from fixed shuffles, so round 12 of a subject is the same on both phones.
import { CAPITALES, DATES, ELEMENTS, TABLEAUX, LIVRES, MUSIQUES, PLATS, VOCAB, SCIENCE, GEO } from './faits.js';
import { REGIONS, ORDRE, AIRE, FORMES } from './monde.js';
const T = (zh, en, fr) => ({ zh, en, fr });
const QUIZ = [
  [T('花椒和哪种植物是一家？', 'Sichuan pepper is related to…', 'Le poivre du Sichuan est cousin…'), T('柑橘', 'citrus', 'des agrumes'), T('胡椒', 'black pepper', 'du poivre noir'), T('茄子', 'aubergine', "de l'aubergine"), T('生姜', 'ginger', 'du gingembre')],
  [T('迈尔斯·戴维斯的 Kind of Blue 是哪一年录的？', 'When was Kind of Blue recorded?', "En quelle année Kind of Blue a-t-il été enregistré ?"), '1959', '1949', '1965', '1971'],
  [T('Django Reinhardt 烧伤后，左手主要靠几根手指弹独奏？', 'After his burns, how many left-hand fingers did Django Reinhardt mainly solo with?', 'Après ses brûlures, avec combien de doigts de la main gauche Django jouait-il ses solos ?'), '2', '1', '3', '4'],
  [T('Giant Steps 是谁写的？', 'Who wrote Giant Steps?', 'Qui a composé Giant Steps ?'), 'John Coltrane', 'Charlie Parker', 'Thelonious Monk', 'Sonny Rollins'],
  [T('都江堰大约建于什么时候？', 'When was the Dujiangyan irrigation system built?', "De quand date le système d'irrigation de Dujiangyan ?"), T('公元前 3 世纪', '3rd century BC', 'IIIe siècle av. J.-C.'), T('1 世纪', '1st century AD', 'Ier siècle'), T('7 世纪', '7th century', 'VIIe siècle'), T('13 世纪', '13th century', 'XIIIe siècle')],
  [T('马蒂斯那本剪纸画册叫什么？', "What is Matisse's book of cut-outs called?", "Comment s'appelle le livre de papiers découpés de Matisse ?"), 'Jazz', 'Blues', 'Swing', 'Tango'],
  [T('《亚维农少女》收藏在哪里？', "Where is Les Demoiselles d'Avignon?", "Où se trouvent Les Demoiselles d'Avignon ?"), 'MoMA', 'Louvre', 'Prado', 'Tate Modern'],
  [T('布鲁克林大桥哪年通车？', 'When did the Brooklyn Bridge open?', 'Quand le pont de Brooklyn a-t-il ouvert ?'), '1883', '1863', '1903', '1923'],
  [T('章鱼有几颗心脏？', 'How many hearts does an octopus have?', 'Combien de cœurs a une pieuvre ?'), '3', '1', '2', '8'],
  [T('蜜蜂有几只眼睛？', 'How many eyes does a honeybee have?', "Combien d'yeux a une abeille ?"), '5', '2', '3', '8'],
  [T('标准调弦的吉他，最低的弦是？', 'In standard tuning, the lowest guitar string is…', "En accordage standard, la corde la plus grave de la guitare est…"), T('E（mi）', 'E', 'mi'), T('A（la）', 'A', 'la'), T('D（ré）', 'D', 'ré'), T('G（sol）', 'G', 'sol')],
  [T('普通话除轻声外有几个声调？', 'Not counting the neutral tone, how many tones does Mandarin have?', 'Sans le ton neutre, combien de tons a le mandarin ?'), '4', '3', '6', '9'],
  [T('法语的 quatre-vingts 字面意思是？', 'Quatre-vingts literally means…', 'Quatre-vingts veut dire, mot à mot…'), T('四个二十', 'four twenties', 'quatre fois vingt'), T('八个十', 'eight tens', 'huit fois dix'), T('两个四十', 'two forties', 'deux fois quarante'), T('一百减二十', 'a hundred minus twenty', 'cent moins vingt')],
  [T('可露丽来自哪座城市？', 'Which city do canelés come from?', "De quelle ville vient le canelé ?"), 'Bordeaux', 'Lyon', 'Paris', 'Nice'],
  [T('四川的省会是？', 'What is the capital of Sichuan?', 'Quelle est la capitale du Sichuan ?'), T('成都', 'Chengdu', 'Chengdu'), T('重庆', 'Chongqing', 'Chongqing'), T('绵阳', 'Mianyang', 'Mianyang'), T('乐山', 'Leshan', 'Leshan')],
  [T('乐山大佛大约多高？', 'About how tall is the Leshan Giant Buddha?', 'Quelle est la hauteur du grand Bouddha de Leshan ?'), '71 m', '31 m', '51 m', '111 m'],
  [T('2010 年阿布拉莫维奇在 MoMA 静坐的作品叫？', 'In 2010 Marina Abramović sat at MoMA for…', 'En 2010, au MoMA, Marina Abramović est restée assise pour…'), 'The Artist Is Present', 'Rhythm 0', 'Cut Piece', 'The House with the Ocean View'],
  [T('Cut Piece（剪衣）是谁的作品？', 'Who made Cut Piece?', 'Qui a créé Cut Piece ?'), 'Yoko Ono', 'Yayoi Kusama', 'Marina Abramović', 'Pina Bausch'],
  [T('4′33″ 是谁写的？', 'Who composed 4′33″?', 'Qui a composé 4′33″ ?'), 'John Cage', 'Philip Glass', 'Erik Satie', 'Steve Reich'],
  [T('皮娜·鲍什的舞团在哪座城市？', "Pina Bausch's company is based in…", 'La compagnie de Pina Bausch est installée à…'), 'Wuppertal', 'Berlin', 'Vienna', 'Paris'],
  [T('无花果靠谁授粉？', 'Who pollinates figs?', 'Qui pollinise les figues ?'), T('小黄蜂（榕小蜂）', 'tiny wasps', 'de minuscules guêpes'), T('蜜蜂', 'honeybees', 'des abeilles'), T('蝴蝶', 'butterflies', 'des papillons'), T('风', 'the wind', 'le vent')],
  [T('哪颗行星的一天比一年还长？', 'On which planet is a day longer than a year?', 'Sur quelle planète un jour dure-t-il plus qu’une année ?'), T('金星', 'Venus', 'Vénus'), T('火星', 'Mars', 'Mars'), T('木星', 'Jupiter', 'Jupiter'), T('海王星', 'Neptune', 'Neptune')],
  [T('阳光到地球大约要多久？', 'How long does sunlight take to reach Earth?', 'Combien de temps met la lumière du Soleil pour nous atteindre ?'), T('8 分钟', '8 minutes', '8 minutes'), T('8 秒', '8 seconds', '8 secondes'), T('1 小时', '1 hour', '1 heure'), T('1 天', '1 day', '1 jour')],
  [T('Blue Note 唱片由谁创立？', 'Who founded Blue Note Records?', 'Qui a fondé Blue Note Records ?'), 'Alfred Lion', 'Norman Granz', 'Bob Weinstock', 'Creed Taylor'],
  [T('谁的外号叫 Bird？', 'Who was nicknamed Bird?', 'Qui surnommait-on Bird ?'), 'Charlie Parker', 'Dizzy Gillespie', 'Bud Powell', 'Lester Young'],
  [T('纽约地铁哪年开通？', 'When did the New York subway open?', 'Quand le métro de New York a-t-il ouvert ?'), '1904', '1884', '1924', '1934'],
  [T('麻婆豆腐的“麻婆”指的是？', 'In mapo tofu, who is “mapo”?', 'Dans « mapo tofu », qui est « mapo » ?'), T('脸上有麻子的老板娘', 'a cook with a pockmarked face', 'une cuisinière au visage grêlé'), T('会麻的婆婆菜', 'a numbing herb', 'une herbe qui engourdit'), T('一座桥', 'a bridge', 'un pont'), T('一种锅', 'a kind of pan', 'une sorte de poêle')],
  [T('母语人口最多的语言是？', 'Which language has the most native speakers?', 'Quelle langue a le plus de locuteurs natifs ?'), T('普通话', 'Mandarin', 'le mandarin'), T('西班牙语', 'Spanish', "l'espagnol"), T('英语', 'English', "l'anglais"), T('印地语', 'Hindi', "le hindi")],
  [T('标准钢琴有几个键？', 'How many keys does a standard piano have?', 'Combien de touches a un piano standard ?'), '88', '76', '92', '102'],
  [T('Bebop 是在哈莱姆哪家俱乐部里长出来的？', 'Which Harlem club was a cradle of bebop?', 'Quel club de Harlem fut un berceau du bebop ?'), "Minton's Playhouse", 'Cotton Club', 'Birdland', 'Village Vanguard'],
  [T('法语 nuage 是什么意思？', 'What does nuage mean?', 'Que signifie le chinois 云 (yún) ?'), T('云', 'cloud', 'nuage'), T('雪', 'snow', 'neige'), T('雾', 'fog', 'brouillard'), T('夜', 'night', 'nuit')],
  [T('Wes Montgomery 用什么拨弦？', 'What did Wes Montgomery pluck the strings with?', 'Avec quoi Wes Montgomery attaquait-il les cordes ?'), T('大拇指', 'his thumb', 'le pouce'), T('拨片', 'a pick', 'un médiator'), T('滑管', 'a slide', 'un bottleneck'), T('琴弓', 'a bow', 'un archet')],
  [T('哪一本是西蒙娜·德·波伏娃写的？', 'Which one is by Simone de Beauvoir?', 'Lequel est de Simone de Beauvoir ?'), 'Le Deuxième Sexe', "L'Étranger", 'La Nausée', 'Huis clos'],
  [T('自由女神像是谁送给美国的？', 'Who gave the Statue of Liberty to the US?', 'Qui a offert la statue de la Liberté aux États-Unis ?'), T('法国', 'France', 'la France'), T('英国', 'Britain', 'le Royaume-Uni'), T('意大利', 'Italy', "l'Italie"), T('希腊', 'Greece', 'la Grèce')],
  [T('峨眉山是哪位菩萨的道场？', 'Mount Emei is home to which bodhisattva?', 'Le mont Emei est la demeure de quel bodhisattva ?'), T('普贤', 'Puxian (Samantabhadra)', 'Puxian (Samantabhadra)'), T('观音', 'Guanyin', 'Guanyin'), T('文殊', 'Wenshu (Manjushri)', 'Wenshu (Manjushri)'), T('地藏', 'Dizang (Ksitigarbha)', 'Dizang (Ksitigarbha)')],
  [T('三星堆遗址在哪里？', 'Where is the Sanxingdui site?', 'Où se trouve le site de Sanxingdui ?'), T('广汉', 'Guanghan', 'Guanghan'), T('西安', "Xi'an", 'Xi’an'), T('洛阳', 'Luoyang', 'Luoyang'), T('安阳', 'Anyang', 'Anyang')]
];

export const PARTIE = 5, TEMPS = 12, COLS = 14;
export const MODES = [['tout', '全部混着来'], ['drapeaux', '国旗'], ['capitales', '首都'], ['formes', '国家轮廓'], ['geo', '地理'], ['histoire', '历史'], ['sciences', '科学'], ['maths', '数学'], ['arts', '艺术和音乐'], ['mots', '词语']];
// a small seeded generator: same words in, same numbers out, on every phone
const graine = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ h >>> 15, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; };
const melange = (n, r) => { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
const carte = (L, nom, k) => L[melange(L.length, graine(nom + Math.floor(k / L.length)))[k % L.length]]; // the k-th card of an endless deck that never repeats before it runs out
const REG = {}; for (const r in REGIONS) for (const c of REGIONS[r]) REG[c] = r;
const PAYS = ORDRE.filter(c => c !== 'AF' && c !== 'SY'), SIL = Object.keys(FORMES), AIRES = Object.keys(AIRE).filter(c => AIRE[c] > 20000 && !['FR', 'CN', 'US', 'IN', 'PK', 'MA', 'UA', 'RU', 'RS', 'SO', 'SD', 'SS'].includes(c));
let NOMS = null, langNom = ''; const pays = (c, l) => { if (langNom !== l) { langNom = l; NOMS = new Intl.DisplayNames([l === 'zh' ? 'zh-CN' : l === 'fr' ? 'fr-FR' : 'en-US'], { type: 'region' }); } return NOMS.of(c); };
const tire = (L, n, r, sauf) => { const o = []; for (const i of melange(L.length, r)) { if (o.length === n) break; if (!sauf(L[i], o)) o.push(L[i]); } return o; };
const L3 = { zh: 0, en: 1, fr: 2 };
function pose(q, bon, faux, r, plus = {}) { const o = [bon, ...faux.slice(0, 3)], m = melange(4, r); return { q, o: m.map(i => o[i]), juste: m.indexOf(0), ...plus }; }
const voisins = (c, L, r) => { const p = L.filter(x => REG[x] === REG[c] && x !== c), v = tire(p, 3, r, () => false); return v.length === 3 ? v : [...v, ...tire(L, 3 - v.length, r, x => x === c || v.includes(x))]; };
const fait = (l, r, g) => { const p = l.map(x => { const y = x.split('/'); return y.length === 1 ? y[0] : y[L3[g]]; }); return pose(p[0], p[1], p.slice(2), r); };
const oeuvre = (L, nom, k, r, g, Q) => { const w = carte(L, nom, k); return pose(Q(w[L3[g]]), w[3], tire(L, 3, r, (x, o) => x[3] === w[3] || o.some(y => y[3] === x[3])).map(x => x[3]), r); };
const T1 = (g, zh, en, fr) => ({ zh, en, fr })[g];
const TYPES = {
  drapeau(k, r, g) { const c = carte(PAYS, 'drapeau', k), v = voisins(c, PAYS, r); return k % 3 === 2 ? pose(T1(g, `哪一面是${pays(c, g)}的国旗？`, `Which flag is ${pays(c, g)}?`, `Quel est le drapeau : ${pays(c, g)} ?`), { d: ORDRE.indexOf(c), n: pays(c, g) }, v.map(x => ({ d: ORDRE.indexOf(x), n: pays(x, g) })), r) : pose(T1(g, '这是哪国的国旗？', 'Whose flag is this?', 'À qui est ce drapeau ?'), pays(c, g), v.map(x => pays(x, g)), r, { drapeau: ORDRE.indexOf(c) }); },
  capitale(k, r, g) { const w = carte(CAPITALES, 'capitale', k), c = w[0], v = voisins(c, CAPITALES.map(x => x[0]), r).map(x => CAPITALES.find(y => y[0] === x)), n = x => x[1 + L3[g]]; return k % 3 === 2 ? pose(T1(g, `${n(w)}是哪国的首都？`, `${n(w)} is the capital of…`, `${n(w)} est la capitale de quel pays ?`), pays(c, g), v.map(x => pays(x[0], g)), r) : pose(T1(g, `${pays(c, g)}的首都是？`, `The capital of ${pays(c, g)}?`, `La capitale : ${pays(c, g)} ?`), n(w), v.map(n), r); },
  forme(k, r, g) { const c = carte(SIL, 'forme', k); return pose(T1(g, '这是哪个国家的轮廓？', 'Which country is this?', 'Quel est ce pays ?'), pays(c, g), voisins(c, SIL, r).map(x => pays(x, g)), r, { forme: FORMES[c] }); },
  aire(k, r, g) { const a = carte(AIRES, 'aire', k), v = tire(AIRES, 3, r, x => x === a || AIRE[x] * 1.4 > AIRE[a]); if (v.length < 3) return TYPES.capitale(k + 7, r, g); return pose(T1(g, '哪个国家面积最大？', 'Which country is the largest?', 'Quel pays est le plus grand ?'), pays(a, g), v.map(x => pays(x, g)), r); },
  geo(k, r, g) { return fait(carte(GEO, 'geo', k), r, g); }, science(k, r, g) { return fait(carte(SCIENCE, 'science', k), r, g); },
  plat(k, r, g) { const w = carte(PLATS, 'plat', k), n = w[L3[g]]; return pose(T1(g, `${n}来自哪里？`, `Where does this come from: ${n}?`, `D'où vient ce plat : ${n} ?`), pays(w[3], g), tire(PLATS, 3, r, x => x[3] === w[3]).map(x => pays(x[3], g)), r); },
  element(k, r, g) { const w = carte(ELEMENTS, 'element', k), n = w[L3[g]], v = tire(ELEMENTS, 3, r, x => x === w); return k % 2 ? pose(T1(g, `化学符号 ${w[3]} 是？`, `The symbol ${w[3]} stands for…`, `Le symbole ${w[3]} désigne…`), n, v.map(x => x[L3[g]]), r) : pose(T1(g, `${n}的化学符号是？`, `The symbol for ${n}?`, `Le symbole de cet élément : ${n} ?`), w[3], v.map(x => x[3]), r); },
  annee(k, r, g) { const D = DATES.filter(x => x[3] > 1000), w = carte(D, 'annee', k), y = w[3], p = y > 1900 ? [3, 5, 8, 11, 14, 19] : y > 1700 ? [7, 12, 20, 31, 45] : [25, 48, 80, 110, 150], S = new Set(); while (S.size < 3) { const d = p[Math.floor(r() * p.length)] * (r() < .5 ? -1 : 1); if (y + d <= 2026) S.add(y + d); } return pose(T1(g, `${w[0]}是哪一年？`, `${w[1]}: which year?`, `${w[2]} : en quelle année ?`), String(y), [...S].map(String), r); },
  avant(k, r, g) { const a = carte(DATES.filter(x => x[3] < 1995), 'avant', k), v = tire(DATES, 3, r, (x, o) => x[3] <= a[3] + 3 || o.some(z => z[3] === x[3])); return pose(T1(g, '哪件事最早发生？', 'Which came first?', "Qu'est-ce qui est arrivé en premier ?"), a[L3[g]], v.map(x => x[L3[g]]), r); },
  tableau: (k, r, g) => oeuvre(TABLEAUX, 'tableau', k, r, g, n => T1(g, `${n}是谁的作品？`, `Who made ${n}?`, `De qui est cette œuvre : ${n} ?`)),
  livre: (k, r, g) => oeuvre(LIVRES, 'livre', k, r, g, n => T1(g, `${n}是谁写的？`, `Who wrote ${n}?`, `Qui a écrit ${n} ?`)),
  musique: (k, r, g) => oeuvre(MUSIQUES, 'musique', k, r, g, n => T1(g, `${n} 是谁写的曲子？`, `Who composed ${n}?`, `Qui a composé ${n} ?`)),
  general(k, r, g) { const q = carte(QUIZ, 'general', k), f = x => typeof x === 'string' ? x : x[g]; return pose(f(q[0]), f(q[1]), q.slice(2).map(f), r); },
  mot(k, r, g) { const w = carte(VOCAB, 'mot', k), v = tire(VOCAB, 3, r, x => x === w), z = x => `${x[0]} ${x[3]}`, u = g === 'en' ? 1 : 2; return k % 2 ? pose(T1(g, `法语 ${w[2]} 是？`, `Say it in Chinese: ${w[1]} (${w[2]})`, `En chinois : ${w[2]} ?`), z(w), v.map(z), r) : pose(T1(g, `“${w[0]}”用法语怎么说？`, `${z(w)} means…`, `${z(w)} veut dire…`), w[u], v.map(x => x[u]), r); },
  calcul(k, r, g) {
    const e = (a, b) => a + Math.floor(r() * (b - a + 1)), n = x => x.toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g, ' '), t = e(0, 6); let q, v, p;
    if (t === 0) { const a = e(12, 49), b = e(6, 19); v = a * b; q = `${a} × ${b}`; p = [a, b, 10, -10, -a, -b]; } else if (t === 1) { const a = [5, 15, 20, 25, 30, 40, 60, 75][e(0, 7)], b = e(3, 24) * 20; v = a * b / 100; q = T1(g, `${b} 的 ${a}%`, `${a}% of ${b}`, `${a} % de ${b}`); p = [b / 20, -b / 20, b / 10, 5, -5, 10]; }
    else if (t === 2) { const a = e(13, 29); v = a * a; q = `${a}²`; p = [2 * a + 1, 1 - 2 * a, 10, -10, 20, -20]; } else if (t === 3) { const a = e(3, 12), x = e(4, 15), b = e(2, 30); v = x; q = `${a}x + ${b} = ${a * x + b}, x = ?`; p = [1, -1, 2, -2, 3]; }
    else if (t === 4) { const a = e(120, 890), b = e(110, 480), c = e(20, 99); v = a + b - c; q = `${a} + ${b} − ${c}`; p = [10, -10, 100, -100, 20, 2 * c]; } else if (t === 5) { const a = e(2, 9), d = e(3, 11), L = [0, 1, 2, 3].map(i => a + d * (i * (i + 1)) / 2); v = a + d * 10; q = `${L.join(', ')}, ?`; p = [d, -d, 2, -2, 1, 2 * d]; } else { const b = e(6, 17), x = e(12, 38); v = x; q = `${b * x} ÷ ${b}`; p = [1, -1, 2, -2, 3, 10]; }
    const S = []; for (const i of melange(p.length, r)) { const y = v + p[i]; if (y > 0 && y !== v && !S.includes(y) && S.length < 3) S.push(y); } for (let i = 1; S.length < 3; i++) if (!S.includes(v + i * 7)) S.push(v + i * 7); return pose(q.includes('=') ? q : `${q} = ?`.replace('? = ?', '?'), n(v), S.map(n), r, { calcul: 1 });
  }
};
const JEUX = { tout: ['drapeau', 'science', 'livre', 'calcul', 'capitale', 'general', 'avant', 'forme', 'musique', 'geo', 'annee', 'plat', 'tableau', 'element', 'mot', 'aire'], drapeaux: ['drapeau'], capitales: ['capitale'], formes: ['forme'], geo: ['geo', 'aire', 'plat'], histoire: ['annee', 'avant'], sciences: ['science', 'element'], maths: ['calcul'], arts: ['tableau', 'livre', 'musique'], mots: ['mot'] };
export function manche(mode, n, g) { const J = JEUX[mode]; return Array.from({ length: PARTIE }, (_, j) => { const i = n * PARTIE + j, t = J[i % J.length], k = Math.floor(i / J.length); return TYPES[t](k, graine([mode, n, j].join('/')), g); }); }
