// Données officielles extraites de la présentation de rentrée 4ème année JUNIA - ISEN (2026-2027)

const EVALUATION_LABELS = {
  note: "Note du module",
  ei: "Épreuve Interm.",
  ef: "Épreuve Finale",
  cc1: "CC1",
  cc2: "CC2",
  tp1: "TP1",
  rap: "Rapport",
  sout: "Soutenance",
  proj: "Projet"
};

const OUVERTURE_S7_CHOICES = [
  { id: "ouv_s7_blockchain", name: "Blockchains & Applications", hours: 28 },
  { id: "ouv_s7_quantum", name: "Quantum Communication", hours: 28 },
  { id: "ouv_s7_r", name: "Analyse des données avec R", hours: 28 },
  { id: "ouv_s7_bio", name: "Miniaturisation des techniques biologiques", hours: 28 },
  { id: "ouv_s7_iaff", name: "Outils de l'ingénierie d'affaires : Technique de Vente / Intelligence économique", hours: 28 },
  { id: "ouv_s7_mgr", name: "Apprentis managers", hours: 18 }
];

const OUVERTURE_S8_CHOICES = [
  { id: "ouv_s8_python", name: "Python Scripting (Non-Data)", hours: 28, excludeDomain: "data_ia" },
  { id: "ouv_s8_web", name: "Technologies Web (Non-SI)", hours: 28, excludeDomain: "si" },
  { id: "ouv_s8_indus", name: "Industrialisation des Systèmes Électroniques", hours: 28 },
  { id: "ouv_s8_puissance", name: "Électronique de puissance", hours: 28 },
  { id: "ouv_s8_3d", name: "3D Programming", hours: 28 },
  { id: "ouv_s8_bioinfo", name: "Bioinformatique", hours: 28 },
  { id: "ouv_s8_culture_mgr", name: "Culture Managériale", hours: 26 },
  { id: "ouv_s8_lowtech", name: "Conception Durable et Low-Tech", hours: 28 },
  { id: "ouv_s8_btob", name: "BtoB Marketing", hours: 28 },
  { id: "ouv_s8_finance", name: "Cas de finance", hours: 25 }
];

const COMMON_S7 = [
  {
    id: "ue6_s7",
    code: "UE 6",
    name: "Projet Recherche et Développement S7",
    ects: 6,
    hours: 175,
    modules: [
      { id: "prd_s7", name: "Projet Recherche et Développement S7", hours: 175, weight: 1, evals: { note: 100 } }
    ]
  },
  {
    id: "ue7_s7",
    code: "UE 7",
    name: "Organisation et Management des Entreprises S7",
    ects: 5,
    hours: 47,
    modules: [
      { id: "compta_s7", name: "Comptabilité analytique et contrôle de gestion", hours: 16, weight: 0.3, evals: { note: 100 } },
      { id: "mgt_innov_s7", name: "Management de l'innovation", hours: 17, weight: 0.3, evals: { note: 100 } },
      { id: "enjeux_humains_s7", name: "Enjeux humains du management", hours: 9, weight: 0.2, evals: { note: 100 } },
      { id: "ppp_s7", name: "Projet professionnel et Personnel S7", hours: 5, weight: 0.2, evals: { note: 100 } }
    ]
  },
  {
    id: "ue8_s7",
    code: "UE 8",
    name: "Humanités et langues S7",
    ects: 2,
    hours: 32,
    modules: [
      { id: "geopolitique_s7", name: "Géopolitique du monde actuel", hours: 16, weight: 0.5, evals: { note: 100 } },
      { id: "anglais_s7", name: "Anglais", hours: 16, weight: 0.5, evals: { note: 100 } }
    ]
  },
  {
    id: "ue9_s7",
    code: "UE 9",
    name: "VES (Valorisation de l'Engagement Sociétal)",
    ects: 2,
    hours: 50,
    modules: [
      { id: "ves_s7", name: "Valorisation de l'engagement sociétal", hours: 50, weight: 1, evals: { note: 100 } }
    ]
  }
];

