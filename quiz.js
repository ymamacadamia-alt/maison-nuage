// Three questions a day, the same for both. The first answer is the right one; the page shuffles them.
const T = (zh, en, fr) => ({ zh, en, fr });
export const QUIZ = [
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
export const PARJOUR = 3;
export function duJour(k) { const n = Math.floor(Date.parse(k) / 864e5), L = QUIZ.length; return Array.from({ length: PARJOUR }, (_, j) => { const i = ((n * PARJOUR + j) * 5) % L, q = QUIZ[i], o = [0, 1, 2, 3]; let g = n * 31 + i * 7 + 11; for (let a = 3; a > 0; a--) { g = (g * 16807 + 13) % 2147483647; const b = g % (a + 1);[o[a], o[b]] = [o[b], o[a]]; } return { q: q[0], o: o.map(x => q[x + 1]), juste: o.indexOf(0) }; }); }
export const dans = (t, l) => typeof t === 'string' ? t : t[l];
