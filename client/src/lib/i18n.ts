import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  fr: {
    translation: {
      nav: {
        home: "Accueil",
        expertise: "Expertise",
        experience: "Parcours",
        stack: "Stack",
        projects: "Réalisations",
        contact: "Contact",
        contact_me: "Me contacter",
        choose_language: "Choisir la langue",
        main: "Navigation principale",
        mobile: "Navigation mobile",
        collapse: "Réduire la barre latérale",
        expand: "Développer la barre latérale",
        theme: "Thème",
        use_light: "Passer au thème clair",
        use_dark: "Passer au thème sombre",
        open_menu: "Ouvrir le menu",
        close_menu: "Fermer le menu"
      },
      hero: {
        badge: "Développeur Roblox & systèmes de gameplay",
        title_1: "Développeur Roblox",
        title_2: "Je crée des expériences multijoueurs et les systèmes qui les font vivre.",
        focus: "Luau & gameplay",
        focus_aria: "Domaines de spécialité",
        focus_label: "Au cœur du travail",
        focus_roblox: "Développement Roblox",
        focus_roblox_detail: "Expériences multijoueurs et outils conçus dans Roblox Studio.",
        focus_gameplay: "Systèmes de gameplay",
        focus_gameplay_detail: "Mécaniques, progression et interactions écrites en Luau.",
        focus_support: "Web & backend",
        focus_support_detail: "Des compétences complémentaires pour les outils et services autour du jeu.",
        footer_note: "Projets, gameplay et systèmes construits avec soin.",
        description: "Je suis principalement développeur Roblox. Je conçois des expériences multijoueurs, des systèmes de gameplay et des outils en <1>Luau</1>, avec une culture <2>web</2> et <3>backend</3> en support.",
        btn_projects: "Découvrir mes travaux",
        btn_github: "Profil GitHub",
        btn_roblox: "Profil Roblox"
      },
      services: {
        badge: "Domaines d'Expertise",
        title: "Du gameplay Roblox aux outils qui l’entourent.",
        desc: "Je travaille d’abord sur Roblox : systèmes de gameplay, expériences multijoueurs et outils en Luau. Le web et le backend viennent en soutien lorsque le projet en a besoin.",
        items: [
          {
            title: "Développement web",
            desc: "Interfaces et applications web claires, pensées pour être utiles et faciles à maintenir.",
            tech: "React, Node.js, TypeScript"
          },
          {
            title: "Backend & automatisation",
            desc: "Services, API et scripts pour faire fonctionner les outils et les données d’un projet.",
            tech: "Python, MySQL, API REST"
          },
          {
            title: "Développement Roblox",
            desc: "Expériences multijoueurs et systèmes de jeu construits avec Roblox Studio et Luau.",
            tech: "Luau, Roblox Studio"
          },
          {
            title: "Architecture Système",
            desc: "Organisation des données et des composants pour garder les projets compréhensibles dans le temps.",
            tech: "System Design, CI/CD"
          }
        ]
      },
      experience: {
        badge: "Expérience",
        title: "Mon parcours professionnel.",
        desc: "Quelques étapes et projets qui m’ont amené à me concentrer sur le développement Roblox et les systèmes de jeu.",
        items: [
          {
            year: "2025 - Présent",
            role: "Créateur de Jeux & Développeur Luau",
            company: "Roblox",
            desc: "Développement de systèmes de jeu complexes, d'interfaces utilisateur immersives et de mécaniques multijoueurs poussées sur la plateforme Roblox. Contribution majeure au jeu French Donations (plus de 2,5 millions de visites)."
          },
          {
            year: "2023 - Présent",
            role: "Développeur Fullstack Indépendant",
            company: "Freelance",
            desc: "Création d'applications web modernes avec React, Node.js et MySQL. Conception d'interfaces utilisateur fluides, sécurisées et optimisées pour la performance."
          },
          {
            year: "2020 - 2022",
            role: "Développeur Python",
            company: "Projets Personnels",
            desc: "Création de bots Discord performants, de scripts d'automatisation et d'outils d'analyse de données divers en utilisant Python."
          }
        ]
      },
      techstack: {
        badge: "Stack Technique",
        title: "Les technologies que j'utilise au quotidien.",
        desc: "Roblox et Luau sont au centre de mon travail. J’utilise aussi ces outils web et backend selon les besoins des projets.",
        categories: [
          {
            title: "Backend & Data",
            skills: [
              { name: "Python", desc: "Création de bots Discord, scripts d'automatisation et outils d'analyse de données divers." },
              { name: "Node.js", desc: "Architecture d'APIs performantes et services backend." },
              { name: "MySQL", desc: "Conception, gestion et optimisation de bases de données relationnelles." }
            ]
          },
          {
            title: "Frontend & Web",
            skills: [
              { name: "React", desc: "Développement d'interfaces utilisateur interactives, fluides et modernes." },
              { name: "TypeScript", desc: "Développement web robuste, maintenable et fortement typé." },
              { name: "JavaScript", desc: "Logique applicative complexe et dynamisme web." },
              { name: "HTML5/CSS3", desc: "Structure sémantique avancée, design responsive et animations." }
            ]
          },
          {
            title: "Game Dev & Mobile",
            skills: [
              { name: "Luau", desc: "Développement de systèmes de jeu complexes et mécaniques avancées sur Roblox." },
              { name: "Lua", desc: "Développement système, scripting et intégrations pour jeux vidéo." },
              { name: "Dart", desc: "Création d'applications mobiles performantes multi-plateformes." }
            ]
          },
          {
            title: "Outils",
            skills: [
              { name: "Git", desc: "Versionning, collaboration efficace et gestion de code source." },
              { name: "VS Code", desc: "Éditeur de code principal, pour le web comme pour le Luau." },
              { name: "Rojo", desc: "Synchronisation des scripts Luau entre VS Code et Roblox Studio." }
            ]
          },
          {
            title: "Langues",
            skills: [
              { name: "Français", desc: "Langue maternelle" },
              { name: "Anglais", desc: "Bilingue - Lu, écrit, parlé couramment" },
              { name: "Allemand", desc: "Intermédiaire" }
            ]
          }
        ]
      },
      projects: {
        badge: "Réalisations",
        title: "Projets sélectionnés.",
        desc: "Quelques projets Roblox et web, avec un aperçu des systèmes et des outils auxquels j’ai contribué.",
        btn_visit: "Visiter le projet",
        btn_code: "Code source"
      },
      projects_data: {
        "school-rp-fr": {
          title: "The School RP FR",
          category: "Développement Roblox",
          description: "Jeu de Roleplay scolaire francophone sur Roblox. Développement des systèmes de gameplay et d'interactions.",
          longDescription: "The School RP FR est une expérience immersive sur Roblox qui simule la vie scolaire. En tant que développeur principal, j'ai conçu l'architecture globale du jeu pour supporter des centaines de joueurs simultanés. J'ai travaillé sur l'intégration de systèmes complexes comme la gestion des emplois du temps, les interactions entre joueurs, et un système d'économie complet.",
          features: [
            "Système de cours interactifs avec mini-jeux éducatifs",
            "Gestion dynamique des rôles (Élève, Professeur, Proviseur)",
            "Augmentation de la performance de la base de données",
            "Optimisation des scripts pour réduire le lag serveur"
          ]
        },
        "french-donations": {
          title: "French Donations",
          category: "Systèmes Roblox",
          description: "Création d'évent, Système de sanction et Système d'inventaire.",
          longDescription: "Sur French Donations, j'ai agi en tant que Lead System Developer. J'ai conçu un écosystème complet pour automatiser la gestion des joueurs et enrichir l'expérience utilisateur. Cela inclut un moteur de sanction autonome, un système d'inventaire optimisé pour la persistance des données et des modules événementiels interactifs.",
          features: [
            "Calendrier de l'Avent interactif pour un Event de Noël avec récompenses quotidiennes",
            "Système d'inventaire compatible avec les différents mini-jeux du jeu",
            "Logs de sanctions automatique via Webhooks Discord pour le staff"
          ]
        },
        "bomb-duels": {
          title: "Bomb Duels",
          category: "Roblox · Jeu de duel",
          description: "Jeu de duel sur Roblox : passe la bombe à ton adversaire avant la fin du compte à rebours, sinon elle explose.",
          longDescription: "Jeu de duel sur Roblox : passe la bombe à ton adversaire avant la fin du compte à rebours, sinon elle explose.",
          features: []
        },
        "railway-tycoon": {
          title: "Tycoon ferroviaire 2D",
          category: "Jeu Roblox",
          description: "Un tycoon en 2D autour de lignes de train. Le jeu est actuellement en cours de développement.",
          longDescription: "Un tycoon en 2D autour de lignes de train. Le jeu est actuellement en cours de développement.",
          features: []
        }
      },
      project_detail: {
        back: "Retour aux projets",
        features: "Fonctionnalités Clés",
        links: "Liens du projet",
        view_project: "Voir le projet",
        view_code: "Voir le code"
      },
      not_found: {
        eyebrow: "Page introuvable",
        title: "Cette page n’existe pas.",
        description: "Le lien ne mène à aucune page de ce portfolio. Vous pouvez revenir à l’accueil.",
        home: "Retour à l’accueil"
      },
      contact: {
        badge: "Contact",
        title: "Parlons d’un projet.",
        desc: "Une question sur mon travail, une idée de jeu ou un projet web ? Écrivez-moi, je serai heureux d’en discuter.",
        location: "Localisation",
        city: "Lille, France",
        form_note: "Un peu de contexte m’aide à comprendre votre demande. Les champs marqués sont nécessaires.",
        form: {
          name: "Nom complet",
          name_placeholder: "Votre nom",
          email: "Email",
          email_placeholder: "votre@email.com",
          subject: "Sujet",
          subject_placeholder: "Objet de votre message",
          message: "Message",
          message_placeholder: "Décrivez votre projet ou votre besoin...",
          submit: "Envoyer le message",
          error_title: "Erreur",
          error_desc: "Veuillez remplir tous les champs obligatoires.",
          success_title: "Message envoyé !",
          success_desc: "Je vous répondrai dans les plus brefs délais."
        },
        footer: "Tous droits réservés.",
        legal: "Mentions Légales"
      },
      gdpr: {
        title: "Respect de votre vie privée",
        desc: "Nous utilisons des cookies essentiels pour assurer le bon fonctionnement du site. Aucune donnée personnelle n'est revendue.",
        link: "Politique de confidentialité",
        accept: "J'accepte",
        decline: "Je refuse"
      },
      legal: {
        title: "Mentions Légales",
        back: "Retour à l'accueil",
        sections: [
          {
            title: "1. Éditeur du site",
            content: "Ce site est un portfolio personnel édité par un particulier à des fins non commerciales."
          },
          {
            title: "2. Hébergement",
            content: "Ce site est hébergé par la société Vercel Inc."
          },
          {
            title: "3. Propriété intellectuelle",
            content: "L'ensemble de ce site relève de la législation française et internationale sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques. La reproduction de tout ou partie de ce site sur un support électronique quel qu'il soit est formellement interdite sauf autorisation expresse du directeur de la publication."
          },
          {
            title: "4. Protection des données personnelles",
            content: "Ce site ne collecte aucune donnée personnelle à l'insu de l'utilisateur. Les informations recueillies via le formulaire de contact (Nom, Email) ne sont utilisées que pour répondre à votre demande et ne sont jamais cédées à des tiers. Conformément à la loi « Informatique et Libertés », vous disposez d'un droit d'accès, de modification et de suppression des données vous concernant."
          }
        ]
      }
    }
  },
  en: {
    translation: {
      nav: {
        home: "Home",
        expertise: "Expertise",
        experience: "Experience",
        stack: "Stack",
        projects: "Projects",
        contact: "Contact",
        contact_me: "Get in touch",
        choose_language: "Choose language",
        main: "Main navigation",
        mobile: "Mobile navigation",
        collapse: "Collapse sidebar",
        expand: "Expand sidebar",
        theme: "Theme",
        use_light: "Use light appearance",
        use_dark: "Use dark appearance",
        open_menu: "Open menu",
        close_menu: "Close menu"
      },
      hero: {
        badge: "Roblox developer & gameplay systems",
        title_1: "Roblox developer",
        title_2: "I build multiplayer experiences and the systems behind them.",
        focus: "Luau & gameplay",
        focus_aria: "Areas of focus",
        focus_label: "The work, at its core",
        focus_roblox: "Roblox development",
        focus_roblox_detail: "Multiplayer experiences and tools built in Roblox Studio.",
        focus_gameplay: "Gameplay systems",
        focus_gameplay_detail: "Mechanics, progression and interactions written in Luau.",
        focus_support: "Web & backend",
        focus_support_detail: "Supporting skills for the tools and services around a game.",
        footer_note: "Projects, gameplay and systems built with care.",
        description: "I am primarily a Roblox developer. I build multiplayer experiences, gameplay systems and tools in <1>Luau</1>, with <2>web</2> and <3>backend</3> skills supporting the work.",
        btn_projects: "Discover my work",
        btn_github: "GitHub Profile",
        btn_roblox: "Roblox Profile"
      },
      services: {
        badge: "Areas of Expertise",
        title: "Roblox gameplay, and the systems around it.",
        desc: "Roblox is my main focus: gameplay systems, multiplayer experiences and tools in Luau. Web and backend work support that core.",
        items: [
          {
            title: "Web development",
            desc: "Clear web interfaces and applications, built to be useful and straightforward to maintain.",
            tech: "React, Node.js, TypeScript"
          },
          {
            title: "Backend & automation",
            desc: "Services, APIs and scripts that support a project's tools and data.",
            tech: "Python, MySQL, REST API"
          },
          {
            title: "Roblox Development",
            desc: "Multiplayer experiences and gameplay systems built with Roblox Studio and Luau.",
            tech: "Luau, Roblox Studio"
          },
          {
            title: "System Architecture",
            desc: "Organizing data and components so a project stays understandable over time.",
            tech: "System Design, CI/CD"
          }
        ]
      },
      experience: {
        badge: "Experience",
        title: "My professional journey.",
        desc: "A few projects and milestones that led me to focus on Roblox development and gameplay systems.",
        items: [
          {
            year: "2025 - Present",
            role: "Game Creator & Luau Developer",
            company: "Roblox",
            desc: "Development of complex game systems, immersive user interfaces, and advanced multiplayer mechanics on the Roblox platform. Major contribution to the game French Donations (over 2.5 million visits)."
          },
          {
            year: "2023 - Present",
            role: "Independent Fullstack Developer",
            company: "Freelance",
            desc: "Creation of modern web applications with React, Node.js, and MySQL. Design of fluid, secure, and performance-optimized user interfaces."
          },
          {
            year: "2020 - 2022",
            role: "Python Developer",
            company: "Personal Projects",
            desc: "Creation of high-performance Discord bots, automation scripts, and various data analysis tools using Python."
          }
        ]
      },
      techstack: {
        badge: "Technical Stack",
        title: "The technologies I use daily.",
        desc: "Roblox and Luau are at the center of my work. I also use these web and backend tools when a project calls for them.",
        categories: [
          {
            title: "Backend & Data",
            skills: [
              { name: "Python", desc: "Creation of Discord bots, automation scripts, and various data analysis tools." },
              { name: "Node.js", desc: "Architecture of high-performance APIs and backend services." },
              { name: "MySQL", desc: "Design, management, and optimization of relational databases." }
            ]
          },
          {
            title: "Frontend & Web",
            skills: [
              { name: "React", desc: "Development of interactive, fluid, and modern user interfaces." },
              { name: "TypeScript", desc: "Robust, maintainable, and strongly typed web development." },
              { name: "JavaScript", desc: "Complex application logic and web dynamism." },
              { name: "HTML5/CSS3", desc: "Advanced semantic structure, responsive design, and animations." }
            ]
          },
          {
            title: "Game Dev & Mobile",
            skills: [
              { name: "Luau", desc: "Development of complex game systems and advanced mechanics on Roblox." },
              { name: "Lua", desc: "System development, scripting, and integrations for video games." },
              { name: "Dart", desc: "Creation of high-performance cross-platform mobile applications." }
            ]
          },
          {
            title: "Tools",
            skills: [
              { name: "Git", desc: "Versioning, effective collaboration, and source code management." },
              { name: "VS Code", desc: "Main code editor, for web work as well as Luau." },
              { name: "Rojo", desc: "Syncing Luau scripts between VS Code and Roblox Studio." }
            ]
          },
          {
            title: "Languages",
            skills: [
              { name: "French", desc: "Native" },
              { name: "English", desc: "Fluent - Read, written, spoken fluently" },
              { name: "German", desc: "Intermediate" }
            ]
          }
        ]
      },
      projects: {
        badge: "Portfolio",
        title: "Selected projects.",
        desc: "A few Roblox and web projects, with a closer look at the systems and tools I contributed to.",
        btn_visit: "Visit project",
        btn_code: "Source code"
      },
      projects_data: {
        "school-rp-fr": {
          title: "The School RP FR",
          category: "Roblox Development",
          description: "French-speaking school roleplay game on Roblox. Development of gameplay and interaction systems.",
          longDescription: "The School RP FR is an immersive Roblox experience that simulates school life. As the lead developer, I designed the overall game architecture to support hundreds of concurrent players. I worked on integrating complex systems such as schedule management, player interactions, and a complete economy system.",
          features: [
            "Interactive class system with educational mini-games",
            "Dynamic role management (Student, Teacher, Principal)",
            "Database performance improvements",
            "Script optimization to reduce server lag"
          ]
        },
        "french-donations": {
          title: "French Donations",
          category: "Roblox Systems",
          description: "Creation of event, sanction system and inventory system.",
          longDescription: "On French Donations, I acted as Lead System Developer. I designed a complete ecosystem to automate player management and enrich the user experience. This includes an autonomous sanction engine, an optimized inventory system for data persistence, and interactive event modules.",
          features: [
            "Interactive Advent Calendar for a Christmas Event with daily rewards",
            "Inventory system compatible with the different mini-games",
            "Automatic sanction logs via Discord Webhooks for staff"
          ]
        },
        "bomb-duels": {
          title: "Bomb Duels",
          category: "Roblox · Duel game",
          description: "A duel game on Roblox: pass the bomb to your opponent before the countdown ends, or it explodes.",
          longDescription: "A duel game on Roblox: pass the bomb to your opponent before the countdown ends, or it explodes.",
          features: []
        },
        "railway-tycoon": {
          title: "2D Railway Tycoon",
          category: "Roblox game",
          description: "A 2D tycoon built around train lines. The game is currently in development.",
          longDescription: "A 2D tycoon built around train lines. The game is currently in development.",
          features: []
        }
      },
      project_detail: {
        back: "Back to projects",
        features: "Key Features",
        links: "Project Links",
        view_project: "View project",
        view_code: "View code"
      },
      not_found: {
        eyebrow: "Page not found",
        title: "This page isn’t here.",
        description: "That link doesn’t lead to a page in this portfolio. You can head back to the home page.",
        home: "Back home"
      },
      contact: {
        badge: "Contact",
        title: "Let’s talk about a project.",
        desc: "A question about my work, a game idea, or a web project? Send me a note and we can talk it through.",
        location: "Location",
        city: "Lille, France",
        form_note: "A little context helps me understand your message. Fields marked as required need to be filled in.",
        form: {
          name: "Full Name",
          name_placeholder: "Your name",
          email: "Email",
          email_placeholder: "your@email.com",
          subject: "Subject",
          subject_placeholder: "Subject of your message",
          message: "Message",
          message_placeholder: "Describe your project or your needs...",
          submit: "Send message",
          error_title: "Error",
          error_desc: "Please fill in all required fields.",
          success_title: "Message sent!",
          success_desc: "I will get back to you as soon as possible."
        },
        footer: "All rights reserved.",
        legal: "Legal Notice"
      },
      gdpr: {
        title: "Privacy and Cookie Consent",
        desc: "We use essential cookies to ensure our site works properly. No personal data is sold.",
        link: "Privacy Policy",
        accept: "Accept",
        decline: "Decline"
      },
      legal: {
        title: "Legal Notice",
        back: "Back to home",
        sections: [
          {
            title: "1. Site Publisher",
            content: "This site is a personal portfolio published by an individual for non-commercial purposes."
          },
          {
            title: "2. Hosting",
            content: "This site is hosted by Vercel Inc."
          },
          {
            title: "3. Intellectual Property",
            content: "This entire site is subject to French and international legislation on copyright and intellectual property. All reproduction rights are reserved, including for downloadable documents and iconographic and photographic representations. The reproduction of all or part of this site on any electronic medium is strictly prohibited without the express permission of the publishing director."
          },
          {
            title: "4. Personal Data Protection",
            content: "This site does not collect any personal data without the user's knowledge. The information collected via the contact form (Name, Email) is only used to respond to your request and is never passed on to third parties. In accordance with the 'Informatique et Libertés' law, you have the right to access, modify, and delete your data."
          }
        ]
      }
    }
  },
  de: {
    translation: {
      nav: {
        home: "Start",
        expertise: "Fachwissen",
        experience: "Erfahrung",
        stack: "Technologien",
        projects: "Projekte",
        contact: "Kontakt",
        contact_me: "Kontakt aufnehmen",
        choose_language: "Sprache wählen",
        main: "Hauptnavigation",
        mobile: "Mobile Navigation",
        collapse: "Seitenleiste einklappen",
        expand: "Seitenleiste ausklappen",
        theme: "Darstellung",
        use_light: "Helles Erscheinungsbild",
        use_dark: "Dunkles Erscheinungsbild",
        open_menu: "Menü öffnen",
        close_menu: "Menü schließen"
      },
      hero: {
        badge: "Roblox-Entwickler & Gameplay-Systeme",
        title_1: "Roblox-Entwickler",
        title_2: "Ich entwickle Multiplayer-Erlebnisse und die Spielsysteme dahinter.",
        focus: "Luau & Gameplay",
        focus_aria: "Schwerpunkte",
        focus_label: "Im Mittelpunkt",
        focus_roblox: "Roblox-Entwicklung",
        focus_roblox_detail: "Multiplayer-Erlebnisse und Tools, entwickelt in Roblox Studio.",
        focus_gameplay: "Gameplay-Systeme",
        focus_gameplay_detail: "Mechaniken, Fortschritt und Interaktionen in Luau.",
        focus_support: "Web & Backend",
        focus_support_detail: "Ergänzende Kenntnisse für Tools und Dienste rund ums Spiel.",
        footer_note: "Projekte, Gameplay und Systeme mit Sorgfalt entwickelt.",
        description: "Ich bin hauptsächlich Roblox-Entwickler. Ich entwickle Multiplayer-Erlebnisse, Gameplay-Systeme und Tools mit <1>Luau</1>, unterstützt durch <2>Web</2>- und <3>Backend</3>-Kenntnisse.",
        btn_projects: "Meine Arbeit entdecken",
        btn_github: "GitHub Profil",
        btn_roblox: "Roblox Profil"
      },
      services: {
        badge: "Fachgebiete",
        title: "Roblox-Gameplay und die Systeme dahinter.",
        desc: "Roblox steht im Mittelpunkt: Gameplay-Systeme, Multiplayer-Erlebnisse und Tools in Luau. Web und Backend ergänzen diese Arbeit.",
        items: [
          {
            title: "Webentwicklung",
            desc: "Klare Weboberflächen und Anwendungen, die nützlich und gut wartbar sind.",
            tech: "React, Node.js, TypeScript"
          },
          {
            title: "Backend & Automatisierung",
            desc: "Dienste, APIs und Skripte für die Tools und Daten eines Projekts.",
            tech: "Python, MySQL, REST API"
          },
          {
            title: "Roblox Entwicklung",
            desc: "Multiplayer-Erlebnisse und Gameplay-Systeme mit Roblox Studio und Luau.",
            tech: "Luau, Roblox Studio"
          },
          {
            title: "Systemarchitektur",
            desc: "Daten und Komponenten so organisieren, dass ein Projekt verständlich bleibt.",
            tech: "System Design, CI/CD"
          }
        ]
      },
      experience: {
        badge: "Erfahrung",
        title: "Mein beruflicher Werdegang.",
        desc: "Einige Projekte und Stationen, die mich zum Schwerpunkt Roblox-Entwicklung und Gameplay-Systeme geführt haben.",
        items: [
          {
            year: "2025 - Heute",
            role: "Spieleentwickler & Luau-Entwickler",
            company: "Roblox",
            desc: "Entwicklung komplexer Spielsysteme, immersiver Benutzeroberflächen und fortschrittlicher Multiplayer-Mechaniken auf der Roblox-Plattform. Wichtiger Beitrag zum Spiel French Donations (über 2,5 Millionen Besuche)."
          },
          {
            year: "2023 - Heute",
            role: "Unabhängiger Fullstack-Entwickler",
            company: "Freiberuflich",
            desc: "Erstellung moderner Webanwendungen mit React, Node.js und MySQL. Entwurf flüssiger, sicherer und leistungsoptimierter Benutzeroberflächen."
          },
          {
            year: "2020 - 2022",
            role: "Python Entwickler",
            company: "Persönliche Projekte",
            desc: "Erstellung leistungsstarker Discord-Bots, Automatisierungsskripte und verschiedener Datenanalysetools mit Python."
          }
        ]
      },
      techstack: {
        badge: "Technologie-Stack",
        title: "Die Technologien, die ich täglich nutze.",
        desc: "Roblox und Luau stehen im Mittelpunkt meiner Arbeit. Je nach Projekt ergänzen Web- und Backend-Technologien das Ganze.",
        categories: [
          {
            title: "Backend & Daten",
            skills: [
              { name: "Python", desc: "Erstellung von Discord-Bots, Automatisierungsskripten und verschiedenen Datenanalysetools." },
              { name: "Node.js", desc: "Architektur von Hochleistungs-APIs und Backend-Diensten." },
              { name: "MySQL", desc: "Entwurf, Verwaltung und Optimierung relationaler Datenbanken." }
            ]
          },
          {
            title: "Frontend & Web",
            skills: [
              { name: "React", desc: "Entwicklung interaktiver, flüssiger und moderner Benutzeroberflächen." },
              { name: "TypeScript", desc: "Robuste, wartbare und stark typisierte Webentwicklung." },
              { name: "JavaScript", desc: "Komplexe Anwendungslogik und Webdynamik." },
              { name: "HTML5/CSS3", desc: "Fortgeschrittene semantische Struktur, responsives Design und Animationen." }
            ]
          },
          {
            title: "Spieleentwicklung & Mobile",
            skills: [
              { name: "Luau", desc: "Entwicklung komplexer Spielsysteme und fortschrittlicher Mechaniken auf Roblox." },
              { name: "Lua", desc: "Systementwicklung, Skripterstellung und Integrationen für Videospiele." },
              { name: "Dart", desc: "Erstellung leistungsstarker plattformübergreifender mobiler Anwendungen." }
            ]
          },
          {
            title: "Werkzeuge",
            skills: [
              { name: "Git", desc: "Versionierung, effektive Zusammenarbeit und Quellcodeverwaltung." },
              { name: "VS Code", desc: "Hauptcode-Editor, für Web wie für Luau." },
              { name: "Rojo", desc: "Synchronisierung von Luau-Skripten zwischen VS Code und Roblox Studio." }
            ]
          },
          {
            title: "Sprachen",
            skills: [
              { name: "Französisch", desc: "Muttersprache" },
              { name: "Englisch", desc: "Fließend" },
              { name: "Deutsch", desc: "Mittelstufe" }
            ]
          }
        ]
      },
      projects: {
        badge: "Portfolio",
        title: "Ausgewählte Projekte.",
        desc: "Einige Roblox- und Webprojekte mit Einblicken in die Systeme und Tools, an denen ich mitgearbeitet habe.",
        btn_visit: "Projekt besuchen",
        btn_code: "Quellcode"
      },
      projects_data: {
        "school-rp-fr": {
          title: "The School RP FR",
          category: "Roblox Entwicklung",
          description: "Französischsprachiges Schul-Rollenspiel auf Roblox. Entwicklung von Gameplay- und Interaktionssystemen.",
          longDescription: "The School RP FR ist ein immersives Roblox-Erlebnis, das das Schulleben simuliert. Als leitender Entwickler entwarf ich die gesamte Spielarchitektur, um Hunderte von gleichzeitigen Spielern zu unterstützen. Ich arbeitete an der Integration komplexer Systeme wie Zeitplanverwaltung, Spielerinteraktionen und einem vollständigen Wirtschaftssystem.",
          features: [
            "Interaktives Klassensystem mit pädagogischen Minispielen",
            "Dynamisches Rollenmanagement (Schüler, Lehrer, Direktor)",
            "Verbesserungen der Datenbankleistung",
            "Skriptoptimierung zur Reduzierung von Serververzögerungen"
          ]
        },
        "french-donations": {
          title: "French Donations",
          category: "Roblox Systeme",
          description: "Erstellung von Event-, Sanktions- und Inventarsystemen.",
          longDescription: "Bei French Donations fungierte ich als Lead System Developer. Ich entwarf ein komplettes Ökosystem zur Automatisierung der Spielerverwaltung und zur Bereicherung der Benutzererfahrung. Dies umfasst eine autonome Sanktions-Engine, ein optimiertes Inventarsystem für die Datenpersistenz und interaktive Eventmodule.",
          features: [
            "Interaktiver Adventskalender für ein Weihnachtsevent mit täglichen Belohnungen",
            "Inventarsystem kompatibel mit den verschiedenen Minispielen",
            "Automatische Sanktionsprotokolle über Discord-Webhooks für das Personal"
          ]
        },
        "bomb-duels": {
          title: "Bomb Duels",
          category: "Roblox · Duell-Spiel",
          description: "Ein Duell-Spiel auf Roblox: Gib die Bombe an deinen Gegner weiter, bevor der Countdown abläuft – sonst explodiert sie.",
          longDescription: "Ein Duell-Spiel auf Roblox: Gib die Bombe an deinen Gegner weiter, bevor der Countdown abläuft – sonst explodiert sie.",
          features: []
        },
        "railway-tycoon": {
          title: "2D-Eisenbahn-Tycoon",
          category: "Roblox-Spiel",
          description: "Ein 2D-Tycoon rund um Zuglinien. Das Spiel befindet sich derzeit in Entwicklung.",
          longDescription: "Ein 2D-Tycoon rund um Zuglinien. Das Spiel befindet sich derzeit in Entwicklung.",
          features: []
        }
      },
      project_detail: {
        back: "Zurück zu Projekten",
        features: "Hauptmerkmale",
        links: "Projekt-Links",
        view_project: "Projekt ansehen",
        view_code: "Code ansehen"
      },
      not_found: {
        eyebrow: "Seite nicht gefunden",
        title: "Diese Seite gibt es nicht.",
        description: "Dieser Link führt zu keiner Seite in diesem Portfolio. Kehren Sie zur Startseite zurück.",
        home: "Zur Startseite"
      },
      contact: {
        badge: "Kontakt",
        title: "Sprechen wir über ein Projekt.",
        desc: "Eine Frage zu meiner Arbeit, eine Spielidee oder ein Webprojekt? Schreib mir gern, dann können wir darüber sprechen.",
        location: "Standort",
        city: "Lille, Frankreich",
        form_note: "Ein wenig Kontext hilft mir, Ihre Nachricht einzuordnen. Pflichtfelder müssen ausgefüllt werden.",
        form: {
          name: "Vollständiger Name",
          name_placeholder: "Ihr Name",
          email: "E-Mail",
          email_placeholder: "ihre@email.com",
          subject: "Betreff",
          subject_placeholder: "Betreff Ihrer Nachricht",
          message: "Nachricht",
          message_placeholder: "Beschreiben Sie Ihr Projekt oder Ihre Bedürfnisse...",
          submit: "Nachricht senden",
          error_title: "Fehler",
          error_desc: "Bitte füllen Sie alle erforderlichen Felder aus.",
          success_title: "Nachricht gesendet!",
          success_desc: "Ich werde mich so schnell wie möglich bei Ihnen melden."
        },
        footer: "Alle Rechte vorbehalten.",
        legal: "Impressum"
      },
      gdpr: {
        title: "Datenschutz und Cookie-Zustimmung",
        desc: "Wir verwenden wesentliche Cookies, um sicherzustellen, dass unsere Website ordnungsgemäß funktioniert. Es werden keine personenbezogenen Daten verkauft.",
        link: "Datenschutzerklärung",
        accept: "Akzeptieren",
        decline: "Ablehnen"
      },
      legal: {
        title: "Impressum",
        back: "Zurück zur Startseite",
        sections: [
          {
            title: "1. Herausgeber der Website",
            content: "Diese Website ist ein persönliches Portfolio, das von einer Einzelperson für nichtkommerzielle Zwecke veröffentlicht wird."
          },
          {
            title: "2. Hosting",
            content: "Diese Website wird von Vercel Inc. gehostet."
          },
          {
            title: "3. Geistiges Eigentum",
            content: "Diese gesamte Website unterliegt der französischen und internationalen Gesetzgebung zum Urheberrecht und zum geistigen Eigentum. Alle Vervielfältigungsrechte sind vorbehalten, auch für herunterladbare Dokumente sowie ikonografische und fotografische Darstellungen. Die Vervielfältigung dieser Website oder Teilen davon auf einem elektronischen Medium ist ohne ausdrückliche Genehmigung des Veröffentlichungsdirektors strengstens untersagt."
          },
          {
            title: "4. Schutz personenbezogener Daten",
            content: "Diese Website sammelt ohne das Wissen des Benutzers keine personenbezogenen Daten. Die über das Kontaktformular erfassten Informationen (Name, E-Mail) werden nur zur Beantwortung Ihrer Anfrage verwendet und niemals an Dritte weitergegeben. Gemäß dem Gesetz 'Informatique et Libertés' haben Sie das Recht auf Zugang, Änderung und Löschung Ihrer Daten."
          }
        ]
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "fr", // default language
    fallbackLng: "fr",
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;