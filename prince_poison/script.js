// PRINCE POISON — audition
// Mécanique : tap pour avancer, frappe ligne par ligne, redactions
// révélées au clic (parfois avec une variante qui change le sens).

// ── DONNÉES ────────────────────────────────────────────────────────

// Conventions :
//  - kind : "interloc" | "jeme" | "didasc" | "evidence" | "audio" | "rap" | "verse" | "jeme-flicker"
//  - text : peut contenir des marqueurs {{redact:texte|alt}} pour les zones censurées
//  - delay : délai supplémentaire avant que la cue apparaisse (ms), facultatif

var SCRIPT = [
  // — OUVERTURE : PROCÈS-VERBAL
  {
    kind: "evidence",
    label: "Procès-verbal d'audition",
    text: "Audition n° {{redact:1428}}.\nLieu : {{redact:commissariat de █████████|unité d'hospitalisation █████████}}.\nDate : {{redact:17/08}}.\nHeure de début : 23h17.\n\nInculpée : Madame B [{{redact:Béatrice}}], dite « Jeme ».\nFaits reprochés : meurtre de Madame B [{{redact:Béatrice}}], dite « Belly »,\nle {{redact:14 août}}, à ██████████.\nInculpée présente. Avocat : absent (refusé)."
  },
  { kind: "didasc", text: "La suspecte est pâle. La suspecte tremble par intermittences. La suspecte mâche le bord de son gobelet en plastique avant la première question." },

  // — OUVERTURE
  { kind: "interloc", text: "Madame B. Vous savez pourquoi vous êtes ici.\nVous voulez commencer où vous voulez.\nPrenez votre temps. Je note." },
  { kind: "verse", text: "Ça guigne, ça s'indigne parce que tu as trop de passion,\nUn trop plein à donner. Un besoin d'attention,\nEt tu le détestais, puis tu le haïssais.\nIls t'ont pourri la vie, pris cette chose que t'avais." },
  { kind: "interloc", text: "Vous parlez de qui, là ?" },
  { kind: "jeme", text: "Je parle de moi en vers.\nC'est plus simple que la prose, ça remplit l'air\nSans laisser de morceaux. Quand je parle en prose\ny a des trous — j'y mets des choses pour les remplir." },
  { kind: "interloc", text: "Quelles choses ?" },
  { kind: "jeme", text: "Tout ce qui passe." },
  { kind: "didasc", text: "Elle fait passer un trombone du dossier de la table à sa poche sans le quitter des yeux. Elle l'avalera plus tard, quand l'INTERLOCUTEUR baissera la tête sur ses notes." },
  { kind: "interloc", text: "Et il y a quoi dans le dossier que vous écrivez en vers ?" },
  { kind: "jeme", text: "Une histoire d'amour qui a mal fini." },
  { kind: "interloc", text: "Pour qui ?" },
  { kind: "jeme", text: "Pour les trois. Pour personne. {{redact:Pour Belly surtout.|Pour moi surtout.}}" },
  { kind: "interloc", text: "On va y revenir. Reprenez où vous en étiez." },
  { kind: "didasc", text: "Elle arrache une mèche de cheveux, la met en boule, l'avale sans y penser. L'INTERLOCUTEUR le note. Il ne dit rien." },

  // — PICA
  { kind: "verse", text: "Trop prolo à son goût, trop stéréotypée,\nJe ne savais pas y faire ; je suis cette mal-aimée." },
  { kind: "rap", text: "J'ai bouffé du papier, j'ai bouffé du carton,\nJe veux le récupérer, mon mec, mon grand garçon,\nJ'ai bouffé les étiquettes des bouteilles, des flacons,\nGratté le plâtre du mur juste derrière le lit,\nMâché mes ongles durs, les croûtes, les peaux mortes,\nPleuré des pelures d'oignon en criant sous la pluie,\nLa cire des bougies, la cire à épiler,\nLe savon de Marseille qui me faisait saliver.\nAprès tout cet émoi fallait bien me nettoyer…" },
  { kind: "jeme-flicker", text: "Mon cœur est juste un trou, faut bien que je le remplisse." },

  // — PIÈCE 1 : compte-rendu gastro
  {
    kind: "evidence",
    label: "Pièce n° 4 — service de gastro-entérologie",
    text: "Compte-rendu — patiente B [{{redact:Béatrice}}].\nTrois admissions pour ingestion d'objets non alimentaires.\nObjets récupérés : sept (07).\nObjets manquants : un (01) — bouton de chemise, taille 12mm."
  },
  { kind: "interloc", text: "Vous avez été admise trois fois en gastro pour des objets ingérés. Vous êtes au courant ?" },
  { kind: "jeme", text: "Bien sûr. C'est moi qui les ai mangés." },
  { kind: "interloc", text: "On les a tous récupérés. Sauf un. Un bouton de chemise.\nIl manque toujours." },
  { kind: "jeme", text: "... il est en moi, alors." },
  { kind: "interloc", text: "Probablement." },
  { kind: "didasc", text: "Silence." },

  // — VAMPIRISATION
  { kind: "verse", text: "Les voyages en calèche dans des vies antérieures\nPercutaient, tels des flèches qui transperçaient mon cœur.\nL'ayahuasca sacrée, les trips sous L.S.D,\nLes feuilles de coca, il aimait se raconter." },
  { kind: "verse", text: "Il m'a vampirisée, j'ai failli y rester.\nJ'ai perdu mon boulot, fait peur à mes amis,\nFailli me jeter du haut, j'inquiétais ma famille.\nDes serments desséchés ; romantisme décédé." },

  // — PORTRAIT BERNI (version JEME)
  { kind: "verse", text: "Il était grand et fin comme la mante religieuse.\nSix pattes pliées sous lui, prêtes à frapper, frileuses,\nDeux antennes qui sortaient des trous de ses cheveux,\nSes mains, des pinces de chitine,\nSa langue me collait aux dents comme de la résine,\nEt quand il embrassait, ça sentait la fourmi\nÉcrasée sous le sel, le sucre qui pourrit." },
  { kind: "rap", text: "Mante dévoreuse, mante qui décroche la tête,\nSauf que là c'est l'inverse, c'est lui qui m'a bouffée\nMembre par membre, par les yeux, par les sens,\nEt moi pour le digérer j'ai bouffé tout le reste —\nLe carton, le ciment, le plastique, le mastique,\nLe silence désespéré :\n\nÇa craque sous la dent comme un insecte séché." },

  // — PORTRAIT BERNI (version dossier)
  { kind: "didasc", text: "L'INTERLOCUTEUR sort une photo en couleur. Photo banale d'un homme en t-shirt de festival, casquette, joint mal roulé entre les doigts. Trente-cinq ans, dégaine de moniteur de surf en bord de Loire. Rien d'insectoïde. Rien de fin. Plutôt rond. Souriant." },
  {
    kind: "evidence",
    label: "Pièce n° 7 — photo d'identité judiciaire",
    text: "Bernardin [{{redact:Bonneau}}], 34 ans.\nDomicile déclaré : Charleville-Mézières.\nProfession déclarée : « artiste-formateur en éveil ».\nProfession réelle : revendeur de cannabis. Quantités modestes.\nDernier voyage connu : Pérou, février.\nMotif déclaré : « stage chamanique ». Motif réel : importation."
  },
  { kind: "interloc", text: "Vous le reconnaissez ?" },
  { kind: "jeme", text: "... c'est lui." },
  { kind: "didasc", text: "Jeme regarde la photo longtemps." },
  { kind: "jeme", text: "Il était grand et fin." },
  { kind: "interloc", text: "Il fait un mètre soixante-quatorze. Quatre-vingt-deux kilos.\nIl n'est pas grand. Il n'est pas fin." },
  { kind: "jeme", text: "Dans ma tête." },
  { kind: "interloc", text: "Je sais." },
  { kind: "didasc", text: "L'INTERLOCUTEUR range la photo. Jeme mâche le coin de la pochette du dossier sans le quitter des yeux." },

  // — LES DEUX FEMMES
  { kind: "verse", text: "Elle ? Elle avait un grain.\nOui, je les détestais, lui et sa grosse, puante.\nJ'aurais dû rester pieuse, écouter mes parents.\nAu lieu de ça amoureuse d'un enfant du néant," },
  { kind: "verse", text: "Pour les abeilles tueuses, c'était un beau printemps,\nIl a quitté ma vie pour se mettre avec elle.\nJ'avais trop de chagrin, elle l'avait bien compris." },
  { kind: "verse", text: "Elle fut son iboga, cris sourds, fleurs de poison,\nIl crama mes chakras et tua ma passion.\nMais cette bien triste amante, qu'il traitait d'allumeuse,\nMe mit six pieds sous terre, me rendit malheureuse." },

  // — L'ANNIVERSAIRE
  { kind: "verse", text: "Une occasion de fêter, je me prépare en fumant.\nC'est mon anniversaire, ce n'est pas très important,\nDans la nuit, je chanterai dans un petit endroit,\nRejoindrai mes amis et après on verra." },
  { kind: "verse", text: "Le téléphone sonne, c'est lui au bout du fil.\nUne race de psychopathe, c'est un romantophile." },
  { kind: "interloc", text: "Vous avez l'enregistrement de cet appel ?" },
  { kind: "jeme", text: "Non." },
  { kind: "interloc", text: "Nous oui. Vous voulez qu'on l'écoute ?" },
  { kind: "jeme", text: "... non." },
  { kind: "interloc", text: "On va l'écouter quand même." },
  {
    kind: "audio",
    label: "Pièce n° 12 — appel reçu le 14/08, 19h44",
    speaker: "BERNI",
    quote: "Ah salut bébé… Comment va ma chérie ? Écoute je te rappelle, je serai pas là ce soir, j'ai un truc dans les Ardennes, faut que je m'y rende, tu vois. Je dois me retrouver, c'est important, je me dois ça avant de te revoir. Passe une belle soirée hein. Tâche de pas trop boire. Je t'embrasse partout."
  },
  { kind: "interloc", text: "Ça correspond à ce que vous racontez ?" },
  { kind: "jeme-flicker", text: "Pas du tout. {{redact:Pas du tout.|En fait si.}}" },
  { kind: "interloc", text: "Vous voulez réécouter ?" },
  { kind: "jeme", text: "Non. Non." },
  { kind: "didasc", text: "Elle prend le bord du gobelet en plastique entre les dents, en mord un demi-cercle, l'avale." },

  // — BELLY (DANS LA TÊTE DE JEME)
  { kind: "verse", text: "Plus tard dans la soirée, se prenant pour la Miss\nDans un paquet cadeau qui de robe fait office,\nL'autre grosse qui pue se pointe à mon annif,\nElle me fait la bise et l'air devient nocif." },
  { kind: "verse", text: "Dans le fond du cabaret, elle se réfugie\nSur son cahier elle note ce que je fais et fis.\nJe finis de chanter, puis descendant de scène,\nJ'entrevis la suante et son regard obscène." },
  { kind: "verse", text: "Elle parlait dans mon dos, l'odieuse créature.\nMielleuse elle s'approcha, et sentant la friture,\nD'un ton à m'écœurer, sa bouche dégoutante\nS'ouvrit pour me parler et me dire, haletante :" },
  { kind: "jeme", text: "« Meuf c'est de la folie, nous deux on est pareilles\nÀ quelques kilos près. Si j'étais toi, ma vieille,\nEnfin c'est ce que j'en pense, je redessinerais mes traits.\nJe fais de la couture, te rhabiller, je pourrais. »" },
  { kind: "jeme", text: "« Berni m'a déjà tout dit, je te connais par cœur ;\nComme si t'étais ma fille, comme si j'étais ta sœur. »" },
  { kind: "jeme", text: "« J'ai gardé tes selfies depuis ton ancien compte,\nAvant que tu le fermes — celui où tu portes le pull jaune.\nJ'ai le même maintenant. J'ai trouvé le modèle.\nJ'ai aussi le parfum. J'ai aussi le shampoing.\nJ'ai goûté ta salive sur le rebord du verre, tout à l'heure.\nT'as laissé une trace de gloss. »" },
  { kind: "jeme", text: "« Je sais pour ton père. Je sais pour la clinique.\nJe sais le surnom que ta mère te donnait.\nDis, ton mec — tu sais, je sortais avec, enfin pas encore.\nC'est pas mon idéal mais c'est bien le seul mec avec qui\nJe pourrais être. Il aurait pas une caisse par hasard ?\nJ'ai un truc à faire. »" },
  { kind: "jeme", text: "Désolée je t'interromps, mais là, je dois vomir !" },
  { kind: "verse", text: "Sur ses pieds, je vomis. Des ex, c'était la pire.\nDe la bile et du gingembre, un truc acide qui me file des crampes." },
  { kind: "didasc", text: "Dans le vomi : du papier mâché, de la cendre, un bout d'élastique, trois cheveux mouillés." },

  // — PIÈCE : CARNET DE BELLY
  { kind: "interloc", text: "Pause." },
  { kind: "didasc", text: "Il sort un sachet plastique de pièce à conviction. À l'intérieur : un petit cahier rose à spirales, ouvert sur une page manuscrite." },
  { kind: "interloc", text: "Vous avez parlé d'un cahier qu'elle prenait au cabaret. C'est celui-ci ?" },
  { kind: "jeme", text: "... oui." },
  { kind: "interloc", text: "Lisez la page." },
  {
    kind: "evidence",
    label: "Pièce n° 18 — carnet manuscrit (rose, à spirales)",
    text: "« Jeme a chanté ce soir. Elle a une voix qui tremble.\nElle est sur scène mais elle a peur. Berni m'a dit qu'elle\nn'allait pas bien. Je voudrais devenir son amie.\nJe sais pas comment on fait. {{redact:J'ai jamais su.}} »"
  },
  { kind: "interloc", text: "C'est de quand ?" },
  { kind: "jeme", text: "Du soir où elle est venue." },
  { kind: "interloc", text: "Vous l'avez lu quand ?" },
  { kind: "jeme", text: "... après." },
  { kind: "interloc", text: "Après quoi ?" },
  { kind: "jeme", text: "Après." },
  { kind: "didasc", text: "Silence. La voix de l'INTERLOCUTEUR change légèrement — un peu plus douce, un peu plus lente. Imperceptible." },
  { kind: "interloc", text: "Béatrice, vous allez bien ?" },
  { kind: "jeme-flicker", text: "Vous m'appelez Béatrice maintenant ?" },
  { kind: "interloc", text: "Pardon. Madame B. Continuez." },
  { kind: "didasc", text: "Jeme le regarde longuement. Quelque chose vacille. Elle reprend, mais une demi-seconde plus tard. Comme un délai audio sur une connexion fragile." },

  // — RECONNAISSANCE DE BELLY
  { kind: "verse", text: "Je la reconnaissais, elle t'appelle quand tu dors\nEt puis elle te menace de se donner la mort,\nElle te fait son cinoche, puis finit à L'HP,\nElle connaît tes mots de passe avant qu'on les ait tapés." },
  { kind: "verse", text: "Elle est du genre retord, crée des jeux vidéos,\nElle avait tout coché dans ma liste parano.\nJe ramassai mes morceaux, mes phrases écorchées\nEt j'essayai, longtemps, longtemps, de respirer." },
  { kind: "jeme", text: "Comment t'as eu cette adresse ?" },
  { kind: "jeme", text: "« Je lui ai demandée hier,\nQuand il m'a appelée. On s'est pété une bière,\nJe l'ai accompagné à la gare du midi\nPuis on a déjeuné comme tous les vendredis. »" },
  { kind: "didasc", text: "Sourire — elle a une dent en moins, à la place une carte Pokémon roulée dans de la cire dentaire. Elle ne s'en cache pas." },
  { kind: "verse", text: "Comme chaque fois que je suis un peu décontenancée,\nJe réponds un truc bête, et tout à l'opposé\nDe ce que me dit ma tête. Je me remets à rigoler\nEt dis..." },
  { kind: "jeme", text: "C'est vrai, suis-je bête ! J'avais déjà oublié...\nDonne-moi ton numéro, pourquoi ne pas s'appeler ?\nOn ira boire un pot, on pourra discuter.\nC'est mon anniversaire, je suis venue accompagnée." },
  { kind: "didasc", text: "Un silence s'installe." },
  { kind: "jeme", text: "« C'est l'heure, j'ai un peu honte, je n'ai pas de cadeau pour toi.\nJe me dois de me casser, je crois que j'vais rentrer chez toi. »" },
  { kind: "jeme", text: "... chez toi ?" },
  { kind: "jeme-flicker", text: "« Chez moi. Pardon. Chez moi. »" },
  { kind: "didasc", text: "Elle se reprend trop vite. Le lapsus reste suspendu." },
  { kind: "jeme", text: "« Je vais appeler un Uber, n'oublie pas de me sonner,\nGarde ta bonne humeur. En tout cas, enchantée ! »" },
  { kind: "jeme", text: "« Ah ! oui, et tant que j'y pense et puis tant qu'on y est :\nMéfie-toi de Berni, c'est un sacré coquin.\nC'est mon meilleur ami et il fut mon copain.\nIl m'a rendue malade, même si je l'appréciais. »" },
  { kind: "jeme", text: "« Nous ne faisions plus qu'un. Maintenant que tu as souri,\nLui reste ton chagrin. Tu ne connais pas Berni.\nTu le vois comme un type bien, c'est la seule différence —\nMoi je l'aime assassin, toi tu aimes son apparence. »" },
  { kind: "didasc", text: "Elle se penche vers Jeme, lui chuchote à l'oreille, trop près, la lèvre touche le lobe." },
  { kind: "jeme-flicker", text: "« Au fait — il n'a pas de nombril.\nIl n'a pas d'ongle au petit doigt non plus.\nTu ne l'as pas vu encore. Moi si.\nQuand tu le verras, ne crie pas. Il aime pas qu'on crie. »" },
  { kind: "rap", text: "Elle a dit pas de nombril, elle a dit pas d'ongle,\nElle a dit comme si elle savait, elle a dit comme si elle l'avait vu nu,\nElle a dit comme si elle l'avait léché de la tempe au talon,\nComme si elle avait compté chaque articulation, chaque segment,\nChaque jonction où le corps se replie en accordéon —\nEt moi pendant qu'elle parlait j'ai bouffé l'allumette,\nJ'ai bouffé le bouchon de liège, j'ai bouffé l'étiquette,\nJ'ai bouffé un cheveu trouvé sur ma manche\nQui n'était pas le mien, qui n'était pas le sien,\nQui était d'un blond que je connaissais trop bien." },
  { kind: "didasc", text: "Belly monte dans la voiture qui vient juste d'arriver." },

  // — INTERRUPTION
  { kind: "interloc", text: "Vous saviez où elle habitait ?" },
  { kind: "jeme", text: "Non." },
  { kind: "interloc", text: "L'enquête a remonté l'historique de l'application Uber.\nLa course du 14 août, partie du cabaret à 23h47.\nDestination : ████████████." },
  { kind: "jeme", text: "... pourquoi vous me dites ça ?" },
  { kind: "interloc", text: "Vous êtes allée à cette adresse le lendemain matin.\nVotre carte Navigo, à 8h12, station ████████████.\nÀ pied ensuite, douze minutes." },
  { kind: "jeme-flicker", text: "Je me souviens pas." },
  { kind: "interloc", text: "Je sais." },
  { kind: "didasc", text: "Silence." },

  // — LA VISITE (chez Berni)
  { kind: "verse", text: "J'en sonne alors un autre qui sonnait occupé.\nParlant aux macchabées, certainement en transe.\nQuelques heures plus tard, des appels en absence\nEt des notes vocales, je joins l'intéressé." },
  { kind: "verse", text: "Il veut que je le rejoigne, près de chez lui si possible,\nPour qu'en face je témoigne de ce qu'il dit impossible..." },
  { kind: "didasc", text: "Elle marche, ramasse un caillou de gravier, le glisse en bouche, le suce, le recrache plus loin." },
  { kind: "verse", text: "Arrivée à la porte, je ne veux pas sonner,\nJe n'étais pas d'humeur pour les banalités.\nJe lui envoie un message, qu'il reçoit aussitôt." },
  { kind: "didasc", text: "À travers la vitre, on devine mal — est-ce qu'il a quatre bras ou deux bras pliés en double ? Une antenne accroche le néon. Il se redresse trop vite, articulé comme une pince. Ou est-ce que je regarde mal ?" },
  { kind: "verse", text: "Il me regarde sourire, les pupilles dilatées\nEt son sourire est faux..." },
  { kind: "jeme", text: "Salut… Tu t'es trouvé ?\nC'était bien les Ardennes ? Moi ce week-end, bizarre...\nPour dire la vérité…" },
  { kind: "verse", text: "« Putain, dark ton regard !\nBelly est terrifiée ! Tu es venue pour me juger ?\nTu es venue ici pour me gâcher la vie.\nComment pourrais-je te croire ? Tu pollues mon esprit !\nTu vas me rendre chèvre, je peux plus, tu veux me tuer ! »" },

  // — PIÈCE : VOICEMAIL DE LA VRAIE BELLY
  { kind: "interloc", text: "Madame B." },
  { kind: "jeme", text: "Oui." },
  { kind: "interloc", text: "Belly était terrifiée, le matin du 15 août.\nElle a appelé une amie." },
  {
    kind: "audio",
    label: "Pièce n° 23 — message vocal du 15/08, 7h02",
    speaker: "BELLY",
    quote: "Salut Sarah c'est moi. Je sais qu'il est tôt. Écoute, hier soir je suis allée à l'anniversaire de la copine de Berni. Je pense que j'ai fait une connerie. Je pense que j'aurais pas dû y aller. Elle est… elle est pas bien. Elle est vraiment pas bien. Je sais pas, elle me regardait bizarrement. Elle a vomi sur mes pieds. C'était… horrible. Elle a un truc, je sais pas — elle mange des trucs, je crois. Berni dit qu'elle va bien mais — bon, lui, tu sais… Je l'ai dit à personne mais j'ai un peu peur d'elle. Voilà. Bisou. Rappelle-moi."
  },
  { kind: "didasc", text: "Silence très long." },
  { kind: "jeme", text: "Elle avait peur de moi." },
  { kind: "interloc", text: "Oui." },
  { kind: "jeme", text: "Elle aussi." },
  { kind: "interloc", text: "Comment ça, « elle aussi » ?" },
  { kind: "jeme-flicker", text: "Tout le monde avait peur de moi. {{redact:Berni le disait.|Berni l'avait dit.}}\nBelly le sentait. Mes parents. Mon frère.\nJe le savais. Je le savais. Je le savais." },
  { kind: "didasc", text: "Silence." },
  { kind: "jeme", text: "Elle a peut-être eu raison d'avoir peur." },
  { kind: "interloc", text: "On va y revenir. Reprenez où on en était." },

  // — DISPUTE (suite)
  { kind: "verse", text: "Pitié, épargne-moi ! Quelle terrible amitié !\nCe qu'il y a entre vous, je crois le deviner !\nElle m'attendait là, je lui avais rien demandé.\nTu m'avais dit cent fois que je devais m'en méfier !" },
  { kind: "verse", text: "Tu lui as parlé de moi alors que j'ai peur des fous.\nJe ne te craignais pas, maintenant j'ai peur de vous.\nEt qu'as-tu fait là-bas, dans ton trip en Ardennes ?\nÀ part l'Hayawaska, bricolé des antennes ?" },
  { kind: "didasc", text: "Elle dit « antennes » et il porte la main à sa tempe sans réfléchir, comme on rajuste une mèche." },
  { kind: "verse", text: "Ou complètement à l'ouest, tricoté des sarouels ?\nJe ne te reconnais pas, vis-tu dans le réel ?" },
  { kind: "verse", text: "« On s'en fout, c'est fini ! Et je vais m'en aller,\nEn Amérique Latine, là est ma destinée ! »" },
  { kind: "jeme", text: "Je crois que j'hallucine, j'ai sûrement trop fumé..." },

  // — DATURA
  { kind: "interloc", text: "Vous aviez fumé." },
  { kind: "jeme", text: "Oui." },
  { kind: "interloc", text: "Vous aviez aussi pris autre chose ce week-end.\nTox screen. Datura. Concentration significative." },
  { kind: "jeme", text: "... je n'ai pas pris de datura." },
  {
    kind: "evidence",
    label: "Pièce n° 31 — analyse toxicologique",
    text: "Sachet de pétales séchés retrouvé dans les affaires de B. [{{redact:Bonneau}}] laissées au domicile de la suspecte.\nTisane du frigo : dépôt positif aux alcaloïdes tropaniques (datura).\nIngestion estimée : 96h.\nAdmission urgences psychiatriques le 17/08."
  },
  { kind: "interloc", text: "Vous l'avez bue pendant quatre jours sans le savoir.\nVous avez été admise quatre-vingt-seize heures aux urgences psychiatriques le 17 août. Vous ne vous en souvenez pas." },
  { kind: "jeme", text: "... c'était pour mon éveil." },
  { kind: "interloc", text: "Pardon ?" },
  { kind: "jeme-flicker", text: "Il m'a dit que c'était pour mon éveil.\nIl m'a dit que la datura, à très petite dose, c'était bon.\nQue ça calmerait mes névroses.\nIl me l'avait proposé.\nIl l'a peut-être proposé en le mettant.\nIl l'a peut-être pas proposé.\nJe sais plus." },
  { kind: "interloc", text: "Vous avez décompensé sous datura, Madame B.\nCe n'était pas un éveil. C'était une intoxication.\nIl vous a empoisonnée pendant quatre jours." },
  { kind: "didasc", text: "Silence très long. Jeme pleure, sans bruit. Elle prend un trombone, le met en bouche, l'avale lentement." },
  { kind: "jeme", text: "... il m'a dit que c'était pour mon éveil." },
  { kind: "interloc", text: "Je sais." },
  { kind: "didasc", text: "Silence." },
  { kind: "interloc", text: "Continuez quand vous pouvez." },

  // — DÉCOMPENSATION
  { kind: "verse", text: "À partir de ce moment, tout s'est mis à bouger,\nTout, mon discernement, ma façon de penser.\nC'était la troisième fois qu'il me faisait le coup —\nLa France puis l'Afrique et maintenant le Pérou !" },
  { kind: "rap", text: "Cinq jours sans manger un truc qui se mange,\nCinq jours à mâcher du carton, du textile, du linge,\nUn coin de drap, un bouton de chemise, une étiquette de marque,\nLe bout de plastique d'un câble, le bout de mine d'un crayon,\nJ'ai sucé une pile au citron pour voir le goût,\nJ'ai recraché tout de suite mais le goût est resté,\nMétallique, acide, comme du sang mais pas le mien,\nComme du sang d'insecte, vert peut-être, ou jaune,\nJe sais pas la couleur du sang d'insecte mais je le connais maintenant,\nIl est en moi, il a coulé en moi pendant deux ans,\nEt il continue à couler même quand l'insecte est parti\nParce qu'il a pondu quelque chose, quelque chose qui mâche,\nQuelque chose qui mâche pareil que moi je mâche,\nÀ l'intérieur, en bas, en dessous du nombril\nQue lui n'a pas, que lui n'a jamais eu —\nBelly avait raison sur ce point au moins." },
  { kind: "interloc", text: "Berni a un nombril, Madame B.\nJ'ai sa carte d'identité ici. Et son livret de famille." },
  { kind: "jeme", text: "... d'accord." },
  { kind: "interloc", text: "Belly aussi avait un nombril." },
  { kind: "jeme", text: "... d'accord." },
  { kind: "didasc", text: "Silence." },
  { kind: "interloc", text: "Reprenez." },

  // — CONNECTICUT
  { kind: "verse", text: "J'ai refait des connexions, accepté le rejet...\nMais j'ai recommencé à écrire des projets.\nTrop de questions en tête, je les ai bien stalkés !" },
  { kind: "verse", text: "Je les ai localisés, lui et sa Belly but,\nIls étaient tous les deux dans le Connecticut." },
  { kind: "interloc", text: "Belly n'a jamais été dans le Connecticut." },
  { kind: "jeme-flicker", text: "Je l'ai vue." },
  { kind: "interloc", text: "Vous avez vu une story Instagram d'une femme blonde sur la plage de Madison.\nCe n'était pas Belly. On a vérifié." },
  { kind: "jeme", text: "... d'accord." },
  { kind: "interloc", text: "Berni y était. Pas elle." },
  { kind: "jeme", text: "... d'accord." },
  { kind: "didasc", text: "Silence." },
  { kind: "verse", text: "J'ai fini par l'appeler, lui dire, tu es pathétique !\nTu m'entends ? Il était sous L.S.D tout le temps,\nPartait dans ses délires philosophiques flippants,\nAvait trouvé mes failles, des remèdes chamaniques..." },
  { kind: "verse", text: "Mais je n'étais pas prête. Il m'a écrit une brique,\nUn pamphlet misérable qu'il pensait magnifique —\nDit que j'étais sa déesse, son étoile du chaos.\nMettant à tout jamais aux chiottes mes idéaux." },
  { kind: "verse", text: "J'en ai perdu les mots, pendant tout un moment.\nMaintenant je sais que c'est faux, je croyais au prince charmant." },

  // — LA NUIT
  { kind: "interloc", text: "On va parler du 14 août au soir.\nLa nuit où vous êtes allée chez Belly." },
  { kind: "jeme", text: "... je me souviens pas." },
  { kind: "interloc", text: "Je sais." },
  { kind: "jeme", text: "Pourquoi vous me posez les questions alors ?" },
  { kind: "interloc", text: "Parce qu'il faut que vous le racontiez.\nC'est comme ça que vous pourrez avancer." },
  { kind: "didasc", text: "Quelque chose dans le mot « avancer ». L'INTERLOCUTEUR a un instant le ton d'un soignant. Il s'en aperçoit, se reprend. Pas tout à fait." },
  { kind: "jeme-flicker", text: "Avancer où ?" },
  { kind: "interloc", text: "Au procès. À votre situation. À vous.\nChoisissez le mot que vous voulez." },
  { kind: "jeme", text: "Je suis où, là ?" },
  { kind: "interloc", text: "Vous êtes ici." },
  { kind: "jeme-flicker", text: "C'est où, ici ?" },
  { kind: "interloc", text: "Vous êtes en garde à vue, Madame B.\nOn en a discuté tout à l'heure." },
  { kind: "jeme", text: "{{redact:J'ai un bracelet.|J'ai un bracelet.}}" },
  { kind: "interloc", text: "Quel bracelet ?" },
  { kind: "jeme", text: "Au poignet droit. Là." },
  { kind: "didasc", text: "Elle relève sa manche. Il y a un bracelet, ou il n'y en a pas. L'INTERLOCUTEUR ne réagit pas." },
  { kind: "interloc", text: "On reprend." },

  // — ÉPILOGUE
  { kind: "interloc", text: "Berni, où est-il en ce moment ?" },
  { kind: "jeme", text: "... je sais pas." },
  { kind: "interloc", text: "Au Pérou. Cusco. Il est arrivé le 18 août.\nIl ne sait pas que Belly est morte.\nPersonne ne lui a dit.\nIl ne reviendra pas en France avant six mois." },
  { kind: "jeme", text: "Il sait pas ?" },
  { kind: "interloc", text: "Il ne sait pas." },
  { kind: "jeme-flicker", text: "Personne ne lui a dit ?" },
  { kind: "interloc", text: "Personne." },
  { kind: "didasc", text: "Jeme reste silencieuse longtemps." },
  { kind: "jeme", text: "C'est lui qui m'a fait ça." },
  { kind: "interloc", text: "Ça quoi ?" },
  { kind: "jeme", text: "{{redact:La datura. Belly. Tout. Tout ça.|La datura. Belly. Tout.}}\nC'est lui." },
  { kind: "interloc", text: "Vous vouliez que ce soit lui." },
  { kind: "jeme", text: "... oui." },
  { kind: "interloc", text: "C'est aussi vous." },
  { kind: "jeme", text: "... oui." },
  { kind: "interloc", text: "On est d'accord, alors." },
  { kind: "didasc", text: "Silence." },
  { kind: "interloc", text: "Madame B, on va s'arrêter là pour ce soir.\nJe vais demander qu'on vous raccompagne." },
  { kind: "didasc", text: "Il ferme le dossier. La couverture est cartonnée, beige. Sur la tranche : un autocollant trop loin pour qu'on lise. Sur l'étiquette : « Madame B [██████] ». Le reste, illisible. On ne saura pas lequel des deux dossiers c'est. Ni lequel des deux services." },
  { kind: "didasc", text: "On entend une porte s'ouvrir hors-champ." },
  { kind: "interloc", text: "Béatrice." },
  { kind: "didasc", text: "Jeme relève la tête." },
  { kind: "interloc", text: "Pardon. Madame B.\nÀ demain." },
  { kind: "didasc", text: "Elle se lève. Elle marche lentement vers la porte. Elle a un trombone dans la main, qu'elle passe en bouche sans qu'on la voie. Elle l'avale sur le seuil. La porte se referme derrière elle." },
  { kind: "didasc", text: "L'INTERLOCUTEUR reste seul. Il regarde le dossier. Il prend une feuille. Il écrit deux mots qu'on ne voit pas. Il souligne. Il ferme." },
  { kind: "didasc", text: "NOIR." }
];

