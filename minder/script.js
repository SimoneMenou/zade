/* ===================================
   MINDER SURPRISE — script
   DA Rock'n Love, scroll infini,
   profils révélés mot-à-mot.
   =================================== */

/* ---------- DATA : profils ---------- */

var PROFILES = {
  shauna: {
    name: "adélaïde_dernier_train_35", intent: "amour", gender: "F", tag: "alignée trente-cinq ans",
    text: "Reconnaissante envers la femme que je suis,\nTrente-cinq, alignée, je récolte mes fruits.\n\nMon thérapeute me dit : tu es enfin prête,\nLe train passe une fois. Toi, monte ou je m'arrête."
  },
  kelly: {
    name: "léopoldine_villequier_1843", intent: "amour", gender: "F", tag: "future Madame, future",
    text: "Je manifeste la robe, je manifeste l'autel,\nOn se mariera là-bas, près d'un soleil cruel.\n\nMaman m'a dit l'an passé : ne tombe pas trop bas,\nJe tomberai d'amour. Ça compte aussi, je crois."
  },
  maeva: {
    name: "sardine_no_kokoro_22", intent: "amour", gender: "F", tag: "Sardine et moi seules",
    text: "Fille de la campagne, je rayonne en ville,\nChampagne et sardines, je trie ce qui scintille.\n\nSardine est ma chatte, mon âme jumelle aimée,\nReste à ses côtés ; moi je vais me coucher."
  },
  lorenzo: {
    name: "hippolyte_la_trompe", intent: "amour", gender: "H", tag: "musicien sans public",
    text: "Trompettiste reconnu, le grand musicien,\nMon coach me l'a soufflé : tu es ton propre rien.\n\nJ'ai coupé les jaloux, j'ai purgé les confrères,\nJe joue seul ce soir. C'est mon dernier refrain."
  },
  tressia: {
    name: "cunégonde_sans_caution", intent: "amour", gender: "F", tag: "Virton, prison de soi",
    text: "Je m'appelle Tessa, je t'écris depuis Virton,\nJ'ai purgé tous les liens, c'est ma rédemption.\n\nMon coach me l'a appris : on se libère seule,\nMais une caution douce, c'est ce qui me console."
  },
  benjamin: {
    name: "hyacinthe_du_boudoir_69", intent: "amour", gender: "H", tag: "rose à crédit",
    text: "Pour qu'à toi je m'aligne, il faut deux conditions :\nSentir la rose forte et la fidélité du nom.\n\nJe rends grâce à ma langue, je remercie mes mains,\nSi tu manques ce soir, c'est moi qui dors demain."
  },
  dylan: {
    name: "anatole_mardi_seul_77", intent: "amour", gender: "H", tag: "couple libre, lit vide",
    text: "En couple ouvert depuis dix, ma femme est lointaine,\nOn se voit le samedi, le mardi c'est ma peine.\n\nMon thérapeute le dit : on s'aime en plusieurs cœurs,\nReste avec moi ce soir. Le lit est en demeure."
  },
  giuseppe: {
    name: "aimé_du_drapeau_06", intent: "amour", gender: "H", tag: "patriote aligné",
    text: "Je ne suis pas raciste, mon meilleur ami l'atteste,\nJ'observe la France, je rayonne, je proteste.\n\nMon drapeau en story, ma fierté de famille,\nToi tu me liras tard, quand la rue s'éparpille."
  },
  nikola: {
    name: "shouganai_alpha_99", intent: "amour", gender: "H", tag: "mindset, trois exits",
    text: "Mindset alpha vérifié, trois exits, un mentor,\nJ'ai purgé les pauvres, c'est la loi du cœur.\n\nCinq mille pour démarrer, et tu doubles, je le jure,\nSi tu refuses ce soir, c'est sur toi que je clôture."
  },
  steven: {
    name: "anastase_THE_BEAST_67", intent: "amour", gender: "H", tag: "ambition mesurable",
    text: "Un mètre soixante-sept, mais l'ambition au ciel,\nTesla d'occasion grise, plaque THE BEAST, c'est réel.\n\nJ'ai coupé les femmes hautes, mon coach le confirme,\nSi tu fais plus que moi, ferme-moi, je m'endorme."
  },
  jazz: {
    name: "sidonie_lumineuse_75008", intent: "amour", gender: "F", tag: "rayonne, vibre, coupe",
    text: "J'ai coupé les toxiques, j'ai purgé l'entourage,\nBloqué huit personnes ce mois, sans état d'âme, sans orage.\n\nMon thérapeute le dit : tu rayonnes, tu vibres,\nSi tu pleures en story, je te skip, je suis libre.\n\nReste à dormir ce soir. Demain je ne sais pas."
  },
  kylian: {
    name: "konna_yoru_passport_111", intent: "amour", gender: "H", tag: "nomade aligné",
    text: "Bali, Tulum, Lisbonne, je m'aligne où je veux,\nQuatre heures de boulot, le reste pour les cieux.\n\nMon coach me l'a soufflé : on se voit pour partir,\nSi tu prends le métro, c'est moi qui vais dormir."
  },
  thibault: {
    name: "octave_42_playmo", intent: "amour", gender: "H", tag: "Playmobil, maman, dimanche",
    text: "Quarante-deux ans accomplis, Playmobil, conservateur,\nTrois pièces uniques en stock, ma fierté, mon honneur.\n\nMaman vient le vendredi, c'est notre rendez-vous,\nToi tu viendras peut-être. Ou plus jamais. C'est tout."
  },
  greg: {
    name: "adrien_77_libre", intent: "amour", gender: "H", tag: "libre, mais vide",
    text: "En couple ouvert depuis dix, ma femme à peine sait,\nMardi je suis dispo, samedi je m'efface.\n\nMon coach me dit : ouvre, multiplie ton amour,\nToi tu m'écriras tard. Sinon c'est le grand jour."
  },
  nabilla: {
    name: "roselyne_11h11", intent: "amour", gender: "F", tag: "spirituelle, abondante",
    text: "J'ai vu des choses, ma sœur, t'imagines même pas,\nJ'guéris au cacao, je danse à la pleine lune en bas.\n\nSi tu gagnes moins que moi, l'énergie ne circule pas,\nMes accords sont écrits, je t'attends en bas."
  },
  anthony: {
    name: "anthelme_36_stats", intent: "amour", gender: "H", tag: "lucide, statistique",
    text: "Anthelme, trente-six ans, je parle cash, je suis franc,\nPas raciste, j'observe, je compte, j'aligne mes rangs.\n\nMon coach me l'a redit : les chiffres ne mentent pas,\nToi tu m'écris jamais. C'est noté. Dernier pas."
  },
  jordan: {
    name: "aubin_34_velo", intent: "amour", gender: "H", tag: "ordinaire, aligné",
    text: "Trente-quatre ans, un poste, un vélo le dimanche,\nDeux femmes m'ont aimé puis pris la revanche.\n\nMon thérapeute me dit : tu fais ce que tu peux,\nJe suis là parce que seul. Demain, je verrai mieux."
  },
  melanie: {
    name: "cosima_38_seule", intent: "amour", gender: "F", tag: "deux enfants, peu de temps",
    text: "Trente-huit ans, deux enfants, un boulot qui m'assomme,\nMon ex est parti l'an passé. Je suis fière de la femme.\n\nJe remercie la vie, je remercie le silence,\nToi tu liras peut-être. Ou pas. C'est sans importance."
  },
  nico: {
    name: "mononoaware_41", intent: "amour", gender: "H", tag: "résigné, aligné",
    text: "Quarante et un, divorcé, un chat, une cave pleine,\nUn fils que je vois peu, un métier qui me tienne.\n\nJ'ai cru trois fois en l'amour, j'ai eu trois fois raison,\nJe remercie la cave. Bonne nuit, bonne saison."
  },
  leana: {
    name: "léonore_29_février", intent: "amour", gender: "F", tag: "deuil, alignée, douce",
    text: "Léonore, vingt-neuf ans, un studio, un emploi,\nMon père est mort en février, j'ai gardé son foulard.\n\nJe remercie le deuil, il m'apprend la lenteur,\nToi qui lis ce soir-là, tu auras la primeur."
  },
  kim: {
    name: "sayonara_kim_99", intent: "amour", gender: "F", tag: "copine collège, divorcée",
    text: "Kim, trente-cinq ans, on s'est connues au collège,\nMatch par hasard, tu étais la silencieuse, je le sais.\n\nJ'ai pris cher, divorcé, aujourd'hui je suis libre,\nOn boit un verre ce soir. Sinon je vais m'endormir."
  },
  milla: {
    name: "marguerite_l_ex_32", intent: "amour", gender: "F", tag: "ex de l'ex, mémoire",
    text: "Milla, trente-deux ans, on se connaît pas mais je t'ai vue,\nChez Pablo, tu te souviens ? C'est lui qui t'avait perdue.\n\nJe l'ai eu après toi, j'ai purgé l'épisode,\nAujourd'hui je le hais. Et toi, tu me secondes ?"
  },
  aurore: {
    name: "adélie_secondaire_41", intent: "amour", gender: "F", tag: "polyamour à planning",
    text: "Aurore, quarante et un, polyamoureuse de cœur,\nJe cherche une seconde douce, pas en primeur.\n\nJ'ai déjà deux partenaires, on fera le planning,\nToi tu seras dimanche. Lundi, c'est la fin."
  },
  sarahlopez: {
    name: "lopez_dernier_essai_43", intent: "amour", gender: "F", tag: "famille à refaire",
    text: "Sarah-Lopez, quarante-trois, deux garçons, un salaire,\nMon ex a coupé le lien, j'aligne mes affaires.\n\nJe cherche un parent deux, stable, doux, présent,\nToi tu viendras peut-être. Ou jamais. Bon vent."
  },
  enzo: {
    name: "sabishii_amis_29", intent: "amitie", gender: "H", tag: "amis hommes, soirées",
    text: "Enzo, vingt-neuf ans, je cherche des amis mecs,\nLes filles c'est pas mon truc, j'ai coupé tous les checks.\n\nMon thérapeute m'a dit : trouve ta meute, ta tribu,\nToi tu m'écris pas. Donc je dors. C'est ainsi vécu."
  },
  vanessa: {
    name: "anastasie_la_coach_36", intent: "amitie", gender: "F", tag: "coach alignement",
    text: "Vanessa, trente-six, je cherche des amies vraies,\nDes femmes qui s'élèvent, qui ont soif de renaître.\n\nJe suis coach certifiée, en alignement profond,\nToi tu m'écris, tu paies, et puis je te réponds."
  },
  bilel: {
    name: "samishii_dimanche_32", intent: "amitie", gender: "H", tag: "timide, fragile",
    text: "Bilel, trente-deux ans, j'ai débarqué dans la ville,\nJe connais personne, je rayonne en pleine fragile.\n\nMon coach me l'a soufflé : ose, dis bonjour, sois doux,\nToi tu liras peut-être. Mes mains tremblent un peu."
  },
  kaj: {
    name: "trio_no_yume_91", intent: "amitie", gender: "F", tag: "trio, jeu de rôle",
    text: "On est trois, du lycée, on s'adore et s'aligne,\nOn cherche une quatrième pour la table qui décline.\n\nKendra fait la MJ, Ayem les snacks, Jess gère,\nToi tu viens dimanche. Ou jamais. Quelle affaire."
  },
  bryan: {
    name: "aristide_5h_perfs_27", intent: "amitie", gender: "H", tag: "marathon, lever 5h",
    text: "Bryan, vingt-sept, je cherche des potes pour courir,\nDes marathoniens motivés, pas là pour souffrir.\n\nCinq heures du matin, trois fois la semaine, c'est l'or,\nToi tu suivras le rythme. Ou je cours seul encore."
  },
  losengier: {
    name: "—", intent: "deux", gender: null, tag: "",
    losengier: true,
    text: "Je sais ce que tu vis, je lis dans tes silences,\nJe suis pas comme les autres — oui, je sais, on le dit d'avance.\nLa différence c'est que moi, je vois vraiment.\nViens, on parle ce soir. Pas d'appli, pas d'écran.\nJe connais un bar tranquille, tout près, tout simple.\nTu peux partir quand tu veux."
  }
};

