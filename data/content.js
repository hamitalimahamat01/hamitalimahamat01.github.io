// ✏️ TOUT votre contenu se modifie ICI.
//
//  - Un texte à traduire s'écrit { fr: "...", en: "...", ar: "..." }
//  - Un texte identique dans toutes les langues s'écrit simplement "..."
//  - Si une langue manque, le français s'affiche à la place.

export const LANGS = ["fr", "en", "ar"];

// Traduit un champ { fr, en, ar } (ou renvoie tel quel s'il n'est pas traduisible)
export function tr(v, lang) {
  if (v && typeof v === "object" && !Array.isArray(v)) return v[lang] ?? v.fr ?? "";
  return v;
}

// Raccourci pour un nombre : virgule en français, point en anglais et en arabe
const n = (fr, en) => ({ fr, en, ar: en });

/* ---------- Textes de l'interface ---------- */
export const ui = {
  fr: {
    nav: { projects: "Projets", skills: "Compétences", events: "Événements", about: "À propos", contact: "Contact" },
    navAria: "Navigation principale",
    seeProjects: "Voir mes projets",
    downloadCv: "Télécharger mon CV",
    projectsIntro: "Une sélection de travaux en analyse de données, machine learning et vision par ordinateur.",
    skillsIntro: "Les outils et méthodes que j'utilise, de l'exploration des données jusqu'au déploiement.",
    code: "Code sur GitHub",
    demo: "Essayer la démo",
    preview: "Aperçu du projet",
    dataset: "Données",
    allRepos: "Tous mes dépôts sur GitHub",
    approachTitle: "Ma démarche",
    educationTitle: "Parcours",
    photoAlt: "Photo de",
    contactIntro: "Un poste, un stage, un projet ? Écrivez-moi.",
    emailAria: "Écrire un email",
    copyEmail: "Copier l'adresse",
    copied: "Adresse copiée",
    backToTop: "Retour en haut",
    caption: "convolution 3×3, pas 1",
    enlarge: "Agrandir la photo",
    prev: "Précédent",
    next: "Suivant",
    close: "Fermer",
    themeAria: "Basculer entre le thème clair et le thème sombre",
    langAria: "Choisir la langue",
  },
  en: {
    nav: { projects: "Projects", skills: "Skills", events: "Events", about: "About", contact: "Contact" },
    navAria: "Main navigation",
    seeProjects: "See my projects",
    downloadCv: "Download my CV",
    projectsIntro: "A selection of work in data analysis, machine learning and computer vision.",
    skillsIntro: "The tools and methods I use, from data exploration to deployment.",
    code: "Code on GitHub",
    demo: "Try the demo",
    preview: "Preview of the project",
    dataset: "Data",
    allRepos: "All my repositories on GitHub",
    approachTitle: "My approach",
    educationTitle: "Background",
    photoAlt: "Photo of",
    contactIntro: "A job, an internship, a project? Get in touch.",
    emailAria: "Send an email",
    copyEmail: "Copy address",
    copied: "Copied",
    backToTop: "Back to top",
    caption: "3×3 convolution, stride 1",
    enlarge: "Enlarge photo",
    prev: "Previous",
    next: "Next",
    close: "Close",
    themeAria: "Switch between light and dark theme",
    langAria: "Choose language",
  },
  ar: {
    nav: { projects: "المشاريع", skills: "المهارات", events: "الفعاليات", about: "نبذة عنّي", contact: "تواصل معي" },
    navAria: "التنقل الرئيسي",
    seeProjects: "استعرض مشاريعي",
    downloadCv: "تحميل سيرتي الذاتية",
    projectsIntro: "مختارات من أعمالي في تحليل البيانات وتعلّم الآلة والرؤية الحاسوبية.",
    skillsIntro: "الأدوات والأساليب التي أستخدمها، من استكشاف البيانات إلى النشر.",
    code: "الشيفرة على GitHub",
    demo: "جرّب العرض التجريبي",
    preview: "معاينة المشروع",
    dataset: "البيانات",
    allRepos: "جميع مستودعاتي على GitHub",
    approachTitle: "منهجي في العمل",
    educationTitle: "المسار",
    photoAlt: "صورة",
    contactIntro: "وظيفة، تدريب، مشروع؟ راسلني.",
    emailAria: "إرسال بريد إلكتروني",
    copyEmail: "نسخ العنوان",
    copied: "تم النسخ",
    backToTop: "العودة إلى الأعلى",
    caption: "التفاف 3×3، خطوة 1",
    enlarge: "تكبير الصورة",
    prev: "السابق",
    next: "التالي",
    close: "إغلاق",
    themeAria: "التبديل بين السمة الفاتحة والداكنة",
    langAria: "اختيار اللغة",
  },
};

