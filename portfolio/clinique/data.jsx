// data.jsx — clinic content (services, team, hours)
const SERVICES = [
  {
    id: "examen",
    name: "Examen et nettoyage",
    Icon: IconTooth,
    desc: "Examen complet, détartrage, polissage et conseils d'hygiène personnalisés.",
    price: 120, priceLabel: "120 $", from: true, duration: "45 min",
    intro: "Un rendez-vous d'entretien recommandé tous les 6 mois pour garder des dents et des gencives en santé.",
    includes: [
      "Examen visuel complet et dépistage de caries",
      "Détartrage et nettoyage en profondeur",
      "Polissage et application de fluorure",
      "Plan d'hygiène adapté à vos besoins",
    ],
    breakdown: [
      ["Examen du dentiste", "45 $"],
      ["Détartrage et polissage", "60 $"],
      ["Application de fluorure", "15 $"],
    ],
    total: "120 $",
    note: "Généralement couvert à 100 % par les régimes d'assurance dentaire. Sans assurance, le coût total est indiqué ci-dessus.",
  },
  {
    id: "canal",
    name: "Traitement de canal",
    Icon: IconRoot,
    desc: "Une intervention pour sauver une dent infectée, sans douleur, sous anesthésie locale.",
    price: 800, priceLabel: "800 $", from: true, duration: "60–90 min",
    featured: true, tag: "Le plus demandé",
    intro: "Le traitement de canal (ou traitement endodontique) consiste à retirer la pulpe infectée à l'intérieur de la dent, à nettoyer le canal, puis à le sceller. Il permet de conserver votre dent naturelle plutôt que de l'extraire.",
    includes: [
      "Consultation et radiographie diagnostique",
      "Anesthésie locale — intervention sans douleur",
      "Nettoyage et scellement du canal radiculaire",
      "Pose d'une couronne pour protéger la dent (souvent recommandée)",
    ],
    breakdown: [
      ["Consultation et radiographie", "90 $"],
      ["Traitement de canal (1 racine)", "710 $"],
      ["Couronne de protection", "+ 1 100 $"],
    ],
    total: "à partir de 800 $",
    note: "Le coût varie selon le nombre de racines de la dent. La plupart des assurances couvrent 50 à 80 % du traitement. Nous remettons une estimation écrite avant de commencer — aucune surprise.",
  },
  {
    id: "blanchiment",
    name: "Blanchiment",
    Icon: IconSparkle,
    desc: "Un sourire plus éclatant en une seule visite, avec un gel professionnel sécuritaire.",
    price: 350, priceLabel: "350 $", from: false, duration: "60 min",
    intro: "Un traitement esthétique réalisé en clinique pour éclaircir la teinte de vos dents de plusieurs nuances, en toute sécurité.",
    includes: [
      "Évaluation de la teinte et nettoyage préalable",
      "Protection des gencives",
      "Gel blanchissant de qualité professionnelle",
      "Gouttières de retouche à emporter",
    ],
    breakdown: [
      ["Séance de blanchiment en clinique", "300 $"],
      ["Gouttières personnalisées", "50 $"],
    ],
    total: "350 $",
    note: "Traitement esthétique généralement non couvert par les assurances.",
  },
  {
    id: "obturation",
    name: "Obturation (plombage)",
    Icon: IconShield,
    desc: "Réparation discrète d'une carie avec un composite de la couleur de la dent.",
    price: 180, priceLabel: "180 $", from: true, duration: "30–45 min",
    intro: "Lorsqu'une carie est détectée, l'obturation retire la partie abîmée et restaure la dent avec un matériau composite assorti à sa couleur naturelle.",
    includes: [
      "Anesthésie locale au besoin",
      "Retrait de la carie",
      "Restauration au composite blanc",
      "Ajustement de l'occlusion",
    ],
    breakdown: [
      ["Obturation — 1 surface", "180 $"],
      ["Surface additionnelle", "+ 70 $"],
    ],
    total: "à partir de 180 $",
    note: "Habituellement couvert à 80 % par les régimes d'assurance dentaire.",
  },
  {
    id: "couronne",
    name: "Couronne",
    Icon: IconCrown,
    desc: "Une coiffe sur mesure pour restaurer une dent fragilisée ou très abîmée.",
    price: 1100, priceLabel: "1 100 $", from: true, duration: "2 visites",
    intro: "La couronne recouvre entièrement une dent abîmée pour lui redonner forme, solidité et apparence. Réalisée sur mesure en porcelaine.",
    includes: [
      "Empreinte numérique de la dent",
      "Couronne en porcelaine sur mesure",
      "Couronne temporaire entre les visites",
      "Pose et ajustement final",
    ],
    breakdown: [
      ["Préparation et empreinte", "300 $"],
      ["Couronne en porcelaine", "800 $"],
    ],
    total: "à partir de 1 100 $",
    note: "Souvent couvert à 50 % par les assurances. Estimation écrite remise avant le traitement.",
  },
  {
    id: "urgence",
    name: "Urgence dentaire",
    Icon: IconAlert,
    desc: "Douleur, dent cassée ou abcès ? Nous gardons des plages réservées chaque jour.",
    price: 0, priceLabel: "Sur évaluation", from: false, duration: "Le jour même",
    intro: "En cas de douleur intense, de dent fracturée ou d'enflure, contactez-nous immédiatement. Nous réservons des plages d'urgence chaque jour ouvrable.",
    includes: [
      "Examen d'urgence et radiographie ciblée",
      "Soulagement de la douleur",
      "Plan de traitement et estimation immédiate",
      "Plage le jour même (selon disponibilité)",
    ],
    breakdown: [
      ["Examen d'urgence", "95 $"],
      ["Radiographie ciblée", "40 $"],
    ],
    total: "à partir de 135 $",
    note: "Le traitement subséquent est estimé sur place après le diagnostic.",
  },
];