// ── MOTEUR ────────────────────────────────────────────────────────

var transcript = document.getElementById("transcript");
var footer     = document.getElementById("footer");
var hint       = document.getElementById("hint");
var counter    = document.getElementById("counter");

var index    = 0;
var typing   = false;
var ended    = false;

function escapeHTML(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// transforme le texte avec marqueurs {{redact:txt|alt}} en HTML avec <span class="redact">
function renderText(txt) {
  var out = "";
  var rx = /\{\{redact:([^|}]*)(?:\|([^}]*))?\}\}/g;
  var last = 0, m;
  while ((m = rx.exec(txt)) !== null) {
    out += escapeHTML(txt.slice(last, m.index));
    var primary = escapeHTML(m[1] || "");
    var alt = m[2] != null ? escapeHTML(m[2]) : "";
    var hasAlt = alt && alt !== primary;
    var width = Math.max(primary.length, alt.length || 0);
    var bar = "█".repeat(Math.min(Math.max(width, 4), 24));
    out += '<span class="redact" data-mask="' + bar + '" data-primary="' + primary + '"' +
           (hasAlt ? ' data-alt="' + alt + '"' : '') +
           '>' + bar + '</span>';
    last = rx.lastIndex;
  }
  out += escapeHTML(txt.slice(last));
  // remplacer \n par <br>
  return out.replace(/\n/g, "<br>");
}