const COMMON_S8 = [
  {
    id: "ue10_s8",
    code: "UE 10",
    name: "Projet Recherche et Développement S8",
    ects: 5,
    hours: 210,
    modules: [
      { id: "prd_s8", name: "Projet Recherche et Développement S8", hours: 210, weight: 1, evals: { note: 100 } }
    ]
  },
  {
    id: "ue11_s8",
    code: "UE 11",
    name: "Organisation et Management des Entreprises S8",
    ects: 2,
    hours: 17,
    modules: [
      { id: "gestion_projet_s8", name: "Gestion de projet", hours: 12, weight: 0.7, evals: { note: 100 } },
      { id: "ppp_s8", name: "Projet professionnel et Personnel S8", hours: 5, weight: 0.3, evals: { note: 100 } }
    ]
  },
  {
    id: "ue12_s8",
    code: "UE 12",
    name: "Humanités et langues S8",
    ects: 2,
    hours: 32,
    modules: [
      { id: "ethique_mgt_s8", name: "Éthique managériale", hours: 16, weight: 0.5, evals: { note: 100 } },
      { id: "anglais_s8", name: "Anglais", hours: 16, weight: 0.5, evals: { note: 100 } }
    ]
  },
  {
    id: "ue13_s8",
    code: "UE 13",
    name: "Stage de professionnalisation",
    ects: 6,
    hours: 0,
    isPassFail: true,
    noteText: "Validation par compétences (12 à 16 semaines, sans note chiffrée).",
    modules: [
      { id: "stage_m1", name: "Stage de professionnalisation", hours: 0, weight: 1, isPassFail: true, evals: {} }
    ]
  }
];

