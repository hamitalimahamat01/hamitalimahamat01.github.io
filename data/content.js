// ✏️ TOUT votre contenu se modifie ICI.
//
// Comment ça marche :
//  - Un texte à traduire s'écrit { fr: "...", en: "...", ar: "..." }
//  - Un texte identique dans toutes les langues s'écrit simplement "..."
//  - Remplacez les textes d'exemple par les vôtres. Faites relire l'arabe par un locuteur natif si possible.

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
    seeProjects: "Voir mes projets",
    downloadCv: "Télécharger mon CV",
    code: "Code sur GitHub",
    demo: "Essayer la démo",
    preview: "Aperçu du projet",
    contactIntro: "Un poste, un stage, un projet ? Écrivez-moi.",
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
    seeProjects: "See my projects",
    downloadCv: "Download my CV",
    code: "Code on GitHub",
    demo: "Try the demo",
    preview: "Preview of the project",
    contactIntro: "A job, an internship, a project? Get in touch.",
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
    seeProjects: "استعرض مشاريعي",
    downloadCv: "تحميل سيرتي الذاتية",
    code: "الشيفرة على GitHub",
    demo: "جرّب العرض التجريبي",
    preview: "معاينة المشروع",
    contactIntro: "وظيفة، تدريب، مشروع؟ راسلني.",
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
  nameAr: "حامد علي محمد", // votre nom écrit en arabe (affiché en petit sous le nom en FR et EN)
  role: {
    fr: "Data Scientist, vision par ordinateur",
    en: "Data Scientist, Computer Vision",
    ar: "عالم بيانات، متخصص في الرؤية الحاسوبية",
  },
  tagline: {
    fr: "Je construis des modèles d'IA qui analysent des images, de la donnée brute jusqu'à la démo en ligne.",
    en: "I build AI models that analyze images, from raw data to a live online demo.",
    ar: "أبني نماذج ذكاء اصطناعي تحلّل الصور، من البيانات الخام إلى عرض تجريبي على الإنترنت.",
  },
  available: true, // mettre false pour masquer l'indication de disponibilité
  availableText: {
    fr: "Disponible pour un poste ou un stage",
    en: "Available for a job or internship",
    ar: "متاح لوظيفة أو تدريب",
  },
  location: {
    fr: "Yaoundé, Cameroun",
    en: "Yaoundé, Cameroon",
    ar: "ياوندي، الكاميرون",
  },
  email: "vous@exemple.com",
  github: "https://github.com/votre-pseudo",
  linkedin: "https://www.linkedin.com/in/votre-profil",
  // CV dans /public. Un seul fichier : "/cv.pdf"  ou un par langue : { fr: "/cv-fr.pdf", en: "/cv-en.pdf", ar: "/cv-fr.pdf" }
  cv: "/cv.pdf",
  about: {
    fr: [
      "Licencié en informatique, option Data Science, de l'Université de Yaoundé 1. Je m'intéresse à l'intelligence artificielle et plus particulièrement à la vision par ordinateur.",
      "Je cherche un poste ou un stage où appliquer l'IA à des problèmes concrets, en particulier en Afrique : agriculture, santé, infrastructures.",
      "Écrivez 2 ou 3 phrases sur ce qui vous motive et ce que vous cherchez.",
    ],
    en: [
      "Bachelor's graduate in computer science, Data Science track, from the University of Yaoundé 1. I'm passionate about artificial intelligence, and computer vision in particular.",
      "I'm looking for a job or internship where I can apply AI to real-world problems, especially in Africa: agriculture, healthcare, infrastructure.",
      "Write 2 or 3 sentences about what drives you and what you're looking for.",
    ],
    ar: [
      "خرّيج ليسانس في علوم الحاسوب، تخصص علم البيانات، من جامعة ياوندي 1. أهتمّ بالذكاء الاصطناعي، وبالرؤية الحاسوبية على وجه الخصوص.",
      "أبحث عن وظيفة أو تدريب أطبّق فيه الذكاء الاصطناعي على مشكلات واقعية، خاصة في إفريقيا: الزراعة والصحة والبنية التحتية.",
      "اكتب جملتين أو ثلاث عمّا يحفّزك وعمّا تبحث عنه.",
    ],
  },
};

export const education = [
  {
    period: "2022 - 2025", // adaptez les dates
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
  },
  // Ajoutez ici un stage, une certification, une compétition Kaggle ou Zindi :
  // { period: "2025", title: { fr: "...", en: "...", ar: "..." }, place: { fr: "...", en: "...", ar: "..." } },
];