function speakerLabelFor(kind) {
  if (kind === "interloc") return "L'interlocuteur";
  if (kind === "rap")      return "Jeme — flow";
  if (kind === "verse")    return "Jeme — vers";
  if (kind === "audio")    return null; // affiché autrement
  if (kind === "evidence") return null;
  if (kind === "didasc")   return null;
  return "Jeme";
}

function buildCue(cue) {
  var el = document.createElement("article");
  var classes = ["cue"];

  if (cue.kind === "interloc") classes.push("interloc");
  else if (cue.kind === "didasc") classes.push("didasc");
  else if (cue.kind === "evidence") classes.push("evidence");
  else if (cue.kind === "audio") classes.push("evidence", "audio");
  else if (cue.kind === "rap") classes.push("jeme", "rap");
  else if (cue.kind === "verse") classes.push("jeme", "verse");
  else if (cue.kind === "jeme-flicker") classes.push("jeme", "flicker");
  else classes.push("jeme");

  el.className = classes.join(" ");

  var label = speakerLabelFor(cue.kind);
  if (label) {
    var sp = document.createElement("p");
    sp.className = "cue-speaker";
    sp.textContent = label;
    el.appendChild(sp);
  }

  // contenu : selon le type
  var body = document.createElement("div");
  body.className = "cue-text typing";

  if (cue.kind === "evidence") {
    body.innerHTML =
      '<span class="ev-label">' + escapeHTML(cue.label || "Pièce à conviction") + '</span>' +
      '<span class="ev-body"></span>';
  } else if (cue.kind === "audio") {
    body.innerHTML =
      '<span class="ev-label">' + escapeHTML(cue.label || "Audio — pièce à conviction") + '</span>' +
      '<div class="audio-bar"><div class="audio-bar-track"></div></div>' +
      '<p class="audio-quote"><span class="speaker">' +
        escapeHTML(cue.speaker || "") + ' :</span> <span class="audio-body"></span></p>';
  } else {
    body.innerHTML = '<span class="cue-body"></span>';
  }

  el.appendChild(body);
  return el;
}

