// ── DATA ──
var scenes = [
  // ═══════ BLOC 1 — L'ARRIVÉE ═══════
  // 0 — PROLOGUE LE CHIEN
  { speaker:"LE CHIEN", text:"J'étais déjà là avant elle.\nJ'ai senti l'odeur avant qu'elle arrive.\nLe sang qui va couler\nsent pareil que le sang qui a coulé.\nJe suis attaché au poteau.\nJe compte.\nJe sais combien ils sont.\nJe sais combien ils seront." },
  // 1 — PROLOGUE didascalie
  { text:"Ceci est l'histoire d'une jeune femme\nqu'on a très bien reçue.\nIl y avait des fleurs fraîches dans sa chambre.\nLe petit-déjeuner était sans gluten.\nTout le monde a été d'une grande bienveillance.\nPersonne n'a remarqué qu'elle était morte." },
  // 2 — JOUR 0. AVANT
  { day:0, text:"Un bar de périphérie. Dernier verre.\nIl entre en souriant comme un voisin.\nIl appelle la barmaid par son prénom.\nIl ne vit pas dans le quartier." },
  // 3 — M : Le bar allait fermer
  { speaker:"M", text:"Le bar allait fermer,\nabandonner et seule,\nSous le cuir de ma veste,\nune peau une veste douce,\nDouce comme un cercueil,\ncercueil fleuri d'amour,\nMots glissés dans l'oreille,\nl'oreille d'une morte\nInconsciente d'être morte,\nmorte d'avoir dit oui," },
  // 4 — M : Oui je veux bien te suivre
  { speaker:"M", text:"Oui je veux bien te suivre,\nlosengier qui sourit," },
  // 5 — CHIEN : Sourit pour mieux l'emmener
  { speaker:"LE CHIEN", text:"Sourit pour mieux l'emmener,\nl'emmener loin d'ici," },
  // 6 — M : gaslighter
  { speaker:"M", text:"L'amour qui vit en toi\nj'm'en vais le gaslighter.\nC'est pas du love bombing\nc'est ma façon d'aimer.\nPas d'la manipulation,\nc'est de la transparence,\nJ'suis poly, j'suis honnête,\nc'est toi qui crée la souffrance." },
  // 7 — JOUR 0. LE PIÈGE
  { text:"Dans sa voiture , aprés la fermeture.\nIl a mis un plaid propre sur le siège passager.\nIl a pensé à tout. Il sourit.\nElle saigne depuis ce matin.\nIl le sent." },
  // 8 — M : triste île
  { speaker:"M", text:"C'est une bien triste île\nou je vais sans colère,\nEnvers du paradis,\npoint d'amour que l'enfer." },
  // 9 — JOUR 1. ARRIVÉE À LA ZAD
  { day:1, text:"Aube grise. Ferme au bout d'un chemin de boue.\nCinq silhouettes attendent debout\nOn a fait la chambre. On a changé les draps.\non lui ouvre les bras\nOn tend un bol de riz tiède.\nEn s'asseyant elle tache la chaise.\nQuelqu'un dit \"c'est ok \" en souriant.\nPersonne ne regarde la chaise. Pas encore." },
  // 10 — M : Bienvenue
  { speaker:"M", text:"Bienvenue.\ncomme tu es détruite.\nOn t'a fait un lit.\nOn t'a fait du riz.\nTu es notre déconstruite.\non te valide.\nOn t'a trouvé une place.\nRescapée.\nOn va te sauver la face." },
  // 11 — M : Ce sont des rebelles
  { speaker:"M", text:"Ce sont des rebelles,\ndes vieux gamins, des vides poubelles,\nDes fils de rien, des fils de chiches,\ndes chiens, des pue-la-pisse,\nUn ost de papelards\nqui jouent les sentinelles,\nUn parlement de goules\navec des bouts de ficelles." },
  // 12 — JOUR 1. LES M SE PRÉSENTENT
  { text:"Ils parlent toustes en même temps\nmais jamais l'un sur l'autre.\nC'est une chorégraphie. Ils l'ont déjà faite à d'autres!" },
  // 13 — M : C'est marrant une meuf
  { speaker:"M", text:"C'est marrant une meuf\ncomme toi dans le lot.\nPresque tout le monde\nse ressemble ici,\nn'y voit rien d'incisif\nOn est très inclusif," },
  // 14 — M : Oh femme magique
  { speaker:"M", text:"Oh femme magique, magie nwar,\nêtre fantastique, viens t'asseoir..." },
  // 15 — M : Ça sent la merde
  { speaker:"M", text:"Ça sent la merde, excuse,\nc'est le compost qui porte.\nTu es toute pâle, entres !\nT'as faim ? T'es safe ici,\ntiens mange donc un cafard.\nC'est plein de protéines\n\n\nT'as les mains froides dis donc,\nt'as dormi dans le car ?" },
  // 16 — M : C'est quoi ce bail
  { speaker:"M", text:"C'est quoi ce bail ?" },
  // 17 — M : Point de chiens
  { speaker:"M", text:"Point de chiens mais des loups,\ntrompeur jamais domptés,\nSelf-sustain en la forêt,\nnever gentrified." },
  // 18 — CHOIX 1 didascalie
  { text:"Elle croit qu'elle a le choix.\nLa porte est à six mètres.\nSes clés sont dans sa veste.\nSa veste est sur un cintre,\ndans une chambre où elle n'est pas encore allée." },
  // 19 — CHOIX 1
  { choices:[
    { label:"Rester et observer", goto:20 },
    { label:"Demander à partir",  goto:21 },
    { label:"Jouer le jeu",       goto:24 }
  ]},
  // 20 — BRANCHE Observer (compressé)
  { speaker:"M", text:"Je suis pas venue ici\npour souffrir, c'est okay !\nEthnographie du woke,\nma vie c'est de la merde.\nJ'aime pas les préjugés\nmais là ça débordait.", next:25 },
  // 21 — BRANCHE Partir
  { speaker:"M", text:"Je veux rentrer." },
  // 22
  { speaker:"M", text:"T'es dans un safe space,\nla zad va point faillir.\nElle va te protéger,\nici nul peut souffrir,\nT'es notre invitée,\ndans ce lieu déconstruit,\nTu vas pouvoir heal-er." },
  // 23
  { speaker:"M", text:"J'ai dit je veux rentrer.", next:25 },
  // 24 — BRANCHE Jouer le jeu (compressé)
  { speaker:"M", text:"Ni froid ni peur,\nje veux leurs cœurs en sang,\nJ'attends demain\ncomme personne ne l'attend.", next:25 },
  // 25 — LE CHIEN
  { speaker:"LE CHIEN", text:"Elle a choisi. Elle n'a pas choisi.\nLa porte était à six mètres.\nMaintenant y'a plus de porte.\nREste une chaise un tabouret et ma corde." },

  // ═══════ BLOC 2 — LA FAIM QUI MONTE ═══════
  // 26 — JOUR 2. VISITE DE LA ZAD
  { day:2, text:"Verrière fêlée. Odeur de tofu et de serpillière propre.\nUne M la suit à deux pas derrière,\nun chiffon à la main. \"Juste au cas où.\"\nLe sourire reste plus longtemps que nécessaire.\nElle laisse une trace rouge sur le plancher.\nLa M essuie derrière." },
  // 27
  { speaker:"M", text:"Je passe un séjour\nchez les paumés bien nantis,\nLes dreadeux rentiers,\nfils de faux frère pourris !" },
  // 28
  { speaker:"M", text:"Au salon, six personnes\ndans leurs bleus de travail,\nL'un scroll sur son phone,\ndeux jouent à la courte paille." },
  // 29
  { speaker:"M", text:"C'est pas vraiment la fête,\nça pue dans toute la pièce.\nSur la table des restes,\nsur le plancher la laisse\nD'un truc vivant recueilli en manif,\nsur le plancher la saleté des calsif." },
  // 30
  { speaker:"M", text:"V'la le dessert les gens —\nfaut dire les gens, pas les gars,\nC'est genré « les gars »,\nici on fait gaffe à ça !\nJus de chiotte et du flan d'avant-guerre,\nfermenté, militant,\nC'est bon pour l'intestin\net pour l'environnement." },
  // 31
  { speaker:"M", text:"Je les regarde l'air gênée,\nsuis-je en train de rêver,\nRêver est impossible\nquand on est déjà mort...\nJ'ai cette faim qui monte\nj'ai ce démon qui mord." },
  // 32 — JOUR 2. LA HALLE
  { speaker:"M", text:"Bonjour , ça fait deux jours et\nj'aimerais me changer" },
  // 33 — M : Traverse la verrière
  { speaker:"M", text:"Traverse la verrière,\nenjambe les travaux,\nUn meuble rempli de poussière,\nun amas de mégots,\nDépasse la petite porte,\nle tofu en saumure,\nLes tampons de confiture,\nles poules sont en free range,\nTu pourrais te blesser,\nlà où l'on chie on mange.\nC'est là notre vérité." },
  // 34 — JOUR 2. LA FENÊTRE
  { text:"Par la vitre de la cuisine on voit les autres maisons sur les collines.\nDans chacune, des gens qui vivent entre eux.\nDes portes qui ne s'ouvrent plus.\nLes M commentent, un par un, en faisant la vaisselle.\nIls parlent d'elles comme on parle\nde voisines qu'on méprise depuis trop longtemps\npour se souvenir pourquoi." },
  // 35 — M : les Wendy (vampires)
  { speaker:"M", text:"Là-bas tu vois, sur la colline,\nc'est les wendy. Blanches tresses et nouveau-nés,\nElles te feraient du bouillon\npuis te feraient accoucher,\nadepte de tante rouge de saigné au claire de lune\nqu'en s'en vient l'aube doré la couleur ell n'en ont qu'une,\n\nelles gardent leurs maris propres\nAvec des mains de femme\nqui pardonnent aux salopes , qui pleurent les fleurs qui se fanent." },
  // 36 — didascalie Évidée note
  { text:"Évidée note silencieusement\nque personne ici ne l'a écoutée non plus." },
  // 37 — M : les Gaulois du bois (loups-garous)
  { speaker:"M", text:"Et plus bas dans le bois,\nCeux qui font des solstices,\nqui distribue des pains\ncomme les geules qu'ils pétrissent .\nChez eux on te sert le vin\nen te demandant d'où tu viens\nsi t'en viens de loin\nil faudra tourner les talons\npour pas finir les pieds devant\ndevant la cheminée du salon" },
  // 38 — M : les désaxés du bas
  { speaker:"M", text:"Et puis faut pas oublier\nles désaxés du bas,\nDe tout bord, toute farine,\nqui s'arment dans le noir.\nlover du design thinking\n\ntech-fous, suprémacistes,\nl'apocalypse en SaaS,\nAucune machine n'y ressistent.\n\nChacun sa fin du monde,\nchacun court a sa perte\nchacun sa bête immonde\nChacun son petit bunker,\nchacun son petit siège.\n\nIls pensent qu'on est le diable,\nIls veulent detruire ce monde\nILs pensent que nous sommes bêtes,\non les évite, on les guette.\n\non va pas vers ces gens\nça sert a rien de leur parlé\n\nChacun son apocalypse,\nchacun son bout de pré." },
  // 39 — M : la maison blanche (facilitateurs ovni)
  { speaker:"M", text:"Et tout en haut, la maison blanche.\nOn sait pas qui vit là.\nÇa sent rien.\nIls descendent au marché\nen tong et en Patagonia,\n\nIl ne mange que les data\nIL ne mange que les récit\n\nIls ne clignent pas des yeux.\nILs pausent juste des questions\nreparte comme il viennent une fois que pour eux c'est bon ..." },
  // 40 — M : (silence) parfaits
  { speaker:"M", text:"(silence)\nJ'ai pas dit on est parfaits.\nJ'ai dit : eux c'est pire." },
  // 41 — didascalie finale fenêtre
  { text:"Elle ne répond pas.\nElle a compris quelque chose\nqu'elle ne dira à personne.\nQue toutes ces maisons\nsur toutes ces collines\nfont le même bruit quand elles mangent." },
  // 42 — didascalie chien (sans marqueur Jour 3)
  { text:"Un chien traîne dans la cour.\nIl pue. Il boite. Du sang séché sur le poitrail.\nAttaché à un poteau avec une corde pourrie.\nIl demande rien. Il regarde le carrefour." },
  // 43 — M : AG emblème
  { speaker:"M", text:"Tu sais , en AG on a parlé de toi,\nc'était chouette,\nT'es pas un token,\nt'es un cadeau, un emblème." },
  // 44 — M : Un emblème
  { speaker:"M", text:"Un emblème." },
  // 45 — didascalie asticots
  { text:"Je me suis coupée au couteau. je coupais les asticots pendant qu'il me parlais\nRien n'a coulé." },
  // 46 — JOUR 7
  { day:7 },
  // 47 — M : Je compte mes gestes
  { speaker:"M", text:"Je compte mes gestes\ncomme on compte les perles,\nJ'ai faim...\nIls me tendent la parole,\nje dis rien,\nJe suis comme ce chien en laisse,\nJe prends la parole, je m'étouffe,\nils appellent ça la liesse." },
  // 48
  { speaker:"M", text:"Tu veux en parler ?" },
  // 49
  { speaker:"M", text:"Non." },
  // 50
  { speaker:"M", text:"C'est normal." },
  // 51 — JOUR 12
  { day:12, text:"Ils baisent les chiens\net bouffent les chattes.\nC'est littéral. C'est vraiment des chats.\nSauf celui-là. Lui ils le touchent pas.\nIl est pas déconstruit.\n\nMa peau a changé de couleur.\nPersonne n'a remarqué." },
  // 52 — JOUR 19
  { day:19, text:"Le chien dort à côté d'elle.\nC'est le seul." },
  // 53
  { speaker:"M", text:"En cercle de parole\non a parlé de la charge\nDes personnes comme elle\ndans les espaces comme nous,\nC'était hyper fort,\nj'ai pleuré, pleure c'est bon pour ielles,\nOn avance, on avance,\non avance entre nous, sans elle." },
  // 54 — JOUR 22
  { day:22, text:"Je ne sens plus mes doigts.\nÇa devrait m'inquiéter." },
  // 55
  { speaker:"M", text:"J'étais à la cuisine.\nQuelqu'un devait finir la vaisselle.\nOn parle de ma peau\npendant que je cure les gamelles." },
  // 56
  { speaker:"M", text:"Merci." },
  // 57
  { text:"Personne ne répond." },
  // 58 — JOUR 25
  { day:25, text:"Elle ne dort plus.\nElle suit le chien dans la cour la nuit.\nElle ne cligne plus des yeux." },
  // 59 — LE CHIEN
  { speaker:"LE CHIEN", text:"Parler ou se taire.\nLe sang coule pareil.\nElle lèvera la main. Ou pas.\nÇa ne changera rien de ce que je sais." },
  // 60 — CHOIX 2
  { choices:[
    { label:"Se taire", goto:61 },
    { label:"Parler",   goto:61 }
  ]},
  // 61
  { speaker:"M", text:"Tu pourrais témoigner\nau prochain cercle, ton vécu,\nCe que ça fait d'être toi\ndans un espace comme ça,\nC'est important qu'on entende ça,\npas comme porte-parole,\nJuste ton ressenti, à toi,\nton vécu, ta place." },
  // 62
  { speaker:"M", text:"Mon ressenti à moi\nc'est que l'eau est marron,\nQue vous janglez comme des patrons,\nqu'il n'y a pas d'âmes qui vivent,\nQue des idées vagues qui gisent\ndans vos culs bordés de nouilles,\nEt vous criez au nom\nde ceux que vous voulez sauver,\nParbleu quelle ambition,\nquelle manque d'humilité." },
  // 63
  { speaker:"M", text:"Faut qu'on parle de ton impact,\nde ta colère.\nPas violent-violent mais\ncomment dire, la manière." },
  // 64
  { speaker:"M", text:"C'est pas un reproche hein.\nC'est du care." },
  // 65
  { speaker:"M", text:"Tout le monde.\nLe mot qui efface.\nVos mots, la mer à boire,\nvos mots sont à vomir,\nSi je n'étais pas déjà morte\nje préférerais mourir." },
  // 66 — JOUR 27. L'IDÉE VOLÉE
  { day:27, text:"L'idée volée." },
  // 67
  { speaker:"M", text:"En AG j'ai parlé,\nj'avais préparé mes mots,\nLa merde sur le sol,\nles asticots la merde en bocaux,\nQue je suis seule à frotter\net que personne ne voit,\nDans l'horizontalité\nc'est moi qui gratte le bois." },
  // 68
  { speaker:"M", text:"Merci pour ton partage,\nc'est courageux, vraiment.\nQuelqu'un veut rebondir ?" },
  // 69
  { speaker:"M", text:"Ça rejoint un truc lu\nsur la charge mentale,\nFaudrait un tableau clair.\nJ'avais proposé ça\ny a trois mois d'ailleurs." },
  // 70
  { speaker:"M", text:"Ah oui c'est vrai, c'est M\nqui avait eu l'idée d'ailleurs." },
  // 71
  { speaker:"M", text:"On vient de me prendre\nmon idée devant moi,\nSans crime, sans émoi,\nIls sourient tendrement\nen me bouffant les doigts,\nAvec des mots si doux\nqu'on sent même pas le froid." },
  // 72
  { speaker:"M", text:"..." },
  // 73
  { speaker:"M", text:"C'est pas grave." },
  // 74
  { text:"(C'est grave.)" },
  // 75 — JOUR 28. LE GLISSEMENT
  { day:28, text:"Le glissement." },
  // 76
  { speaker:"M", text:"On me passe plus la parole,\njamais premier,\nOn me cherche plus du regard\npour valider,\nJe suis le meuble choisi\navec beaucoup de soin." },
  // 77
  { speaker:"M", text:"Ça va toi ?" },
  // 78
  { speaker:"M", text:"Ça va." },
  // 79
  { speaker:"M", text:"Cool." },
  // 80
  { text:"Il continue.\nIl voulait pas la réponse.\nIl voulait avoir posé la question." },
  // 81
  { speaker:"M", text:"On fait l'amour avec les chiens ce soir,\ntu viens ? Sans pression,\nC'est du partage,\nde la tendresse horizontale." },
  // 82
  { speaker:"M", text:"Non." },
  // 83
  { speaker:"M", text:"OK c'est valid.\nL'exclusivité c'est un construct.\nC'est pas un jugement\nc'est juste —" },
  // 84
  { speaker:"M", text:"J'ai dit non." },
  // 85
  { text:"Le lendemain en AG\nquelqu'un évoque\n« les personnes qui ont du mal\navec la déconstruction\ndes schémas relationnels normatifs ».\nPersonne ne la regarde.\nTout le monde sait." },
  // 86 — JOUR 29
  { day:29, text:"Mes ongles sont tombés ce matin.\nJ'ai pas eu mal." },
  // 87 — CHOIX 3
  { choices:[
    { label:"Rester", goto:88 },
    { label:"Partir", goto:88 }
  ]},
  // 88
  { text:"Elle reste. Elle part. Elle reste.\nLe choix ne change rien\nparce que le choix n'existe pas.\nLa question n'a jamais été\nde rester ou partir.\nLa question c'est ce qui reste d'elle\ndans les deux cas." },
  // 89 — LE CHIEN
  { speaker:"LE CHIEN", text:"Ce soir elle arrête d'être proie.\nJe l'ai vue tourner dans la cour.\nJe l'ai vue me ressembler.\nDemain, c'est elle qui tire sur la corde." },
  // 90 — JOUR 30. LA CONFRONTATION
  { day:30, text:"La confrontation." },
  // 91
  { speaker:"M", text:"Tu restes ?" },
  // 92
  { speaker:"M", text:"..." },
  // 93
  { speaker:"M", text:"Tu restes." },
  // 94
  { speaker:"M", text:"J'attendais une go\nque rien n'arrêterait,\nNi la boue ni la merde,\nwoke jusqu'à l'os, mais niet.\nT'es juste une NPC\nhétéro normée,\nDéshumanisée,\non t'a accueillie on t'a bordée,\nOn a voulu ta culture\npour mieux se décorer." },
  // 95
  { speaker:"M", text:"T'aurais voulu quoi,\nqu'on te laisse aux Wendy ?\nChez les Gaulois du bois\ntu tenais pas trois nuits.\nLes désaxés du bas,\neux, t'auraient pas parlé,\nIls t'auraient mise en joue\navant de demander.\nNous au moins on t'a parlé.\nNous au moins on a essayé." },
  // 96
  { text:"C'est vrai.\nÇa ne change rien.\nElle le sait.\nElles aussi, dans leurs maisons,\nont essayé, à leur façon.\nOn essaie toujours.\nC'est le mot qui ment." },
  // 97
  { speaker:"M", text:"Mais je rêve..." },
  // 98
  { speaker:"M", text:"Pourri gâté de la nature,\npauvre créature !\nTu fais bien montrer\nta vraie allure, quelle ordure !\nDéconstruit sale faucul,\njuste le seum d'être delu,\nAvec vos anamnèses de salon,\npour toi mes mains se taisent.\nEt parleront plus tard,\nquand je serai dans le car\nIl sera déjà trop tard..." },
  // 99
  { speaker:"M", text:"Ni végan ni herbivore,\ntu n'es qu'une carnivore !\nDe la chair, c'est tout\nce qui t'intéresse,\nTu bouffes les cœurs\net tu laisses les os en pièces." },
  // 100
  { speaker:"M", text:"T'as même pas eu le cran\nde me le dire avant,\nAvant de montrer tes fesses\ndevant tes militantesses !" },
  // 101
  { speaker:"M", text:"Je suis mon propre red flag,\nma propre toxicité.\nJ'aime plus me faire du mal,\nc'est ça ma vérité,\nGentil garçon, allié,\ndéconstruit de pacotille,\nJe suis le loup qui sourit\net qui bouffe la famille." },
  // 102 — CHOIX FINAL
  { choices:[
    { label:"Partir dignement",       goto:103 },
    { label:"Rester une nuit de plus", goto:106 }
  ]},
  // 103 — BRANCHE Partir dignement
  { speaker:"M", text:"Que mon étoile noire me garde\nde ta saleté d'amour,\nDe ton self-care en toc,\nde ton égo de gros lourd !\nMets fin à ta bêtise,\nd'un peu de maturité\nFais-moi donc la surprise.\nVis-la, ta vérité !" },
  // 104
  { speaker:"M", text:"Toi seul te méprises,\ntoi seul es le coupable.\nAssume ta couardise,\nfais preuve de courage,\nAujourd'hui je m'en vais,\nj'unfollow ton image,\nJ'ai mieux à faire\nque d'être la reine de ton cirque\nton central personnage." },
  // 105
  { speaker:"M", text:"Il ne s'agit point d'être seul\nou mal accompagné.\nOncques ne ferai le deuil\nde cette belle liberté.\nJ'ai juré sur mon feed\nde ne jamais m'enfermer,\nMon cœur cet open source,\nil ne peut être privé.", next:109 },
  // 106 — BRANCHE Rester
  { speaker:"M", text:"Elle est restée.\nUne nuit de plus.\nEt puis une semaine.\nEt puis un mois. Et puis." },
  // 107
  { speaker:"M", text:"Elle a appris à manger\nle flan périmé,\nÀ dire « safe » et « valid »\nsans jamais questionner.\nÀ ne plus compter les nuits\noù il lui parlait comme à un chat.\nElle a appris le jargon,\nles codes, les postures,\nElle fait partie des murs,\ndu papier peint qui se décolle." },
  // 108
  { speaker:"M", text:"Et puis j'en ai eu marre.\nJe les déteste je les hais.\nIls voulaient être refaits,\nils ont eu ce qu'ils voulaient.\nSauver le monde\nau lieu de sauver leur peau...", next:109 },

  // ═══════ JOUR 31. DERNIER JOUR ═══════
  // 109
  { day:31, text:"Dernier jour." },
  // 110
  { speaker:"M", text:"Le dernier jour arrive\ntel une bouffée d'air frais.\nC'est fait ! Ce n'est plus à faire,\nj'ai payé je suis refait.\nJe m'en vais dans cinq heures,\nmon sac est déjà prêt." },
  // 111 — MONOLOGUE À L'ARRÊT
  { text:"Elle s'est cassée à l'arrêt de bus.\nLe chien est couché à ses pieds.\nDu sang séché sur le poitrail du chien.\nLa corde est encore à son cou.\nElle parle seule." },
  // 112
  { speaker:"M", text:"Tu m'avais dit viens,\ntu m'avais dit c'est safe,\nTu m'avais dit y a rien\nmais c'était que des lâches.\nT'es où maintenant ?\nDans mon cœur je te bouffes\navec tes mots de losengier." },
  // 113
  { text:"Silence.\nLe silence dit :\n« J'ai trouvé mieux, mieux qu'ici. »" },
  // 114
  { speaker:"M", text:"Je te parle encore,\nc'est ça le plus pathétique,\nJe parle à ta photo\ncomme à une relique.\nMort Dieu que j'ai faim,\nmort Dieu que j'ai froid,\nDieu comme j'aime ce chien.\n\nIl n'y a plus que lui et moi." },
  // 115
  { text:"Le silence dit :\n« C'est pas du gaslighting,\nc'est ma façon d'aimer. »" },
  // 116
  { speaker:"M", text:"J'aurais dû le savoir,\nj'étais déjà cendre en montant dans le car,\nTu m'as juste emmenée\ndans un plus beau cimetière,\nAvec un peu d'ego\non peut toujours mieux faire." },
  // 117
  { text:"Elle déchire la photo.\nLe chien mange les morceaux.\nElle sourit. Lui aussi." },
  // 118 — JOUR 31. LE GORE
  { text:"Le gore." },
  // 119
  { speaker:"M", text:"Drôle d'atmosphère,\nsectaire, libertaire,\n\nJ'ai mordu dans la zad\ncomme on mord dans la chair,\nJ'ai arraché leurs mots\navec les gencives, amer." },
  // 120
  { speaker:"M", text:"Un echo chamber à ciel ouvert,\nun safe space précaire,\n\nJ'ai bouffé leurs discours,\nmâché leur bienveillance,\nRecraché leurs valeurs\nje l'ai gerbé en silence." },
  // 121
  { speaker:"M", text:"Leurs valeurs ne m'ont point\nconvaincue, c'est du théâtre,\nCe ne sont pas des racistes,\nmais Dieu qu'ils sont cons !\n\nJ'ai ouvert M en deux\ncomme on ouvre un manifeste,\nSes tripes de vaniteux\npendaient comme une fête." },
  // 122
  { speaker:"M", text:"Les vrais pouilleux sont ces chiches\nsans éducation,\nFilles et fils de rien\njouent la révolution.\n\nJ'ai arraché la langue\nde M qui parlait trop,\nDe ses mots déconstruits\nj'en ai fait des lambeaux." },
  // 123
  { speaker:"M", text:"Village aux maisonnettes,\naux communautés,\nBraves gens honnêtes,\nfamilles recomposées,\n\nNoyé dans le kombucha,\nsa bouche pleine de terre,\nDe compost et de bois\nme file le mal de mer." },
  // 124
  { speaker:"M", text:"De la monnaie locale,\ndes légumes en bocaux,\nDe la matière fécale\nenfouie sous des copeaux,\n\nDu hashtag militant\net du quinoa bio,\nDu marxisme TikTok\net du vélo cargo.\n\nIl ne reste plus un mot.\nTout est déconstruit." },
  // 125 — didascalie l'arrêt de bus
  { text:"L'arrêt de bus.\nLe même qu'au début.\nLe même banc. Le même froid.\nM est assise.\nDu sang sous les ongles.\nDes traces sur son col. Pas le sien.\nAutour d'elle, les autres M gisent.\nBouches ouvertes. Yeux fixes.\nÉcrans encore allumés.\nPersonne ne bouge.\nPersonne ne respire.\n\nM se regarde les mains.\nElles sont rouges.\nElles ne tremblent pas." },
  // 126
  { speaker:"M", text:"À l'arrêt, mal sapée,\nj'attends le car qui vient.\nSur ma joue y'a de la boue,\ndu sang,\nDes bouts de mâchoire,\ndes bouts de bonne conscience,\nDu houmous et des dents,\nl'odeur de leur décence.\nIl m'a contaminée\navec ses yeux de cons\nQue j'ai précieusement gardés." },
  // 127
  { speaker:"M", text:"Je les ai dévorés\nde mes mots, de mes feux,\nJ'ai tué toustes mes rêves\nje serai plus amoureuse\nUn par un, dans ce lieu.\nLeurs dreads trempées de rouge,\nc'est un charnier de lettres,\nÉtalé, ouvert, je regarde par la fenêtre\nM est fendu en traître." },
  // 128
  { speaker:"M", text:"Et moi ?\nBouchère malgré moi.\nDans cet abattoir tendre,\nje n'ai plus rien à vendre.\nJ'ai leur goût dans la bouche,\nleur peau sous mes ongles,\nLeur amour solidaire\nme colle comme un furoncle\nQu'on arrache en tirant,\nqu'on me traite de tyran !" },
  // 129
  { speaker:"M", text:"Les chattes qui restent\nles mangeront sans scrupule,\nLes chats ont pas de thèse,\npas de safe space, pas de bulle,\nIls bouffent ce qui reste\nsans cercle de parole,\nC'est la nature vraie\npas leur mièvre farandole." },
  // 130 — LE CHIEN
  { speaker:"LE CHIEN", text:"Il y avait du sang sur ma laisse.\nPas le mien.\nLe bus arrive.\nElle monte. Je monte.\nAilleurs, dans une autre cuisine,\ndans une autre maison sur une autre colline,\nquelqu'un met la table.\nOn ne sait pas encore pour qui." },
  // 131 — LE BUS didascalie
  { text:"Elle se lève. Lentement.\nElle ne tremble pas.\nElle ne pleure pas.\nDu sang sèche sur sa tempe.\nLe chien est là. Il attend.\nElle défait la corde à son cou.\nIl est libre.\nElle sourit\ncomme sourient les morts." },
  // 132
  { speaker:"M", text:"Le bus arrive enfin,\nje monte sans un bruit.\nLe chien monte avec moi,\nle seul qui m'a suivie.\nOn me compare à Simone\nou à Nakamura,\nDans la ville de ce trou de cul\noù rien ne dura.\nApart ce canis doux qu'avec moi j'emmena,\nJ'avais aimé en vain,\nj'embrasserais la nuit.\nLes jours seront sans fin,\ntu mourras dans l'oubli.\nJ'avais aimé en vain,\nje serais un zombie." },
  // 133
  { text:"La porte du bus se ferme.\nDerrière, les chattes commencent à manger." },
  // 134
  { text:"— FIN —" }
];

