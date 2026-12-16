// ✏️ TOUT votre contenu se modifie ICI. Remplacez les textes d'exemple par les vôtres.

export const profile = {
  name: "Hamit Ali Mahamat",
  role: "Data Scientist, vision par ordinateur",
  tagline:
    "Je construis des modèles d'IA qui analysent des images, de la donnée brute jusqu'à la démo en ligne.",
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

export const projects = [
  {
    title: "Détection des maladies de feuilles de cacao",
    summary:
      "Modèle YOLO qui repère les maladies sur des photos de cabosses et de feuilles prises au champ, pour aider les agriculteurs à réagir tôt.",
    results: "mAP@50 : 0,87 sur 4 classes, 2 400 images annotées",
    stack: ["Python", "PyTorch", "YOLOv8", "OpenCV"],
    github: "https://github.com/votre-pseudo/cacao-detection",
    demo: "https://huggingface.co/spaces/votre-pseudo/cacao-detection",
    image: null, // ex. "/projets/cacao.jpg" (fichier à placer dans /public/projets)
  },
  {
    title: "Classification de radiographies thoraciques",
    summary:
      "Réseau convolutif entraîné par transfert d'apprentissage pour distinguer des radiographies normales et pathologiques.",
    results: "F1 : 0,91, rappel : 0,94",
    stack: ["Python", "TensorFlow", "scikit-learn"],
    github: "https://github.com/votre-pseudo/chest-xray",
    demo: null,
    image: null,
  },
  {
    title: "Lecture automatique de documents (OCR)",
    summary:
      "Pipeline qui extrait les champs d'un document scanné et les enregistre dans une base de données.",
    results: "Exactitude des champs : 93 %",
    stack: ["Python", "Tesseract", "FastAPI", "Docker"],
    github: "https://github.com/votre-pseudo/ocr-documents",
    demo: null,
    image: null,
  },
];

export const skills = [
  { group: "Vision par ordinateur", items: ["OpenCV", "YOLO", "Segmentation", "Transfert d'apprentissage"] },
  { group: "Machine learning", items: ["Python", "PyTorch", "TensorFlow", "scikit-learn", "Pandas", "NumPy"] },
  { group: "Données et déploiement", items: ["SQL", "Git", "Docker", "FastAPI", "Hugging Face Spaces", "Streamlit"] },
  { group: "Langues", items: ["Français", "Anglais"] },
];
