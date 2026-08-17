import {
  BusinessInfo,
  StatItem,
  ServiceItem,
  PricingItem,
  WhyUsItem,
  ZoneData,
  FAQItem,
  TestimonialItem,
  BlogPost,
} from "@/types";

export const businessInfo: BusinessInfo = {
  name: "Elec-Paris",
  companyName: "DESA Services",
  phone: "01 45 25 07 33",
  phoneRaw: "0145250733",
  phoneLink: "tel:+33145250733",
  hours: "24h/24, 7j/7 pour les urgences",
  officeHours: "Lun-Ven 8h-19h (standard)",
  zone: "Paris (75) & Hauts-de-Seine (92)",
  experience: 20,
  email: "contact@elec-paris.fr",
};

export const stats: StatItem[] = [
  { value: 20, suffix: "+", label: "Ans d'expérience" },
  { value: 15000, suffix: "+", label: "Interventions" },
  { value: 98, suffix: "%", label: "Clients satisfaits" },
  { value: 24, suffix: "/24", label: "Urgences 7j/7" },
];

export const services: ServiceItem[] = [
  {
    slug: "depannage-urgent",
    title: "Dépannage électrique urgent",
    shortDesc: "Panne de courant, disjoncteur qui saute, court-circuit ? Intervention rapide 24h/24 sur Paris et le 92.",
    fullDesc: "Une coupure générale ou un problème de disjoncteur exige un dépannage réactif et sécurisé. Nos électriciens certifiés interviennent en moins d'une heure 24h/24 et 7j/7 sur Paris (75) et le département des Hauts-de-Seine (92).",
    icon: "Zap",
    urgent: true,
    features: [
      "Intervention en moins d'1 heure",
      "Disponible 24h/24 & 7j/7",
      "Recherche et neutralisation du danger immédiat",
      "Remplacement de disjoncteur et plombs sur place",
    ],
  },
  {
    slug: "mise-aux-normes",
    title: "Mise aux normes NFC 15-100",
    shortDesc: "Installation conforme aux normes en vigueur. Diagnostic complet et certification de mise en conformité.",
    fullDesc: "La norme NF C 15-100 régit la sécurité des installations électriques basses tensions en France. Nous réalisons la remise aux normes complète de votre tableau, circuits, prises de terre et disjoncteurs différentiels 30mA.",
    icon: "ShieldCheck",
    urgent: false,
    features: [
      "Tableau électrique aux normes NF C 15-100",
      "Ajout d'interrupteurs différentiels 30mA",
      "Mise à la terre et liaisons équipotentielles",
      "Attestation Consuel pour rénovation lourde",
    ],
  },
  {
    slug: "recherche-pannes",
    title: "Recherche de pannes",
    shortDesc: "Localisation précise des défauts électriques. Multimètre, testeurs et expertise pour un diagnostic fiable.",
    fullDesc: "Les pannes intermittentes ou les fuites de courant vers la terre nécessitent un diagnostic méticuleux. Nous utilisons du matériel de mesure de pointe pour isoler le circuit défaillant sans détériorer votre logement.",
    icon: "Search",
    urgent: false,
    features: [
      "Diagnostic précis avec multimètre & contrôleur d'isolement",
      "Détection des courts-circuits cachés",
      "Isolation des circuits défectueux",
      "Devis correctif détaillé sans surprise",
    ],
  },
  {
    slug: "installation-renovation",
    title: "Installation & rénovation",
    shortDesc: "Tableau électrique, prises, interrupteurs, éclairage, convecteurs. Travaux neufs et rénovation complète.",
    fullDesc: "Que vous rénoviez un appartement haussmannien ou un local commercial, nos électriciens conçoivent et posent des installations électriques modernes, esthétiques et évolutives.",
    icon: "Wrench",
    urgent: false,
    features: [
      "Rénovation complète d'appartements et maisons",
      "Création de nouvelles lignes électriques",
      "Pose de prises, interrupteurs et va-et-vient",
      "Éclairage LED encastré et domotique de base",
    ],
  },
  {
    slug: "protection-incendie",
    title: "Protection incendie & sécurité",
    shortDesc: "Sécurisation de votre habitation ou local professionnel. Détecteurs, mise à la terre, sécurisation des circuits.",
    fullDesc: "Les surchauffes électriques sont la première cause d'incendie domestique. Nous sécurisons vos circuits électriques avec des parafoudres, disjoncteurs adaptés et détecteurs autonomes d'avertisseur de fumée (DAAF).",
    icon: "Flame",
    urgent: false,
    features: [
      "Installation de parafoudres de tableau",
      "Protection contre les surintensités et surtensions",
      "Détecteurs de fumée et alarme incendie",
      "Contrôle thermique des connexions du tableau",
    ],
  },
  {
    slug: "courant-faible-triphase",
    title: "Courant faible & triphasé",
    shortDesc: "Interventions sur installations industrielles, triphasé, haute et basse tension. Courant faible (VMC, interphones).",
    fullDesc: "Spécialiste du triphasé 400V et du courant faible. Nous assurons l'équilibrage de phases pour éviter les disjonctions et installons vos systèmes d'interphonie, digicodes et VMC.",
    icon: "Cpu",
    urgent: false,
    features: [
      "Équilibrage des phases en triphasé 400V",
      "Installation de VMC simples et double flux",
      "Interphonie, contrôle d'accès et gâche électrique",
      "Câblage réseau RJ45 et baie de brassage",
    ],
  },
  {
    slug: "diagnostic-securite",
    title: "Diagnostic sécurité avant achat",
    shortDesc: "Évaluez la conformité électrique de votre futur bien immobilier à Paris ou dans les Hauts-de-Seine.",
    fullDesc: "Avant d'acheter ou d'investir, un diagnostic indépendant par un artisan expérimenté vous évite de mauvaises surprises. Rapport détaillé sur l'état du tableau, des fils et de la prise de terre.",
    icon: "FileCheck",
    urgent: false,
    features: [
      "Inspections minutieuse du tableau et appareillages",
      "Contrôle de la sécurité des zones humides (salles de bain)",
      "Estimation du coût de mise en conformité",
      "Rapport écrit remis sous 24 à 48 heures",
    ],
  },
  {
    slug: "tableau-electrique",
    title: "Remplacement de tableau électrique",
    shortDesc: "Remplacez votre ancien tableau à fusibles par un coffret moderne sécurisé avec disjoncteurs magnétothermiques.",
    fullDesc: "Les vieux tableaux à fusibles en porcelaine ou à plombs ne répondent plus aux exigences modernes. Nous réorganisons votre coffret avec étiquetage clair et disjoncteurs automatiques.",
    icon: "Boxes",
    urgent: false,
    features: [
      "Suppression des anciens fusibles à plomb",
      "Installation de disjoncteurs divisionnaires monoblocs",
      "Rangement et repérage clair de chaque départ de circuit",
      "Composants certifiés Legrand, Schneider ou Hager",
    ],
  },
  {
    slug: "eclairage-prises",
    title: "Éclairage & Prises de courant",
    shortDesc: "Ajout de prises murales, interrupteurs variateurs, spots intégrés LED et luminaires d'extérieur.",
    fullDesc: "Manque de prises dans le salon ? Besoins de spots encastrés dans la cuisine ? Nous installons vos appareillages avec saignées propres ou sous moulures discrètes.",
    icon: "Lightbulb",
    urgent: false,
    features: [
      "Ajout de prises de courant avec terre (16A/20A)",
      "Remplacement de prises endommagées ou vétustes",
      "Pose de spots LED à encastrer et variateurs",
      "Éclairage extérieur étanche IP65",
    ],
  },
  {
    slug: "chauffage-convecteurs",
    title: "Chauffage électrique & Séche-serviettes",
    shortDesc: "Installation et remplacement de radiateurs à inertie, régulateurs thermiques et sèche-serviettes.",
    fullDesc: "Optimisez vos factures d'énergie en remplaçant vos vieux 'grille-pains' par des radiateurs électriques à inertie séche ou fluide caloporteur avec programmateur connecté.",
    icon: "Thermometer",
    urgent: false,
    features: [
      "Conseil et dimensionnement de la puissance requise",
      "Pose de radiateurs à inertie certifiés NF Électricité",
      "Raccordement sur lignes dédiées sécurisées",
      "Programmateurs et thermostats d'ambiance",
    ],
  },
];