// ── ÉTAT ──
var idx = 0;
var typeTimer = null;
var typing = false;
var fullText = "";
var currentDay = null;
var speakerEl, lineEl, choicesEl, dayEl;

function startPlay() {
  document.getElementById('start-screen').classList.add('hide');
  speakerEl = document.getElementById('speaker');
  lineEl = document.getElementById('line');
  choicesEl = document.getElementById('choices');
  dayEl = document.getElementById('day-header');
  idx = 0;
  currentDay = null;
  if (dayEl) { dayEl.textContent = ""; dayEl.classList.remove('show'); }
  render();
}

function stopType() {
  if (typeTimer) { clearTimeout(typeTimer); typeTimer = null; }
  typing = false;
}

function typewrite(text) {
  stopType();
  fullText = text;
  lineEl.textContent = "";
  if (!text) return;
  typing = true;
  var i = 0;
  function tick() {
    if (i <= text.length) {
      lineEl.textContent = text.slice(0, i);
      i++;
      var c = text[i - 1] || "";
      var d = 55;
      if (c === "," || c === ";") d = 240;
      else if (c === "." || c === "!" || c === "?") d = 500;
      else if (c === "\n") d = 180;
      else if (c === " ") d = 70;
      typeTimer = setTimeout(tick, d);
    } else {
      typing = false;
      typeTimer = null;
    }
  }
  tick();
}