const DENTISTS = [
  { id: "lemaire", name: "Dre Sophie Lemaire", initials: "SL", role: "Dentiste généraliste", bio: "Examens, soins préventifs et obturations. 12 ans d'expérience auprès des familles.", Icon: IconTooth },
  { id: "roy", name: "Dr Antoine Roy", initials: "AR", role: "Endodontiste", bio: "Spécialiste du traitement de canal. Reconnu pour ses interventions douces et précises.", Icon: IconRoot },
  { id: "haddad", name: "Dre Maya Haddad", initials: "MH", role: "Dentiste esthétique", bio: "Blanchiment, couronnes et facettes. Passionnée par les sourires naturels.", Icon: IconSparkle },
];

const BOOKABLE = [
  { id: "any", name: "Sans préférence", initials: "★", role: "Premier·e disponible", bio: "Nous vous attribuons le·la prochain·e professionnel·le disponible.", Icon: IconHeart },
  ...DENTISTS,
];

const HOURS = [
  ["Lundi", "8 h – 18 h", 1],
  ["Mardi", "8 h – 18 h", 2],
  ["Mercredi", "8 h – 20 h", 3],
  ["Jeudi", "8 h – 20 h", 4],
  ["Vendredi", "8 h – 16 h", 5],
  ["Samedi", "9 h – 14 h", 6],
  ["Dimanche", "Fermé", 0],
];

const TIME_SLOTS = ["8:30", "9:00", "9:30", "10:00", "11:00", "13:00", "13:30", "14:00", "15:00", "16:00"];

// Build the next 14 selectable days (skip Sundays)
function buildDays() {
  const dows = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
  const mons = ["jan", "fév", "mar", "avr", "mai", "juin", "juil", "août", "sep", "oct", "nov", "déc"];
  const out = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 1); // start tomorrow
  while (out.length < 12) {
    const dow = d.getDay();
    out.push({
      key: d.toISOString().slice(0, 10),
      dow: dows[dow],
      dnum: d.getDate(),
      mon: mons[d.getMonth()],
      closed: dow === 0,
      label: `${dows[dow]} ${d.getDate()} ${mons[d.getMonth()]}`,
    });
    d.setDate(d.getDate() + 1);
  }
  return out;
}
const DAYS = buildDays();

Object.assign(window, { SERVICES, DENTISTS, BOOKABLE, HOURS, TIME_SLOTS, DAYS });