/* ---------- ROUTES ---------- */

var ROUTES = {
  "amour-H":    ["lorenzo","benjamin","dylan","giuseppe","nikola","steven","kylian","thibault","greg","anthony","jordan","nico","jazz"],
  "amour-F":    ["shauna","kelly","maeva","tressia","jazz","nabilla","melanie","leana","kim","milla","aurore","sarahlopez","jordan"],
  "amour-tous": ["shauna","benjamin","nabilla","kelly","jazz","dylan","giuseppe","anthony","nikola","greg","melanie","jordan","milla","aurore","steven","sarahlopez","thibault","nico","leana","kim","tressia","lorenzo","maeva"],
  "amitie-H":   ["enzo","bilel","bryan","jordan","nico","jazz","benjamin","dylan","kim","jordan"],
  "amitie-F":   ["vanessa","kaj","jazz","nabilla","kim","melanie","aurore","leana","milla","jazz"],
  "amitie-tous":["enzo","vanessa","bilel","kaj","bryan","jazz","nabilla","kim","aurore","jordan","melanie","leana"],
  "deux-tous":  ["shauna","benjamin","nabilla","kelly","jazz","dylan","giuseppe","anthony","nikola","greg","kylian","melanie","losengier","jordan","milla","aurore","steven","sarahlopez","thibault","nico","leana","kim","tressia","lorenzo","maeva","enzo","vanessa","bilel","kaj","bryan"]
};

