export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  features: string[];
  tags: string[];
  links: {
    demo: string;
    github: string;
  };
  color: string;
  images?: string[];
  status?: "in-development";
}

export const projects: Project[] = [
  {
    slug: "school-rp-fr",
    title: "The School RP FR",
    category: "Roblox Development",
    description: "Jeu de Roleplay scolaire francophone sur Roblox. Développement des systèmes de gameplay et d'interactions.",
    longDescription: "The School RP FR est une expérience immersive sur Roblox qui simule la vie scolaire. En tant que développeur principal, j'ai conçu l'architecture globale du jeu pour supporter des centaines de joueurs simultanés. J'ai travaillé sur l'intégration de systèmes complexes comme la gestion des emplois du temps, les interactions entre joueurs, et un système d'économie complet.",
    features: [
      "Système de cours interactifs avec mini-jeux éducatifs",
      "Gestion dynamique des rôles (Élève, Professeur, Proviseur)",
      "Augmentation de la performance de la base de données",
      "Optimisation des scripts pour réduire le lag serveur",
    ],
    tags: ["Lua", "Roblox Studio", "RP", "Game Design", "GUI Development"],
    links: {
      demo: "https://www.roblox.com/games/88123962653564/The-School-RP-FR",
      github: "",
    },
    images: ["/TheSchool.png"],
    color: "from-red-500/20 to-orange-500/20",
  },
  {
    slug: "french-donations",
    title: "French Donations",
    category: "Roblox Systems",
    description: "Création d'évent, Système de sanction et Système d'inventaire.",
    longDescription: "Sur French Donations, j'ai agi en tant que Lead System Developer. J'ai conçu un écosystème complet pour automatiser la gestion des joueurs et enrichir l'expérience utilisateur. Cela inclut un moteur de sanction autonome, un système d'inventaire optimisé pour la persistance des données et des modules événementiels interactifs.",
    features: [
      "Calendrier de l'Avent interactif pour un Event de Noël avec récompenses quotidiennes",
      "Système d'inventaire compatible avec les différents mini-jeux du jeu",
      "Logs de sanctions automatique via Webhooks Discord pour le staff",
    ],
    tags: ["Luau", "DataStore Service", "Automation", "UI/UX", "API Integration"],
    links: {
      demo: "https://www.roblox.com/games/88744853552411/French-Donations",
      github: "",
    },
    images: ["/FrenchDonations.png"],
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    slug: "bomb-duels",
    title: "Bomb Duels",
    category: "Roblox · Duel Game",
    description: "Jeu de duel sur Roblox : passe la bombe à ton adversaire avant la fin du compte à rebours, sinon elle explose.",
    longDescription: "Jeu de duel sur Roblox : passe la bombe à ton adversaire avant la fin du compte à rebours, sinon elle explose.",
    features: [],
    tags: ["Roblox", "Luau", "Duel"],
    links: { demo: "", github: "" },
    images: ["/BombDuels.png"],
    color: "from-orange-500/20 to-red-500/20",
  },
  {
    slug: "railway-tycoon",
    title: "Tycoon ferroviaire 2D",
    category: "Roblox Game",
    description: "Un tycoon en 2D autour de lignes de train. Le jeu est actuellement en cours de développement.",
    longDescription: "Un tycoon en 2D autour de lignes de train. Le jeu est actuellement en cours de développement.",
    features: [],
    tags: ["Roblox", "Tycoon", "2D"],
    links: { demo: "", github: "" },
    color: "from-amber-500/20 to-yellow-500/20",
    status: "in-development",
  },
];
