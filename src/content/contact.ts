import type { Locale } from "@/lib/i18n";
import type { ContactContent } from "./types";

export const contactCopy = {
  "en": {
    "contact": {
      "eyebrow": "CONTACT",
      "title": "Let’s build useful software with a clear purpose.",
      "description": "Do you have a software project, a process to simplify, or an idea to explore with AI? Get in touch. I’d like to understand the problem and work through a practical solution together.",
      "form": {
        "name": "Name",
        "nameOptional": "Optional",
        "email": "Email",
        "emailPlaceholder": "you@example.com",
        "message": "Message",
        "messageHelp": "Describe your request in 500 words or less.",
        "send": "Send message",
        "sending": "Sending…",
        "loading": "Preparing the secure form…",
        "sent": "Your message has been sent. Thank you for getting in touch.",
        "invalid": "Check the required fields and try again.",
        "tooManyWords": "The message must be 500 words or fewer.",
        "rateLimited": "Too many attempts. Please wait a few minutes before trying again.",
        "unavailable": "The contact service is temporarily unavailable. Please try again later.",
        "genericError": "We could not send your message. Please try again."
      }
    }
  },
  "it": {
    "contact": {
      "eyebrow": "CONTATTI",
      "title": "Costruiamo software utile, con uno scopo chiaro.",
      "description": "Hai un progetto software, un processo da semplificare o un’idea da esplorare con l’IA? Scrivimi: mi interessa capire il problema e ragionare insieme su una soluzione concreta.",
      "form": {
        "name": "Nome",
        "nameOptional": "Facoltativo",
        "email": "Email",
        "emailPlaceholder": "tu@esempio.it",
        "message": "Messaggio",
        "messageHelp": "Descrivi la tua richiesta in massimo 500 parole.",
        "send": "Invia messaggio",
        "sending": "Invio in corso…",
        "loading": "Preparazione del modulo sicuro…",
        "sent": "Messaggio inviato. Grazie per avermi contattato.",
        "invalid": "Controlla i campi obbligatori e riprova.",
        "tooManyWords": "Il messaggio deve contenere al massimo 500 parole.",
        "rateLimited": "Hai effettuato troppi tentativi. Attendi qualche minuto e riprova.",
        "unavailable": "Il servizio contatti non è momentaneamente disponibile. Riprova più tardi.",
        "genericError": "Non è stato possibile inviare il messaggio. Riprova."
      }
    }
  },
  "es": {
    "contact": {
      "eyebrow": "CONTACTO",
      "title": "Construyamos software útil y con un propósito claro.",
      "description": "¿Tienes un proyecto de software, un proceso que simplificar o una idea que explorar con la IA? Escríbeme. Me interesa entender el problema y pensar juntos en una solución concreta.",
      "form": {
        "name": "Nombre",
        "nameOptional": "Opcional",
        "email": "Correo electrónico",
        "emailPlaceholder": "tu@ejemplo.com",
        "message": "Mensaje",
        "messageHelp": "Describe tu solicitud en un máximo de 500 palabras.",
        "send": "Enviar mensaje",
        "sending": "Enviando…",
        "loading": "Preparando el formulario seguro…",
        "sent": "Mensaje enviado. Gracias por ponerte en contacto conmigo.",
        "invalid": "Revisa los campos obligatorios e inténtalo de nuevo.",
        "tooManyWords": "El mensaje debe tener 500 palabras o menos.",
        "rateLimited": "Demasiados intentos. Espera unos minutos antes de volver a intentarlo.",
        "unavailable": "El servicio de contacto no está disponible temporalmente. Inténtalo más tarde.",
        "genericError": "No se pudo enviar el mensaje. Inténtalo de nuevo."
      }
    }
  }
} as const satisfies Record<Locale, ContactContent>;