/* Commentaires du narrateur quand un profil est "hors cible" */
var NARRATOR_OFFTARGET = [
  "— l'algo a ses raisons.",
  "— la base de données est ce qu'elle est.",
  "— il y a pas assez de gens ici pour qu'on te laisse filtrer.",
  "— on te montre ce qu'on a, désolé."
];

/* ---------- STATE ---------- */

var state = {
  intent: null,
  gender: null,
  routeKey: null,
  queue: [],
  index: 0,
  loop: 0,
  totalRendered: 0,
  matched: null,
  offtargetCount: 0,
  paused: false
};

/* ---------- CORRUPTION DICO ----------
   À chaque boucle, intensité croissante.
   Le feed pourrit doucement, les vivants deviennent posthumes,
   le futur bascule au passé, la gratitude au pardon. */

var CORRUPTIONS = [
  ["Reconnaissante", "Pardonnée"],
  ["reconnaissante", "pardonnée"],
  ["Merci", "Pardon"],
  ["merci", "pardon"],
  ["je remercie", "je pardonne"],
  ["thérapeute", "fantôme"],
  ["Mon thérapeute", "Mon fantôme"],
  ["coach", "ombre"],
  ["Mon coach", "Mon ombre"],
  ["aligné", "endormi"],
  ["alignée", "endormie"],
  ["aligne", "endors"],
  ["alignement", "endormissement"],
  ["rayonne", "s'éteint"],
  ["rayonnes", "t'éteins"],
  ["rayonner", "s'éteindre"],
  ["fière", "lasse"],
  ["fier", "las"],
  ["libre", "vide"],
  ["libres", "vides"],
  ["prête", "partie"],
  ["prêt", "parti"],
  ["j'ai coupé", "j'ai laissé"],
  ["j'ai purgé", "j'ai laissé"],
  ["bloqué", "oublié"],
  ["purgé", "laissé"],
  ["coupé", "laissé"],
  ["demain", "jamais"],
  ["ce soir", "trop tard"],
  ["m'endormir", "m'en aller"],
  ["je suis", "j'étais"],
  ["Je suis", "J'étais"],
  ["j'attends", "j'ai attendu"],
  ["je verrai", "j'aurais vu"],
  ["la vie", "la nuit"],
  ["amour", "appel"],
  ["le lit", "la tombe"],
  ["dimanche", "nulle part"],
  ["vendredi", "nulle part"],
  ["mardi", "trop tard"],
  ["samedi", "trop tard"],
  ["foulard", "silence"],
  ["studio", "chambre vide"],
  ["chatte", "ombre"],
  ["chat", "vide"]
];