/* ---------- Profil ---------- */
export const profile = {
  name: "Hamit Ali Mahamat",
  nameAr: "حامد علي محمد", // affiché en petit sous le nom en FR et EN
  // Photo : fichier carré placé dans /public (ici public/profil.jpg)
  photo: "/profil.jpg",
  photoPosition: "center", // pour remonter le cadrage sur le visage : "center 20%"
  role: {
    fr: "Informaticien, Data Scientist",
    en: "Computer Scientist, Data Scientist",
    ar: "مختص في المعلوماتية وعلم البيانات",
  },
  tagline: {
    fr: "Je transforme les données en décisions : analyse, modèles prédictifs et vision par ordinateur, de la donnée brute jusqu'au déploiement.",
    en: "I turn data into decisions: analysis, predictive models and computer vision, from raw data all the way to deployment.",
    ar: "أحوّل البيانات إلى قرارات: تحليل ونماذج تنبؤية ورؤية حاسوبية، من البيانات الخام إلى النشر.",
  },
  focus: {
    fr: ["Analyse de données", "Machine learning", "Vision par ordinateur"],
    en: ["Data analysis", "Machine learning", "Computer vision"],
    ar: ["تحليل البيانات", "تعلّم الآلة", "الرؤية الحاسوبية"],
  },
  available: true, // mettre false pour masquer l'indication de disponibilité
  availableText: {
    fr: "Disponible pour un poste ou un stage",
    en: "Available for a job or internship",
    ar: "متاح لوظيفة أو تدريب",
  },
  location: {
    fr: "N'Djamena, Tchad",
    en: "N'Djamena, Chad",
    ar: "انجمينا، تشاد",
  },
  email: "hamitalimahamat01@gmail.com",
  github: "https://github.com/hamitalimahamat01",
  linkedin: "https://www.linkedin.com/in/hamit-ali-mahamat-716960258",
  // CV dans /public. Un seul fichier : "/cv.pdf"  ou un par langue : { fr: "/cv-fr.pdf", en: "/cv-en.pdf", ar: "/cv-fr.pdf" }
  cv: "/cv.pdf",
  about: {
    fr: [
      "Informaticien, titulaire d'une licence en informatique option Data Science de l'Université de Yaoundé 1. J'aime transformer les données en décisions : les explorer, les modéliser, puis rendre le résultat utilisable.",
      "Je m'intéresse particulièrement à l'intelligence artificielle et à la vision par ordinateur, avec l'envie d'appliquer ces méthodes à des problèmes concrets, notamment en Afrique : agriculture, santé, infrastructures.",
      "Je recherche un poste ou un stage en data science où apprendre auprès d'une équipe, contribuer à des projets réels et continuer à progresser.",
    ],
    en: [
      "Computer scientist with a bachelor's degree in computer science, Data Science track, from the University of Yaoundé 1. I enjoy turning data into decisions: exploring it, modeling it, then making the result usable.",
      "I'm especially interested in artificial intelligence and computer vision, and I want to apply these methods to real-world problems, notably in Africa: agriculture, healthcare, infrastructure.",
      "I'm looking for a data science job or internship where I can learn from a team, contribute to real projects and keep growing.",
    ],
    ar: [
      "مختص في المعلوماتية، حاصل على ليسانس في علوم الحاسوب تخصص علم البيانات من جامعة ياوندي 1. أحب تحويل البيانات إلى قرارات: استكشافها ونمذجتها ثم جعل النتيجة قابلة للاستخدام.",
      "أهتم بصفة خاصة بالذكاء الاصطناعي والرؤية الحاسوبية، وأرغب في تطبيق هذه الأساليب على مشكلات واقعية، خاصة في إفريقيا: الزراعة والصحة والبنية التحتية.",
      "أبحث عن وظيفة أو تدريب في علم البيانات أتعلّم فيه من فريق، وأساهم في مشاريع حقيقية، وأواصل التطور.",
    ],
  },
};

