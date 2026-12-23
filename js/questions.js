// ============================================================
//  KevinScale — Questions & Configuration
//
//  kevinAnswer : ce que Kévin répond
//    0 = absolument d'accord, 1 = plutôt d'accord, 2 = neutre,
//    3 = plutôt pas d'accord, 4 = pas du tout d'accord
//
//  Calcul (dans quiz.html) : même réponse que Kévin = 100 %,
//  chaque cran d'écart = -25. Score d'un axe = moyenne.
//
//  agree : sens politique de la question, non utilisé dans le calcul
//    true  → "d'accord" va vers le pôle gauche (left)
//    false → "d'accord" va vers le pôle droit (right)
// ============================================================

const AXES = [
  { id: "economie",     label: "Économie",                   color: "#e63946", left: "Étatiste",       right: "Libéral" },
  { id: "societe",      label: "Société & Mœurs",            color: "#ab47bc", left: "Conservateur",   right: "Progressiste" },
  { id: "etat",         label: "État & Libertés",            color: "#ffa726", left: "Autoritaire",    right: "Libertaire" },
  { id: "ecologie",     label: "Écologie",                   color: "#66bb6a", left: "Écologiste",     right: "Productiviste" },
  { id: "geopolitique", label: "Géopolitique & Immigration", color: "#29b6f6", left: "Nationaliste",   right: "Internationaliste" },
  { id: "laicite",      label: "Laïcité",                    color: "#ffca28", left: "Religieux",      right: "Laïque" },
  { id: "justice",      label: "Justice & Sécurité",         color: "#ef5350", left: "Répressif",      right: "Réhabilitatif" },
  { id: "tech",         label: "Technologie",                color: "#26c6da", left: "Tech-sceptique", right: "Tech-optimiste" },
];