export const pricing: PricingItem[] = [
  {
    title: "Diagnostic & devis",
    price: "Gratuit",
    unit: "",
    description: "Devis gratuit et sans engagement avant tout travail. Diagnostic sur place facturé uniquement si intervention refusée.",
    note: "Sur intervention acceptée, le diagnostic est 100% inclus.",
    highlighted: true,
  },
  {
    title: "Forfait dépannage urgent",
    price: "À partir de 120€",
    unit: "TTC",
    description: "Déplacement + 1ère heure de main-d'œuvre sur Paris (75) et Hauts-de-Seine (92).",
    note: "Tarif fixe transparent annoncé au téléphone avant le déplacement.",
    highlighted: false,
  },
  {
    title: "Heure de main-d'œuvre",
    price: "65€",
    unit: "TTC / heure",
    description: "Tarif horaire au-delà du forfait initial. Facturation au quart d'heure d'intervention.",
    note: "Pièces et matériel de remplacement en supplément sur devis d'accord.",
    highlighted: false,
  },
];

export const whyUs: WhyUsItem[] = [
  {
    title: "20 ans d'expertise",
    description: "Plus de deux décennies d'expérience sur Paris et le 92. Un savoir-faire éprouvé par des milliers de chantiers réussis.",
    icon: "Award",
  },
  {
    title: "Intervention 24h/24 & 7j/7",
    description: "Urgence électrique la nuit ou le week-end ? Nos électriciens d'astreinte interviennent sans interruption.",
    icon: "Clock",
  },
  {
    title: "Devis gratuit & sans surprise",
    description: "Transparence totale des tarifs. Le montant est validé avec vous avant d'entamer la moindre manipulation.",
    icon: "Receipt",
  },
  {
    title: "Garantie décennale & Normes",
    description: "Toutes nos prestations respectent scrupuleusement la norme NFC 15-100. Matériel certifié Legrand / Schneider / Hager.",
    icon: "BadgeCheck",
  },
];