const DOMAINS = {
  data_ia: {
    id: "data_ia",
    name: "Data-IA",
    s7: [
      { id: "da_s7_ue1", code: "UE 1", name: "Introduction to AI", ects: 3, hours: 28, modules: [{ id: "da_intro_ai", name: "Introduction to AI", hours: 28, weight: 1, evals: { note: 100 } }] },
      { id: "da_s7_ue2", code: "UE 2", name: "Advanced Statistical Analysis", ects: 3, hours: 28, modules: [{ id: "da_adv_stat", name: "Advanced Statistical Analysis", hours: 28, weight: 1, evals: { note: 100 } }] },
      { id: "da_s7_ue3", code: "UE 3", name: "Databases", ects: 3, hours: 24, modules: [{ id: "da_databases", name: "Databases", hours: 24, weight: 1, evals: { note: 100 } }] },
      { id: "da_s7_ue4", code: "UE 4", name: "Python Scripting", ects: 3, hours: 28, modules: [{ id: "da_python", name: "Python Scripting", hours: 28, weight: 1, evals: { note: 100 } }] }
    ],
    s8: [
      { id: "da_s8_ue1", code: "UE 1", name: "Machine Learning", ects: 3, hours: 28, modules: [{ id: "da_ml", name: "Machine Learning", hours: 28, weight: 1, evals: { note: 100 } }] },
      { id: "da_s8_ue2", code: "UE 2", name: "Operations Research", ects: 3, hours: 28, modules: [{ id: "da_or", name: "Operations Research", hours: 28, weight: 1, evals: { note: 100 } }] },
      { id: "da_s8_ue3", code: "UE 3", name: "Cloud Computing", ects: 3, hours: 28, modules: [{ id: "da_cloud", name: "Cloud Computing", hours: 28, weight: 1, evals: { note: 100 } }] },
      { id: "da_s8_ue4", code: "UE 4", name: "Business Intelligence", ects: 3, hours: 28, modules: [{ id: "da_bi", name: "Business Intelligence", hours: 28, weight: 1, evals: { note: 100 } }] }
    ]
  },

  elec_embarquee: {
    id: "elec_embarquee",
    name: "Électronique et systèmes embarqués",
    s7: [
      { id: "ee_s7_ue1", code: "UE 1", name: "Microelectronics I - Basics", ects: 3, hours: 28, modules: [{ id: "ee_micro1", name: "Microelectronics I - Basics", hours: 28, weight: 1, evals: { note: 100 } }] },
      { id: "ee_s7_ue2", code: "UE 2", name: "Microcontrollers", ects: 3, hours: 28, modules: [{ id: "ee_mcu", name: "Microcontrollers", hours: 28, weight: 1, evals: { note: 100 } }] },
      { id: "ee_s7_ue3", code: "UE 3", name: "Electronics industry, R&D, processes and methods", ects: 3, hours: 18, modules: [{ id: "ee_industry", name: "Electronics industry, R&D, processes and methods", hours: 18, weight: 1, evals: { note: 100 } }] },
      { id: "ee_s7_ue4", code: "UE 4", name: "Semiconductor Physics", ects: 3, hours: 28, modules: [{ id: "ee_semi", name: "Semiconductor Physics", hours: 28, weight: 1, evals: { note: 100 } }] }
    ],
    s8: [
      { id: "ee_s8_ue1", code: "UE 1", name: "Micro-Nanofabrication", ects: 3, hours: 28, modules: [{ id: "ee_nanofab", name: "Micro-Nanofabrication", hours: 28, weight: 1, evals: { note: 100 } }] },
      { id: "ee_s8_ue2", code: "UE 2", name: "Microelectronics II - Design", ects: 3, hours: 28, modules: [{ id: "ee_micro2", name: "Microelectronics II - Design", hours: 28, weight: 1, evals: { note: 100 } }] },
      { id: "ee_s8_ue3", code: "UE 3", name: "Circuits Numériques Programmables : FPGA/VHDL", ects: 3, hours: 28, modules: [{ id: "ee_fpga", name: "Circuits Numériques Programmables : FPGA/VHDL", hours: 28, weight: 1, evals: { note: 100 } }] },
      { id: "ee_s8_ue4", code: "UE 4", name: "Signaux et Instrumentation", ects: 3, hours: 28, modules: [{ id: "ee_signaux", name: "Signaux et Instrumentation", hours: 28, weight: 1, evals: { note: 100 } }] }
    ]
  },

  si: {
    id: "si",
    name: "Systèmes d'information",
    s7: [
      { id: "si_s7_ue1", code: "UE 1", name: "Web Technologies", ects: 3, hours: 28, modules: [{ id: "si_web", name: "Web Technologies", hours: 28, weight: 1, evals: { note: 100 } }] },
      { id: "si_s7_ue2", code: "UE 2", name: "Application Development in Java", ects: 3, hours: 28, modules: [{ id: "si_java", name: "Application Development in Java", hours: 28, weight: 1, evals: { note: 100 } }] },
      { id: "si_s7_ue3", code: "UE 3", name: "Introduction to Cybersecurity", ects: 3, hours: 28, modules: [{ id: "si_cyber", name: "Introduction to Cybersecurity", hours: 28, weight: 1, evals: { note: 100 } }] },
      { id: "si_s7_ue4", code: "UE 4", name: "Software Quality", ects: 3, hours: 28, modules: [{ id: "si_quality", name: "Software Quality", hours: 28, weight: 1, evals: { note: 100 } }] }
    ],
    s8: [
      { id: "si_s8_ue1", code: "UE 1", name: "Networks", ects: 3, hours: 28, modules: [{ id: "si_networks", name: "Networks", hours: 28, weight: 1, evals: { note: 100 } }] },
      { id: "si_s8_ue2", code: "UE 2", name: "Operating Systems", ects: 3, hours: 28, modules: [{ id: "si_os", name: "Operating Systems", hours: 28, weight: 1, evals: { note: 100 } }] },
      { id: "si_s8_ue3", code: "UE 3", name: "Application Delivery Infrastructures", ects: 3, hours: 28, modules: [{ id: "si_adi", name: "Application Delivery Infrastructures", hours: 28, weight: 1, evals: { note: 100 } }] },
      { id: "si_s8_ue4", code: "UE 4", name: "Introduction to Artificial Intelligence", ects: 3, hours: 28, modules: [{ id: "si_intro_ai", name: "Introduction to Artificial Intelligence", hours: 28, weight: 1, evals: { note: 100 } }] }
    ]
  }
};
