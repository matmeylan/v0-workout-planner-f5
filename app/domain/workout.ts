import {Dumbbell, Heart, Video, Zap} from "lucide-react";

export interface Week {
  title: string;
  description: string;
  startDate: Date;
  endDate: Date;
  sessions: Session[];
}

export interface Session {
  type: string;
  icon: any; // eslint-disable-line
  color: string;
  exercises: AnyExercise[];
}

export type AnyExercise = Exercise | IntervalRunning | Tabata | YouTubeVideo;

export interface Exercise {
  name: string;
  duration: string;
  description?: string;
}

export interface IntervalRunning extends Exercise {
  type: "intervals";
  intervals: {
    hard: {
      duration: string;
      description: string;
    };
    easy: {
      duration: string;
      description: string;
    };
    rest?: string;
  };
}

export interface Tabata extends Exercise {
  type: "tabata";
  details: string[];
  rest: string;
}

export interface YouTubeVideo extends Exercise {
  type: "youtube";
  videoUrl: string;
}

export const workoutData: Record<number, Week> = {
  1: {
    title: "Semaine 1",
    description: "Base d'endurance et introduction",
    startDate: new Date(2025, 5, 11), // June 11, 2025
    endDate: new Date(2025, 5, 17), // June 17, 2025
    sessions: [
      {
        type: "Endurance",
        icon: Heart,
        color: "bg-green-500",
        exercises: [
          {
            name: "Footing en zone 2",
            duration: "45 min",
            description: "Rythme confortable, conversation possible",
          },
        ],
      },
      {
        type: "Seuil",
        icon: Zap,
        color: "bg-orange-500",
        exercises: [
          {
            name: "Échauffement",
            duration: "10 min",
            description: "Footing léger",
          },
          {
            type: "intervals",
            name: "Intervalles",
            duration: "6 répétitions",
            description: "Alternance course intense / course légère",
            intervals: {
              hard: {
                duration: "30 sec",
                description: "Course intense (Zone 5 - à fond)",
              },
              easy: {
                duration: "30 sec",
                description: "Course légère (récupération active)",
              },
              rest: "2 min récup après 3 blocs",
            },
          },
        ],
      },
      {
        type: "Renforcement",
        icon: Dumbbell,
        color: "bg-purple-500",
        exercises: [
          {
            name: "Échauffement",
            duration: "",
            description: "ABC de course (comme en match)",
          },
          {
            type: "tabata",
            name: "Circuit poids du corps",
            duration: "4 tours",
            details: [
              "10 squats jump",
              "10 fentes sautées (par jambe)",
              "30s mountain climbers",
              "45s planche dynamique",
            ],
            rest: "1min récup",
          },
        ],
      },
    ],
  },
  2: {
    title: "Semaine 2",
    description: "Progression et intensité",
    startDate: new Date(2025, 5, 18), // June 18, 2025
    endDate: new Date(2025, 5, 24), // June 24, 2025
    sessions: [
      {
        type: "Endurance",
        icon: Heart,
        color: "bg-green-500",
        exercises: [
          {
            name: "Vélo ou footing zone 2",
            duration: "50 min",
            description: "Rythme confortable",
          },
        ],
      },
      {
        type: "Seuil ou Match Amical",
        icon: Zap,
        color: "bg-orange-500",
        exercises: [
          {
            name: "Échauffement",
            duration: "10 min",
            description: "Footing léger",
          },
          {
            name: "Intervalles",
            type: "intervals",
            duration: "6 répétitions",
            description: "Alternance course intense / course légère",
            intervals: {
              hard: {
                duration: "45 sec",
                description: "Course intense (Zone 5 - à fond)",
              },
              easy: {
                duration: "1min30",
                description: "Course légère (récupération active)",
              },
            },
          },
        ],
      },
      {
        type: "Renforcement",
        icon: Dumbbell,
        color: "bg-purple-500",
        exercises: [
          {
            name: "Échauffement",
            duration: "10 min",
            description: "Footing léger",
          },
          {
            name: "Circuit",
            duration: "4 tours",
            rest: "1min récup",
            details: [
              "5 sprints 10 m",
              "10 fentes bulgares avec saut",
              "10 fentes sautées",
              "1min squat hold",
            ],
          },
        ],
      },
    ],
  },
  3: {
    title: "Semaine 3",
    description: "Montée en charge",
    startDate: new Date(2025, 5, 25), // June 25, 2025
    endDate: new Date(2025, 6, 1), // July 1, 2025
    sessions: [
      {
        type: "Endurance",
        icon: Heart,
        color: "bg-green-500",
        exercises: [
          {
            name: "Footing vallonné (Zone 2)",
            duration: "55 min",
            description:
              "Terrain avec un peu de dénivelé, rythme conversationnel",
          },
        ],
      },
      {
        type: "Seuil",
        icon: Zap,
        color: "bg-orange-500",
        exercises: [
          {
            name: "Échauffement",
            duration: "12 min",
            description: "Footing + ABC de course (comme en match)",
          },
          {
            name: "Intervalles 30/30",
            duration: "8 répétitions",
            description: "Course intense / course lente",
            intervals: {
              hard: {
                duration: "30 sec",
                description: "Course en zone 5",
              },
              easy: {
                duration: "30 sec",
                description: "Course très lente ou marche active",
              },
              rest: "2 min après 4 répétitions",
            },
          },
        ],
      },
      {
        type: "Renforcement",
        icon: Dumbbell,
        color: "bg-purple-500",
        exercises: [
          {
            name: "Échauffement",
            duration: "10 min",
            description: "ABC de course",
          },
          {
            type: "tabata",
            name: "Circuit explosivité",
            duration: "4 tours",
            rest: "1min30 récup",
            details: [
              "8 squats sautés",
              "12 fentes latérales dynamiques (par côté)",
              "6 burpees avec saut haut",
            ],
          },
          {
            type: "tabata",
            name: "Gainage",
            duration: "3 tours",
            rest: "30s récup",
            details: [
              "45s gainage latéral dynamique",
              "45s superman assymétrique (bras et jambe opposée qui se lèvent",
              "Exercice d'abdo jusqu'à sensation de brûlure (exercice différent par tour)",
            ],
          },
        ],
      },
    ],
  },
  4: {
    title: "Semaine 4",
    description: "Pyramide",
    startDate: new Date(2025, 6, 2), // July 2, 2025
    endDate: new Date(2025, 6, 8), // July 8, 2025
    sessions: [
      {
        type: "Endurance",
        icon: Heart,
        color: "bg-green-500",
        exercises: [
          {
            name: "Footing ou vélo Zone 2",
            duration: "55 min",
            description: "Sortie longue à allure constante, rythme facile",
          },
          {
            name: "Gainage statique ventral + latéral",
            duration: "5 min",
            description:
              "Alterner ventral, latéral et pause. 5 minute de position gainage",
          },
        ],
      },
      {
        type: "Seuil",
        icon: Zap,
        color: "bg-orange-500",
        exercises: [
          {
            name: "Échauffement",
            duration: "12 min",
            description: "Footing léger + exercices de mobilité",
          },
          {
            name: "Pyramide",
            duration: "1 tour",
            description: `Sprints, 1min de pause entre chaque sprint:
              100m, 200m, 400m, 400m, 200m, 100m`,
          },
          {
            name: "Gainage",
            duration: "3 tours",
            rest: "30s récup",
            details: [
              "45s gainage ventral dynamique",
              "30s gainage latéral dynamique",
              "45s de ponts fessiers dynamique (descendre le plus bas possible et remonter)",
            ],
          },
        ],
      },
      {
        type: "Renforcement",
        icon: Dumbbell,
        color: "bg-purple-500",
        exercises: [
          {
            name: "Échauffement",
            duration: "10 min",
            description:
              "ABC + activation bas du corps (battements jambes, sauts sur place)",
          },
          {
            name: "Circuit pliométrique",
            duration: "4 tours",
            rest: "1min30 récup",
            details: [
              "5 bonds horizontaux explosifs",
              "10 sauts pieds joints latéraux",
              "30s step-up sautés (par jambe)",
              "30s burpees",
            ],
          },
        ],
      },
    ],
  },
  5: {
    title: 'Semaine 5',
    description: 'Récupération active',
    startDate: new Date(2025, 6, 9), // July 9, 2025
    endDate: new Date(2025, 6, 15), // July 15, 2025
    sessions: [
      {
        type: 'Endurance',
        icon: Heart,
        color: 'bg-green-500',
        exercises: [
          {
            name: 'Easy run (Zone 1-2)',
            duration: '45 min',
            description: 'Course à très faible intensité, rythme très facile',
          },
        ],
      },
      {
        type: 'Endurance',
        icon: Zap,
        color: 'bg-orange-500',
        exercises: [
          {
            name: 'Footing tempo (Zone 3)',
            duration: '35 min',
            description: 'Course continue à intensité modérée, maintien d’un bon rythme',
          },
        ],
      },
      {
        type: 'Renforcement',
        icon: Dumbbell,
        color: 'bg-purple-500',
        exercises: [
          {
            name: 'Circuit renfo gainage & jambes',
            duration: '3 tours',
            description: 'Travail contrôlé, sans explosivité',
            type: 'tabata',
            rest: '1min récup',
            details: [
              '45s chaise contre un mur',
              '45s gainage ventral',
              '30s squats lents',
              '45s gainage latéral (droite)',
              '45s gainage latéral (gauche)',
              '30s pont fessier au sol',
            ],
          },
        ],
      },
    ],
  },
  6: {
    title: 'Semaine 6',
    description: 'Montée en intensité',
    startDate: new Date(2025, 6, 16), // July 16, 2025
    endDate: new Date(2025, 6, 22), // July 22, 2025
    sessions: [
      {
        type: 'Endurance',
        icon: Heart,
        color: 'bg-green-500',
        exercises: [
          {
            name: 'Footing vallonné (Zone 2)',
            duration: '60 min',
            description: 'Sortie longue avec un peu de dénivelé, rythme conversationnel',
          },
        ],
      },
      {
        type: 'Seuil',
        icon: Zap,
        color: 'bg-orange-500',
        exercises: [
          {
            name: 'Échauffement',
            duration: '12 min',
            description: 'Footing + mobilisation articulaire',
          },
          {
            type: 'intervals',
            name: 'Intervalles 60/120',
            duration: '6 répétitions',
            description: 'Effort long, récupération active',
            intervals: {
              hard: {
                duration: '60 sec',
                description: 'Course en zone 4-5, maintien d’un tempo intense',
              },
              easy: {
                duration: '120 sec',
                description: 'Marche ou footing très léger',
              },
              rest: '2 min entre les blocs de 3 répétitions',
            },
          },
          {
            name: 'Retour au calme',
            duration: '5 min',
            description: 'Marche + respiration contrôlée',
          },
        ],
      },
      {
        type: 'Renforcement',
        icon: Dumbbell,
        color: 'bg-purple-500',
        exercises: [
          {
            name: 'Échauffement actif',
            duration: '10 min',
            description: 'Sauts sur place, mobilisations, fentes dynamiques',
          },
          {
            type: 'tabata',
            name: 'Circuit explosivité',
            duration: '4 tours',
            rest: '1min30 récup',
            details: [
              '20s squats sautés',
              '30s fentes sautées (alternées)',
              '30s burpees',
              '30s squats bulgares sautés',
            ],
          },
          {
            type: 'tabata',
            name: 'Gainage dynamique',
            duration: '3 tours',
            rest: '1m récup',
            details: [
              '30s gainage planche dynamique',
              '30s mountain climbers',
              '30s superman',
              '30s pont fessier au sol',
            ],
          },
        ],
      },
    ],
  },
  7: {
    title: 'Semaine 7',
    description: 'Persistence et continuité',
    startDate: new Date(2025, 6, 23),
    endDate: new Date(2025, 6, 29),
    sessions: [
      {
        type: 'Endurance',
        icon: Heart,
        color: 'bg-green-500',
        exercises: [
          {
            name: 'Footing vallonné (Zone 2)',
            duration: '60 min',
            description: 'Sortie longue avec un peu de dénivelé, rythme conversationnel',
          },
        ],
      },
      {
        type: 'Seuil',
        icon: Zap,
        color: 'bg-orange-500',
        exercises: [
          {
            name: 'Échauffement',
            duration: '10 min',
            description: 'Footing',
          },
          {
            type: 'intervals',
            name: 'Intervales 2/3',
            duration: '6 répétitions',
            description: 'Effort long, récupération active',
            intervals: {
              hard: {
                duration: '2 min',
                description: 'Course en zone 4-5, maintien d’un tempo intense',
              },
              easy: {
                duration: '3 min',
                description: 'Marche ou footing léger',
              },
            },
          },
          {
            name: 'Retour au calme',
            duration: '10 min',
            description: 'Marche + respiration contrôlée',
          },
        ],
      },
      {
        type: "Renforcement",
        icon: Video,
        color: "bg-red-500",
        exercises: [
          {
            type: "youtube",
            name: "Séance renforcement membres inf.",
            duration: "25 min",
            videoUrl: "https://www.youtube.com/watch?v=B36I0vT-OnE",
          },
        ],
      },
    ],
  },
  8: {
    title: 'Semaine 8',
    description: 'Consolidation du travail aérobie et explosif',
    startDate: new Date(2025, 6, 30),
    endDate: new Date(2025, 7, 5),
    sessions: [
      {
        type: 'Endurance',
        icon: Heart,
        color: 'bg-green-500',
        exercises: [
          {
            name: 'Footing récupération (Zone 1)',
            duration: '50 min',
            description: 'Course très facile pour favoriser la récupération active',
          },
        ],
      },
      {
        type: 'Seuil',
        icon: Zap,
        color: 'bg-orange-500',
        exercises: [
          {
            name: 'Échauffement progressif',
            duration: '10 min',
            description: 'Footing + mobilisation articulaire',
          },
          {
            type: 'intervals',
            name: 'Intervales 3/2',
            duration: '6 à 8 répétitions',
            description: 'Effort intense court, récupération équivalente',
            intervals: {
              hard: {
                duration: '3 min',
                description: 'Course rapide (zone 4-5), sans sprint',
              },
              easy: {
                duration: '2 min',
                description: 'Course lente ou footing léger',
              },
              rest: '2 min de récup à la moitié',
            },
          },
          {
            name: 'Retour au calme',
            duration: '5 min',
            description: 'Marche + étirements légers',
          },
        ],
      },
      {
        type: 'Renforcement',
        icon: Dumbbell,
        color: 'bg-purple-500',
        exercises: [
          {
            name: 'Échauffement mobilité + activation',
            duration: '10 min',
            description: 'Mobilisation des hanches, squats dynamiques, jumping jacks',
          },
          {
            type: 'tabata',
            name: 'Circuit explosivité jambes',
            duration: '3 tours',
            rest: '1min30 récup',
            details: [
              '30s box jumps ou squats sautés',
              '30s fentes sautées avec rotation',
              '30s burpees',
              '30s planche + genoux poitrine rapide',
            ],
          },
          {
            type: 'tabata',
            name: 'Core & stabilité',
            duration: '3 tours',
            rest: '1min récup',
            details: [
              '30s gainage latéral dynamique (droite)',
              '30s gainage latéral dynamique (gauche)',
              '30s hollow hold',
              '30s pont fessier une jambe (alterner)',
            ],
          },
        ],
      },
    ],
  },
  9: {
    title: "Semaine 9",
    description: "Intensité et endurance accrue",
    startDate: new Date("2025-08-06T00:00:00Z"),
    endDate: new Date("2025-08-12T00:00:00Z"),
    sessions: [
      {
        type: "Endurance",
        icon: Heart,
        color: "bg-green-500",
        exercises: [
          {
            name: "Footing vallonné soutenu (Zone 2-3)",
            duration: "65 min",
            description: "Sortie plus longue que d’habitude, rythme fluide, quelques relances en montée"
          }
        ]
      },
      {
        type: "Seuil",
        icon: Zap,
        color: "bg-orange-500",
        exercises: [
          {
            name: "Échauffement progressif",
            duration: "12 min",
            description: "Footing + exercices de gammes athlétiques"
          },
          {
            type: "intervals",
            name: "Intervalles 2/1",
            duration: "6 répétitions",
            description: "Travail au-dessus du seuil avec récupération courte",
            intervals: {
              hard: {
                duration: "2 min",
                description: "Course intense (zone 4-5), régulier et contrôlé"
              },
              easy: {
                duration: "1 min",
                description: "Footing léger actif"
              }
            }
          },
          {
            name: "Retour au calme",
            duration: "8 min",
            description: "Marche + étirements dynamiques"
          }
        ]
      },
      {
        type: "Renforcement",
        icon: Dumbbell,
        color: "bg-purple-500",
        exercises: [
          {
            name: "Activation dynamique",
            duration: "8 min",
            description: "Squats dynamiques, fentes marchées, high knees"
          },
          {
            type: "tabata",
            name: "Plyométrie avancée",
            duration: "4 tours",
            rest: "1min30 récup",
            details: [
              "30s box jumps hauts ou squat jumps",
              "30s fentes sautées",
              "30s burpees avec saut haut",
              "30s mountain climbers explosifs"
            ]
          },
          {
            type: "tabata",
            name: "Core dynamique",
            duration: "3 tours",
            rest: "1min récup",
            details: [
              "30s gainage latéral avec hanche qui monte/descend (droite)",
              "30s gainage latéral avec hanche qui monte/descend (gauche)",
              "30s hollow rocks",
              "30s planche avec déplacement latéral"
            ]
          }
        ]
      }
    ]
  },
  10: {
    title: "Semaine 10",
    description: "Dernière semaine – intensité maximale et affûtage final",
    startDate: new Date("2025-08-13T00:00:00Z"),
    endDate: new Date("2025-08-19T00:00:00Z"),
    sessions: [
      {
        type: "Endurance",
        icon: Heart,
        color: "bg-green-500",
        exercises: [
          {
            name: "Footing actif (Zone 2)",
            duration: "55 min",
            description: "Course en aisance respiratoire avec 6 accélérations de 20s"
          }
        ]
      },
      {
        type: "Seuil",
        icon: "Zap",
        color: "bg-orange-500",
        exercises: [
          {
            name: "Échauffement complet",
            duration: "12 min",
            description: "Footing progressif + éducatifs de course"
          },
          {
            type: "intervals",
            name: "Fractionné court 30/30",
            duration: "2 blocs de 8 répétitions",
            description: "Effort très intense suivi de récup égale, récupération plus longue entre les blocs",
            intervals: {
              hard: {
                duration: "30 s",
                description: "Sprint ou course en zone 5"
              },
              easy: {
                duration: "30 s",
                description: "Course lente ou marche active"
              },
              rest: "3 min entre les blocs"
            }
          },
          {
            name: "Retour au calme",
            duration: "8 min",
            description: "Marche + respiration profonde"
          }
        ]
      },
      {
        type: "Renforcement",
        icon: Dumbbell,
        color: "bg-purple-500",
        exercises: [
          {
            name: "Activation dynamique",
            duration: "6 min",
            description: "Mobilité et échauffement articulaire"
          },
          {
            type: "tabata",
            name: "Explosivité finale",
            duration: "4 tours",
            rest: "1min récup",
            details: [
              "30s squats sautés",
              "30s burpees",
              "30s fentes sautées",
              "30s planche dynamique avec genoux poitrine"
            ]
          },
          {
            type: "tabata",
            name: "Core & gainage",
            duration: "3 tours",
            rest: "1min récup",
            details: [
              "30s gainage latéral (droite)",
              "30s gainage latéral (gauche)",
              "30s hollow hold",
              "30s pont fessier une jambe"
            ]
          }
        ]
      }
    ]
  }
};
