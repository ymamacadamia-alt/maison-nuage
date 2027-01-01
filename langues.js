// The page is written in Chinese; this turns it into English or French as it appears. {} stands for a changing part.
const MOTS = `
人脉|Network|Réseau
人脉记录|My network|Mon réseau
最近见了谁？聊了什么？|Who did you meet? What did you talk about?|Qui as-tu rencontré ? De quoi avez-vous parlé ?
写一段记录|Write an entry|Écrire une note
见了谁，在哪儿，聊了什么，下一步想做什么。写多长都行。|Who you met, where, what you talked about, what comes next. As long as you like.|Qui, où, de quoi vous avez parlé, et la suite. Aussi long que tu veux.
和谁（会挂在网上，可以不写）|With whom (hangs on the web, optional)|Avec qui (s'accroche à la toile, facultatif)
和谁，可以不写|With whom, optional|Avec qui, facultatif
和谁|With whom|Avec qui
哪一天|Which day|Quel jour
记下来|Keep it|Garder
前面写的，{} 段|Earlier entries: {}|Notes précédentes : {}
在记录里找|Search the entries|Chercher dans les notes
找一个人、一句话|Find a person, a sentence|Chercher une personne, une phrase
没有找到|Nothing found|Rien trouvé
记在网上了|It's on the web now|C'est sur la toile
这一段记录|This entry|Cette note
存好|Save|Enregistrer
不改了|Cancel|Annuler
改|Edit|Modifier
补一段|Add a text|Ajouter un texte
删|Delete|Supprimer
真的删掉？|Really delete?|Vraiment supprimer ?
你是房子里的谁？|Who are you in the house?|Qui es-tu dans la maison ?
藕节头的她|Her, with the braids|Elle, avec les tresses
弹吉他的他|Him, with the guitar|Lui, avec la guitare
她|Her|Elle
让他去书桌|Send him to the desk|Au bureau pour
跟着他看|Follow him|Le suivre
要他工作，就点下面选一件事|Today's page|La page du jour
跟着他走，再点他一下就看全屋|Following him. Touch him again for the whole house|On le suit. Touche-le encore pour voir toute la maison
他去书桌了，开始{}|He's at the desk: {}|Il est au bureau : {}
{} {}，他跳起来庆祝了|{} {}. He jumped for joy|{} {}. Il saute de joie
冥想|Meditation|Méditation
分钟|minutes|minutes
海浪声|Sound of waves|Bruit des vagues
开始坐|Start sitting|Commencer
吸气|Breathe in|Inspire
呼气|Breathe out|Expire
以前的灵感|Earlier ideas|Les idées d'avant
每坐一次，贝壳里多一颗珍珠|Each sitting adds a pearl to the shell|Chaque séance ajoute une perle
最近七天坐了 {} 分钟，一共 {} 颗珍珠|{} minutes in the last seven days. Pearls: {}|{} minutes ces sept derniers jours. Perles : {}
坐了 {} 分钟，贝壳里多了一颗珍珠|{} minutes of stillness, one more pearl|{} minutes de calme, une perle de plus
太短了，这次不记|Too short to count this time|Trop court, celle-ci ne compte pas
坐一会儿吧|Sit for a moment|Assieds-toi un instant
饺子出笼了，学一课吧|The dumplings are ready. Time for a lesson|Les raviolis sont prêts. Une leçon ?
拖一拖房子，点一点里面的东西|Drag the house, touch what's inside|Fais tourner la maison, touche ce qu'il y a dedans
让她去书桌|Send her to the desk|Au bureau pour
从|from|depuis
开始|start|début
结束|Stop|Fini
跟着她看|Follow her|La suivre
名牌|Labels|Étiquettes
放大|Zoom in|Zoomer
看全屋|Whole house|Toute la maison
今天的云|today's cloud|le nuage du jour
用它造个句|Write your own sentence|À toi : une phrase avec cette tournure
听|Listen|Écouter
慢一点|Slower|Plus lentement
翻译|Translation|Traduction
日历|Calendar|Calendrier
把 Google 日历接进来，只看不改。|Bring in Google Calendar, read only.|Affiche Google Agenda, en lecture seule.
接上日历|Connect calendar|Connecter l'agenda
灵感贝壳|ideas|les idées
时间和日程|time and plans|temps et agenda
这一天还是空的。|Nothing on this day yet.|Rien ce jour-là pour l'instant.
加一段|Add some time|Ajouter un moment
到|to|à
加上|Add|Ajouter
过去的算记录，将来的算日程。|In the past it's a record, in the future it's a plan.|Au passé, c'est noté. Au futur, c'est prévu.
最近七天，点一天看细节|Last seven days. Touch one for details|Les sept derniers jours. Touche un jour pour le détail
我们俩|us two|nous deux
亲亲|Kiss|Un bisou
一起躺一会儿|Lie down together|S'allonger ensemble
两个人联机|Play together|Jouer à deux
联机在手机版里用，Claude 里这版不能联机。|Playing together works in the phone version, not in this one inside Claude.|Le jeu à deux marche dans la version téléphone, pas dans celle-ci, dans Claude.
连上以后，你们会共享心情、亲亲、问答和新年愿望。其他记录都只留在自己的手机里。|Once linked, you share moods, kisses, the quiz and resolutions. Everything else stays on your own phone.|Une fois reliés, vous partagez l'humeur, les bisous, le quiz et les résolutions. Tout le reste reste sur ton téléphone.
你的名字|Your name|Ton nom
对方已经建好了|The other one has set it up|L'autre a déjà tout préparé
邀请码|Invitation code|Code d'invitation
加入|Join|Rejoindre
由我来建|I'll set it up|C'est moi qui prépare
打开|Open|Ouvre
，登录 Google 账号，新建一个项目。免费档就够，不用绑卡。|, sign in with Google and create a project. The free plan is enough, no card needed.|, connecte-toi avec Google et crée un projet. L'offre gratuite suffit, sans carte.
左边找到 Realtime Database，点 Create Database，选 locked mode。|On the left find Realtime Database, press Create Database and choose locked mode.|À gauche, trouve Realtime Database, touche Create Database et choisis locked mode.
打开 Rules，把里面的内容全部换成这一行，点 Publish。|Open Rules, replace everything with this line and press Publish.|Ouvre Rules, remplace tout par cette ligne et touche Publish.
复制规则|Copy the rules|Copier les règles
回到 Data，复制最上面的网址，贴到这里。|Go back to Data, copy the address at the top and paste it here.|Reviens à Data, copie l'adresse en haut et colle-la ici.
数据库网址|Database address|Adresse de la base
建好联机|Create the link|Créer le lien
把邀请码发给对方，只发给对方一个人。谁有邀请码，谁就能看到你们共享的内容。|Send the code to the other one, and only to them. Anyone who has it can see what you share.|Envoie le code à l'autre, et à personne d'autre. Qui l'a peut voir ce que vous partagez.
发邀请码|Send the code|Envoyer le code
断开|Unlink|Se délier
真的断开？|Really unlink?|Vraiment ?
打给家里|call home|appeler la famille
放进书柜|Put on the shelf|Ranger dans la bibliothèque
书柜还是空的，等你的第一本。|The shelf is empty, waiting for your first book.|La bibliothèque attend ton premier livre.
存好笔记|Save notes|Garder les notes
从书柜拿走|Take off the shelf|Retirer
小金库|savings|la tirelire
撤回|Undo|Annuler
存进去|Put in|Ajouter
取|Take|Retirer
昨晚睡了|last night|la nuit dernière
自动读 iPhone Health|Read iPhone Health automatically|Lire Santé (iPhone) automatiquement
iPhone 装|On your iPhone install|Sur l'iPhone, installe
允许它读睡眠，日历选你的 Google 主日历，标题带“睡眠”|Let it read sleep, choose your main Google calendar, and put “Sleep” in the title|Autorise-la à lire le sommeil, choisis ton agenda Google principal, avec « Sommeil » dans le titre
它把睡眠写进日历后，这里自己会读|Once it writes sleep to the calendar, this page reads it by itself|Une fois le sommeil dans l'agenda, la page le lit toute seule
现在读一次|Read now|Lire maintenant
动一动，长无花果|move, and figs grow|bouge, et les figues poussent
多少分钟？|: how many minutes?| : combien de minutes ?
记上|Save|Noter
清零|Clear|Effacer
今天一句话|one line a day|une phrase par jour
惦记的人|People|Les liens
还没有菜谱，写下第一道。|No recipes yet. Write the first one.|Pas encore de recette. Écris la première.
当季食材，点一下加进去|In season: touch to add|De saison : touche pour ajouter
收好|Save|Garder
写一道新的|New recipe|Nouvelle recette
删掉这道|Delete|Supprimer
联机以后，对方的愿望会出现在这里。点竹凳上的茶碗去联机。|Once linked, the other one's resolutions show here. Touch the tea bowl on the bamboo stool to link.|Une fois reliés, les résolutions de l'autre s'affichent ici. Touche le bol de thé sur le tabouret.
一局五题，想玩多少局都行|rounds of five, as many as you like|cinq questions par manche, à l'infini
选题目|Choose a subject|Choisir un sujet
每题 12 秒，答得越快分越高，最后一题双倍。|12 seconds each. The faster, the more points. The last one counts double.|12 secondes par question. Plus c'est rapide, plus ça rapporte. La dernière compte double.
最近几局|Recent rounds|Dernières manches
再来一局|Another round|Encore une
换题目|Change subject|Changer de sujet
还没玩|not played yet|pas encore joué
答对 {}%，最多连对 {}|{}% right, best run {}|{} % de réussite, série de {}
接着玩，第 {} 局|Go on with round {}|Reprendre la manche {}
开始第 {} 局|Start round {}|Commencer la manche {}
五题全对！|Five out of five!|Cinq sur cinq !
答对 {} 题|{} right|{} bonnes réponses
对方还没玩这一局，题目会一样|The other one hasn't played this round. The questions will be the same|L'autre n'a pas encore joué cette manche. Les questions seront les mêmes
对方这局 {} 分，比你高|The other one got {}, more than you|L'autre a fait {}, mieux que toi
对方这局 {} 分，你赢了|The other one got {}. You win|L'autre a fait {}. Tu gagnes
打平了！|A draw!|Égalité !
来一局？|A round?|Une manche ?
全部混着来|A bit of everything|Un peu de tout
国旗|Flags|Drapeaux
首都|Capitals|Capitales
国家轮廓|Country shapes|Silhouettes
地理|Geography|Géographie
历史|History|Histoire
科学|Science|Sciences
数学|Maths|Maths
艺术和音乐|Art and music|Arts et musique
词语|Words|Mots
语言、搬家|language, moving|langue, déménagement
界面语言|Language|Langue
每天学一点|Learn a little every day|Apprendre un peu chaque jour
法语，可露丽|French, with a canelé|Le français, avec un canelé
中文入门，饺子|First Chinese, with dumplings|Le chinois pour débuter, avec des raviolis
把记录搬到另一台设备|Move your records to another device|Emporter tes notes sur un autre appareil
在旧设备上复制，到新设备上粘贴。已有的记录不会被覆盖。|Copy on the old device, paste on the new one. Nothing is overwritten.|Copie sur l'ancien appareil, colle sur le nouveau. Rien n'est écrasé.
复制全部记录|Copy everything|Tout copier
搬进来|Bring in|Installer ici
窗外的天气|the weather outside|le temps dehors
漂在云上的 3D 小房子，可以拖动旋转|A small 3D house on a cloud. Drag to turn it|Une petite maison en 3D sur un nuage. Fais-la tourner
别的事情|Something else|Autre chose
别的事…|other…|autre…
别的事|Something else|Autre chose
开始时间，可以改|Start time, can be changed|Heure de début, modifiable
心情|Mood|Humeur
上一句|Previous|Précédente
下一句|Next|Suivante
悄悄告诉贝壳一个念头|Whisper an idea to the shell|Souffle une idée au coquillage
悄悄告诉贝壳…|Whisper to the shell…|Souffle au coquillage…
放进贝壳|Put in the shell|Confier au coquillage
前一天|Day before|Jour précédent
后一天|Next day|Jour suivant
做了什么|What|Quoi
什么事|What|Quoi
哪一天|Which day|Quel jour
从几点|From|De
到几点|To|À
今天一起做了什么|What we did together|Ce qu'on a fait ensemble
我们的一件事|Something about us|Un moment à nous
我们的一件事…|Something about us…|Un moment à nous…
记下来|Save|Noter
规则|Rules|Règles
拨给谁|Who to call|Qui appeler
家人的称呼|Family member|Membre de la famille
怎么称呼|name|nom
为家人做了什么|What you did for family|Ce que tu as fait pour ta famille
书名|Title|Titre
读完了哪一本？|Which book did you finish?|Quel livre as-tu fini ?
作者|Author|Auteur
作者（可以不写）|Author (optional)|Auteur (facultatif)
读书笔记|Notes|Notes de lecture
写下笔记，它就能进书柜|Write a few notes and it goes on the shelf|Écris quelques notes, et il entre dans la bibliothèque
这本书的笔记|Notes on this book|Notes sur ce livre
陶瓷小猪存钱罐|China piggy bank|Cochon tirelire en porcelaine
金额|Amount|Montant
睡眠小时|Hours of sleep|Heures de sommeil
减少|Less|Moins
分钟|Minutes|Minutes
增加|More|Plus
今天的日记|Today's journal|Le journal du jour
写一行就够|One line is enough|Une ligne suffit
添加一个人|Add someone|Ajouter quelqu'un
写个名字|A name|Un nom
加到网上|Add to the web|Ajouter à la toile
菜名|Name of the dish|Nom du plat
食材|Ingredients|Ingrédients
食材，一行一个|Ingredients, one per line|Ingrédients, un par ligne
做法|Method|Préparation
新年愿望|Resolutions|Résolutions
今年我要…|This year I will…|Cette année, je vais…
写到墙上|Put on the wall|Écrire au mur
记录内容|Records|Contenu
关上|Close|Fermer
先记在这台设备上|Saved on this device for now|Gardé sur cet appareil pour l'instant
收好了|Saved|C'est gardé
开心|happy|joie
平静|calm|calme
困|sleepy|sommeil
难过|sad|peine
生气|cross|colère
云笑了，整栋房子跟着晃了晃|The cloud smiled and the whole house swayed|Le nuage a souri, toute la maison a tangué
很稳。女孩在屋里慢慢飘|All steady|Tout est calme
云闭上眼睛了，你也可以|The cloud closed its eyes. You can too|Le nuage a fermé les yeux. Toi aussi, tu peux
云陪你待一会儿，不用马上好起来|The cloud will stay with you. No need to feel better right away|Le nuage reste avec toi. Pas besoin d'aller mieux tout de suite
气就气吧，云很厚，踩两脚没事|Be cross, then. The cloud is thick, stamp on it|Fâche-toi. Le nuage est épais, tu peux trépigner
哼哼。小猪冲你眨了眨眼|Oink. The pig winked at you|Groin. Le cochon t'a fait un clin d'œil
小猪肚子里没有这么多|The pig doesn't have that much|Le cochon n'a pas autant
叮！小猪吃下 {}|Clink! The pig ate {}|Cling ! Le cochon a mangé {}
取出 {}，小猪有点舍不得|You took {}. The pig is a little sad|Tu as pris {}. Le cochon a le cœur serré
撤回了上一笔|Last one undone|Dernier mouvement annulé
枕头说：今天早点来找我|The pillow says: come earlier tonight|L'oreiller dit : viens plus tôt ce soir
枕头很满意，眼睛还没睁开|The pillow is pleased, eyes still shut|L'oreiller est content, les yeux encore fermés
睡得像一朵云|You slept like a cloud|Tu as dormi comme un nuage
来自 Health|from Health|depuis Santé
手动|by hand|à la main
拖动月亮|drag the moon|fais glisser la lune
跳舞|Dance|Danse
平板支撑|Plank|Planche
拉伸|Stretching|Étirements
力量|Strength|Force
工作|Work|Travail
创作|Art|Création
法语|French|Français
其他|Other|Autre
运动|Exercise|Sport
记下了，不到一分钟也算|Saved. Even under a minute counts|C'est noté. Même moins d'une minute, ça compte
今天|today|aujourd'hui
昨天|yesterday|hier
明天|tomorrow|demain
还没到|not yet|pas encore
还没开始|not started|rien encore
删掉这一段|Delete|Supprimer
做了|Done|Fait
记到时间里了|Moved into your time|C'est compté dans ton temps
还差一点：做了什么、几点到几点|Almost: what, and from when to when|Presque : quoi, et de quelle heure à quelle heure
排进日程了|Planned|C'est prévu
补上了|Added|C'est ajouté
中文课|Chinese|Chinois
法语课|French|Français
这台设备上没有这种语言的语音|This device has no voice for that language|Cet appareil n'a pas de voix pour cette langue
造句收好了|Sentence saved|Phrase gardée
贝壳收下了，多了一颗珍珠|The shell took it. One more pearl|Le coquillage l'a prise. Une perle de plus
{}，今天联系过|{}, in touch today|{}, contact pris aujourd'hui
{}，点一下表示今天联系过|{}: touch if you were in touch today|{} : touche si vous vous êtes parlé aujourd'hui
网上亮了一颗星|A star lit up on the web|Une étoile s'est allumée sur la toile
从网上拿掉 {}|Remove {} from the web|Retirer {} de la toile
拿掉 {}|Remove {}|Retirer {}
拿掉：{}|Remove: {}|Retirer : {}
删掉：{}|Delete: {}|Supprimer : {}
拿掉|Remove|Retirer
书页翻过去了|The page turned|La page est tournée
晴|Sunny|Soleil
多云|Cloudy|Nuages
下雨|Rain|Pluie
下雪|Snow|Neige
开灯关灯|Lights on or off|Allumer ou éteindre
跟着纽约的太阳走|Follow the sun over New York|Suivre le soleil de New York
光线跟着纽约走：现在 {}|The light follows New York: {} now|La lumière suit New York : il est {}
正在翻日历…|Leafing through the calendar…|Je feuillette l'agenda…
在 Claude 里打开这个页面，就能接上日历。|Open this page in Claude to connect the calendar.|Ouvre cette page dans Claude pour connecter l'agenda.
日历没接上。确认 Google Calendar 已连接，再试一次。|The calendar didn't connect. Check Google Calendar is connected and try again.|L'agenda ne répond pas. Vérifie que Google Agenda est connecté et réessaie.
再试一次|Try again|Réessayer
日历里还没找到睡眠记录。|No sleep found in the calendar yet.|Pas encore de sommeil dans l'agenda.
全天|all day|toute la journée
（没写名字）|(no title)|(sans titre)
这几天是空的，可以什么都不做。|These days are empty. You may do nothing at all.|Rien de prévu ces jours-ci. Tu peux ne rien faire.
书柜|Books|Livres
{} 读完|finished {}|fini le {}
读完 {} 本|{} read|{} lus
真的拿走？笔记也会删掉|Really? The notes go too|Vraiment ? Les notes partent aussi
{} 天前|{} days ago|il y a {} jours
{} 小时前|{} h ago|il y a {} h
{} 分钟前|{} min ago|il y a {} min
刚刚|just now|à l'instant
一起吃饭|Dinner together|Un repas ensemble
散步|A walk|Une promenade
视频|Video call|Un appel vidéo
抱抱|A hug|Un câlin
说开了一件事|We talked something out|On s'est expliqués
妈妈|Mum|Maman
爸爸|Dad|Papa
外婆|Granny|Mamie
奶奶|Grandma|Mémé
一家人|Family|Tous
为 TA 做了什么？|What did you do for them?|Qu'as-tu fait pour elle ou lui ?
为{}做了什么？|What did you do for {}?|Qu'as-tu fait pour {} ?
别的家人|Someone else|Quelqu'un d'autre
{}那边，记下了|{}: saved|{} : c'est noté
一起的 {} 件小事|{} little things together|{} petits moments à deux
为家人做了 {} 件事|{} things done for family|{} attentions pour la famille
先写书名|The title first|Le titre d'abord
写几句笔记，它才能进书柜|A few notes first, then it goes on the shelf|Quelques notes d'abord, puis il entre dans la bibliothèque
笔记不能是空的|Notes can't be empty|Les notes ne peuvent pas être vides
笔记存好了|Notes saved|Notes gardées
《{}》进书柜了|“{}” is on the shelf|« {} » est dans la bibliothèque
菜谱收进竹匾了|Recipe saved in the basket|Recette gardée dans le panier
菜谱|Recipes|Recettes
{} 道菜|{} recipes|{} recettes
我|Me|Moi
他|Him|Lui
TA|Them|L'autre
六个愿望就够了，先做完一个|Six is enough. Finish one first|Six, c'est assez. Tiens-en une d'abord
写到墙上了|It's on the wall|C'est écrit au mur
做到了|Done|C'est fait
做到了一个！|One done!|Une de tenue !
全对！|All correct!|Sans faute !
今天答对 {} 题|{} right today|{} bonnes réponses aujourd'hui
今天答对 {} 题，明天换三道新的|{} right today. Three new ones tomorrow|{} bonnes réponses. Trois nouvelles questions demain
今天 {} 比 {}|Today {} to {}|Aujourd'hui, {} à {}
你答完了，等对方。答案会标在选项上。|You're done. When the other one answers, their choices show here.|Tu as fini. Les réponses de l'autre s'afficheront ici.
亲亲送出去了|Kiss sent|Bisou envoyé
mua！|Mwah!|Smack !
收到一个亲亲，云开心起来了|A kiss for you. The cloud cheered up|Un bisou pour toi. Le nuage va mieux
收到 {} 个亲亲，云开心起来了|{} kisses for you. The cloud cheered up|{} bisous pour toi. Le nuage va mieux
还没连上|not linked|pas encore reliés
连上了|linked|reliés
连上了，等对方加入|linked, waiting for the other one|relié, en attendant l'autre
数据库拒绝了，检查第 3 步的规则|The database refused. Check the rules in step 3|La base refuse. Vérifie les règles, étape 3
离线，联网后自动同步|offline, will sync later|hors ligne, ça suivra
复制好了|Copied|Copié
先写你的名字，对方会看到|Write your name first. The other one will see it|Écris d'abord ton nom, l'autre le verra
网址不对。它以 https:// 开头，以 firebaseio.com 或 firebasedatabase.app 结尾。|That address looks wrong. It starts with https:// and ends with firebaseio.com or firebasedatabase.app.|Cette adresse ne va pas. Elle commence par https:// et finit par firebaseio.com ou firebasedatabase.app.
正在试…|Trying…|J'essaie…
数据库没有回应，检查网址|No answer from the database. Check the address|La base ne répond pas. Vérifie l'adresse
连不上，检查网址和网络|Can't connect. Check the address and your network|Connexion impossible. Vérifie l'adresse et le réseau
邀请码不完整，让对方重新发一次|The code is incomplete. Ask for it again|Le code est incomplet. Redemande-le
邀请码复制好了，只发给对方|Code copied. Send it only to the other one|Code copié. Ne l'envoie qu'à l'autre
树在等你|The tree is waiting|L'arbre t'attend
这周树上有 {} 颗|{} figs this week|{} figues cette semaine
夜深了|Late night|Il est tard
早上好|Good morning|Bonjour
中午好|Hello|Bon midi
下午好|Good afternoon|Bon après-midi
晚上好|Good evening|Bonsoir
戳到云了。今天是什么云？|You poked the cloud. Which one today?|Tu as touché le nuage. Lequel, aujourd'hui ?
哼哼。今天喂它几块钱？|Oink. How much today?|Groin. Combien aujourd'hui ?
你好呀|Hello there|Coucou
枕头还没醒|The pillow is still asleep|L'oreiller dort encore
动一下，树上就结果|Move a little and the tree bears fruit|Bouge un peu, et l'arbre donne
要她工作，就点下面选一件事|Today's page|La page du jour
贝壳在听|The shell is listening|Le coquillage écoute
今天惦记谁？|Who's on your mind today?|À qui penses-tu aujourd'hui ?
叮铃铃。今天想打给谁？|Ring ring. Who will you call today?|Dring. Qui veux-tu appeler ?
读完一本，写了笔记，就放进来|Finished a book? Write notes and shelve it|Un livre fini ? Écris tes notes et range-le
嘀嗒。现在开始做什么？|Tick tock. What now?|Tic tac. On commence quoi ?
喝杯茶，说说我们|A cup of tea, and us|Un thé, et nous deux
今天想做什么菜？|What shall we cook today?|On cuisine quoi aujourd'hui ?
今年说好的事|What we said we'd do this year|Ce qu'on s'est promis cette année
今天的三道题|Today's three questions|Les trois questions du jour
翻翻日历|The calendar|Le calendrier
窗外要什么天气？|What weather would you like?|Quel temps veux-tu dehors ?
行李箱：语言、搬家|Suitcase: language, moving|La valise : langue et déménagement
饺子出笼了，今天学一句|The dumplings are ready. Today's phrase|Les raviolis sont prêts. La phrase du jour
可露丽说：今天学一句|The canelé says: today's sentence|Le canelé te propose une phrase
全选框里的文字，手动复制。|Select all the text in the box and copy it.|Sélectionne tout le texte du cadre et copie-le.
把另一台设备复制的内容粘贴到这里，再点一次“搬进来”。|Paste what you copied on the other device here, then press “Bring in” again.|Colle ici ce que tu as copié sur l'autre appareil, puis touche encore « Installer ici ».
这段内容认不出来，回去重新复制一次。|This doesn't look right. Go back and copy it again.|Ce texte n'est pas le bon. Recopie-le.
复制好了，一共 {} 条。到另一台设备上粘贴。|Copied, {} records. Paste them on the other device.|Copié : {} notes. Colle-les sur l'autre appareil.
搬进来 {} 条，原有的都还在。|{} records brought in. The old ones are still here.|{} notes installées. Les anciennes sont toujours là.
灯亮了，银河在窗外|The lamps are on, the stars are out|Les lampes s'allument, la Voie lactée est dehors
天亮了|It's daylight|Il fait jour
跟着她走，再点她一下就看全屋|Following her. Touch her again for the whole house|On la suit. Touche-la encore pour voir toute la maison
两指放大，单指挪动，点东西就能记|Pinch to zoom, one finger to move, touch things to write|Pince pour zoomer, glisse pour bouger, touche pour noter
房子没能打开，旁边的小组件照样能用|The house didn't open, but the notebooks still work|La maison ne s'ouvre pas, mais les carnets marchent
{} {} 分钟，树上结了新的无花果|{} {} min. A new fig on the tree|{} {} min. Une nouvelle figue sur l'arbre
她去书桌了，开始{}|She's at the desk: {}|Elle est au bureau : {}
{} {}，她跳起来庆祝了|{} {}. She jumped for joy|{} {}. Elle saute de joie
睡眠 {}–{}|Sleep {}–{}|Sommeil {}–{}
好，从 {} 算起|All right, from {}|D'accord, depuis {}
{}，{} 星期{}，纽约 {}|{1}, {3} {2}, New York {4}|{1}, {3} {2}, New York {4}
{} 星期{}，农历{}|{2} {1}. Lunar date: {3}|{2} {1}. Date lunaire : {3}
{} 星期{}|{2} {1}|{2} {1}
星期{}|{}|{}
{} 小时 {} 分|{} h {} min|{} h {} min
{} 小时|{} h|{} h
{} 分|{} min|{} min
{}分|{} min|{} min
时间|Time|Temps
睡眠|Sleep|Sommeil
家人|Family|Famille
天气|Weather|Météo
日记|Journal|Journal
问答|Quiz|Quiz
灵感|Ideas|Idées
语言|Language|Langue
腊肉|cured pork|lard fumé
香肠|Sichuan sausage|saucisse du Sichuan
豌豆尖|pea shoots|pousses de pois
儿菜|baby mustard|petite moutarde
萝卜|white radish|radis blanc
耙耙柑|papagan mandarins|mandarines papagan
早春笋|early bamboo shoots|premières pousses de bambou
春见柑|harumi mandarins|mandarines harumi
最后几块腊肉|the last cured pork|le dernier lard fumé
春笋|spring bamboo shoots|pousses de bambou
蚕豆|broad beans|fèves
香椿|toona shoots|pousses de toona
樱桃|cherries|cerises
新蒜|new garlic|ail nouveau
枇杷|loquats|nèfles du Japon
水蜜桃|peaches|pêches
丝瓜|loofah|luffa
青花椒|green Sichuan pepper|poivre vert du Sichuan
二荆条|erjingtiao chillies|piments erjingtiao
西瓜|watermelon|pastèque
花椒|Sichuan pepper|poivre du Sichuan
辣椒|chillies|piments
玉米|corn|maïs
石榴|pomegranates|grenades
猕猴桃|kiwis|kiwis
板栗|chestnuts|châtaignes
柚子|pomelo|pomelo
柑橘|mandarins|mandarines
`;
export const LG = (() => { try { const l = JSON.parse(localStorage.getItem('nuage:langue')); if (['fr', 'zh', 'en'].includes(l)) return l; } catch {} const n = (navigator.language || '').slice(0, 2); try { if (localStorage.getItem('nuage:docs')) return 'fr'; } catch {} return ['fr', 'zh', 'en'].includes(n) ? n : 'fr'; })();
const EXACT = new Map(), FORMES = [], col = LG === 'en' ? 1 : 2, CJ = /[\u3400-\u9fff]/;
for (const l of MOTS.split('\n')) { const p = l.split('|'); if (p.length !== 3) continue; if (p[0].includes('{}')) FORMES.push([new RegExp('^' + p[0].replace(/[.*+?^$()[\]\\]/g, '\\$&').split('{}').join('(.+?)') + '$', 's'), p[col]]); else EXACT.set(p[0], p[col]); }
export function T(s, seul) { // seul: whole phrases only, for text that may be the user's own
  if (LG === 'zh' || !CJ.test(s) && s !== 'TA' && s !== 'mua！') return s; const c = s.trim(), e = EXACT.get(c); if (e != null) return s.replace(c, () => e); if (seul) return s;
  for (const [r, f] of FORMES) { const m = r.exec(c); if (m) { let i = 0; return s.replace(c, () => f.replace(/\{(\d?)\}/g, (_, n) => T(m[n || ++i], !/^[\d.,]+ ?(小时|分)/.test(m[n || i])))); } } return s;
}
const BRUT = '[data-brut],#perles li,#etagere,#lnom,#fr,#py,#expl,.bulle-ami,textarea,script,style,#toile text', EXACTS = '.fil b,#barres b,#listeT b,#agenda b,#quoi,#pastille,#choix button';
export function traduit() {
  document.documentElement.lang = LG === 'zh' ? 'zh-CN' : LG; if (LG === 'zh') return;
  const texte = n => { const p = n.parentElement; if (!p || !CJ.test(n.nodeValue) || p.closest(BRUT)) return; const t = T(n.nodeValue, !!p.closest(EXACTS)); if (t !== n.nodeValue) n.nodeValue = t; }, attr = e => { for (const a of ['placeholder', 'aria-label', 'title']) { const v = e.getAttribute?.(a); if (v && CJ.test(v) && !(a === 'title' && e.closest('#etagere'))) { const t = T(v); if (t !== v) e.setAttribute(a, t); } } };
  const tout = r => { if (r.nodeType === 3) return texte(r); if (r.nodeType !== 1) return; attr(r); for (const e of r.querySelectorAll('[placeholder],[aria-label],[title]')) attr(e); const w = document.createTreeWalker(r, 4); while (w.nextNode()) texte(w.currentNode); };
  tout(document.body); new MutationObserver(L => { for (const m of L) if (m.type === 'childList') m.addedNodes.forEach(tout); else if (m.type === 'characterData') texte(m.target); else attr(m.target); }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'aria-label', 'title'] });
}
