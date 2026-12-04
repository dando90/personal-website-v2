import type { Locale } from "@/lib/i18n";

type NotFoundContent = {
  title: string;
  description: string;
  home: string;
  projects: string;
};

export const notFoundCopy = {
  en: {
    title: "Page not found",
    description: "The link may no longer be valid, or the address may be incorrect.",
    home: "Back to home",
    projects: "Explore projects",
  },
  it: {
    title: "Pagina non trovata",
    description: "Il link potrebbe non essere più valido oppure l’indirizzo potrebbe essere errato.",
    home: "Torna alla home",
    projects: "Esplora i progetti",
  },
  es: {
    title: "Página no encontrada",
    description: "Es posible que el enlace ya no sea válido o que la dirección sea incorrecta.",
    home: "Volver al inicio",
    projects: "Explorar proyectos",
  },
} satisfies Record<Locale, NotFoundContent>;

export function notFoundTitle(locale: Locale) {
  return `${notFoundCopy[locale].title} | Stefano Chiabrando`;
}