/* ---------- Ma démarche ---------- */
export const approach = [
  {
    title: { fr: "Comprendre le problème", en: "Understand the problem", ar: "فهم المشكلة" },
    text: {
      fr: "Partir de la question à résoudre avant de choisir un modèle : objectif, contraintes, mesure du succès.",
      en: "Start from the question to answer before picking a model: goal, constraints, how success is measured.",
      ar: "أنطلق من السؤال المطلوب الإجابة عنه قبل اختيار النموذج: الهدف، والقيود، ومعيار النجاح.",
    },
  },
  {
    title: { fr: "Préparer la donnée", en: "Prepare the data", ar: "تحضير البيانات" },
    text: {
      fr: "Nettoyer, explorer et visualiser pour comprendre ce que les données disent vraiment, et ce qu'elles cachent.",
      en: "Clean, explore and visualize to understand what the data really says, and what it hides.",
      ar: "تنظيف البيانات واستكشافها وتصويرها لفهم ما تقوله فعلًا وما تُخفيه.",
    },
  },
  {
    title: { fr: "Modéliser et évaluer", en: "Model and evaluate", ar: "النمذجة والتقييم" },
    text: {
      fr: "Comparer des modèles simples et avancés avec des métriques adaptées et une validation rigoureuse, pour éviter le surapprentissage.",
      en: "Compare simple and advanced models with suitable metrics and rigorous validation, to avoid overfitting.",
      ar: "مقارنة نماذج بسيطة ومتقدمة بمقاييس مناسبة وتحقق صارم، لتفادي الإفراط في التعلّم.",
    },
  },
  {
    title: { fr: "Déployer et documenter", en: "Deploy and document", ar: "النشر والتوثيق" },
    text: {
      fr: "Rendre le résultat utilisable : API, démo en ligne, code reproductible et README clair.",
      en: "Make the result usable: API, online demo, reproducible code and a clear README.",
      ar: "جعل النتيجة قابلة للاستخدام: واجهة برمجية، وعرض تجريبي، وشيفرة قابلة لإعادة الإنتاج، وملف README واضح.",
    },
  },
];

/* ---------- Parcours ---------- */
export const education = [
  {
    period: "2022 - 2025", // ⚠️ vérifiez vos vraies dates
    title: {
      fr: "Licence en informatique, option Data Science",
      en: "Bachelor's degree in Computer Science, Data Science track",
      ar: "ليسانس في علوم الحاسوب، تخصص علم البيانات",
    },
    place: {
      fr: "Université de Yaoundé 1, Cameroun",
      en: "University of Yaoundé 1, Cameroon",
      ar: "جامعة ياوندي 1، الكاميرون",
    },
    // Facultatif : sujet de votre mémoire ou de votre projet de fin d'études
    // description: { fr: "...", en: "...", ar: "..." },
  },
  // Ajoutez ici un stage, une certification, une compétition Kaggle ou Zindi :
  // { period: "2025", title: { fr: "...", en: "...", ar: "..." }, place: { fr: "...", en: "...", ar: "..." } },
];

/* ---------- Projets (images dans public/projets/) ---------- */
// ⚠️ EXEMPLES À REMPLACER PAR VOS VRAIS PROJETS. Ne publiez que ce que vous avez réellement réalisé.
// Champs facultatifs : dataset, results, github, demo, image. Un champ absent ou vide n'est simplement pas affiché.
// Pour masquer toute la section : export const projects = [];
export const projects = [
  {
    title: {
      fr: "Détection des maladies de feuilles de cacao",
      en: "Cocoa leaf disease detection",
      ar: "الكشف عن أمراض أوراق الكاكاو",
    },
    summary: {
      fr: "Modèle de détection d'objets qui repère les maladies sur des photos de feuilles prises au champ, pour aider les agriculteurs à réagir tôt.",
      en: "An object detection model that spots diseases on field photos of leaves, helping farmers act early.",
      ar: "نموذج كشف عن الكائنات يرصد الأمراض في صور الأوراق الملتقطة في الحقل، لمساعدة المزارعين على التدخل مبكرًا.",
    },
    // dataset: { fr: "Nom et taille du jeu de données", en: "...", ar: "..." },
    // results: [{ label: "mAP@50", value: n("0,87", "0.87") }],  // vos VRAIS résultats
    results: [],
    stack: ["Python", "PyTorch", "YOLO", "OpenCV"],
    github: null, // ex. "https://github.com/hamitalimahamat01/nom-du-depot"
    demo: null,   // ex. "https://huggingface.co/spaces/..."
    image: "/projets/cacao.jpeg",
    imageAlt: {
      fr: "Détections de maladies sur des feuilles de cacao",
      en: "Disease detections on cocoa leaves",
      ar: "رصد أمراض على أوراق الكاكاو",
    },
  },
  {
    title: {
      fr: "Classification de radiographies thoraciques",
      en: "Chest X-ray classification",
      ar: "تصنيف الأشعة السينية للصدر",
    },
    summary: {
      fr: "Réseau convolutif entraîné par transfert d'apprentissage pour distinguer des radiographies normales et pathologiques.",
      en: "A convolutional network trained with transfer learning to tell normal and pathological radiographs apart.",
      ar: "شبكة التفافية دُرّبت بالتعلّم بالنقل للتمييز بين الأشعة الطبيعية والمرضية.",
    },
    results: [],
    stack: ["Python", "TensorFlow", "scikit-learn"],
    github: null,
    demo: null,
    image: "/projets/radiographies.jpeg",
    imageAlt: {
      fr: "Matrice de confusion et exemples de radiographies classées",
      en: "Confusion matrix and examples of classified radiographs",
      ar: "مصفوفة الالتباس وأمثلة على صور أشعة مصنّفة",
    },
  },
  {
    title: {
      fr: "Lecture automatique de documents (OCR)",
      en: "Automatic document reading (OCR)",
      ar: "القراءة الآلية للوثائق (OCR)",
    },
    summary: {
      fr: "Pipeline qui extrait les champs d'un document scanné et les enregistre dans une base de données.",
      en: "A pipeline that extracts the fields of a scanned document and stores them in a database.",
      ar: "مسار معالجة يستخرج حقول وثيقة ممسوحة ضوئيًا ويحفظها في قاعدة بيانات.",
    },
    results: [],
    stack: ["Python", "Tesseract", "FastAPI", "Docker"],
    github: null,
    demo: null,
    image: "/projets/doc.jpeg",
    imageAlt: {
      fr: "Document scanné avec les champs extraits surlignés",
      en: "Scanned document with extracted fields highlighted",
      ar: "وثيقة ممسوحة ضوئيًا مع تمييز الحقول المستخرجة",
    },
  },
];