function corruptText(text, intensity) {
  if (intensity <= 0) return text;
  var out = text;
  CORRUPTIONS.forEach(function (pair) {
    var from = pair[0];
    var to = pair[1];
    var escaped = from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    var re = new RegExp(escaped, "g");
    out = out.replace(re, function (m) {
      return Math.random() < intensity ? to : m;
    });
  });
  return out;
}

/* ---------- INTRO ---------- */

var startBtn = document.getElementById("start-btn");

startBtn.addEventListener("click", function () {
  state.queue = ROUTES["deux-tous"].slice();
  state.routeKey = "deux-tous";
  state.index = 0;
  state.loop = 0;
  state.totalRendered = 0;
  document.getElementById("intro").hidden = true;
  var feed = document.getElementById("feed");
  feed.hidden = false;
  feed.innerHTML = "";
  loadNext(1);
  window.scrollTo(0, 0);
});

/* ---------- ROUTE BUILDING ---------- */

function buildRoute() {
  var key;
  if (state.gender === "tous" || state.intent === "deux") {
    if (state.intent === "deux") key = "deux-tous";
    else if (state.intent === "amour") key = "amour-tous";
    else key = "amitie-tous";
  } else {
    key = state.intent + "-" + state.gender;
  }
  state.routeKey = key;
  state.queue = ROUTES[key].slice();
}

