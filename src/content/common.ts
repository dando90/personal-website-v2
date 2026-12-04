import type { Locale } from "@/lib/i18n";
import type { CommonContent } from "./types";

export const commonCopy = {
  "en": {
    "nav": {
      "navigation": "Main navigation",
      "about": "About",
      "experience": "Experience",
      "projects": "Projects",
      "skills": "Skills",
      "contact": "Contact",
      "language": "Language",
      "openMenu": "Open menu",
      "closeMenu": "Close menu"
    },
    "footer": {
      "tagline": "Software development · Web · AI",
      "socialLinks": "Social links",
      "backToTop": "Back to top"
    }
  },
  "it": {
    "nav": {
      "navigation": "Navigazione principale",
      "about": "Chi sono",
      "experience": "Esperienza",
      "projects": "Progetti",
      "skills": "Competenze",
      "contact": "Contatti",
      "language": "Lingua",
      "openMenu": "Apri menu",
      "closeMenu": "Chiudi menu"
    },
    "footer": {
      "tagline": "Sviluppo software · Web · AI",
      "socialLinks": "Profili social",
      "backToTop": "Torna all’inizio"
    }
  },
  "es": {
    "nav": {
      "navigation": "Navegación principal",
      "about": "Sobre mí",
      "experience": "Experiencia",
      "projects": "Proyectos",
      "skills": "Habilidades",
      "contact": "Contacto",
      "language": "Idioma",
      "openMenu": "Abrir menú",
      "closeMenu": "Cerrar menú"
    },
    "footer": {
      "tagline": "Desarrollo de software · Web · IA",
      "socialLinks": "Redes sociales",
      "backToTop": "Volver arriba"
    }
  }
} as const satisfies Record<Locale, CommonContent>;