export const zones: ZoneData = {
  paris: [
    "Paris 1er", "Paris 2e", "Paris 3e", "Paris 4e", "Paris 5e",
    "Paris 6e", "Paris 7e", "Paris 8e", "Paris 9e", "Paris 10e",
    "Paris 11e", "Paris 12e", "Paris 13e", "Paris 14e", "Paris 15e",
    "Paris 16e", "Paris 17e", "Paris 18e", "Paris 19e", "Paris 20e"
  ],
  hautsDeSeine: [
    "Nanterre", "Boulogne-Billancourt", "Courbevoie", "Asnières-sur-Seine",
    "Colombes", "Rueil-Malmaison", "Issy-les-Moulineaux", "Levallois-Perret",
    "Neuilly-sur-Seine", "Antony", "Clamart", "Meudon", "Suresnes",
    "Puteaux", "Gennevilliers", "Clichy", "Bagneux", "Montrouge",
    "Châtenay-Malabry", "Malakoff", "Vanves", "Sèvres", "Bourg-la-Reine"
  ]
};

export const faq: FAQItem[] = [
  {
    question: "Intervenez-vous en urgence la nuit et le week-end ?",
    answer: "Oui, Elec-Paris (DESA Services) assure une astreinte d'urgence 24h/24 et 7j/7 sur l'ensemble de Paris (75) et des Hauts-de-Seine (92). Pour toute coupure nocturne ou le week-end, le tarif forfaitaire vous est communiqué dès votre appel au 01 45 25 07 33."
  },
  {
    question: "Quels sont vos tarifs pour un dépannage électrique ?",
    answer: "Notre forfait dépannage démarre à 120€ TTC incluant le déplacement et la 1ère heure de main-d'œuvre en journée. L'heure complémentaire est de 65€ TTC. Aucun travail n'est exécuté sans votre accord préalable."
  },
  {
    question: "Êtes-vous agréés, assurés et quelle garantie offrez-vous ?",
    answer: "Absolument. DESA Services est une entreprise d'électricité générale immatriculée avec plus de 20 ans d'expérience. Nous disposons d'une assurance Responsabilité Civile Professionnelle et d'une Garantie Décennale pour les rénovations et installations."
  },
  {
    question: "Dans quel délai pouvez-vous intervenir à mon domicile ?",
    answer: "Pour une urgence vitale (fuite de courant, odeur de brûlé, disjoncteur principal bloqué), nos électriciens arrivent sur place généralement en 30 à 45 minutes sur Paris et la proche banlieue 92."
  },
  {
    question: "Quelle zone couvrez-vous exactement ?",
    answer: "Nous couvrons les 20 arrondissements de Paris (75001 à 75020) ainsi que toutes les communes du département des Hauts-de-Seine (92 : Boulogne, Levallois, Neuilly, Nanterre, Issy, Courbevoie, etc.)."
  },
];

