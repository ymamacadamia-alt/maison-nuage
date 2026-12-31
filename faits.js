// Facts the quiz is made of. Each line: Chinese|English|French, then the answer or date.
const t = s => s.trim().split('\n').map(l => l.split('|'));
// country code | capital
export const CAPITALES = t(`FR|巴黎|Paris|Paris
IT|罗马|Rome|Rome
ES|马德里|Madrid|Madrid
PT|里斯本|Lisbon|Lisbonne
DE|柏林|Berlin|Berlin
AT|维也纳|Vienna|Vienne
CH|伯尔尼|Bern|Berne
BE|布鲁塞尔|Brussels|Bruxelles
NL|阿姆斯特丹|Amsterdam|Amsterdam
LU|卢森堡市|Luxembourg City|Luxembourg-Ville
GB|伦敦|London|Londres
IE|都柏林|Dublin|Dublin
IS|雷克雅未克|Reykjavik|Reykjavik
NO|奥斯陆|Oslo|Oslo
SE|斯德哥尔摩|Stockholm|Stockholm
FI|赫尔辛基|Helsinki|Helsinki
DK|哥本哈根|Copenhagen|Copenhague
PL|华沙|Warsaw|Varsovie
CZ|布拉格|Prague|Prague
SK|布拉迪斯拉发|Bratislava|Bratislava
HU|布达佩斯|Budapest|Budapest
RO|布加勒斯特|Bucharest|Bucarest
BG|索非亚|Sofia|Sofia
GR|雅典|Athens|Athènes
HR|萨格勒布|Zagreb|Zagreb
SI|卢布尔雅那|Ljubljana|Ljubljana
AL|地拉那|Tirana|Tirana
BA|萨拉热窝|Sarajevo|Sarajevo
MK|斯科普里|Skopje|Skopje
EE|塔林|Tallinn|Tallinn
LV|里加|Riga|Riga
LT|维尔纽斯|Vilnius|Vilnius
UA|基辅|Kyiv|Kiev
MD|基希讷乌|Chișinău|Chișinău
MT|瓦莱塔|Valletta|La Valette
TR|安卡拉|Ankara|Ankara
GE|第比利斯|Tbilisi|Tbilissi
AM|埃里温|Yerevan|Erevan
AZ|巴库|Baku|Bakou
IR|德黑兰|Tehran|Téhéran
IQ|巴格达|Baghdad|Bagdad
SA|利雅得|Riyadh|Riyad
JO|安曼|Amman|Amman
LB|贝鲁特|Beirut|Beyrouth
OM|马斯喀特|Muscat|Mascate
QA|多哈|Doha|Doha
AE|阿布扎比|Abu Dhabi|Abou Dabi
KZ|阿斯塔纳|Astana|Astana
UZ|塔什干|Tashkent|Tachkent
KG|比什凯克|Bishkek|Bichkek
TJ|杜尚别|Dushanbe|Douchanbé
TM|阿什哈巴德|Ashgabat|Achgabat
AF|喀布尔|Kabul|Kaboul
PK|伊斯兰堡|Islamabad|Islamabad
IN|新德里|New Delhi|New Delhi
NP|加德满都|Kathmandu|Katmandou
BT|廷布|Thimphu|Thimphou
BD|达卡|Dhaka|Dacca
CN|北京|Beijing|Pékin
JP|东京|Tokyo|Tokyo
KR|首尔|Seoul|Séoul
KP|平壤|Pyongyang|Pyongyang
MN|乌兰巴托|Ulaanbaatar|Oulan-Bator
VN|河内|Hanoi|Hanoï
LA|万象|Vientiane|Vientiane
KH|金边|Phnom Penh|Phnom Penh
TH|曼谷|Bangkok|Bangkok
MM|内比都|Naypyidaw|Naypyidaw
PH|马尼拉|Manila|Manille
MY|吉隆坡|Kuala Lumpur|Kuala Lumpur
EG|开罗|Cairo|Le Caire
MA|拉巴特|Rabat|Rabat
DZ|阿尔及尔|Algiers|Alger
TN|突尼斯市|Tunis|Tunis
LY|的黎波里|Tripoli|Tripoli
SN|达喀尔|Dakar|Dakar
ML|巴马科|Bamako|Bamako
GH|阿克拉|Accra|Accra
NG|阿布贾|Abuja|Abuja
CM|雅温得|Yaoundé|Yaoundé
CD|金沙萨|Kinshasa|Kinshasa
AO|罗安达|Luanda|Luanda
ET|亚的斯亚贝巴|Addis Ababa|Addis-Abeba
KE|内罗毕|Nairobi|Nairobi
UG|坎帕拉|Kampala|Kampala
RW|基加利|Kigali|Kigali
ZM|卢萨卡|Lusaka|Lusaka
ZW|哈拉雷|Harare|Harare
MZ|马普托|Maputo|Maputo
NA|温得和克|Windhoek|Windhoek
BW|哈博罗内|Gaborone|Gaborone
MG|塔那那利佛|Antananarivo|Antananarivo
US|华盛顿|Washington, D.C.|Washington
CA|渥太华|Ottawa|Ottawa
MX|墨西哥城|Mexico City|Mexico
CU|哈瓦那|Havana|La Havane
JM|金斯敦|Kingston|Kingston
HT|太子港|Port-au-Prince|Port-au-Prince
GT|危地马拉城|Guatemala City|Guatemala
CR|圣何塞|San José|San José
PA|巴拿马城|Panama City|Panama
CO|波哥大|Bogotá|Bogota
VE|加拉加斯|Caracas|Caracas
EC|基多|Quito|Quito
PE|利马|Lima|Lima
BR|巴西利亚|Brasília|Brasilia
AR|布宜诺斯艾利斯|Buenos Aires|Buenos Aires
CL|圣地亚哥|Santiago|Santiago
UY|蒙得维的亚|Montevideo|Montevideo
PY|亚松森|Asunción|Asuncion
AU|堪培拉|Canberra|Canberra
NZ|惠灵顿|Wellington|Wellington
FJ|苏瓦|Suva|Suva`);
export const DATES = t(`哥伦布到达美洲|Columbus reaches the Americas|Colomb atteint l'Amérique|1492
君士坦丁堡陷落|Fall of Constantinople|Chute de Constantinople|1453
英国《大宪章》|Magna Carta|La Grande Charte (Magna Carta)|1215
美国《独立宣言》|US Declaration of Independence|Déclaration d'indépendance américaine|1776
攻占巴士底狱|Storming of the Bastille|Prise de la Bastille|1789
滑铁卢战役|Battle of Waterloo|Bataille de Waterloo|1815
苏伊士运河通航|Suez Canal opens|Ouverture du canal de Suez|1869
巴拿马运河通航|Panama Canal opens|Ouverture du canal de Panama|1914
埃菲尔铁塔建成|Eiffel Tower completed|Achèvement de la tour Eiffel|1889
帝国大厦建成|Empire State Building completed|Achèvement de l'Empire State Building|1931
泰坦尼克号沉没|Sinking of the Titanic|Naufrage du Titanic|1912
辛亥革命|Xinhai Revolution in China|Révolution chinoise de 1911 (Xinhai)|1911
俄国十月革命|Russian October Revolution|Révolution d'Octobre|1917
图坦卡蒙墓被发现|Discovery of Tutankhamun's tomb|Découverte du tombeau de Toutânkhamon|1922
发现青霉素|Discovery of penicillin|Découverte de la pénicilline|1928
华尔街股灾|Wall Street Crash|Krach de Wall Street|1929
诺曼底登陆|D-Day landings|Débarquement de Normandie|1944
联合国成立|United Nations founded|Création de l'ONU|1945
印度独立|Independence of India|Indépendance de l'Inde|1947
中华人民共和国成立|People's Republic of China founded|Fondation de la République populaire de Chine|1949
首次登顶珠峰|First ascent of Everest|Première ascension de l'Everest|1953
DNA 双螺旋论文发表|DNA double helix published|Publication de la double hélice de l'ADN|1953
第一颗人造卫星上天|First satellite, Sputnik|Premier satellite, Spoutnik|1957
加加林进入太空|Gagarin in space|Gagarine dans l'espace|1961
阿尔及利亚独立|Independence of Algeria|Indépendance de l'Algérie|1962
人类首次登月|First Moon landing|Premiers pas sur la Lune|1969
兵马俑被发现|Discovery of the Terracotta Army|Découverte de l'armée de terre cuite|1974
柏林墙倒塌|Fall of the Berlin Wall|Chute du mur de Berlin|1989
哈勃望远镜升空|Hubble launched|Lancement de Hubble|1990
曼德拉就任总统|Mandela becomes president|Mandela devient président|1994
克隆羊多莉出生|Birth of Dolly the sheep|Naissance de la brebis Dolly|1996
香港回归|Hong Kong handover|Rétrocession de Hong Kong|1997
维基百科上线|Wikipedia goes online|Naissance de Wikipédia|2001
北京奥运会|Beijing Summer Olympics|Jeux olympiques de Pékin|2008
首张黑洞照片|First image of a black hole|Première image d'un trou noir|2019
玄奘启程取经（约）|Xuanzang leaves for India (about)|Xuanzang part pour l'Inde (vers)|629
查理曼加冕|Coronation of Charlemagne|Couronnement de Charlemagne|800
黑斯廷斯战役|Battle of Hastings|Bataille d'Hastings|1066
蒸汽火车头 Rocket 获胜|Stephenson's Rocket wins at Rainhill|La Rocket de Stephenson gagne à Rainhill|1829
第一条横贯大陆铁路（美国）|US transcontinental railroad|Premier chemin de fer transcontinental américain|1869
莱特兄弟首飞|Wright brothers' first flight|Premier vol des frères Wright|1903
《春之祭》首演|Premiere of The Rite of Spring|Création du Sacre du printemps|1913
MoMA 开馆|MoMA opens|Ouverture du MoMA|1929
悉尼歌剧院落成|Sydney Opera House opens|Ouverture de l'Opéra de Sydney|1973
蓬皮杜中心开馆|Centre Pompidou opens|Ouverture du Centre Pompidou|1977`).map(l => [...l.slice(0, 3), +l[3]]);
export const ELEMENTS = t(`氢|hydrogen|hydrogène|H|1
氦|helium|hélium|He|2
锂|lithium|lithium|Li|3
碳|carbon|carbone|C|6
氮|nitrogen|azote|N|7
氧|oxygen|oxygène|O|8
氟|fluorine|fluor|F|9
氖|neon|néon|Ne|10
钠|sodium|sodium|Na|11
镁|magnesium|magnésium|Mg|12
铝|aluminium|aluminium|Al|13
硅|silicon|silicium|Si|14
磷|phosphorus|phosphore|P|15
硫|sulfur|soufre|S|16
氯|chlorine|chlore|Cl|17
氩|argon|argon|Ar|18
钾|potassium|potassium|K|19
钙|calcium|calcium|Ca|20
钛|titanium|titane|Ti|22
铬|chromium|chrome|Cr|24
锰|manganese|manganèse|Mn|25
铁|iron|fer|Fe|26
钴|cobalt|cobalt|Co|27
镍|nickel|nickel|Ni|28
铜|copper|cuivre|Cu|29
锌|zinc|zinc|Zn|30
砷|arsenic|arsenic|As|33
溴|bromine|brome|Br|35
银|silver|argent|Ag|47
锡|tin|étain|Sn|50
碘|iodine|iode|I|53
钨|tungsten|tungstène|W|74
铂|platinum|platine|Pt|78
金|gold|or|Au|79
汞|mercury|mercure|Hg|80
铅|lead|plomb|Pb|82
铀|uranium|uranium|U|92`);
export const TABLEAUX = t(`《蒙娜丽莎》|Mona Lisa|La Joconde|Leonardo da Vinci
《星月夜》|The Starry Night|La Nuit étoilée|Vincent van Gogh
《格尔尼卡》|Guernica|Guernica|Pablo Picasso
《戴珍珠耳环的少女》|Girl with a Pearl Earring|La Jeune Fille à la perle|Johannes Vermeer
《呐喊》|The Scream|Le Cri|Edvard Munch
《吻》（金箔画）|The Kiss (gold leaf)|Le Baiser (feuille d'or)|Gustav Klimt
《记忆的永恒》|The Persistence of Memory|La Persistance de la mémoire|Salvador Dalí
《维纳斯的诞生》|The Birth of Venus|La Naissance de Vénus|Sandro Botticelli
《夜巡》|The Night Watch|La Ronde de nuit|Rembrandt
《宫娥》|Las Meninas|Les Ménines|Diego Velázquez
《1808 年 5 月 3 日》|The Third of May 1808|Tres de Mayo|Francisco de Goya
《自由引导人民》|Liberty Leading the People|La Liberté guidant le peuple|Eugène Delacroix
《草地上的午餐》|Le Déjeuner sur l'herbe|Le Déjeuner sur l'herbe|Édouard Manet
《日出·印象》|Impression, Sunrise|Impression, soleil levant|Claude Monet
《夜游者》|Nighthawks|Nighthawks|Edward Hopper
《大碗岛的星期日下午》|A Sunday on La Grande Jatte|Un dimanche après-midi à la Grande Jatte|Georges Seurat
《舞蹈》（1910）|Dance (1910)|La Danse (1910)|Henri Matisse
《神奈川冲浪里》|The Great Wave off Kanagawa|La Grande Vague de Kanagawa|Katsushika Hokusai
《两个弗里达》|The Two Fridas|Les Deux Fridas|Frida Kahlo
《图像的背叛》|The Treachery of Images|La Trahison des images|René Magritte
《金宝汤罐头》|Campbell's Soup Cans|Campbell's Soup Cans|Andy Warhol
《百老汇布吉伍吉》|Broadway Boogie Woogie|Broadway Boogie-Woogie|Piet Mondrian
《泉》（小便池）|Fountain (the urinal)|Fontaine (l'urinoir)|Marcel Duchamp
《思想者》|The Thinker|Le Penseur|Auguste Rodin
《大卫》（佛罗伦萨大理石像）|David (marble, Florence Accademia)|David (marbre, Florence)|Michelangelo
《雅典学院》|The School of Athens|L'École d'Athènes|Raphael
《妈妈》（巨型蜘蛛）|Maman (the giant spider)|Maman (l'araignée géante)|Louise Bourgeois`);
export const LIVRES = t(`《百年孤独》|One Hundred Years of Solitude|Cent ans de solitude|Gabriel García Márquez
《局外人》|The Stranger|L'Étranger|Albert Camus
《红楼梦》|Dream of the Red Chamber|Le Rêve dans le pavillon rouge|Cao Xueqin 曹雪芹
《边城》|Border Town|Le Passeur de Chadong|Shen Congwen 沈从文
《骆驼祥子》|Rickshaw Boy|Le Pousse-pousse|Lao She 老舍
《狂人日记》|Diary of a Madman (1918)|Le Journal d'un fou (1918)|Lu Xun 鲁迅
《倾城之恋》|Love in a Fallen City|Love in a Fallen City|Eileen Chang 张爱玲
《红高粱家族》|Red Sorghum|Le Clan du sorgho rouge|Mo Yan 莫言
《傲慢与偏见》|Pride and Prejudice|Orgueil et Préjugés|Jane Austen
《呼啸山庄》|Wuthering Heights|Les Hauts de Hurlevent|Emily Brontë
《简·爱》|Jane Eyre|Jane Eyre|Charlotte Brontë
《达洛维夫人》|Mrs Dalloway|Mrs Dalloway|Virginia Woolf
《战争与和平》|War and Peace|Guerre et Paix|Leo Tolstoy
《罪与罚》|Crime and Punishment|Crime et Châtiment|Fyodor Dostoevsky
《包法利夫人》|Madame Bovary|Madame Bovary|Gustave Flaubert
《悲惨世界》|Les Misérables|Les Misérables|Victor Hugo
《追忆似水年华》|In Search of Lost Time|À la recherche du temps perdu|Marcel Proust
《小王子》|The Little Prince|Le Petit Prince|Antoine de Saint-Exupéry
《情人》|The Lover|L'Amant|Marguerite Duras
《变形记》|The Metamorphosis|La Métamorphose|Franz Kafka
《尤利西斯》|Ulysses|Ulysse|James Joyce
《堂吉诃德》|Don Quixote|Don Quichotte|Miguel de Cervantes
《神曲》|The Divine Comedy|La Divine Comédie|Dante Alighieri
《1984》|1984|1984|George Orwell
《弗兰肯斯坦》|Frankenstein|Frankenstein|Mary Shelley
《宠儿》|Beloved|Beloved|Toni Morrison
《瓦解》|Things Fall Apart|Le monde s'effondre|Chinua Achebe
《雪国》|Snow Country|Pays de neige|Yasunari Kawabata
《哈姆雷特》|Hamlet|Hamlet|William Shakespeare
《看不见的城市》|Invisible Cities|Les Villes invisibles|Italo Calvino`);
export const MUSIQUES = t(`《四季》|The Four Seasons|Les Quatre Saisons|Antonio Vivaldi
《天鹅湖》|Swan Lake|Le Lac des cygnes|Pyotr Tchaikovsky
《月光》（Clair de lune）|Clair de lune|Clair de lune|Claude Debussy
《波莱罗》|Boléro|Boléro|Maurice Ravel
《春之祭》|The Rite of Spring|Le Sacre du printemps|Igor Stravinsky
《卡门》|Carmen|Carmen|Georges Bizet
《魔笛》|The Magic Flute|La Flûte enchantée|Wolfgang Amadeus Mozart
《哥德堡变奏曲》|Goldberg Variations|Variations Goldberg|Johann Sebastian Bach
《茶花女》（歌剧）|La traviata|La traviata|Giuseppe Verdi
《波西米亚人》（歌剧）|La bohème|La Bohème|Giacomo Puccini
《裸体歌舞》（Gymnopédies）|Gymnopédies|Gymnopédies|Erik Satie
《蓝色狂想曲》|Rhapsody in Blue|Rhapsody in Blue|George Gershwin
《行星组曲》|The Planets|Les Planètes|Gustav Holst
《尼伯龙根的指环》|Ring of the Nibelung|L'Anneau du Nibelung|Richard Wagner
’Round Midnight|’Round Midnight|’Round Midnight|Thelonious Monk
A Night in Tunisia|A Night in Tunisia|A Night in Tunisia|Dizzy Gillespie
Ornithology|Ornithology|Ornithology|Charlie Parker (& Benny Harris)
Goodbye Pork Pie Hat|Goodbye Pork Pie Hat|Goodbye Pork Pie Hat|Charles Mingus
Footprints|Footprints|Footprints|Wayne Shorter
Maiden Voyage|Maiden Voyage|Maiden Voyage|Herbie Hancock
Waltz for Debby|Waltz for Debby|Waltz for Debby|Bill Evans
Take Five|Take Five|Take Five|Paul Desmond
Naima|Naima|Naima|John Coltrane
Four on Six|Four on Six|Four on Six|Wes Montgomery
Nuages|Nuages|Nuages|Django Reinhardt
Take the “A” Train|Take the “A” Train|Take the “A” Train|Billy Strayhorn
St. Thomas（1956 年专辑版本）|St. Thomas (1956 album)|St. Thomas (album de 1956)|Sonny Rollins`);
export const PLATS = t(`寿司|sushi|les sushis|JP
泡菜（kimchi）|kimchi|le kimchi|KR
河粉（phở）|phở|le phở|VN
冬阴功汤|tom yum|le tom yam|TH
西班牙海鲜饭|paella|la paella|ES
慕萨卡|moussaka with béchamel|la moussaka à la béchamel|GR
ceviche 腌鱼|ceviche|le ceviche|PE
fondue 奶酪火锅|cheese fondue|la fondue au fromage|CH
红菜汤 борщ（联合国教科文组织列为该国遗产）|borscht (UNESCO-listed for this country)|le bortsch (inscrit à l'UNESCO pour ce pays)|UA
poutine 薯条|poutine|la poutine|CA
feijoada 黑豆饭|feijoada with black beans|la feijoada aux haricots noirs|BR
古拉什|goulash|le goulasch|HU
海南鸡饭（国民菜）|Hainanese chicken rice (national dish)|le riz au poulet hainanais (plat national)|SG
taco|tacos|les tacos|MX
injera 酸饼|injera|l'injera|ET
haggis 羊杂|haggis|le haggis|GB
pierogi 饺子|pierogi|les pierogi|PL
momo 饺子（加德满都街头）|momos (streets of Kathmandu)|les momos (rues de Katmandou)|NP
gravlax 腌三文鱼与肉丸|gravlax and köttbullar|le gravlax et les köttbullar|SE
pastel de nata 蛋挞|pastel de nata|le pastel de nata|PT
khachapuri 奶酪面包|khachapuri|le khatchapouri|GE
麻婆豆腐|mapo tofu|le mapo tofu|CN`);
// everyday words, for the language round
export const VOCAB = t(`苹果|apple|la pomme|píngguǒ
猫|cat|le chat|māo
狗|dog|le chien|gǒu
月亮|moon|la lune|yuèliang
太阳|sun|le soleil|tàiyáng
雨|rain|la pluie|yǔ
雪|snow|la neige|xuě
云|cloud|le nuage|yún
书|book|le livre|shū
门|door|la porte|mén
窗户|window|la fenêtre|chuānghu
椅子|chair|la chaise|yǐzi
桌子|table|la table|zhuōzi
床|bed|le lit|chuáng
钥匙|key|la clé|yàoshi
雨伞|umbrella|le parapluie|yǔsǎn
眼镜|glasses|les lunettes|yǎnjìng
手|hand|la main|shǒu
眼睛|eye|l'œil|yǎnjing
心|heart|le cœur|xīn
耳朵|ear|l'oreille|ěrduo
脚|foot|le pied|jiǎo
水|water|l'eau|shuǐ
茶|tea|le thé|chá
咖啡|coffee|le café|kāfēi
面包|bread|le pain|miànbāo
米饭|cooked rice|le riz|mǐfàn
鸡蛋|egg|l'œuf|jīdàn
鱼|fish|le poisson|yú
牛奶|milk|le lait|niúnǎi
盐|salt|le sel|yán
糖|sugar|le sucre|táng
火|fire|le feu|huǒ
山|mountain|la montagne|shān
河|river|la rivière|hé
海|sea|la mer|hǎi
树|tree|l'arbre|shù
花|flower|la fleur|huā
鸟|bird|l'oiseau|niǎo
蝴蝶|butterfly|le papillon|húdié
蜘蛛|spider|l'araignée|zhīzhū
猪|pig|le cochon|zhū
兔子|rabbit|le lapin|tùzi
马|horse|le cheval|mǎ
火车|train|le train|huǒchē
自行车|bicycle|le vélo|zìxíngchē
飞机|plane|l'avion|fēijī
地铁|subway|le métro|dìtiě
医生|doctor|le médecin|yīshēng
老师|teacher|le professeur|lǎoshī
朋友|friend|l'ami|péngyou
昨天|yesterday|hier|zuótiān
明天|tomorrow|demain|míngtiān
现在|now|maintenant|xiànzài
左边|left|la gauche|zuǒbian
右边|right|la droite|yòubian
红色|red|rouge|hóngsè
绿色|green|vert|lǜsè
黄色|yellow|jaune|huángsè
白色|white|blanc|báisè
慢|slow|lent|màn
快|fast|rapide|kuài
冷|cold|froid|lěng
热|hot|chaud|rè
贵|expensive|cher|guì
高兴|happy|content|gāoxìng
累|tired|fatigué|lèi
睡觉|to sleep|dormir|shuìjiào
做梦|to dream|rêver|zuòmèng
跳舞|to dance|danser|tiàowǔ
唱歌|to sing|chanter|chànggē
笑|to laugh|rire|xiào
哭|to cry|pleurer|kū
忘记|to forget|oublier|wàngjì
等|to wait|attendre|děng
打开|to open|ouvrir|dǎkāi`);
// short facts: question | right answer | three wrong ones; each part Chinese / English / French, or one form for all
export const SCIENCE = t(`太阳系最大的行星？/The largest planet in the Solar System?/La plus grande planète du Système solaire ?|木星/Jupiter/Jupiter|土星/Saturn/Saturne|海王星/Neptune/Neptune|地球/Earth/la Terre
离太阳最近的行星？/The planet closest to the Sun?/La planète la plus proche du Soleil ?|水星/Mercury/Mercure|金星/Venus/Vénus|火星/Mars/Mars|地球/Earth/la Terre
成年人大约有多少块骨头？/About how many bones does an adult have?/Combien d'os a environ un adulte ?|206|156|256|306
人体最大的器官？/The body's largest organ?/Le plus grand organe du corps ?|皮肤/skin/la peau|肝脏/liver/le foie|肺/lungs/les poumons|大脑/brain/le cerveau
空气里最多的气体？/The most common gas in air?/Le gaz le plus abondant dans l'air ?|氮气/nitrogen/l'azote|氧气/oxygen/l'oxygène|二氧化碳/carbon dioxide/le dioxyde de carbone|氩气/argon/l'argon
蜘蛛有几条腿？/How many legs does a spider have?/Combien de pattes a une araignée ?|8|6|10|12
最硬的天然矿物之一，莫氏硬度 10？/Mohs hardness 10?/Dureté 10 sur l'échelle de Mohs ?|钻石/diamond/le diamant|石英/quartz/le quartz|黄玉/topaz/la topaze|刚玉/corundum/le corindon
声音在哪里传得最快？/Where does sound travel fastest?/Où le son va-t-il le plus vite ?|钢/steel/dans l'acier|水/water/dans l'eau|空气/air/dans l'air|真空/a vacuum/dans le vide
血液里运氧气的是？/What carries oxygen in blood?/Qu'est-ce qui transporte l'oxygène dans le sang ?|红细胞/red blood cells/les globules rouges|白细胞/white blood cells/les globules blancs|血小板/platelets/les plaquettes|血浆/plasma/le plasma
现存最大的动物？/The largest living animal?/Le plus grand animal vivant ?|蓝鲸/blue whale/la baleine bleue|非洲象/African elephant/l'éléphant d'Afrique|抹香鲸/sperm whale/le cachalot|鲸鲨/whale shark/le requin-baleine
跑得最快的陆地动物？/The fastest land animal?/L'animal terrestre le plus rapide ?|猎豹/cheetah/le guépard|狮子/lion/le lion|叉角羚/pronghorn/l'antilope d'Amérique|马/horse/le cheval
月球绕地球一圈大约多久？/About how long does the Moon take to orbit Earth?/En combien de temps la Lune fait-elle le tour de la Terre ?|27 天/27 days/27 jours|7 天/7 days/7 jours|14 天/14 days/14 jours|60 天/60 days/60 jours
提出广义相对论的是？/Who proposed general relativity?/Qui a proposé la relativité générale ?|Albert Einstein|Isaac Newton|Niels Bohr|Max Planck
得过两次诺贝尔奖、两个不同科学领域的是？/Who won Nobel Prizes in two different sciences?/Qui a eu le Nobel dans deux sciences différentes ?|Marie Curie|Rosalind Franklin|Lise Meitner|Albert Einstein
植物光合作用吸收什么气体？/Which gas do plants take in for photosynthesis?/Quel gaz les plantes absorbent-elles pour la photosynthèse ?|二氧化碳/carbon dioxide/le dioxyde de carbone|氧气/oxygen/l'oxygène|氮气/nitrogen/l'azote|氢气/hydrogen/l'hydrogène
唯一会真正飞行的哺乳动物？/The only mammal that truly flies?/Le seul mammifère qui vole vraiment ?|蝙蝠/bat/la chauve-souris|鼯鼠/flying squirrel/l'écureuil volant|蜜袋鼯/sugar glider/le phalanger volant|鸭嘴兽/platypus/l'ornithorynque
下面哪种动物会下蛋又喂奶？/Which one lays eggs and gives milk?/Lequel pond des œufs et allaite ?|鸭嘴兽/platypus/l'ornithorynque|考拉/koala/le koala|海豚/dolphin/le dauphin|刺猬/hedgehog/le hérisson
地球大约多少岁？/About how old is Earth?/Quel âge a environ la Terre ?|46 亿年/4.6 billion years/4,6 milliards d'années|1 亿年/100 million years/100 millions d'années|138 亿年/13.8 billion years/13,8 milliards d'années|10 亿年/1 billion years/1 milliard d'années
彩虹最外圈是什么颜色？/The outer colour of a rainbow?/La couleur extérieure d'un arc-en-ciel ?|红/red/le rouge|紫/violet/le violet|绿/green/le vert|蓝/blue/le bleu
火烈鸟为什么是粉色？/Why are flamingos pink?/Pourquoi les flamants sont-ils roses ?|食物里的色素/pigments in their food/les pigments de leur nourriture|太阳晒的/the sun/le soleil|血管/their blood vessels/leurs vaisseaux sanguins|海水的盐/salt water/l'eau salée
测地震的仪器叫？/An instrument that records earthquakes?/L'appareil qui enregistre les séismes ?|地震仪/seismograph/le sismographe|气压计/barometer/le baromètre|湿度计/hygrometer/l'hygromètre|高度计/altimeter/l'altimètre
维生素 C 严重缺乏会得？/Severe lack of vitamin C causes…/Un grave manque de vitamine C provoque…|坏血病/scurvy/le scorbut|佝偻病/rickets/le rachitisme|脚气病/beriberi/le béribéri|夜盲症/night blindness/la cécité nocturne
竹子属于哪一科？/Bamboo belongs to which family?/Le bambou appartient à quelle famille ?|禾本科（草）/grasses/les graminées|棕榈/palms/les palmiers|蕨类/ferns/les fougères|兰科/orchids/les orchidées
番茄在植物学上是？/Botanically, a tomato is…/En botanique, la tomate est…|果实/a fruit/un fruit|根/a root/une racine|叶/a leaf/une feuille|茎/a stem/une tige`);
export const GEO = t(`世界上最大的海洋？/The largest ocean?/Le plus grand océan ?|太平洋/Pacific/le Pacifique|大西洋/Atlantic/l'Atlantique|印度洋/Indian/l'océan Indien|北冰洋/Arctic/l'océan Arctique
世界最高的山？/The highest mountain above sea level?/La plus haute montagne du monde ?|珠穆朗玛峰/Everest/l'Everest|乔戈里峰/K2/le K2|干城章嘉峰/Kangchenjunga/le Kangchenjunga|勃朗峰/Mont Blanc/le mont Blanc
最大的热带雨林在哪条河流域？/The largest rainforest is in the basin of the…/La plus grande forêt tropicale est dans le bassin…|亚马孙河/Amazon/de l'Amazone|刚果河/Congo/du Congo|湄公河/Mekong/du Mékong|尼罗河/Nile/du Nil
撒哈拉沙漠在哪个洲？/The Sahara is in…/Le Sahara est en…|非洲/Africa/Afrique|亚洲/Asia/Asie|大洋洲/Oceania/Océanie|南美洲/South America/Amérique du Sud
塞纳河流经哪座城市？/The Seine runs through…/La Seine traverse…|Paris|Lyon|Marseille|Bordeaux
长江入海口附近的大城市？/Which big city lies near the mouth of the Yangtze?/Quelle grande ville est près de l'embouchure du Yangtsé ?|上海/Shanghai/Shanghai|广州/Guangzhou/Canton|天津/Tianjin/Tianjin|青岛/Qingdao/Qingdao
马丘比丘在哪个国家？/Machu Picchu is in…/Le Machu Picchu est…|秘鲁/Peru/au Pérou|玻利维亚/Bolivia/en Bolivie|智利/Chile/au Chili|墨西哥/Mexico/au Mexique
吴哥窟在哪个国家？/Angkor Wat is in…/Angkor Vat est…|柬埔寨/Cambodia/au Cambodge|泰国/Thailand/en Thaïlande|老挝/Laos/au Laos|缅甸/Myanmar/en Birmanie
佩特拉古城在哪个国家？/Petra is in…/Pétra est…|约旦/Jordan/en Jordanie|埃及/Egypt/en Égypte|土耳其/Turkey/en Turquie|伊朗/Iran/en Iran
世界最小的国家？/The smallest country in the world?/Le plus petit pays du monde ?|梵蒂冈/Vatican City/le Vatican|摩纳哥/Monaco/Monaco|圣马力诺/San Marino/Saint-Marin|马耳他/Malta/Malte
乞力马扎罗山在哪个国家？/Kilimanjaro is in…/Le Kilimandjaro est…|坦桑尼亚/Tanzania/en Tanzanie|肯尼亚/Kenya/au Kenya|乌干达/Uganda/en Ouganda|卢旺达/Rwanda/au Rwanda
分隔欧洲和亚洲、穿过伊斯坦布尔的是？/The strait that runs through Istanbul?/Le détroit qui traverse Istanbul ?|博斯普鲁斯海峡/Bosphorus/le Bosphore|直布罗陀海峡/Gibraltar/Gibraltar|霍尔木兹海峡/Hormuz/Ormuz|马六甲海峡/Malacca/Malacca
黄石公园大部分在哪个州？/Most of Yellowstone is in…/Yellowstone est surtout dans…|Wyoming|Colorado|Utah|Nevada
贝加尔湖有什么世界之最？/Lake Baikal is the world's…/Le lac Baïkal est le plus… du monde|最深的湖/deepest lake/profond|最大面积的湖/largest lake by area/étendu|最咸的湖/saltiest lake/salé|最高的湖/highest lake/haut
哪个城市横跨两大洲？/Which city lies on two continents?/Quelle ville est sur deux continents ?|伊斯坦布尔/Istanbul/Istanbul|雅典/Athens/Athènes|开罗/Cairo/Le Caire|迪拜/Dubai/Dubaï
加拿大的官方语言是？/Canada's official languages are…/Les langues officielles du Canada sont…|英语和法语/English and French/l'anglais et le français|只有英语/only English/seulement l'anglais|英语和西班牙语/English and Spanish/l'anglais et l'espagnol|英语和因纽特语/English and Inuktitut/l'anglais et l'inuktitut`);