// frappe lettre par lettre dans la cible (innerHTML par segments)
function typeInto(target, html, speed, done) {
  var clean = html;
  // on type sur le texte brut, mais on doit injecter du HTML déjà construit ;
  // pour rester simple : on coupe par caractères du texte mais on respecte les
  // balises (on accumule le HTML caractère par caractère, en sautant les balises).
  var i = 0;
  var current = "";
  var inTag = false;
  var carrier = target;
  function step() {
    if (i >= clean.length) {
      done && done();
      return;
    }
    var ch = clean.charAt(i);
    if (ch === "<") inTag = true;
    current += ch;
    if (ch === ">") inTag = false;
    carrier.innerHTML = current;
    i++;
    if (inTag) { step(); return; }
    // ralentit après ponctuation
    var s = speed;
    if (",.;:!?".indexOf(ch) !== -1) s = speed + 80;
    if (ch === "\n" || ch === "—") s = speed + 30;
    setTimeout(step, s);
  }
  step();
}

function setGlitchAttr(cueEl, plainText) {
  // pour cues jeme : ajoute data-text pour l'after de glitch
  var t = cueEl.querySelector(".cue-text");
  if (!t) return;
  t.setAttribute("data-text", plainText);
}

function next() {
  if (typing || ended) return;
  if (index >= SCRIPT.length) {
    ended = true;
    footer.classList.add("done");
    counter.textContent = "FIN";
    return;
  }
  var cue = SCRIPT[index];
  index++;

  var el = buildCue(cue);
  transcript.appendChild(el);

  counter.textContent = "L" + index;
  hint.textContent = "cliquer pour continuer";

  // scroll vers la nouvelle cue
  requestAnimationFrame(function () {
    el.scrollIntoView({ behavior: "smooth", block: "end" });
  });

  typing = true;

  if (cue.kind === "evidence") {
    var target = el.querySelector(".ev-body");
    var html = renderText(cue.text || "");
    typeInto(target, html, 14, function () {
      target.parentElement.classList.remove("typing");
      typing = false;
    });
  } else if (cue.kind === "audio") {
    var target = el.querySelector(".audio-body");
    var html = renderText(cue.quote || "");
    typeInto(target, html, 22, function () {
      target.parentElement.parentElement.classList.remove("typing");
      typing = false;
    });
  } else {
    var target = el.querySelector(".cue-body");
    var html = renderText(cue.text || "");
    var speed = (cue.kind === "rap") ? 18 :
                (cue.kind === "verse" || cue.kind === "jeme-flicker") ? 28 :
                (cue.kind === "didasc") ? 16 :
                (cue.kind === "interloc") ? 22 : 24;
    typeInto(target, html, speed, function () {
      target.parentElement.classList.remove("typing");
      typing = false;
      // attribut text pour glitch ::after
      if (cue.kind === "jeme" || cue.kind === "verse" || cue.kind === "jeme-flicker") {
        setGlitchAttr(el, target.textContent);
      }
    });
  }
}