/* ---------- Projets (images dans public/projets/) ---------- */
export const projects = [
  {
    title: {
      fr: "Détection des maladies de feuilles de cacao",
      en: "Cocoa leaf disease detection",
      ar: "الكشف عن أمراض أوراق الكاكاو",
    },
    summary: {
      fr: "Modèle YOLO qui repère les maladies sur des photos de cabosses et de feuilles prises au champ, pour aider les agriculteurs à réagir tôt.",
      en: "A YOLO model that spots diseases on photos of pods and leaves taken in the field, helping farmers act early.",
      ar: "نموذج YOLO يرصد الأمراض في صور ثمار وأوراق الكاكاو الملتقطة في الحقل، لمساعدة المزارعين على التدخل مبكرًا.",
    },
    results: [
      { label: "mAP@50", value: n("0,87", "0.87") },
      { label: { fr: "classes", en: "classes", ar: "الفئات" }, value: "4" },
      { label: { fr: "images annotées", en: "annotated images", ar: "الصور الموسومة" }, value: n("2 400", "2,400") },
    ],
    stack: ["Python", "PyTorch", "YOLOv8", "OpenCV"],
    github: "https://github.com/votre-pseudo/cacao-detection",
    demo: "https://huggingface.co/spaces/votre-pseudo/cacao-detection",
    image: "/projets/cacao.jpg",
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
    results: [
      { label: "F1", value: n("0,91", "0.91") },
      { label: { fr: "rappel", en: "recall", ar: "الاستدعاء" }, value: n("0,94", "0.94") },
    ],
    stack: ["Python", "TensorFlow", "scikit-learn"],
    github: "https://github.com/votre-pseudo/chest-xray",
    demo: null,
    image: "/projets/radiographies.jpg",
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
    results: [
      {
        label: { fr: "exactitude des champs", en: "field accuracy", ar: "دقة الحقول" },
        value: { fr: "93 %", en: "93%", ar: "93%" },
      },
    ],
    stack: ["Python", "Tesseract", "FastAPI", "Docker"],
    github: "https://github.com/votre-pseudo/ocr-documents",
    demo: null,
    image: "/projets/ocr.jpg",
    imageAlt: {
      fr: "Document scanné avec les champs extraits surlignés",
      en: "Scanned document with extracted fields highlighted",
      ar: "وثيقة ممسوحة ضوئيًا مع تمييز الحقول المستخرجة",
    },
  },
];

/* ---------- Événements (photos dans public/evenements/) ---------- */
export const events = [
  {
    title: { fr: "Hackathon IA", en: "AI Hackathon", ar: "هاكاثون الذكاء الاصطناعي" },
    date: { fr: "Mars 2025", en: "March 2025", ar: "مارس 2025" },
    place: { fr: "Yaoundé, Cameroun", en: "Yaoundé, Cameroon", ar: "ياوندي، الكاميرون" },
    role: { fr: "Participant", en: "Participant", ar: "مشارك" },
    image: "/evenements/hackathon.jpg",
  },
  {
    title: {
      fr: "Conférence sur l'intelligence artificielle",
      en: "Artificial intelligence conference",
      ar: "مؤتمر الذكاء الاصطناعي",
    },
    date: { fr: "Juin 2025", en: "June 2025", ar: "يونيو 2025" },
    place: { fr: "Douala, Cameroun", en: "Douala, Cameroon", ar: "دوالا، الكاميرون" },
    role: { fr: "Participant", en: "Participant", ar: "مشارك" },
    image: "/evenements/conference.jpg",
  },
  {
    title: {
      fr: "Atelier de vision par ordinateur",
      en: "Computer vision workshop",
      ar: "ورشة الرؤية الحاسوبية",
    },
    date: { fr: "Octobre 2024", en: "October 2024", ar: "أكتوبر 2024" },
    place: { fr: "Université de Yaoundé 1", en: "University of Yaoundé 1", ar: "جامعة ياوندي 1" },
    role: { fr: "Participant", en: "Participant", ar: "مشارك" },
    image: "/evenements/atelier.jpg",
  },
  {
    title: {
      fr: "Soutenance de licence",
      en: "Bachelor's thesis defense",
      ar: "مناقشة مشروع التخرج",
    },
    date: { fr: "Juillet 2025", en: "July 2025", ar: "يوليو 2025" },
    place: { fr: "Université de Yaoundé 1", en: "University of Yaoundé 1", ar: "جامعة ياوندي 1" },
    role: {
      fr: "Présentation de mon projet",
      en: "Presenting my project",
      ar: "عرض مشروعي",
    },
    image: "/evenements/soutenance.jpg",
  },
];

/* ---------- Compétences ---------- */
export const skills = [
  {
    group: { fr: "Vision par ordinateur", en: "Computer vision", ar: "الرؤية الحاسوبية" },
    items: [
      "OpenCV",
      "YOLO",
      { fr: "Segmentation", en: "Segmentation", ar: "التجزئة" },
      { fr: "Transfert d'apprentissage", en: "Transfer learning", ar: "التعلّم بالنقل" },
    ],
  },
  {
    group: { fr: "Machine learning", en: "Machine learning", ar: "تعلّم الآلة" },
    items: ["Python", "PyTorch", "TensorFlow", "scikit-learn", "Pandas", "NumPy"],
  },
  {
    group: { fr: "Données et déploiement", en: "Data and deployment", ar: "البيانات والنشر" },
    items: ["SQL", "Git", "Docker", "FastAPI", "Hugging Face Spaces", "Streamlit"],
  },
  {
    group: { fr: "Langues", en: "Languages", ar: "اللغات" },
    items: [
      { fr: "Français", en: "French", ar: "الفرنسية" },
      { fr: "Anglais", en: "English", ar: "الإنجليزية" },
      // Ajoutez l'arabe si vous le parlez : { fr: "Arabe", en: "Arabic", ar: "العربية" },
    ],
  },
];
