import { Icons } from "@/components/icons";
import { House } from "lucide-react";
import { Python } from "@/components/ui/svgs/python";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { PyTorch, Rust, Cpp, Vllm, LangChain } from "@/components/ui/svgs/ml-icons";
import type { Language } from "@/lib/i18n";

const sharedData = {
  name: "Abdoulaye Tall",
  initials: "AT",
  url: "https://github.com/latall1017",
  location: "Rennes, France",
  locationLink: "https://www.google.com/maps/place/Rennes",
  avatarUrl: "/photo_portfolio.png",
  ogImage: "/og_image.png",
  photos: [
    { src: "/photos/travel-1.jpg", alt: "Rome Basilica dome" },
    { src: "/photos/travel-2.jpg", alt: "Pop art retro cafe" },
    { src: "/photos/travel-3.jpg", alt: "Crystal clear lagoon" },
    { src: "/photos/travel-4.jpg", alt: "Angkor Wat temple" },
    { src: "/photos/travel-5.jpg", alt: "Historic church altar" },
    { src: "/photos/travel-6.jpg", alt: "Sunset over the bay" },
    { src: "/photos/travel-7.jpg", alt: "Tropical palm beach" },
  ],
  skills: [
    { name: "Python", icon: Python },
    { name: "PyTorch", icon: PyTorch },
    { name: "Rust", icon: Rust },
    { name: "C++", icon: Cpp },
    { name: "vLLM", icon: Vllm },
    { name: "Docker", icon: Docker },
    { name: "Kubernetes", icon: Kubernetes },
    { name: "LangChain", icon: LangChain },
    { name: "PostgreSQL", icon: Postgresql },
  ],
  navbar: [
    { href: "/", icon: House, label: "Home" },
  ],
  contact: {
    email: "Abdoulaye.tall0501@gmail.com",
    tel: "+33 7 69 94 72 04",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/latall1017",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/abdoulaye-tall-644546195/",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Email",
        url: "mailto:Abdoulaye.tall0501@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },
};

export const DATA_EN = {
  ...sharedData,
  description:
    "Machine Learning Engineer focused on AI models optimization and production deployment.",
  summary:
    "Applied Mathematics graduate from the [University of Rennes](/#education). I spent two years interning at [Luminess](/#work) solving fraud detection and document extraction challenges. For my final-year internship, I joined [OVHcloud](/#work) to build and optimize a production OCR and document extraction API powered by Vision-Language Models.",
  sections: {
    about: { order: 1, enabled: true, heading: "About" },
    work: { order: 2, enabled: true, heading: "Work Experience", presentLabel: "Present" },
    education: { order: 3, enabled: true, heading: "Education" },
    skills: { order: 4, enabled: true, heading: "Skills" },
    projects: {
      order: 5, enabled: true,
      label: "My Projects",
      heading: "Check out my latest work",
      text: "From training machine learning models to designing end-to-end AI architectures tailored to business requirements. Here are a few of my favorite projects.",
    },
    photos: {
      order: 6, enabled: true,
      heading: "My Recent Travels",
    },
    contact: {
      order: 8, enabled: true,
      label: "Contact",
      heading: "Get in Touch",
      text: "Want to chat or discuss opportunities? Feel free to reach out via LinkedIn or email.",
    },
  },
  work: [
    {
      company: "OVHcloud",
      href: "https://www.ovhcloud.com",
      badges: [],
      location: "Rennes, France",
      title: "Machine Learning Engineer (Intern)",
      logoUrl: "/logos/ovhcloud.png",
      start: "February 2026",
      end: "August 2026",
      description:
        "Designed and deployed a production document extraction API in Rust, interfaced with Vision-Language Models (VLMs) served via vLLM with structured outputs. Benchmarked 25 VLMs (up to 38B) across 1,500 documents on 2x NVIDIA L40S GPUs; leveraged FP8, INT8, and INT4 (AWQ/GPTQ) quantization and tensor parallelism (+13 pts accuracy). Integrated real-time Grafana monitoring (latency, throughput, availability) and NER data anonymization.",
    },
    {
      company: "Luminess",
      href: "https://www.luminess.eu",
      badges: [],
      location: "Rennes, France",
      title: "Data Scientist (Intern)",
      logoUrl: "/logos/luminess.png",
      start: "May 2025",
      end: "September 2025",
      description:
        "Designed a multi-module confidence scoring and routing system for document workflows. Trained a ResNet-50 encoder via contrastive learning and an XGBoost classifier for image quality assessment. Developed an OCR line reliability predictor (92% F1-score). Exported models to ONNX for production inference and combined predictions with business rules to route documents toward automated validation or human review.",
    },
    {
      company: "Luminess",
      href: "https://www.luminess.eu",
      badges: [],
      location: "Rennes, France",
      title: "Data Scientist (Intern)",
      logoUrl: "/logos/luminess.png",
      start: "May 2024",
      end: "September 2024",
      description:
        "Implemented a statistical evaluation framework for OCR reliability. Designed an automated text accuracy scoring pipeline based on Levenshtein distance and Jaccard similarity at line and paragraph granularity.",
    },
  ],
  education: [
    {
      school: "University of Rennes",
      href: "https://formations.univ-rennes.fr/parcours/master-mention-mathematiques-et-applications-parcours-calcul-scientifique-et-modelisation",
      degree: "Master's Degree in Applied Mathematics",
      logoUrl: "/logos/univ-rennes.png",
      start: "2024",
      end: "2026",
    },
    {
      school: "University of Rennes",
      href: "https://formations.univ-rennes.fr/parcours/licence-mention-mathematiques-parcours-mathematiques-et-interactions",
      degree: "Bachelor's Degree in Applied Mathematics",
      logoUrl: "/logos/univ-rennes.png",
      start: "2020",
      end: "2023",
    },
  ],
  projects: [
    {
      title: "Breast Ultrasound Tumor Segmentation",
      href: "https://www.kaggle.com/code/abdou1017/yolo-segmentation-project",
      dates: "October 2025 - December 2025",
      active: true,
      description:
        "Trained a YOLO model to detect, segment, and classify breast tumors (benign vs. malignant) from ultrasound scans. Converted binary masks into bounding boxes to build the dataset, evaluated model performance, and analyzed false positives on scans without tumors.",
      technologies: [
        "Python",
        "Computer Vision",
        "YOLO",
        "Segmentation",
        "OpenCV",
      ],
      links: [
        {
          type: "Kaggle",
          href: "https://www.kaggle.com/code/abdou1017/yolo-segmentation-project",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/tumor-segmentation.jpg",
      video: "",
    },
    {
      title: "DocGraph: Multi-Hop Document Intelligence and Graph RAG",
      href: "https://github.com/latall1017/docgraph",
      dates: "September 2026 - November 2026",
      active: true,
      description:
        "Enterprise document intelligence and Graph RAG system designed to audit complex commercial document packages (invoices, purchase orders, framework contracts, and modifying amendments). It combines dense semantic search with deterministic NetworkX multi-hop traversals via reciprocal rank fusion, achieving 100% multi-hop audit accuracy and 91.7% entity recall without hallucinations.",
      technologies: [
        "Python",
        "Graph RAG",
        "NetworkX",
        "FastAPI",
        "Streamlit",
        "Gemini Flash",
        "PyMuPDF",
        "Transformers",
        "RapidFuzz",
        "Pydantic",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/latall1017/docgraph",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/docgraph.jpg",
      video: "",
    },
  ],
} as const;

export const DATA_FR = {
  ...sharedData,
  description:
    "Ingénieur Machine Learning spécialisé dans l'optimisation et le déploiement en production de modèles d'IA.",
  summary:
    "Diplômé en Mathématiques Appliquées de l'[Université de Rennes](/#education). J'ai effectué deux années de stage chez [Luminess](/#work) sur des problématiques de détection de fraude et d'extraction documentaire. Pour mon stage de fin d'études, j'ai rejoint [OVHcloud](/#work) pour concevoir et optimiser une API d'extraction documentaire et d'OCR propulsée par des Vision-Language Models (VLM) en production.",
  sections: {
    about: { order: 1, enabled: true, heading: "À propos" },
    work: { order: 2, enabled: true, heading: "Expériences Professionnelles", presentLabel: "Aujourd'hui" },
    education: { order: 3, enabled: true, heading: "Formation" },
    skills: { order: 4, enabled: true, heading: "Compétences" },
    projects: {
      order: 5, enabled: true,
      label: "Mes Projets",
      heading: "Découvrez mes réalisations",
      text: "De l'entraînement de modèles de machine learning spécialisés à la conception d'architectures d'IA de bout en bout adaptées aux besoins métier. Voici quelques-uns de mes projets.",
    },
    photos: {
      order: 6, enabled: true,
      heading: "Mes Voyages Récents",
    },
    contact: {
      order: 8, enabled: true,
      label: "Contact",
      heading: "Restons en contact",
      text: "Vous souhaitez échanger ou discuter d'opportunités ? N'hésitez pas à me contacter via LinkedIn ou par email.",
    },
  },
  work: [
    {
      company: "OVHcloud",
      href: "https://www.ovhcloud.com",
      badges: [],
      location: "Rennes, France",
      title: "Ingénieur Machine Learning (Stagiaire)",
      logoUrl: "/logos/ovhcloud.png",
      start: "Février 2026",
      end: "Août 2026",
      description:
        "Conception et déploiement en production d'une API d'extraction documentaire en Rust, interfacée avec des modèles Vision-Langage (VLM) servis via vLLM avec sorties structurées. Benchmark de 25 VLM (jusqu'à 38B) sur 1 500 documents avec 2x GPU NVIDIA L40S ; quantification FP8, INT8, INT4 (AWQ/GPTQ) et parallélisme de tenseurs (+13 pts de précision). Supervision temps réel sous Grafana (latence, débit, disponibilité) et anonymisation de données par NER.",
    },
    {
      company: "Luminess",
      href: "https://www.luminess.eu",
      badges: [],
      location: "Rennes, France",
      title: "Data Scientist (Stagiaire)",
      logoUrl: "/logos/luminess.png",
      start: "Mai 2025",
      end: "Septembre 2025",
      description:
        "Conception d'un système multi-modules de scoring de confiance et de routage de flux documentaires. Entraînement d'un encodeur ResNet-50 par apprentissage contrastif et d'un classifieur XGBoost pour l'évaluation de qualité d'image. Développement d'un prédicteur de fiabilité OCR ligne par ligne (F1-score de 92 %). Export des modèles au format ONNX pour l'inférence en production et association des prédictions à des règles métier pour orienter les documents vers une validation automatique ou une revue humaine.",
    },
    {
      company: "Luminess",
      href: "https://www.luminess.eu",
      badges: [],
      location: "Rennes, France",
      title: "Data Scientist (Stagiaire)",
      logoUrl: "/logos/luminess.png",
      start: "Mai 2024",
      end: "Septembre 2024",
      description:
        "Mise en place d'un framework d'évaluation statistique de la fiabilité OCR. Conception d'un pipeline d'évaluation automatique de précision textuelle basé sur la distance de Levenshtein et la similarité de Jaccard au niveau ligne et paragraphe.",
    },
  ],
  education: [
    {
      school: "Université de Rennes",
      href: "https://formations.univ-rennes.fr/parcours/master-mention-mathematiques-et-applications-parcours-calcul-scientifique-et-modelisation",
      degree: "Master Mathématiques et Applications, parcours CSM",
      logoUrl: "/logos/univ-rennes.png",
      start: "2024",
      end: "2026",
    },
    {
      school: "Université de Rennes",
      href: "https://formations.univ-rennes.fr/parcours/licence-mention-mathematiques-parcours-mathematiques-et-interactions",
      degree: "Licence de Mathématiques, parcours Mathématiques et Interactions",
      logoUrl: "/logos/univ-rennes.png",
      start: "2020",
      end: "2023",
    },
  ],
  projects: [
    {
      title: "Segmentation de Tumeurs Mammaires par Échographie",
      href: "https://www.kaggle.com/code/abdou1017/yolo-segmentation-project",
      dates: "Octobre 2025 - Décembre 2025",
      active: true,
      description:
        "Entraînement d'un modèle YOLO pour détecter, segmenter et classifier des tumeurs mammaires (bénignes vs malignes) à partir d'échographies. Conversion de masques binaires en boîtes englobantes pour construire le dataset, évaluation des performances et analyse des faux positifs sur des scans sains.",
      technologies: [
        "Python",
        "Computer Vision",
        "YOLO",
        "Segmentation",
        "OpenCV",
      ],
      links: [
        {
          type: "Kaggle",
          href: "https://www.kaggle.com/code/abdou1017/yolo-segmentation-project",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/tumor-segmentation.jpg",
      video: "",
    },
    {
      title: "DocGraph : Intelligence Documentaire Multi-Sauts et Graph RAG",
      href: "https://github.com/latall1017/docgraph",
      dates: "Septembre 2026 - Novembre 2026",
      active: true,
      description:
        "Système d'intelligence documentaire et de Graph RAG conçu pour auditer la conformité de dossiers commerciaux complexes (factures, bons de commande, contrats-cadres et avenants). Combine recherche sémantique dense et parcours déterministe de graphe NetworkX via Reciprocal Rank Fusion, atteignant 100 % de succès sur les requêtes multi-sauts et 91.7 % de recall sans hallucination.",
      technologies: [
        "Python",
        "Graph RAG",
        "NetworkX",
        "FastAPI",
        "Streamlit",
        "Gemini Flash",
        "PyMuPDF",
        "Transformers",
        "RapidFuzz",
        "Pydantic",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/latall1017/docgraph",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/docgraph.jpg",
      video: "",
    },
  ],
} as const;

export function getResumeData(lang: Language = "en") {
  return lang === "fr" ? DATA_FR : DATA_EN;
}

export const DATA = DATA_EN;