const QUESTIONS = [

  // ── ÉCONOMIE ──
  { id: "eco_01", axis: "economie", agree: true,  kevinAnswer: 0, text: "Les services publics stratégiques (énergie, transports, eau) devraient rester dans les mains de l'État." },
  { id: "eco_02", axis: "economie", agree: false, kevinAnswer: 3, text: "La concurrence entre entreprises privées améliore la qualité des services mieux que la gestion publique." },
  { id: "eco_03", axis: "economie", agree: true,  kevinAnswer: 0, text: "Un impôt sur la fortune élevé est indispensable pour réduire les inégalités." },
  { id: "eco_04", axis: "economie", agree: false, kevinAnswer: 4, text: "Le marché libre, avec peu de régulation, est le système économique le plus efficace." },
  { id: "eco_05", axis: "economie", agree: false, kevinAnswer: 1, text: "Les impôts sur les revenus des indépendants et entrepreneurs sont trop élevés en France." },
  { id: "eco_06", axis: "economie", agree: true,  kevinAnswer: 0, text: "L'État devrait fixer un salaire maximum pour limiter les écarts de revenus." },
  { id: "eco_07", axis: "economie", agree: true,  kevinAnswer: 0, text: "Les grandes entreprises devraient payer beaucoup plus d'impôts qu'elles ne le font actuellement." },
  { id: "eco_08", axis: "economie", agree: false, kevinAnswer: 3, text: "La retraite par capitalisation est préférable à la retraite par répartition." },
  { id: "eco_09", axis: "economie", agree: true,  kevinAnswer: 1, text: "Le revenu universel de base serait une bonne chose pour la société." },
  { id: "eco_10", axis: "economie", agree: false, kevinAnswer: 4, text: "Les syndicats ont trop de pouvoir et bloquent l'économie française." },
  { id: "eco_11", axis: "economie", agree: false, kevinAnswer: 3, text: "La mondialisation a globalement amélioré le niveau de vie des populations." },
  { id: "eco_12", axis: "economie", agree: true,  kevinAnswer: 0, text: "L'État devrait investir massivement dans les industries nationales pour éviter les délocalisations." },
  { id: "eco_13", axis: "economie", agree: false, kevinAnswer: 4, text: "La flexibilité du marché du travail est nécessaire pour créer des emplois." },
  { id: "eco_14", axis: "economie", agree: true,  kevinAnswer: 1, text: "Les héritages importants devraient être fortement taxés pour réduire les inégalités de patrimoine." },

  // ── SOCIÉTÉ ──
  { id: "soc_01", axis: "societe", agree: false, kevinAnswer: 0, text: "Le mariage entre personnes du même sexe est un droit fondamental." },
  { id: "soc_02", axis: "societe", agree: false, kevinAnswer: 0, text: "Les personnes transgenres doivent pouvoir changer leur état civil librement." },
  { id: "soc_03", axis: "societe", agree: true,  kevinAnswer: 3, text: "La famille traditionnelle (homme, femme, enfants) est le modèle le plus stable pour la société." },
  { id: "soc_04", axis: "societe", agree: true,  kevinAnswer: 4, text: "La culture populaire actuelle valorise trop peu les valeurs traditionnelles." },
  { id: "soc_05", axis: "societe", agree: false, kevinAnswer: 0, text: "Le droit à l'avortement doit être garanti sans restriction dans les délais légaux." },
  { id: "soc_06", axis: "societe", agree: false, kevinAnswer: 0, text: "L'adoption par des couples homosexuels devrait être pleinement autorisée." },
  { id: "soc_07", axis: "societe", agree: false, kevinAnswer: 0, text: "La PMA devrait être accessible à toutes les femmes, quel que soit leur statut." },
  { id: "soc_08", axis: "societe", agree: true,  kevinAnswer: 4, text: "La culture « woke » est une menace pour la liberté d'expression." },
  { id: "soc_09", axis: "societe", agree: false, kevinAnswer: 1, text: "Les quotas de représentation des femmes dans les institutions sont une bonne chose." },
  { id: "soc_10", axis: "societe", agree: false, kevinAnswer: 1, text: "Le mouvement féministe contemporain va globalement dans le bon sens." },
  { id: "soc_11", axis: "societe", agree: true,  kevinAnswer: 0, text: "L'identité nationale française est avant tout définie par une culture commune, pas par l'origine." },
  { id: "soc_12", axis: "societe", agree: false, kevinAnswer: 2, text: "La GPA éthique et encadrée devrait être légalisée en France." },
  { id: "soc_13", axis: "societe", agree: false, kevinAnswer: 3, text: "L'euthanasie active devrait être légalisée pour les personnes en fin de vie qui le demandent." },
  { id: "soc_14", axis: "societe", agree: false, kevinAnswer: 0, text: "L'éducation sexuelle complète et inclusive doit être enseignée dès le primaire." },

  // ── ÉTAT ──
  { id: "eta_01", axis: "etat", agree: false, kevinAnswer: 0, text: "La légalisation du cannabis récréatif serait une mesure raisonnable." },
  { id: "eta_02", axis: "etat", agree: true,  kevinAnswer: 4, text: "La surveillance de masse par l'État est acceptable si elle améliore la sécurité." },
  { id: "eta_03", axis: "etat", agree: true,  kevinAnswer: 2, text: "L'État devrait avoir le droit de censurer des contenus jugés dangereux sur internet." },
  { id: "eta_04", axis: "etat", agree: false, kevinAnswer: 1, text: "Le port d'armes par des civils devrait être davantage autorisé en France." },
  { id: "eta_05", axis: "etat", agree: false, kevinAnswer: 0, text: "La liberté de la presse est une valeur fondamentale qui ne doit souffrir d'aucune exception." },
  { id: "eta_06", axis: "etat", agree: false, kevinAnswer: 0, text: "Les données personnelles des citoyens devraient être mieux protégées contre les entreprises et les États." },
  { id: "eta_07", axis: "etat", agree: true,  kevinAnswer: 1, text: "Le couvre-feu et les restrictions sanitaires durant le Covid étaient globalement justifiés." },
  { id: "eta_08", axis: "etat", agree: true,  kevinAnswer: 1, text: "L'État devrait pouvoir interdire des partis politiques extrémistes." },
  { id: "eta_09", axis: "etat", agree: false, kevinAnswer: 0, text: "La reconnaissance faciale dans les espaces publics est une atteinte inacceptable aux libertés." },
  { id: "eta_10", axis: "etat", agree: false, kevinAnswer: 2, text: "Les drogues dures devraient être dépénalisées pour usage personnel." },
  { id: "eta_11", axis: "etat", agree: false, kevinAnswer: 4, text: "L'État-providence est devenu trop envahissant dans la vie quotidienne des Français." },
  { id: "eta_12", axis: "etat", agree: true,  kevinAnswer: 4, text: "Le service militaire obligatoire devrait être rétabli en France." },

  // ── ÉCOLOGIE ──
  { id: "ecol_01", axis: "ecologie", agree: false, kevinAnswer: 1, text: "Le nucléaire doit jouer un rôle central dans la transition énergétique française." },
  { id: "ecol_02", axis: "ecologie", agree: false, kevinAnswer: 3, text: "La croissance économique et la protection de l'environnement sont compatibles." },
  { id: "ecol_03", axis: "ecologie", agree: true,  kevinAnswer: 1, text: "Il faut interdire les vols intérieurs remplaçables par un trajet en train de moins de 4h." },
  { id: "ecol_04", axis: "ecologie", agree: true,  kevinAnswer: 0, text: "La décroissance économique est nécessaire pour sauver la planète." },
  { id: "ecol_05", axis: "ecologie", agree: true,  kevinAnswer: 3, text: "Les taxes sur l'essence et les carburants polluants sont une bonne mesure environnementale." },
  { id: "ecol_06", axis: "ecologie", agree: true,  kevinAnswer: 1, text: "L'agriculture intensive doit être progressivement abandonnée au profit du bio." },
  { id: "ecol_07", axis: "ecologie", agree: true,  kevinAnswer: 2, text: "La voiture individuelle thermique doit être interdite d'ici 2035." },
  { id: "ecol_08", axis: "ecologie", agree: true,  kevinAnswer: 1, text: "Les entreprises polluantes devraient payer des taxes carbone bien plus élevées." },
  { id: "ecol_09", axis: "ecologie", agree: false, kevinAnswer: 4, text: "La technologie seule résoudra la crise climatique sans changer nos modes de vie." },
  { id: "ecol_10", axis: "ecologie", agree: true,  kevinAnswer: 1, text: "La viande devrait être davantage taxée pour réduire son impact environnemental." },
  { id: "ecol_11", axis: "ecologie", agree: true,  kevinAnswer: 3, text: "Les énergies renouvelables suffisent pour assurer l'indépendance énergétique de la France." },
  { id: "ecol_12", axis: "ecologie", agree: true,  kevinAnswer: 1, text: "La protection de la biodiversité doit primer sur le développement économique local." },

  // ── GÉOPOLITIQUE ──
  { id: "geo_01", axis: "geopolitique", agree: false, kevinAnswer: 1, text: "L'immigration est globalement une richesse économique et culturelle pour la France." },
  { id: "geo_02", axis: "geopolitique", agree: true,  kevinAnswer: 3, text: "La France devrait renforcer les contrôles aux frontières et limiter l'immigration." },
  { id: "geo_03", axis: "geopolitique", agree: false, kevinAnswer: 3, text: "La construction européenne est globalement positive pour la France." },
  { id: "geo_04", axis: "geopolitique", agree: true,  kevinAnswer: 1, text: "La souveraineté nationale doit primer sur les décisions des institutions européennes." },
  { id: "geo_05", axis: "geopolitique", agree: false, kevinAnswer: 1, text: "La France devrait accueillir davantage de réfugiés climatiques et politiques." },
  { id: "geo_06", axis: "geopolitique", agree: false, kevinAnswer: 2, text: "L'OTAN est une alliance nécessaire pour la sécurité de la France." },
  { id: "geo_07", axis: "geopolitique", agree: false, kevinAnswer: 3, text: "La France devrait augmenter significativement son aide au développement des pays pauvres." },
  { id: "geo_08", axis: "geopolitique", agree: false, kevinAnswer: 1, text: "Les frontières nationales sont globalement un obstacle au progrès humain." },
  { id: "geo_09", axis: "geopolitique", agree: false, kevinAnswer: 1, text: "La France devrait se retirer progressivement de ses interventions militaires en Afrique." },
  { id: "geo_10", axis: "geopolitique", agree: false, kevinAnswer: 3, text: "Un fédéralisme européen (États-Unis d'Europe) serait une bonne chose à long terme." },
  { id: "geo_11", axis: "geopolitique", agree: false, kevinAnswer: 1, text: "Les sans-papiers en situation stable depuis plusieurs années devraient être régularisés." },
  { id: "geo_12", axis: "geopolitique", agree: true,  kevinAnswer: 3, text: "La France devrait durcir les conditions d'obtention de la nationalité française." },

  // ── LAÏCITÉ ──
  { id: "lai_01", axis: "laicite", agree: false, kevinAnswer: 0, text: "Les signes religieux ostentatoires n'ont pas leur place dans les services publics." },
  { id: "lai_02", axis: "laicite", agree: false, kevinAnswer: 1, text: "La religion devrait rester strictement dans la sphère privée." },
  { id: "lai_03", axis: "laicite", agree: false, kevinAnswer: 3, text: "Les associations cultuelles ne devraient recevoir aucun financement public." },
  { id: "lai_04", axis: "laicite", agree: true,  kevinAnswer: 4, text: "La France devrait reconnaître officiellement son héritage chrétien dans son identité nationale." },
  { id: "lai_05", axis: "laicite", agree: false, kevinAnswer: 1, text: "Le Hijab devrait être interdit dans tous les espaces publics." },
  { id: "lai_06", axis: "laicite", agree: false, kevinAnswer: 3, text: "Les journées fériées religieuses devraient être remplacées par des jours fériés laïques." },
  { id: "lai_07", axis: "laicite", agree: false, kevinAnswer: 4, text: "L'enseignement du fait religieux à l'école publique est une bonne chose." },
  { id: "lai_08", axis: "laicite", agree: true,  kevinAnswer: 4, text: "Les parents devraient pouvoir retirer leurs enfants de certains cours pour des raisons religieuses." },
  { id: "lai_09", axis: "laicite", agree: false, kevinAnswer: 0, text: "La critique des religions doit être totalement libre, même quand elle choque les croyants." },
  { id: "lai_10", axis: "laicite", agree: false, kevinAnswer: 1, text: "Les crèches de Noël n'ont pas leur place dans les mairies et bâtiments publics." },
  { id: "lai_11", axis: "laicite", agree: false, kevinAnswer: 2, text: "L'islam est globalement compatible avec les valeurs de la République française." },
  { id: "lai_12", axis: "laicite", agree: false, kevinAnswer: 1, text: "Les abattages rituels (halal, casher) devraient être soumis aux mêmes règles que l'abattage classique." },

  // ── JUSTICE ──
  { id: "jus_01", axis: "justice", agree: false, kevinAnswer: 1, text: "La réinsertion des détenus devrait être la priorité de la politique pénale." },
  { id: "jus_02", axis: "justice", agree: true,  kevinAnswer: 3, text: "Les peines minimales obligatoires sont nécessaires pour certains crimes graves." },
  { id: "jus_03", axis: "justice", agree: true,  kevinAnswer: 3, text: "La police a globalement besoin de plus de moyens et d'effectifs." },
  { id: "jus_04", axis: "justice", agree: false, kevinAnswer: 0, text: "Les violences policières sont un problème structurel en France qui mérite une réforme profonde." },
  { id: "jus_05", axis: "justice", agree: true,  kevinAnswer: 4, text: "La peine de mort devrait être rétablie pour les crimes les plus graves." },
  { id: "jus_06", axis: "justice", agree: false, kevinAnswer: 0, text: "Les prisons françaises sont dans un état inacceptable et doivent être réformées en profondeur." },
  { id: "jus_07", axis: "justice", agree: true,  kevinAnswer: 3, text: "La tolérance zéro face à la petite délinquance est la meilleure approche pour rétablir l'ordre." },
  { id: "jus_08", axis: "justice", agree: true,  kevinAnswer: 3, text: "Les mineurs délinquants devraient être jugés comme des adultes à partir de 16 ans." },
  { id: "jus_09", axis: "justice", agree: false, kevinAnswer: 1, text: "La justice devrait davantage prendre en compte le contexte social des accusés." },
  { id: "jus_10", axis: "justice", agree: false, kevinAnswer: 1, text: "Les forces de l'ordre devraient être équipées de caméras corporelles obligatoires en permanence." },
  { id: "jus_11", axis: "justice", agree: true,  kevinAnswer: 1, text: "La justice française est globalement trop clémente envers les criminels récidivistes." },
  { id: "jus_12", axis: "justice", agree: false, kevinAnswer: 1, text: "Les peines alternatives à la prison (TIG, bracelet électronique) devraient être davantage utilisées." },

  // ── TECHNOLOGIE ──
  { id: "tec_01", axis: "tech", agree: false, kevinAnswer: 3, text: "L'intelligence artificielle va globalement améliorer la qualité de vie des gens." },
  { id: "tec_02", axis: "tech", agree: true,  kevinAnswer: 1, text: "Les grandes entreprises tech ont trop de pouvoir et devraient être démembrées." },
  { id: "tec_03", axis: "tech", agree: false, kevinAnswer: 0, text: "Le progrès technologique est la meilleure réponse aux grands défis de l'humanité." },
  { id: "tec_04", axis: "tech", agree: true,  kevinAnswer: 3, text: "Il faudrait un moratoire sur certains développements technologiques risqués." },
  { id: "tec_05", axis: "tech", agree: true,  kevinAnswer: 1, text: "L'automatisation et les robots vont détruire plus d'emplois qu'ils n'en créeront." },
  { id: "tec_06", axis: "tech", agree: true,  kevinAnswer: 3, text: "Les réseaux sociaux ont globalement un effet négatif sur la démocratie." },
  { id: "tec_07", axis: "tech", agree: false, kevinAnswer: 0, text: "L'État devrait investir massivement dans la recherche et le développement technologique." },
  { id: "tec_08", axis: "tech", agree: true,  kevinAnswer: 0, text: "La vie privée en ligne est une valeur fondamentale que les entreprises tech bafouent trop souvent." },
  { id: "tec_09", axis: "tech", agree: false, kevinAnswer: 3, text: "Le développement de l'IA générative (ChatGPT, etc.) est globalement une bonne chose." },
  { id: "tec_10", axis: "tech", agree: false, kevinAnswer: 0, text: "La France devrait développer sa propre souveraineté numérique face aux géants américains et chinois." },
  { id: "tec_11", axis: "tech", agree: false, kevinAnswer: 4, text: "Les cryptomonnaies sont une innovation financière utile qui mérite d'être encouragée." },
  { id: "tec_12", axis: "tech", agree: false, kevinAnswer: 0, text: "Le télétravail généralisé est globalement bénéfique pour les travailleurs et l'économie." },
];

const VERDICTS = [
  { min: 92, title: "Clone de Kévin",       emoji: "🧬", text: "Statistiquement, tu es Kévin. Vérifiez que vous n'êtes pas la même personne." },
  { min: 82, title: "Très proche de Kévin", emoji: "🤝", text: "Vous pourriez passer une soirée entière à vous acquiescer mutuellement." },
  { min: 72, title: "Dans le camp Kévin",   emoji: "✅", text: "Tu partages l'essentiel avec Kévin, quelques désaccords ponctuels." },
  { min: 55, title: "À mi-chemin",          emoji: "⚖️", text: "Vous vous rejoignez sur certains axes, divergez sur d'autres." },
  { min: 40, title: "Éloigné de Kévin",     emoji: "🌊", text: "Des planètes idéologiques assez différentes." },
  { min: 25, title: "Quasi-opposé",         emoji: "❄️", text: "Presque rien en commun. La coexistence est possible." },
  { min: 0,  title: "L'Anti-Kévin",         emoji: "🚨", text: "Tu es l'exact opposé de Kévin sur quasiment tout." },
];

if (typeof module !== "undefined") module.exports = { AXES, QUESTIONS, VERDICTS };
