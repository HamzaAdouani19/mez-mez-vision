import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const translations = {
  en: {
    header: {
      brand: "MEZ MEZ VISION",
      tagline: "Visual storytelling with authenticity",
      nav: {
        gallery: "Projects",
        about: "About",
        process: "Process",
        contact: "Contact",
      },
      languageLabel: "Language",
      toggleNav: "Toggle navigation",
    },
    hero: {
      slides: [
        {
          title: "Capturing feelings",
          description: "Where light meets shadow",
        },
        {
          title: "Video Editing",
          description: "A good edit turns a sentence into a statement",
        },
        {
          title: "Writing concepts",
          description: "Crafting scripts with a genuine voice",
        },
        {
          title: "Viral Artistry",
          description: "Commercial storytelling with a viral heart",
        },
      ],
      previous: "Previous slide",
      next: "Next slide",
      pause: "Pause autoplay",
      play: "Start autoplay",
    },
    about: {
      title: "About",
      description:
        'Khalil "Mez Mez" Mezdari is a specialized audiovisual graduate and a masterful storyteller. With comprehensive expertise from shooting and editing to copywriting and scriptwriting, this Djerba native is driven by a single goal: to transform every project into a unique, authentic, and viral phenomenon.',
    },
    process: {
      title: "Process",
      steps: [
        {
          title: "Concept",
          description:
            "Developing the initial idea and visual approach for each project.",
        },
        {
          title: "Capture",
          description: "Carefully composing and capturing the visual elements.",
        },
        {
          title: "Edit",
          description:
            "Refining the visuals to enhance the narrative and emotional impact.",
        },
        {
          title: "Present",
          description: "Sharing the finished work with audiences.",
        },
      ],
    },
    contact: {
      title: "Contact",
      intro:
        "Interested in collaborating or have questions about my work? Get in touch.",
      name: "Your Name",
      email: "Your Email",
      message: "Your Message",
      button: "Send Message",
      thankYou: "Thank you for your message!",
      based: "Based in Djerba",
    },
    footer: {
      quickLinks: "Quick links",
      emailLabel: "Email",
      phoneLabel: "Phone",
      copyright: "All rights reserved.",
    },
    gallery: {
      title: "Projects",
      photos: "Photos",
      videos: "Videos",
      all: "All",
    },
    categories: {
      contentCreation: "Content Creation",
      corporateEvents: "Corporate Events",
      podcasts: "Podcasts",
      films: "Films",
      commercials: "Commercials",
      events: "Events",
    },
    projects: {
      kicker: "Video Portfolio",
      title: "Our Latest Projects",
      empty: "No videos in this category yet",
      previous: "Previous video",
      next: "Next video",
      pagination: "Video pagination",
      play: "Play",
      year: "Year",
      client: "Client",
    },
    modal: {
      titlePrefix: "Your",
      description:
        "In a real implementation, this would display your actual photo or video.",
    },
  },
  fr: {
    header: {
      brand: "MEZ MEZ VISION",
      tagline: "Narration visuelle avec authenticité",
      nav: {
        gallery: "Galerie",
        about: "À propos",
        process: "Processus",
        contact: "Contact",
      },
      languageLabel: "Langue",
      toggleNav: "Ouvrir la navigation",
    },
    hero: {
      slides: [
        {
          title: "Capturer les émotions",
          description: "Là où la lumière rencontre l’ombre",
        },
        {
          title: "Montage vidéo",
          description: "Un bon montage transforme une phrase en déclaration",
        },
        {
          title: "Écriture de concepts",
          description: "Créer des scripts avec une voix sincère",
        },
        {
          title: "Création virale",
          description: "Une narration commerciale avec un cœur viral",
        },
      ],
      previous: "Slide précédente",
      next: "Slide suivante",
      pause: "Mettre en pause l’auto-défilement",
      play: "Démarrer l’auto-défilement",
    },
    about: {
      title: "À propos",
      description:
        'Khalil "Mez Mez" Mezdari est diplômé en audiovisuel et un conteur hors pair. Grâce à une expertise complète, du tournage au montage, en passant par le copywriting et l’écriture de scripts, ce natif de Djerba a un seul objectif : transformer chaque projet en phénomène unique, authentique et viral.',
    },
    process: {
      title: "Processus",
      steps: [
        {
          title: "Concept",
          description:
            "Développer l’idée initiale et l’approche visuelle de chaque projet.",
        },
        {
          title: "Capture",
          description:
            "Composer et capturer soigneusement les éléments visuels.",
        },
        {
          title: "Montage",
          description:
            "Affiner les images pour renforcer la narration et l’impact émotionnel.",
        },
        {
          title: "Présentation",
          description: "Partager le travail finalisé avec le public.",
        },
      ],
    },
    contact: {
      title: "Contact",
      intro:
        "Envie de collaborer ou des questions sur mon travail ? Contactez-moi.",
      name: "Votre nom",
      email: "Votre email",
      message: "Votre message",
      button: "Envoyer le message",
      thankYou: "Merci pour votre message !",
      based: "Basé à Djerba",
    },
    footer: {
      quickLinks: "Liens rapides",
      emailLabel: "E-mail",
      phoneLabel: "Téléphone",
      copyright: "Tous droits réservés.",
    },
    gallery: {
      title: "Galerie",
      photos: "Photos",
      videos: "Vidéos",
      all: "Tout",
    },
    categories: {
      contentCreation: "Création de contenu",
      corporateEvents: "Événements d’entreprise",
      podcasts: "Podcasts",
      films: "Films",
      commercials: "Publicités",
      events: "Événements",
    },
    projects: {
      kicker: "Portfolio vidéo",
      title: "Nos derniers projets",
      empty: "Aucune vidéo dans cette catégorie pour le moment",
      previous: "Vidéo précédente",
      next: "Vidéo suivante",
      pagination: "Pagination des vidéos",
      play: "Lire",
      year: "Année",
      client: "Client",
    },
    modal: {
      titlePrefix: "Votre",
      description:
        "Dans une implémentation réelle, ceci afficherait votre photo ou votre vidéo.",
    },
  },
};

const LanguageContext = createContext({
  language: "en",
  setLanguage: () => {},
  t: (key) => key,
});

const getNestedValue = (source, key) =>
  key.split(".").reduce((accumulator, part) => {
    if (
      accumulator &&
      Object.prototype.hasOwnProperty.call(accumulator, part)
    ) {
      return accumulator[part];
    }
    return undefined;
  }, source);

export function I18nProvider({ children }) {
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(() => {
    const t = (key) => getNestedValue(translations[language], key) ?? key;

    return {
      language,
      setLanguage,
      t,
    };
  }, [language]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useI18n() {
  return useContext(LanguageContext);
}

export { translations };