function render() {
  var s = scenes[idx];
  if (!s) return;
  stopType();
  lineEl.textContent = "";
  choicesEl.innerHTML = "";

  if (dayEl && typeof s.day === "number" && s.day !== currentDay) {
    currentDay = s.day;
    dayEl.classList.remove('show');
    dayEl.textContent = "Jour " + s.day;
    void dayEl.offsetWidth;
    dayEl.classList.add('show');
  }

  speakerEl.textContent = s.speaker || "";

  if (s.choices) {
    s.choices.forEach(function(c) {
      var btn = document.createElement('button');
      btn.textContent = c.label;
      btn.onclick = function(ev) {
        ev.stopPropagation();
        idx = c.goto;
        render();
      };
      choicesEl.appendChild(btn);
    });
  } else {
    typewrite(s.text || "");
  }
}

function advance() {
  if (typing) { stopType(); lineEl.textContent = fullText; return; }
  var s = scenes[idx];
  if (!s) return;
  if (s.choices) return;
  idx = (typeof s.next === "number") ? s.next : idx + 1;
  if (idx >= scenes.length) idx = scenes.length - 1;
  render();
}

document.addEventListener('keydown', function(e) {
  if (e.key === ' ' || e.key === 'ArrowRight' || e.key === 'Enter') {
    e.preventDefault();
    if (document.getElementById('start-screen').classList.contains('hide')) advance();
    else startPlay();
  }
});