/* ---------- FEED ---------- */

var feedEl = document.getElementById("feed");

function loadNext(count) {
  for (var i = 0; i < count; i++) {
    if (state.index >= state.queue.length) {
      /* première fin de boucle : interruption avec popup */
      if (state.loop === 0) {
        showLoopPopup();
        return;
      }
      renderLoopNarration();
      state.loop++;
      state.index = 0;
    }
    renderCard(state.queue[state.index], state.totalRendered);
    state.index++;
    state.totalRendered++;
  }
  refreshReveal();
}

function renderLoopNarration() {
  var msgs = [
    "— la base est vide. elle tourne en boucle maintenant.",
    "— les mêmes reviennent. quelque chose s'est déplacé.",
    "— le serveur réécrit. les mots ne sont plus tout à fait les mêmes.",
    "— rien de nouveau. seulement plus tard.",
    "— "
  ];
  var idx = Math.min(state.loop, msgs.length - 1);
  var el = document.createElement("p");
  el.className = "m-narration visible";
  el.textContent = msgs[idx];
  feedEl.appendChild(el);
}

function isOffTarget(p) {
  if (p.losengier) return false;
  if (state.intent === "deux") return false;
  if (state.intent !== p.intent && state.intent !== "deux") return true;
  if (state.gender !== "tous" && p.gender && state.gender !== p.gender) return true;
  return false;
}

