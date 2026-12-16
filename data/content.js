// ✏️ TOUT votre contenu se modifie ICI. Remplacez les textes d'exemple par les vôtres.

export const profile = {
  name: "Hamit Ali Mahamat",
  role: "Data Scientist, vision par ordinateur",
  tagline:
    "Je construis des modèles d'IA qui analysent des images, de la donnée brute jusqu'à la démo en ligne.",
  available: true, // mettre false pour masquer l'indication de disponibilité
  availableText: "Disponible pour un poste ou un stage",
  location: "Yaoundé, Cameroun",
  email: "vous@exemple.com",
  github: "https://github.com/votre-pseudo",
  linkedin: "https://www.linkedin.com/in/votre-profil",
  cv: "/cv.pdf", // placez votre CV dans le dossier /public sous le nom cv.pdf
  about: [
    "Licencié en informatique, option Data Science, de l'Université de Yaoundé 1. Je m'intéresse à l'intelligence artificielle et plus particulièrement à la vision par ordinateur.",
    "Je cherche un poste ou un stage où appliquer l'IA à des problèmes concrets, en particulier en Afrique : agriculture, santé, infrastructures.",
    "Écrivez 2 ou 3 phrases sur ce qui vous motive et ce que vous cherchez.",
  ],
};

export const education = [
  {
    period: "2022 - 2025", // adaptez les dates
    title: "Licence en informatique, option Data Science",
    place: "Université de Yaoundé 1, Cameroun",
  },
  // Ajoutez ici un stage, une certification, une compétition Kaggle ou Zindi :
  // { period: "2025", title: "Stage en vision par ordinateur", place: "Nom de l'entreprise" },
];

export const projects = [
  {
    title: "Détection des maladies de feuilles de cacao",
    summary:
      "Modèle YOLO qui repère les maladies sur des photos de cabosses et de feuilles prises au champ, pour aider les agriculteurs à réagir tôt.",
    results: [
      { label: "mAP@50", value: "0,87" },
      { label: "classes", value: "4" },
      { label: "images annotées", value: "2 400" },
    ],
    stack: ["Python", "PyTorch", "YOLOv8", "OpenCV"],
    github: "https://github.com/votre-pseudo/cacao-detection",
    demo: "https://huggingface.co/spaces/votre-pseudo/cacao-detection",
    // Fichier à placer dans public/projets/ (ex. une capture des détections du modèle)
    image: "/projets/cacao.jpg",
    imageAlt: "Détections de maladies sur des feuilles de cacao",
  },
  {
    title: "Classification de radiographies thoraciques",
    summary:
      "Réseau convolutif entraîné par transfert d'apprentissage pour distinguer des radiographies normales et pathologiques.",
    results: [
      { label: "F1", value: "0,91" },
      { label: "rappel", value: "0,94" },
    ],
    stack: ["Python", "TensorFlow", "scikit-learn"],
    github: "https://github.com/votre-pseudo/chest-xray",
    demo: null,
    image: "/projets/radiographies.jpg",
    imageAlt: "Matrice de confusion et exemples de radiographies classées",
  },
  {
    title: "Lecture automatique de documents (OCR)",
    summary:
      "Pipeline qui extrait les champs d'un document scanné et les enregistre dans une base de données.",
    results: [{ label: "exactitude des champs", value: "93 %" }],
    stack: ["Python", "Tesseract", "FastAPI", "Docker"],
    github: "https://github.com/votre-pseudo/ocr-documents",
    demo: null,
    image: "/projets/ocr.jpg",
    imageAlt: "Document scanné avec les champs extraits surlignés",
  },
];

// Événements auxquels vous avez participé (hackathons, conférences, ateliers, soutenance...).
// Photos à placer dans public/evenements/. Ajoutez ou supprimez des entrées librement.
export const events = [
  {
    title: "Hackathon IA", // exemple à remplacer
    date: "Mars 2025",
    place: "Yaoundé, Cameroun",
    role: "Participant",
    image: "/evenements/hackathon.jpg",
  },
  {
    title: "Conférence sur l'intelligence artificielle", // exemple à remplacer
    date: "Juin 2025",
    place: "Douala, Cameroun",
    role: "Participant",
    image: "/evenements/conference.jpg",
  },
  {
    title: "Atelier de vision par ordinateur", // exemple à remplacer
    date: "Octobre 2024",
    place: "Université de Yaoundé 1",
    role: "Participant",
    image: "/evenements/atelier.jpg",
  },
  {
    title: "Soutenance de licence", // exemple à remplacer
    date: "Juillet 2025",
    place: "Université de Yaoundé 1",
    role: "Présentation de mon projet",
    image: "/evenements/soutenance.jpg",
  },
];

export const skills = [
  { group: "Vision par ordinateur", items: ["OpenCV", "YOLO", "Segmentation", "Transfert d'apprentissage"] },
  { group: "Machine learning", items: ["Python", "PyTorch", "TensorFlow", "scikit-learn", "Pandas", "NumPy"] },
  { group: "Données et déploiement", items: ["SQL", "Git", "Docker", "FastAPI", "Hugging Face Spaces", "Streamlit"] },
  { group: "Langues", items: ["Français", "Anglais"] },
];