// ── INTERACTIONS ─────────────────────────────────────────────────

document.body.addEventListener("click", function (e) {
  // si on clique sur un redact, on ne fait pas avancer
  // (mais le clic redact sera intercepté avant — voir capture phase ci-dessous)
  next();
});

// révélation des zones censurées (capture pour intercepter avant le tap-zone)
document.addEventListener("click", function (e) {
  var t = e.target;
  if (t && t.classList && t.classList.contains("redact")) {
    e.stopPropagation();
    // toggle révélation
    if (t.classList.contains("revealed")) {
      // si on a un alt, on bascule sur l'alt une fois, puis on cache
      if (t.dataset.alt && !t.classList.contains("alt")) {
        t.classList.add("alt");
        t.textContent = t.dataset.alt;
      } else {
        t.classList.remove("revealed", "alt");
        t.textContent = t.dataset.mask;
      }
    } else {
      t.classList.add("revealed");
      t.textContent = t.dataset.primary;
    }
  }
}, true);

// première cue automatique au premier tap (UX mobile)
document.addEventListener("DOMContentLoaded", function () {
  // place le badge de redaction du header
  var headerRed = document.querySelector(".pp-meta-sub .redact");
  if (headerRed) {
    headerRed.dataset.mask = "███████";
    headerRed.dataset.primary = "1428";
    headerRed.textContent = "███████";
  }
  // démarre
  next();
});

// support clavier — espace ou flèche droite
document.addEventListener("keydown", function (e) {
  if (e.code === "Space" || e.code === "ArrowRight" || e.code === "Enter") {
    e.preventDefault();
    next();
  }
});