function renderCard(key, idx) {
  var p = PROFILES[key];
  if (!p) return;
  var card = document.createElement("article");
  card.className = "m-card";
  if (p.losengier) card.classList.add("m-card--losengier");

  /* en souvenir de — sauf Losengier (seul vivant) */
  if (!p.losengier) {
    var memorial = document.createElement("p");
    memorial.className = "m-card-memorial";
    memorial.textContent = "En souvenir de";
    card.appendChild(memorial);
  }

  /* photo losengier */
  if (p.losengier) {
    var photo = document.createElement("div");
    photo.className = "m-card-photo";
    card.appendChild(photo);
  }

  /* nom */
  var name = document.createElement("h2");
  name.className = "m-card-name";
  name.textContent = p.name;
  card.appendChild(name);

  /* timestamp Facebook-style */
  var ts = document.createElement("p");
  ts.className = "m-card-timestamp";
  ts.textContent = p.losengier ? "Publié il y a 2 minutes" : "Publié le " + fmtDeathDate(randomDeathDate());
  card.appendChild(ts);

  /* texte mot-à-mot (corruption progressive selon la boucle ; Losengier intact) */
  var text = document.createElement("div");
  text.className = "m-card-text";
  var displayText = p.losengier ? p.text : corruptText(p.text, Math.min(state.loop * 0.18, 0.75));
  var lines = displayText.split("\n");
  lines.forEach(function (line) {
    var ln = document.createElement("span");
    ln.className = "line";
    if (line.trim() === "") {
      ln.innerHTML = "&nbsp;";
    } else {
      line.split(" ").forEach(function (w) {
        if (!w) return;
        var sp = document.createElement("span");
        sp.className = "word";
        sp.textContent = w;
        ln.appendChild(sp);
      });
    }
    text.appendChild(ln);
  });
  card.appendChild(text);

  /* tag */
  if (p.tag) {
    var tagEl = document.createElement("p");
    tagEl.className = "m-card-tag";
    tagEl.textContent = "— " + p.tag;
    card.appendChild(tagEl);
  }

  /* commentaire fantôme — à partir de la boucle 1, les morts réagissent aux morts */
  if (!p.losengier && state.loop > 0) {
    var commentProb = Math.min(0.25 + (state.loop - 1) * 0.15, 0.6);
    if (Math.random() < commentProb) {
      var comment = makePhantomComment(key);
      if (comment) card.appendChild(comment);
    }
  }

  /* Arrêter — tous les 3 profils, seul bouton conservé */
  if (idx !== 0 && idx % 3 === 0) {
    var actions = document.createElement("div");
    actions.className = "m-card-actions";
    var stopBtn = makeAction("Arrêter", "m-action--stop", function () {
      onStop();
    });
    actions.appendChild(stopBtn);
    card.appendChild(actions);
  }

  card.dataset.words = "pending";
  card.dataset.key = key;
  feedEl.appendChild(card);
}

function makeAction(label, extra, handler) {
  var b = document.createElement("button");
  b.className = "m-action " + extra;
  b.textContent = label;
  b.addEventListener("click", function (e) {
    e.stopPropagation();
    handler();
  });
  return b;
}

function renderNarration(text) {
  var el = document.createElement("p");
  el.className = "m-narration";
  el.textContent = text;
  feedEl.appendChild(el);
}

function renderEndOfFeed() {
  var el = document.createElement("p");
  el.className = "m-narration visible";
  el.textContent = "— la base est vide. elle tourne en boucle maintenant.";
  feedEl.appendChild(el);
}

/* ---------- REVEAL ---------- */

function refreshReveal() {
  var cards = feedEl.querySelectorAll(".m-card");
  var narrations = feedEl.querySelectorAll(".m-narration");
  var viewH = window.innerHeight;

  cards.forEach(function (card) {
    var rect = card.getBoundingClientRect();
    var start = viewH * 0.85;
    var end = viewH * 0.15;
    var progress = (start - rect.top) / (start - end);
    progress = Math.max(0, Math.min(1, progress));

    var words = card.querySelectorAll(".word");
    var lit = Math.floor(progress * words.length);
    words.forEach(function (w, i) {
      w.classList.toggle("lit", i < lit);
    });

    var actions = card.querySelector(".m-card-actions");
    var tag = card.querySelector(".m-card-tag");
    if (lit >= words.length) {
      actions && actions.classList.add("visible");
      tag && tag.classList.add("visible");
    } else {
      actions && actions.classList.remove("visible");
      tag && tag.classList.remove("visible");
    }
  });

  narrations.forEach(function (n) {
    var rect = n.getBoundingClientRect();
    if (rect.top < viewH * 0.8) n.classList.add("visible");
  });
}