export const testimonials: TestimonialItem[] = [
  {
    name: "Pierre D.",
    location: "Paris 15e",
    text: "Disjoncteur qui sautait sans arrêt un samedi soir. Arrivé en 45 minutes, l'électricien a isolé le court-circuit du ballon d'eau chaude rapidement. Tarif annoncé respecté à l'euro près.",
    rating: 5,
    date: "Il y a 2 semaines",
    serviceCategory: "Dépannage urgent",
  },
  {
    name: "Sophie L.",
    location: "Boulogne-Billancourt (92)",
    text: "Mise aux normes complète du tableau électrique dans un appartement haussmannien. Travail d'une propreté exemplaire, étiquetage clair et explications très pédagogiques. Devis très correct.",
    rating: 5,
    date: "Il y a 1 mois",
    serviceCategory: "Mise aux normes",
  },
  {
    name: "Marc B.",
    location: "Paris 7e",
    text: "Coupure totale d'électricité dans mon restaurant à 22h30. Appel pris direct, électricien sur place dans les 40 min. Diagnostic rapide sur le disjoncteur général. Je garde précieusement ce numéro.",
    rating: 5,
    date: "Il y a 3 semaines",
    serviceCategory: "Urgence commerce",
  },
  {
    name: "Catherine M.",
    location: "Neuilly-sur-Seine (92)",
    text: "Remplacement de mes vieux convecteurs par des radiateurs à inertie et ajout de prises dans la cuisine. Travaux soignés, chantier rendu impeccable. Merci à toute l'équipe Elec-Paris.",
    rating: 5,
    date: "Il y a 2 mois",
    serviceCategory: "Rénovation & Chauffage",
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "norme-nfc-15-100-regles-securite",
    title: "Norme NFC 15-100 : Tout ce qu'il faut savoir pour votre logement à Paris",
    excerpt: "Découvrez les exigences obligatoires de la norme NF C 15-100 pour sécuriser votre installation électrique et éviter les risques d'incendie.",
    category: "Normes & Sécurité",
    date: "12 Janvier 2026",
    readTime: "5 min de lecture",
    author: "Électricien Conseil Elec-Paris",
    content: `La norme NF C 15-100 régit toutes les installations électriques à basse tension en France. Elle s'applique aussi bien aux constructions neuves qu'aux rénovations totales.

### Pourquoi remettre votre installation aux normes ?
À Paris et dans les Hauts-de-Seine, de nombreux logements anciens disposent encore de tableaux à fusibles vétustes sans interrupteurs différentiels 30mA. Cela présente deux risques majeurs :
1. **Électrocution** : l'absence de protection différentielle rapide ne coupe pas le courant en cas de fuite de courant à la terre.
2. **Incendie** : les fils de section insuffisante ou les faux contacts surchauffent et provoquent des départs de feu.

### Les 4 points clés d'un tableau aux normes
- **Disjoncteurs différentiels 30mA** (de type A et AC) pour protéger les personnes.
- **Disjoncteurs divisionnaires** modulaires dimensionnés selon le diamètre des câbles (10A, 16A, 20A, 32A).
- **Prise de terre** conforme avec mesure de la valeur ohmique (< 100 Ohms).
- **Gaine Technique Logement (GTL)** regroupant le coffret électrique et les réseaux de communication.

Pour tout diagnostic de conformité à Paris ou dans le 92, contactez nos électriciens au **01 45 25 07 33**.`
  },
  {
    slug: "disjoncteur-qui-saute-que-faire",
    title: "Disjoncteur qui saute sans arrêt : Origines et solutions d'urgence",
    excerpt: "Votre disjoncteur général ou différentiel saute dès que vous l'enclenchez ? Voici les gestes simples pour identifier l'appareil défectueux.",
    category: "Dépannage & Astuces",
    date: "28 Janvier 2026",
    readTime: "4 min de lecture",
    author: "Électricien Urgence 24h",
    content: `Un disjoncteur qui saute n'est pas une fatalité : c'est un dispositif de sécurité qui joue son rôle en coupant le courant avant l'accident.

### Étape 1 : Identifier le disjoncteur en cause
Ouvrez votre tableau électrique. Si le disjoncteur général (de branchement) a sauté, observez si un interrupteur différentiel 30mA ou un disjoncteur divisionnaire s'est également abaissé.

### Étape 2 : Le test par élimination
1. Abaisser tous les disjoncteurs divisionnaires de la rangée.
2. Réarmer le disjoncteur général ou différentiel.
3. Remonter un à un chaque disjoncteur divisionnaire.
4. Dès que l'un d'eux fait à nouveau sauter le général, vous avez identifié le circuit fautif !

### Étape 3 : Débrancher les appareils
Sur le circuit identifié, débranchez tous les appareils électroménagers ou lampes. Si le disjoncteur remonte, l'un de vos appareils est en court-circuit. S'il saute encore alors que rien n'est branché, le problème provient du câblage ou de la prise elle-même.

**Besoin d'un électricien en urgence ?** Notre service d'urgence 24h/24 intervient sur Paris et 92 au **01 45 25 07 33**.`
  },
  {
    slug: "code-couleur-fils-electriques",
    title: "Comprendre le code couleur des fils électriques dans votre habitation",
    excerpt: "Bleu, rouge, marron, vert/jaune... À quoi correspondent les couleurs des câbles électriques ? Explications claires par nos électriciens.",
    category: "Guide Pratique",
    date: "05 Février 2026",
    readTime: "3 min de lecture",
    author: "Équipe Technique Elec-Paris",
    content: `En électricité, chaque fil possède une couleur spécifique standardisée par la norme NF C 15-100 afin de garantir des interventions en toute sécurité.

### Les couleurs réglementaires actuelles
- **Vert / Jaune (Bicolore)** : Le conducteur de Protection (Terre). Il évite les électrocutions en dérivant le courant de fuite vers le sol.
- **Bleu clair** : Le Neutre. Il permet le retour du courant vers le réseau électrique.
- **Rouge, Marron, Noir ou Gris** : La Phase. C'est le fil sous tension par lequel le courant arrive (230V).

### Attention aux logements anciens à Paris !
Dans les immeubles anciens à Paris bâtis avant 1970, le code couleur n'était pas toujours respecté ou utilisait des normes obsolètes (par exemple du fil vert pour la phase ou du rouge pour la terre).

**Règle d'or** : Coupez toujours le disjoncteur général avant de toucher à un appareillage, et utilisez un vérificateur d'absence de tension (VAT) ou faites appel à nos professionnels au **01 45 25 07 33**.`
  }
];