/* ---------- Événements (photos dans public/evenements/) ---------- */
// Liste vide ([]) = la section est masquée.
// Pour ajouter un événement : copiez un bloc { ... }, collez-le DANS la liste ci-dessous
// (entre les crochets), avec une virgule après l'accolade fermante.
export const events = [
  {
    title: {
      fr: "Journées Camerounaises de l'IA",
      en: "Cameroonian AI Days",
      ar: "الأيام الكاميرونية للذكاء الاصطناعي", // ⚠️ à faire relire
    },
    date: { fr: "Mars 2025", en: "March 2025", ar: "مارس 2025" }, // ⚠️ vérifiez la vraie date
    place: { fr: "Yaoundé, Cameroun", en: "Yaoundé, Cameroon", ar: "ياوندي، الكاميرون" },
    role: { fr: "Participant", en: "Participant", ar: "مشارك" },
    image: "/evenements/test3.jpeg", // ⚠️ renommez le fichier (ex. journees-ia.jpeg) avant de publier
  },
];

/* ---------- Compétences (adaptez à votre vrai niveau) ---------- */
export const skills = [
  {
    group: { fr: "Analyse de données", en: "Data analysis", ar: "تحليل البيانات" },
    items: ["Python", "Pandas", "NumPy", "SQL", "Matplotlib", "Seaborn"],
  },
  {
    group: { fr: "Machine learning", en: "Machine learning", ar: "تعلّم الآلة" },
    items: [
      "scikit-learn",
      "PyTorch",
      "TensorFlow",
      { fr: "Validation croisée", en: "Cross-validation", ar: "التحقق المتقاطع" },
      { fr: "Ingénierie des variables", en: "Feature engineering", ar: "هندسة الخصائص" },
    ],
  },
  {
    group: { fr: "Vision par ordinateur", en: "Computer vision", ar: "الرؤية الحاسوبية" },
    items: [
      "OpenCV",
      "YOLO",
      { fr: "Classification d'images", en: "Image classification", ar: "تصنيف الصور" },
      { fr: "Détection d'objets", en: "Object detection", ar: "كشف الكائنات" },
      { fr: "Segmentation", en: "Segmentation", ar: "التجزئة" },
      { fr: "Transfert d'apprentissage", en: "Transfer learning", ar: "التعلّم بالنقل" },
    ],
  },
  {
    group: { fr: "Outils et déploiement", en: "Tools and deployment", ar: "الأدوات والنشر" },
    items: ["Git", "GitHub", "Docker", "FastAPI", "Streamlit", "Hugging Face Spaces", "Jupyter", "Linux"],
  },
  {
    group: { fr: "Langues", en: "Languages", ar: "اللغات" },
    items: [
      { fr: "Français", en: "French", ar: "الفرنسية" },
      { fr: "Arabe", en: "Arabic", ar: "العربية" },
      { fr: "Anglais", en: "English", ar: "الإنجليزية" },
    ],
  },
];