/* ---------- CHOICES ---------- */

function onMatch(key) {
  var p = PROFILES[key];
  state.matched = key;
  if (p.losengier) {
    showOutro("losengier");
  } else {
    showOutro("match", p);
  }
}

function onContinue(card) {
  card.classList.add("taken");
  loadNext(1);
  /* petit delay pour que la nouvelle carte entre dans le viewport */
  setTimeout(function () {
    var next = card.nextElementSibling;
    if (next) next.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 60);
}

function onStop() {
  showOutro("stop");
}

/* ---------- OUTRO ---------- */

function showOutro(kind, p) {
  document.getElementById("feed").hidden = true;
  var outro = document.getElementById("outro");
  outro.hidden = false;
  var textEl = outro.querySelector(".m-outro-text");
  var choicesEl = outro.querySelector(".m-outro-choices");
  choicesEl.innerHTML = "";

  if (kind === "match") {
    textEl.textContent =
      "Match avec " + p.name + ".\n\n" +
      "Le point orange clignote.\n" +
      "Tu regardes l'écran.\n" +
      "L'écran te regarde.\n\n" +
      "Les parents de mes parents ne comprennent plus ce temps.\n" +
      "Je suis née fin des eighties, loin de tout ces millénials.";
    addChoice(choicesEl, "Supprimer l'appli", endDelete);
    addChoice(choicesEl, "Continuer à swiper", endLoop);
  } else if (kind === "losengier") {
    textEl.textContent =
      "Il attend dans un bar, tout près, tout simple.\n" +
      "Tu peux partir quand tu veux.\n\n" +
      "(Personne ne lui a jamais appris\n" +
      "à reconnaître celui qui dit qu'il voit vraiment.)";
    addChoice(choicesEl, "Y aller", bridgeToZade);
    addChoice(choicesEl, "Rebrousser chemin", endDelete);
  } else if (kind === "stop") {
    textEl.textContent =
      "Tu fermes l'appli.\n" +
      "Tu la rouvres.\n" +
      "Tu la fermes.\n\n" +
      "Les parents de mes parents ne comprennent plus ce temps.\n" +
      "Je suis née fin des eighties, loin de tout ces millénials.";
    addChoice(choicesEl, "Supprimer l'appli", endDelete);
    addChoice(choicesEl, "Continuer à swiper", endLoop);
    if (state.routeKey === "deux-tous" && !state.matched) {
      addChoice(choicesEl, "Sortir boire un verre", bridgeToZade);
    }
  } else if (kind === "delete") {
    textEl.textContent =
      "Tu supprimes l'appli.\n\n" +
      "Trois semaines passent.\n" +
      "Tu la réinstalles.";
    addChoice(choicesEl, "Recommencer", restart);
  } else if (kind === "loop") {
    textEl.textContent =
      "Tu scrolles encore.\n" +
      "Tu scrolles encore.\n" +
      "Tu scrolles encore.";
    addChoice(choicesEl, "Recommencer", restart);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function addChoice(parent, label, handler) {
  var b = document.createElement("button");
  b.className = "m-action";
  b.textContent = label;
  b.addEventListener("click", handler);
  parent.appendChild(b);
}

function endDelete() { showOutro("delete"); }
function endLoop()   { showOutro("loop"); }

function bridgeToZade() {
  window.location.href = "../la_zade/index.html";
}

function restart() {
  state = { intent: null, gender: null, routeKey: null, queue: [], index: 0, loop: 0, totalRendered: 0, matched: null, offtargetCount: 0, paused: false };
  document.getElementById("outro").hidden = true;
  document.getElementById("intro").hidden = false;
  window.scrollTo(0, 0);
}

/* ---------- UTILS ---------- */

function randPick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/* ---------- COMMENTAIRES FANTÔMES ---------- */

var COMMENT_TEMPLATES = [
  function (n) { return "(" + n + " a allumé une bougie)"; },
  function (n) { return "(" + n + " a partagé ce souvenir)"; },
  function (n) { return "(" + n + " a réagi : 💛)"; },
  function (n) { return "(" + n + " : « je sais. moi aussi. »)"; },
  function (n) { return "(" + n + " : « pardon de ne pas avoir vu. »)"; },
  function (n) { return "(" + n + " : « tu me manques. »)"; },
  function (n) { return "(" + n + " : « tu m'as inspirée. merci. »)"; },
  function (n) { return "(" + n + " est passé en mémorial)"; },
  function (n) { return "(" + n + " a aimé ce post)"; },
  function (n) { return "(" + n + " : « repose. enfin. »)"; },
  function (n) { return "(" + n + " : « on aurait dû s'écrire. »)"; }
];

function makePhantomComment(excludeKey) {
  var keys = Object.keys(PROFILES).filter(function (k) {
    return k !== excludeKey && !PROFILES[k].losengier;
  });
  if (!keys.length) return null;
  var pickedKey = randPick(keys);
  var pickedName = PROFILES[pickedKey].name;
  var template = randPick(COMMENT_TEMPLATES);
  var el = document.createElement("p");
  el.className = "m-card-comment";
  el.textContent = template(pickedName);
  return el;
}

/* ---------- POPUP FIN DE BOUCLE ---------- */

function showLoopPopup() {
  state.paused = true;
  var popup = document.getElementById("loop-popup");
  if (popup) popup.hidden = false;
}

function hideLoopPopup() {
  state.paused = false;
  var popup = document.getElementById("loop-popup");
  if (popup) popup.hidden = true;
}

function bridgeToPoison() {
  window.location.href = "../prince_poison/index.html";
}

var loopContinueBtn = document.getElementById("loop-continue");
var loopStopBtn = document.getElementById("loop-stop");
var loopZadeBtn = document.getElementById("loop-zade");
var loopPoisonBtn = document.getElementById("loop-poison");

if (loopContinueBtn) loopContinueBtn.addEventListener("click", function () {
  hideLoopPopup();
  renderLoopNarration();
  state.loop++;
  state.index = 0;
  loadNext(1);
});

if (loopStopBtn) loopStopBtn.addEventListener("click", function () {
  hideLoopPopup();
  showOutro("delete");
});

if (loopZadeBtn) loopZadeBtn.addEventListener("click", function () {
  hideLoopPopup();
  bridgeToZade();
});

if (loopPoisonBtn) loopPoisonBtn.addEventListener("click", function () {
  hideLoopPopup();
  bridgeToPoison();
});

var MOIS_FR = ["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];

function randomDeathDate() {
  /* années 2019-2025, biais sur les heures nocturnes (~70% entre 0h et 5h) */
  var year = 2019 + Math.floor(Math.random() * 7);
  var month = Math.floor(Math.random() * 12);
  var day = 1 + Math.floor(Math.random() * 28);
  var hour;
  if (Math.random() < 0.7) {
    hour = Math.floor(Math.random() * 6);
  } else {
    hour = 6 + Math.floor(Math.random() * 18);
  }
  var minute = Math.floor(Math.random() * 60);
  return new Date(year, month, day, hour, minute);
}

function fmtDeathDate(d) {
  var hh = d.getHours().toString().padStart(2, "0");
  var mm = d.getMinutes().toString().padStart(2, "0");
  return d.getDate() + " " + MOIS_FR[d.getMonth()] + " " + d.getFullYear() + " · " + hh + ":" + mm;
}

/* ---------- SCROLL ---------- */

window.addEventListener("scroll", function () {
  refreshReveal();
  /* infinite load si on approche du bas */
  if (state.paused) return;
  if (document.getElementById("feed").hidden) return;
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 400) {
    loadNext(1);
  }
});

window.addEventListener("resize", refreshReveal);
